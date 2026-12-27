# Starter Prompt

For AI apps that can edit your spreadsheet, such as Gemini with Google Workspace connected.

1. Open [`voice-nutrition-tracker.xlsx`](../voice-nutrition-tracker.xlsx) in Google Sheets with **File > Import**, or build the tabs from [`docs/formulas.md`](../docs/formulas.md).
2. Replace `<YOUR_SHEET_URL>` below with your sheet's link, then paste the prompt into a new chat.
3. Tell it what you ate.

```text
Whenever I tell you what I ate, estimate the calories, protein, carbs, net carbs, fat, fiber, sugar and sodium for each item, using a label or the brand's numbers if I give them or you can look them up, and standard nutrition data if not. Add each item as a new row at the bottom of the Food Log tab of my Google Sheet (<YOUR_SHEET_URL>), matching its column headers. Use today's date and the time I say, set Meal to Breakfast, Lunch, Dinner or Snack, and say in Notes which numbers are estimates and any portion you assumed. Don't change the Daily Summary or Trends tabs. Check that the rows saved, then tell me my totals for the day. If you can't edit the sheet, say so and give me the rows to paste.
```

Keep your sheet's link private. The [full prompt](../README.md#copy-this-prompt-no-install) also handles setup, targets, trends and meal plans.
