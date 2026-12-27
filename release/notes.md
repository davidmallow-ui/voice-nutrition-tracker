# v1.0.0: Say it or snap it, and get a nutrition log

**Copy this prompt into a new chat in ChatGPT, Claude, Gemini or another AI app, and send.** Use the copy button in the corner of the box. It asks four quick questions, then you can start logging. **Then say what you ate, or send a photo of it.**

```text
{{PROMPT}}
```

### What It Does

**Voice Nutrition Tracker** keeps your food log. Say "two eggs and toast at 7:30", or send a photo of your plate, and it works out calories, protein, net carbs and more, and adds the rows.

- **Fast to log:** talk or take a picture instead of scanning barcodes and tapping through menus.
- **Reads photos:** plates, packages and nutrition labels, if your AI app can view images. Amounts from a plate photo are rough estimates, so it lists what it saw for you to correct.
- **Tracks your goals:** set calories, protein and fiber, and see what's left today and how many recent days you hit each one.
- **Shows its sources:** each row says whether the numbers came from a label, a brand, a reference or an estimate.
- **Answers questions:** ask about trends, or which foods add the most sodium.
- **Plans meals:** ideas based on what you already eat and your own targets.
- **Works with any AI app:** it edits your spreadsheet if it can, makes you a file if it can't, or gives you rows to paste.
- **License:** MIT.

The spreadsheet formulas were tested in LibreOffice with made-up entries. This version of the prompt, including photo logging, hasn't been tried in every AI app, so check the first few entries. This isn't medical or dietary advice.

### What's in the Zip

- `voice-nutrition-tracker.xlsx`: a ready-made spreadsheet, for AI apps that can only chat
- `SKILL.md`: the same instructions as an installable skill
- `prompts/starter-prompt.md`: a short version, for AI apps that can edit your spreadsheet
- `docs/formulas.md`: headers and formulas, to build the sheet by hand
- `README.md` and `LICENSE`

Built with the help of AI.
