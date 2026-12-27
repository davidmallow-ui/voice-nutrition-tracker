# v1.0.0: Say what you ate, get a nutrition log

**Copy this prompt into a new chat in ChatGPT, Claude, Gemini or another AI app, and send.** Use the copy button in the corner of the box. It asks four quick questions, then you can start logging. **Tap the microphone and just say what you ate.**

```text
{{PROMPT}}
```

### What It Does

**Voice Nutrition Tracker** keeps your food log. Say "two eggs and toast at 7:30" and it works out calories, protein, net carbs and more, and adds the rows.

- **Fast to log:** talk instead of scanning barcodes and tapping through menus.
- **Shows its sources:** each row says whether the numbers came from a label, a brand, a reference or an estimate.
- **Answers questions:** ask about trends, or which foods add the most sodium.
- **Plans meals:** ideas based on what you already eat and your own targets.
- **Works with any AI app:** it edits your spreadsheet if it can, makes you a file if it can't, or gives you rows to paste.
- **License:** MIT.

The spreadsheet formulas were tested in LibreOffice with made-up entries. This version of the prompt hasn't been tried in every AI app, so check the first few entries. This isn't medical or dietary advice.

### What's in the Zip

- `voice-nutrition-tracker.xlsx`: a ready-made spreadsheet, for AI apps that can only chat
- `SKILL.md`: the same instructions as an installable skill
- `prompts/starter-prompt.md`: a short version, for AI apps that can edit your spreadsheet
- `docs/formulas.md`: headers and formulas, to build the sheet by hand
- `README.md` and `LICENSE`

Built with the help of AI.
