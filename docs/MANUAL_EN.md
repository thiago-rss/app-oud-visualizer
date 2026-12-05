# App Oud Visualizer — Complete User Manual (v5.1.0)

## 1. Getting Started (Desktop, iPhone & PWA)

_Interface tour, Command Bar, mobile Tab Bar, and 100% offline PWA installation._

### Main Workspace Layout

Oud Visualizer opens by default in Free Mode (clickable 24-TET chromatic fingerboard) so you can audition notes immediately without clutter. As soon as you select a Maqam, Jins, Scale, Chord, or Study Lesson, the app automatically switches from Free Mode to Position clarity.

Above the fingerboard sits the Unified Command Bar organized into four panels: Tuning & Root (Qarar), Mode (Maqamat, Ajnas, Scales, Chords, and Cadences), Fingerboard & Guides, and Rhythm & Audio.

- Desktop: use the top Command Bar, the Clarity Toolbar above the neck, and the bottom Deck (Scale Guide, Modulation Radar, and Study Guide).
- Mobile (iPhone / Android): use the bottom 5-action Tab Bar (Play, Drone, Tuner, Tools, and Study) and swipe Bottom Sheets down to dismiss.
- Offline PWA Install: on iOS Safari tap Share -> Add to Home Screen; on Chrome/Edge click the install icon in the address bar.

## 2. Reading the 24-TET Oud Fingerboard

_3-tier visual hierarchy, quarter-tones, positions I/II/III, pivot markers, and colorblind shapes._

### Visual Hierarchy and Quarter-Tones

Every note marker on the fingerboard uses a 3-tier hierarchy: Tier 1 highlights the Root (Qarar) with a larger radius; Tier 2 emphasizes the dominant pivot (Ghammaz) and characteristic quarter-tones (such as E- or B-); Tier 3 renders supporting scale degrees with clean rings.

The four Clarity modes above the neck switch between Free (chromatic 24-TET), Position (active anatomical region with ghost reference notes), 1st Octave (0 to 12 quarter-tones), and Full Neck.

- Double-click (or Shift + click) any note marker to set it as the new Root (Qarar) and trace the anchored 1-octave path.
- Positions I (1st), II (2nd), and III (Body/Jawab) can be isolated or auditioned directly from the capsules above the neck.
- Colorblind Mode (Menu -> Colorblind Shapes): distinguishes Root (square), Pivot/Ghammaz (diamond), Quarter-Tone (star), and regular degrees (circle).
- 16 WCAG AA/AAA Aesthetic Themes (8 Dark + 8 Light) × 16 Artistic Forms: each theme pairs with its own sculptural silhouette in Auto mode or allows free override in Fingerboard & Guides.
- Fretless Expressiveness (Zahfa & Hazza) & 24-TET Oud-Tab: drag along any string for magnetic glissando (Zahfa), oscillate across the string for LFO physical vibrato (Hazza), and read synchronized 24-TET Oud-Tab below the staff.

## 3. Tuning, 6-Course Tuner & Line-In (DI) Mode

_5 classic tunings, custom tunings, global A4 pitch, ±4¢ strobe, and USB audio interface setup._

### Tuning with the Interactive Pegbox (Banjak)

Click any of the 6 pegs on the Oud pegbox to hear the open course via physical modeling synthesis, calibrated to the Global A4 reference (415 to 446 Hz, with presets at 415, 432, 440, and 442 Hz).

Beyond the 5 standard tunings (Arabic C-C, Syrian/Egyptian, Turkish/Bolahenk, Iraqi/Mounir Bashir, and F-F), you can save unlimited custom 6-course tunings in Tools -> Custom Tunings.

- 3 live listening modes (24-TET YIN): Maqam 24-TET (checks traditional cents_dev), Pure 24-TET (exact 50¢ steps), and 6-Course Tuner.
- ±4¢ Strobe and Bass Stabilizer: smooths low bass courses (< 115 Hz) while snapping instantly on melodic leaps.
- 10-Second Room Calibration: samples ambient noise and sets the Noise Gate automatically.
- Line-In (DI / USB) Mode: switch from Mic to Line (DI) when using a piezo pickup or audio interface to bypass browser voice processing, isolate channels (Auto, Ch 1, Ch 2), and monitor dBFS VU / CLIP.

## 4. Maqamat, Ajnas, Sayr & Modal Lab

_Ascending/descending forms, Sayr phrases, Modulation Radar, Diff comparator, Jins+Jins builder, and 53-TET._

### Exploring Modal Families and Intiqal

The catalog ships with 18 classic Maqamat, 9 foundational Ajnas, 15 global scales, 26 chords in 24-TET, and Qaflat cadences. In Maqam mode, toggle Ascending and Descending to inspect classical alterations (such as B- flattening to Bb in descending Rast).

The Modulation Radar tab in the bottom Deck maps traditional modulation routes (Intiqal) from the Ghammaz or pivot degrees, with audio previews before applying the modulation.

- Sayr Phrases: audition and read authentic melodic phrasing on the 24-TET staff across progressive phrase stages.
- Visual Comparator (Diff): inside Tools -> Modal Lab, overlay two Maqamat on the same root (e.g., Rast vs. Bayati or Kurd vs. Hijaz) to highlight exact note differences.
- Jins + Jins Builder: combine any lower Jins + pivot + upper Jins and save your custom Maqam locally or in a shareable URL.
- 53-TET & Scala (.scl) Tuning: switch between 24-TET Arabic, 53-TET Ottoman (Arel-Ezgi-Uzdilek commas), Just Intonation, or import custom .scl files.

## 5. Rhythms (Iqa'at), Drone, 4-Channel Mixer & Risha

_17 humanized rhythmic cycles, 4 acoustic schools (Damascus, Cairo, Istanbul, and Baghdad), Double Courses, Sympathetic Resonance, and Rash._

### Humanized Rhythm Engine and Acoustic Mixing

All 17 rhythmic cycles (Maqsum, Baladi, Saidi, Malfuf, Ayyub, Sama'i Thaqil 10/8, Jurjina 10/8, Aqsaq 9/8, Chiftetelli, Wahda, Baiao, Swing 4/4, Bossa Nova 4/4, and more) run on an audio-clock lookahead scheduler with subtle micro-timing and velocity humanization so grooves breathe without drifting.

The Rhythm & Audio panel houses the independent 4-channel Mixer — Oud, Drone, Rhythm, and Room — alongside Tap Tempo and Global A4. Inside Fingerboard & Guides, the Acoustic Timbre selector switches across 4 real schools: Damascus (Syrian), Cairo (Egyptian), Istanbul (Turkish), and Baghdad (Iraqi · Floating Bridge), complete with physical Double Courses, Sympathetic Open-String Resonance, and Rash tremolo.

- Risha Dynamics: physical modeling distinguishes downstrokes (Sadda ↓, fuller body) from upstrokes (Radda ↑, brighter and lighter).
- Count-in & Speed Trainer: enable pre-roll count-in on Dulab loops, Motifs, or Risha drills, and turn on automatic progressive BPM acceleration.
- Esc Key (Panic): immediately stops any active scale, chord, rhythm, drone, or practice exercise.

## 6. Studio Tools & Exports

_Classical & Jazz Repertoire, Taqsim Coach, Setlists/.oudpack, Melograph Replay, Hands-Free Pedal, and MusicXML import/export._

### Repertoire, Creation, and Acoustic Analysis

All advanced modules live inside Tools (on the stage toolbar or mobile Tab Bar), keeping the main stage uncluttered while providing full studio capabilities.

In the Melograph (Pitch Graph), clicking Record X-Ray automatically activates the microphone/DI if off, plotting your continuous cent curve and Taqsim heatmap.

- Classical & Jazz Repertoire: practice 10 Dulabs, 9 full classical pieces (Longa, Sama'i, and Bashraf with Khana 1–4 + Taslim), and 8 Jazz Standards with chord symbols, Risha ↓/↑ markings, and filters, or record your own motifs directly on the neck.
- Chord Dictionary & Builder: inspect 26 24-TET chords (including neutral triads and quartal voicings), build custom shapes, and match compatible Maqamat.
- Ear Trainer: identify thirds (b3 / 3- / 3), microtones, and Ajnas by clicking or by playing back on your real Oud via YIN.
- Taqsim Coach, Stage Setlists & .oudpack Bundles: improvise with the 4-act Arc Coach (Istihlal → Intiqal → Dhirwa → Qafla), manage gigs in Stage Setlists with Zen HUD, and share collections via .oudpack files.
- Professional Import & Export: 2x Retina PNG/SVG plates, 24-TET MIDI (.mid), 24-TET MusicXML import & export (.musicxml with ±0.5 <alter>), Melograph audio Replay (CSV/JSON), Hands-Free Pedal (Web MIDI / Bluetooth), and JSON Backup.

## 7. Study Guide, Teachers & Classroom Workflow

_72 lessons across 24 chapters in 6 languages, Active Coach, Tuning Lock, Teacher Assignment links, and Student PDF Report._

### Curriculum Track and Teacher <-> Student Flow

The Study Guide organizes 72 lessons and 72 theoretical dossiers in 6 languages (PT, EN, ES, FR, AR, and TR) across 24 chapters (Foundation through Master and World & Fusion). Each lesson features 3 sub-tabs: Lesson (dossier and one-click preset), Practice (Risha drills, 3-speed Call & Response, and live YIN Checkpoints), and My Progress (mastery stage, cent-accuracy evolution chart, notes, and backup).

Enable Physical Tuning Lock in the lesson header whenever you want to apply scales and rhythms from any chapter without overriding your real Oud's current tuning.

- Create Assignment (Teacher): in the Menu (⋯), bundle a lesson, scale, rhythm, target BPM, and weekly note into a single shareable link that configures the student's workspace automatically.
- Study Report (PDF): in My Progress, students export a clean printable report showing completed lessons, mastery stages, cent accuracy, and notes for lesson review.
- Spaced Review: the app surfaces lessons due for review based on elapsed time and recorded accuracy.

## 8. Keyboard Shortcuts & Troubleshooting

_Quick shortcuts, iOS/Bluetooth audio tips, mic permissions, PWA updates, and backup recovery._

### Essential Shortcuts and Quick Troubleshooting

The Command Palette (⌘K / Ctrl+K or /) lets you jump directly to any Maqam, Jins, Chord, Lesson, Glossary term, or Studio action without leaving the keyboard.

- Key shortcuts: ⌘K or / (Command Palette), ? (Shortcuts Guide), F (Immersive / Zen Stage), Esc (Panic — silence all audio and close modals), plus Hands-Free Pedal (Bluetooth PageDown/PageUp or Web MIDI).
- No sound on iPhone / iPad: check the hardware silent switch, tap Menu -> Re-arm Audio, and avoid switching Bluetooth routes mid-playback (the built-in watchdog auto-recovers when foregrounded).
- Microphone not picking up the Oud: verify browser mic permissions, run the 10s Room Calibration, and switch from Mic to Line (DI) when plugged into an audio interface.
- Stuck PWA cache: click Reload now when the update toast appears, or inspect Service Worker & local storage in Menu -> Studio Diagnostics.
- Protecting progress: download a Backup (.json) from Study Guide -> My Progress before clearing browser storage or switching devices.
