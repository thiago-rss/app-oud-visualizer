// @ts-check
import { sanitizeTextField } from "./uiRuntime.js";
/**
 * musicXmlImporter.js — Importador Microtonal 24-TET MusicXML (.musicxml / .xml) (v5.3.0)
 *
 * Parser 100% nativo, determinístico e CSP-safe (compatível com Browser e Node.js).
 * Suporta <alter> fracionário (±0.5, ±1.5), <divisions>, <time>, <per-minute>/<sound tempo>
 * e garante round-trip completo com musicXmlExporter.js.
 */

export const MAX_MUSICXML_BYTES = 512 * 1024;
export const MAX_IMPORTED_NOTES = 256;

const STEP_TO_Q = Object.freeze({
  C: 0,
  D: 4,
  E: 8,
  F: 10,
  G: 14,
  A: 18,
  B: 22
});

function decodeXmlEntities(str) {
  return String(str ?? "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();
}

function extractFirstTagText(xml, tagName) {
  const re = new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const m = xml.match(re);
  return m ? decodeXmlEntities(m[1]) : "";
}

/**
 * Converte altura MusicXML (step, alter fracionário em semitons, octave) para absQ 24-TET (0 = C2).
 * @param {string} step
 * @param {number} [alter=0]
 * @param {number} [octave=3]
 */
export function musicXmlPitchToAbsQ(step, alter = 0, octave = 3) {
  const s = String(step || "C").trim().toUpperCase();
  const baseQ = Object.prototype.hasOwnProperty.call(STEP_TO_Q, s) ? STEP_TO_Q[s] : 0;
  const oct = Math.max(1, Math.min(7, Math.round(Number(octave) || 3)));
  const alterNum = Number.isFinite(Number(alter)) ? Number(alter) : 0;
  const qFloat = (oct - 2) * 24 + baseQ + alterNum * 2;
  const absQ = Math.max(0, Math.round(qFloat));
  const centsDev = Math.round((qFloat - absQ) * 50);
  const pcQ = ((absQ % 24) + 24) % 24;
  return { absQ, pcQ, centsDev };
}

/**
 * Faz o parse seguro de um arquivo MusicXML (Partwise) para uma sequência 24-TET tocável no Oud.
 * @param {string} xmlText
 * @param {Array<{ flat?: string, name?: string }>} [pitchClasses24=[]]
 */
export function parseMicrotonalMusicXml(xmlText, pitchClasses24 = []) {
  if (typeof xmlText !== "string" || !xmlText.trim()) {
    return {
      ok: false,
      title: "",
      bpm: 92,
      timeBeats: 4,
      timeBeatType: 4,
      notes: [],
      warnings: [],
      error: "EMPTY_XML"
    };
  }

  if (xmlText.length > MAX_MUSICXML_BYTES) {
    return {
      ok: false,
      title: "",
      bpm: 92,
      timeBeats: 4,
      timeBeatType: 4,
      notes: [],
      warnings: [],
      error: "FILE_TOO_LARGE"
    };
  }

  const cleanXml = xmlText
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<!DOCTYPE\b[\s\S]*?(?:\]\s*>|>)/gi, "")
    .replace(/<!ENTITY\b[\s\S]*?>/gi, "");
  if (!/<score-partwise\b/i.test(cleanXml) && !/<note\b/i.test(cleanXml)) {
    return {
      ok: false,
      title: "",
      bpm: 92,
      timeBeats: 4,
      timeBeatType: 4,
      notes: [],
      warnings: [],
      error: "INVALID_MUSICXML"
    };
  }

  const rawTitle =
    extractFirstTagText(cleanXml, "work-title") ||
    extractFirstTagText(cleanXml, "movement-title") ||
    extractFirstTagText(cleanXml, "part-name") ||
    "";
  const safeTitle = sanitizeTextField(
    rawTitle.replace(/<[^>]*>/g, "").replace(/&[a-zA-Z0-9#]+;/g, "").replace(/[<>]/g, ""),
    96
  );
  const title = safeTitle || "MusicXML 24-TET";

  let bpm = 92;
  const perMin = Number(extractFirstTagText(cleanXml, "per-minute"));
  const soundTempoMatch = cleanXml.match(/<sound\b[^>]*\btempo="([^"]+)"/i);
  const soundTempo = soundTempoMatch ? Number(soundTempoMatch[1]) : NaN;
  if (Number.isFinite(perMin) && perMin >= 35 && perMin <= 240) {
    bpm = Math.round(perMin);
  } else if (Number.isFinite(soundTempo) && soundTempo >= 35 && soundTempo <= 240) {
    bpm = Math.round(soundTempo);
  }

  const rawTimeBeats = Number(extractFirstTagText(cleanXml, "beats"));
  const rawTimeBeatType = Number(extractFirstTagText(cleanXml, "beat-type"));
  const timeBeats = Number.isFinite(rawTimeBeats) && rawTimeBeats >= 1 && rawTimeBeats <= 16 ? Math.round(rawTimeBeats) : 4;
  const timeBeatType = [2, 4, 8, 16].includes(rawTimeBeatType) ? rawTimeBeatType : 4;

  const firstPartMatch = cleanXml.match(/<part\b[^>]*>[\s\S]*?<\/part>/i);
  const scanScope = firstPartMatch ? firstPartMatch[0] : cleanXml;

  const measureMatches = scanScope.match(/<measure\b[^>]*>[\s\S]*?<\/measure>/gi);
  const blocks = measureMatches && measureMatches.length ? measureMatches : [scanScope];

  let divisions = 4;
  /** @type {Array<{ absQ: number, pcQ: number, centsDev: number, beats: number, risha: "↓" | "↑", label: string, accent: boolean }>} */
  const notes = [];
  /** @type {string[]} */
  const warnings = [];
  let truncated = false;
  let lastRisha = "↑";

  for (let mIdx = 0; mIdx < blocks.length; mIdx++) {
    const blk = blocks[mIdx];
    const divStr = extractFirstTagText(blk, "divisions");
    if (divStr) {
      const parsedDiv = Number(divStr);
      if (Number.isFinite(parsedDiv) && parsedDiv > 0) {
        divisions = parsedDiv;
      }
    }

    const noteBlocks = blk.match(/<note\b[^>]*>[\s\S]*?<\/note>/gi) || [];
    let isFirstInMeasure = true;
    for (const nb of noteBlocks) {
      if (/<rest\b/i.test(nb)) {
        isFirstInMeasure = false;
        continue;
      }
      if (/<chord\b/i.test(nb) || /<grace\b/i.test(nb)) {
        continue;
      }
      const pitchBlockMatch = nb.match(/<pitch\b[^>]*>[\s\S]*?<\/pitch>/i);
      if (!pitchBlockMatch) continue;

      if (notes.length >= MAX_IMPORTED_NOTES) {
        truncated = true;
        break;
      }

      const pitchBlock = pitchBlockMatch[0];
      const step = extractFirstTagText(pitchBlock, "step");
      const alterStr = extractFirstTagText(pitchBlock, "alter");
      const octStr = extractFirstTagText(pitchBlock, "octave");
      const durStr = extractFirstTagText(nb, "duration");

      const alter = alterStr !== "" ? Number(alterStr) : 0;
      const octave = octStr !== "" ? Number(octStr) : 3;
      const rawDur = durStr !== "" ? Number(durStr) : divisions;
      const beats = Number.isFinite(rawDur) && rawDur > 0
        ? Math.max(0.25, Math.min(4, Math.round((rawDur / divisions) * 4) / 4))
        : 1;

      const { absQ, pcQ, centsDev } = musicXmlPitchToAbsQ(step, alter, octave);

      /** @type {"↓" | "↑"} */
      let risha = "↓";
      if (/<up-bow\b/i.test(nb) || /<lyric[^>]*>[\s\S]*?↑[\s\S]*?<\/lyric>/i.test(nb)) {
        risha = "↑";
      } else if (/<down-bow\b/i.test(nb) || /<lyric[^>]*>[\s\S]*?↓[\s\S]*?<\/lyric>/i.test(nb)) {
        risha = "↓";
      } else if (beats <= 0.5) {
        risha = lastRisha === "↓" ? "↑" : "↓";
      } else {
        risha = "↓";
      }
      lastRisha = risha;

      const pcObj = Array.isArray(pitchClasses24) ? pitchClasses24[pcQ] : null;
      const label = pcObj?.flat || pcObj?.name || `${step}${alter === -0.5 ? "-" : alter === 0.5 ? "+" : alter === -1 ? "b" : alter === 1 ? "#" : ""}`;

      notes.push({
        absQ,
        pcQ,
        centsDev,
        beats,
        risha,
        label,
        accent: isFirstInMeasure
      });
      isFirstInMeasure = false;
    }
    if (truncated) break;
  }

  if (truncated) {
    warnings.push(`TRUNCATED_${MAX_IMPORTED_NOTES}`);
  }

  return {
    ok: notes.length > 0,
    title,
    bpm,
    timeBeats,
    timeBeatType,
    notes,
    warnings,
    error: notes.length > 0 ? null : "NO_NOTES_FOUND"
  };
}
