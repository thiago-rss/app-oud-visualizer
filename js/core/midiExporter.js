// @ts-check
/**
 * midiExporter.js — Exportador MIDI Microtonal 24-TET (.mid) (v3.24.0)
 *
 * Gera Standard MIDI File (SMF Tipo 0, 480 PPQ) com Pitch Bend de 14 bits
 * assumindo alcance padrão de ±2 semitons (±200¢ -> 8192 ± 4096 por 100¢),
 * preservando quartos de tom (50¢) e desvios tradicionais (cents_dev).
 */

const PPQ = 480;
const PITCH_BEND_CENTER = 8192;
const PITCH_BEND_RANGE_CENTS = 200; // ±2 semitons (padrão GM/DAW)

/**
 * Converte um inteiro não negativo em Variable-Length Quantity (VLQ) MIDI.
 * @param {number} value
 * @returns {number[]}
 */
function encodeVlq(value) {
  let v = Math.max(0, Math.trunc(value));
  const out = [v & 0x7f];
  v >>= 7;
  while (v > 0) {
    out.unshift((v & 0x7f) | 0x80);
    v >>= 7;
  }
  return out;
}

/**
 * Converte absQ (24-TET, onde absQ = 0 é C2 = MIDI 36) + desvio opcional em cents
 * para { midiNote, pitchBend14 } com centro em 8192.
 * @param {number} absQ
 * @param {number} [centsDev=0]
 */
export function absQToMidiAndBend(absQ, centsDev = 0) {
  const totalSemisFromC2 = (Number(absQ) || 0) * 0.5 + (Number(centsDev) || 0) / 100;
  const exactMidi = 36 + totalSemisFromC2;
  const midiNote = Math.max(21, Math.min(108, Math.round(exactMidi)));
  const remainderCents = (exactMidi - midiNote) * 100;
  const clampedCents = Math.max(-PITCH_BEND_RANGE_CENTS, Math.min(PITCH_BEND_RANGE_CENTS, remainderCents));
  const bendOffset = Math.round((clampedCents / PITCH_BEND_RANGE_CENTS) * 8191);
  const pitchBend14 = Math.max(0, Math.min(16383, PITCH_BEND_CENTER + bendOffset));
  return {
    midiNote,
    pitchBend14,
    centsOffset: Math.round(remainderCents * 10) / 10
  };
}

/**
 * Constrói os bytes de um arquivo MIDI Tipo 0 a partir de uma lista de notas 24-TET.
 * @param {Array<{ absQ: number, beats?: number, centsDev?: number, velocity?: number }>} notes
 * @param {{ bpm?: number, trackName?: string }} [opts]
 * @returns {Uint8Array}
 */
export function buildMicrotonalMidiBytes(notes, opts = {}) {
  const bpm = Math.max(40, Math.min(200, Number(opts.bpm) || 92));
  const trackName = String(opts.trackName || "Oud 24-TET").slice(0, 64);
  const tempoUs = Math.round(60000000 / bpm);

  /** @type {number[]} */
  const track = [];

  // Meta Track Name (FF 03 len text)
  const nameBytes = Array.from(trackName).map((ch) => ch.charCodeAt(0) & 0x7f);
  track.push(0x00, 0xff, 0x03, ...encodeVlq(nameBytes.length), ...nameBytes);

  // Meta Tempo (FF 51 03 tt tt tt)
  track.push(
    0x00, 0xff, 0x51, 0x03,
    (tempoUs >> 16) & 0xff,
    (tempoUs >> 8) & 0xff,
    tempoUs & 0xff
  );

  // Program Change -> Acoustic Guitar (Nylon) / Plucked (0x18 = 24) no canal 0
  track.push(0x00, 0xc0, 24);

  // RPN 0,0 -> Pitch Bend Sensitivity = ±2 semitones (garante calibração exata nas DAWs)
  track.push(0x00, 0xb0, 101, 0);
  track.push(0x00, 0xb0, 100, 0);
  track.push(0x00, 0xb0, 6, 2);
  track.push(0x00, 0xb0, 38, 0);

  const safeNotes = Array.isArray(notes) ? notes : [];
  for (const item of safeNotes) {
    const { midiNote, pitchBend14 } = absQToMidiAndBend(item.absQ, item.centsDev || 0);
    const lsb = pitchBend14 & 0x7f;
    const msb = (pitchBend14 >> 7) & 0x7f;
    const ticks = Math.max(60, Math.round((Number(item.beats) || 1) * PPQ));
    const vel = Math.max(30, Math.min(127, Math.trunc(Number(item.velocity) || 96)));

    // Pitch Bend antes do Note On (delta 0)
    track.push(0x00, 0xe0, lsb, msb);
    // Note On canal 0
    track.push(0x00, 0x90, midiNote, vel);
    // Note Off após duração da nota
    track.push(...encodeVlq(ticks), 0x80, midiNote, 0x00);
  }

  // Reseta Pitch Bend ao centro e encerra trilha (FF 2F 00)
  track.push(0x00, 0xe0, PITCH_BEND_CENTER & 0x7f, (PITCH_BEND_CENTER >> 7) & 0x7f);
  track.push(0x00, 0xff, 0x2f, 0x00);

  const trkLen = track.length;
  const header = [
    // "MThd"
    0x4d, 0x54, 0x68, 0x64,
    0x00, 0x00, 0x00, 0x06,
    0x00, 0x00, // Format 0
    0x00, 0x01, // 1 track
    (PPQ >> 8) & 0xff, PPQ & 0xff,
    // "MTrk"
    0x4d, 0x54, 0x72, 0x6b,
    (trkLen >> 24) & 0xff,
    (trkLen >> 16) & 0xff,
    (trkLen >> 8) & 0xff,
    trkLen & 0xff
  ];

  return new Uint8Array([...header, ...track]);
}

/**
 * Converte uma estrutura modal ativa (escala ou frase Sayr) em eventos MIDI 24-TET.
 * @param {any} entity
 * @param {{ rootQ?: number, direction?: string, useSayr?: boolean, sayrPhraseIndex?: number }} [opts]
 */
export function buildMidiEventsFromEntity(entity, opts = {}) {
  const rootQ = ((Math.trunc(Number(opts.rootQ) || 0) % 24) + 24) % 24;
  const centsMap = entity?.cents_dev && !Array.isArray(entity.cents_dev) ? entity.cents_dev : {};

  if (opts.useSayr && Array.isArray(entity?.sayr_phrases) && entity.sayr_phrases.length) {
    const idx = Math.max(0, Math.min(entity.sayr_phrases.length - 1, Number(opts.sayrPhraseIndex) || 0));
    const phrase = entity.sayr_phrases[idx];
    if (Array.isArray(phrase?.steps) && phrase.steps.length) {
      return phrase.steps.map((st) => {
        const intQ = Number(st.interval_q) || 0;
        const modQ = ((intQ % 24) + 24) % 24;
        const durMs = Number(st.dur_ms) || 380;
        return {
          absQ: 24 + rootQ + intQ,
          beats: Math.max(0.25, Math.round((durMs / 400) * 4) / 4),
          centsDev: centsMap[intQ] ?? centsMap[modQ] ?? 0,
          velocity: st.accent ? 112 : 90
        };
      });
    }
  }

  const rawIntervals =
    opts.direction === "DESC" && Array.isArray(entity?.intervals_desc)
      ? entity.intervals_desc.slice().reverse()
      : (entity?.intervals_asc || entity?.intervals_q || [0, 4, 7, 10, 14, 18, 21, 24]);

  return rawIntervals.map((intQ, idx) => {
    const q = Number(intQ) || 0;
    const modQ = ((q % 24) + 24) % 24;
    const cDev = Array.isArray(entity?.cents_dev) ? (entity.cents_dev[idx] || 0) : (centsMap[q] ?? centsMap[modQ] ?? 0);
    return {
      absQ: 24 + rootQ + q,
      beats: idx === 0 || idx === rawIntervals.length - 1 ? 1.5 : 1,
      centsDev: cDev,
      velocity: idx === 0 ? 110 : 94
    };
  });
}

/**
 * Dispara o download de um arquivo .mid no navegador.
 * @param {Uint8Array} bytes
 * @param {string} filename
 */
export function downloadMidiFile(bytes, filename) {
  if (typeof document === "undefined" || typeof Blob === "undefined") return;
  const safeName = (filename || "oud-24tet.mid").replace(/[^a-zA-Z0-9._-]+/g, "_");
  const finalName = safeName.endsWith(".mid") ? safeName : `${safeName}.mid`;
  const blob = new Blob([bytes], { type: "audio/midi" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = finalName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
