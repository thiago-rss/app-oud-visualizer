// @ts-check
/**
 * musicXmlExporter.js — Exportador Microtonal 24-TET MusicXML (.musicxml) (v4.0.0)
 *
 * Converte notas 24-TET (absQ, onde 0 = C2, 24 = C3, quartos de tom em passos de 0.5 semitom)
 * em MusicXML 3.1 Partwise com <alter> fracionário (±0.5), figuras rítmicas reais
 * (16th, eighth, quarter, half, whole + <dot/>) e divisão automática em compassos.
 */

const DIATONIC_STEPS = Object.freeze([
  { step: "C", alter: 0 },
  { step: "C", alter: 0.5 },
  { step: "C", alter: 1 },
  { step: "D", alter: -0.5 },
  { step: "D", alter: 0 },
  { step: "D", alter: 0.5 },
  { step: "D", alter: 1 },
  { step: "E", alter: -0.5 },
  { step: "E", alter: 0 },
  { step: "E", alter: 0.5 },
  { step: "F", alter: 0 },
  { step: "F", alter: 0.5 },
  { step: "F", alter: 1 },
  { step: "G", alter: -0.5 },
  { step: "G", alter: 0 },
  { step: "G", alter: 0.5 },
  { step: "G", alter: 1 },
  { step: "A", alter: -0.5 },
  { step: "A", alter: 0 },
  { step: "A", alter: 0.5 },
  { step: "A", alter: 1 },
  { step: "B", alter: -0.5 },
  { step: "B", alter: 0 },
  { step: "B", alter: 0.5 }
]);

function escapeXml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Converte absQ (24-TET, 0 = C2) + centsDev para { step, alter, octave, centsNote }.
 * @param {number} absQ
 * @param {number} [centsDev=0]
 */
export function absQToMusicXmlPitch(absQ, centsDev = 0) {
  const qFloat = (Number(absQ) || 0) + (Number(centsDev) || 0) / 50;
  const qRound = Math.round(qFloat);
  const octave = 2 + Math.floor(qRound / 24);
  const pcq = ((qRound % 24) + 24) % 24;
  const base = DIATONIC_STEPS[pcq] || DIATONIC_STEPS[0];
  const fineAlter = Math.round(((qFloat - qRound) * 0.5) * 100) / 100;
  const totalAlter = Math.round((base.alter + fineAlter) * 100) / 100;
  return {
    step: base.step,
    alter: totalAlter,
    octave: Math.max(1, Math.min(7, octave)),
    centsNote: Math.round((qFloat - qRound) * 50)
  };
}

/**
 * Mapeia duração em tempos (beats) para duração inteira, figura MusicXML e ponto de aumento.
 * @param {number} beats
 * @param {number} [divisions=4]
 */
export function resolveMusicXmlDuration(beats, divisions = 4) {
  const b = Math.max(0.25, Math.min(4, Number(beats) || 1));
  if (b <= 0.375) return { duration: Math.max(1, Math.round(0.25 * divisions)), type: "16th", dot: false };
  if (b <= 0.625) return { duration: Math.max(1, Math.round(0.5 * divisions)), type: "eighth", dot: false };
  if (b <= 0.875) return { duration: Math.max(1, Math.round(0.75 * divisions)), type: "eighth", dot: true };
  if (b <= 1.25) return { duration: Math.max(1, Math.round(1 * divisions)), type: "quarter", dot: false };
  if (b <= 1.75) return { duration: Math.max(1, Math.round(1.5 * divisions)), type: "quarter", dot: true };
  if (b <= 2.5) return { duration: Math.max(1, Math.round(2 * divisions)), type: "half", dot: false };
  if (b <= 3.5) return { duration: Math.max(1, Math.round(3 * divisions)), type: "half", dot: true };
  return { duration: Math.max(1, Math.round(4 * divisions)), type: "whole", dot: false };
}

/**
 * Gera string XML válida em formato MusicXML 3.1 Partwise dividida em compassos.
 * @param {Array<{ absQ: number, beats?: number, centsDev?: number, risha?: string }>} notes
 * @param {{ title?: string, bpm?: number, divisions?: number, timeBeats?: number, timeBeatType?: number }} [opts]
 */
export function buildMicrotonalMusicXml(notes, opts = {}) {
  const title = escapeXml(opts.title || "Oud 24-TET Score");
  const bpm = Math.max(40, Math.min(220, Math.round(Number(opts.bpm) || 92)));
  const divisions = Math.max(2, Math.min(16, Math.round(Number(opts.divisions) || 4)));
  const timeBeats = Math.max(2, Math.min(12, Math.round(Number(opts.timeBeats) || 4)));
  const timeBeatType = [2, 4, 8].includes(Number(opts.timeBeatType)) ? Number(opts.timeBeatType) : 4;
  const measureCapacity = Math.max(divisions, Math.round(timeBeats * (4 / timeBeatType) * divisions));

  const safeNotes = Array.isArray(notes) ? notes : [];
  /** @type {string[][]} */
  const measures = [[]];
  let curUsed = 0;

  for (const n of safeNotes) {
    const dur = resolveMusicXmlDuration(n.beats ?? 1, divisions);
    if (curUsed > 0 && curUsed + dur.duration > measureCapacity) {
      measures.push([]);
      curUsed = 0;
    }
    const p = absQToMusicXmlPitch(n.absQ, n.centsDev || 0);
    const alterTag = p.alter !== 0 ? `\n        <alter>${p.alter}</alter>` : "";
    const dotTag = dur.dot ? `\n      <dot/>` : "";
    const lyricTag = n.risha ? `\n      <lyric><text>${escapeXml(n.risha)}</text></lyric>` : "";
    const noteXml = `    <note>
      <pitch>
        <step>${p.step}</step>${alterTag}
        <octave>${p.octave}</octave>
      </pitch>
      <duration>${dur.duration}</duration>
      <type>${dur.type}</type>${dotTag}${lyricTag}
    </note>`;
    measures[measures.length - 1].push(noteXml);
    curUsed += dur.duration;
  }

  const measuresXml = measures.map((items, idx) => {
    const num = idx + 1;
    const header = idx === 0
      ? `      <attributes>
        <divisions>${divisions}</divisions>
        <time>
          <beats>${timeBeats}</beats>
          <beat-type>${timeBeatType}</beat-type>
        </time>
        <clef>
          <sign>G</sign>
          <line>2</line>
          <clef-octave-change>-1</clef-octave-change>
        </clef>
      </attributes>
      <direction placement="above">
        <direction-type>
          <metronome>
            <beat-unit>quarter</beat-unit>
            <per-minute>${bpm}</per-minute>
          </metronome>
        </direction-type>
      </direction>\n`
      : "";
    return `    <measure number="${num}">\n${header}${items.join("\n")}\n    </measure>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="3.1">
  <work>
    <work-title>${title}</work-title>
  </work>
  <part-list>
    <score-part id="P1">
      <part-name>Oud 24-TET</part-name>
    </score-part>
  </part-list>
  <part id="P1">
${measuresXml}
  </part>
</score-partwise>
`;
}

/**
 * Dispara o download de um arquivo .musicxml no navegador.
 * @param {string} xmlContent
 * @param {string} filename
 */
export function downloadMusicXmlFile(xmlContent, filename) {
  if (typeof document === "undefined" || typeof Blob === "undefined") return;
  const safeName = (filename || "oud-24tet.musicxml").replace(/[^a-zA-Z0-9._-]+/g, "_");
  const finalName = safeName.endsWith(".musicxml") ? safeName : `${safeName}.musicxml`;
  const blob = new Blob([xmlContent], { type: "application/vnd.recordare.musicxml+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = finalName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
