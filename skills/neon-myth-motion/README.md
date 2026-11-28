# Neon Myth Motion — 2D high-speed neon motion-graphics skill

Turns Bible, Quran and Indian Purana stories into fast, glowing 2D motion-graphics reels.

| File | What it is |
|---|---|
| `SKILL.md` | The skill: sacred-content rules, neon style, motion grammar, structure, output format. Works for Claude Code / Agent Skills. |
| `prompts/gemini-gem-instructions.md` | Paste-ready instructions for a **Gemini Gem** (plus example prompts). |
| `engine/neon-engine.html` | Self-contained deterministic 2D neon renderer (canvas). Plays any storyboard JSON. |
| `engine/render-neon.js` | Renders a storyboard to frames with Playwright. |
| `storyboards/*.json` | Three complete 30 s examples: Exodus 14 (Bible), Al-Anbiya 21 (Quran), Samudra Manthan (Bhagavata Purana). |

## Preview
```
cd skills/neon-myth-motion
python3 -m http.server 8000
# open http://localhost:8000/engine/neon-engine.html?t=../storyboards/bible-red-sea.json
```

## Render to MP4
```
npm i playwright            # or use a global install
node engine/render-neon.js storyboards/bible-red-sea.json out/frames
ffmpeg -framerate 30 -i out/frames/f%05d.jpg -i music.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -shortest out/red-sea.mp4
```

## Use with Gemini
1. Open Gemini → **Gems** → **New Gem**.
2. Paste the block from `prompts/gemini-gem-instructions.md` into Instructions.
3. (Optional) Add `SKILL.md` and the storyboard JSONs as Knowledge.
4. Ask: *"Make a 30s neon reel of Hanuman's leap to Lanka."* It returns the script, shot list,
   engine JSON and per-shot Imagen/Veo prompts. Drop the JSON into the engine to render.
