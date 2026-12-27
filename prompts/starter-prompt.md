# Starter Prompt

For AI apps that can edit your spreadsheet, such as Gemini with Google Workspace connected.

1. Open [`voice-nutrition-tracker.xlsx`](../voice-nutrition-tracker.xlsx) in Google Sheets with **File > Import**, or build the tabs from [`docs/formulas.md`](../docs/formulas.md).
2. Replace `<YOUR_SHEET_URL>` below with your sheet's link, then paste the prompt into a new chat.
3. Say what you ate, or send a photo of it.

```text
Whenever I tell you what I ate or send a photo of it, estimate the calories, protein, carbs, net carbs, fat, saturated fat, fiber, sugar and sodium for each item, using a label or the brand's numbers if I give them or you can look them up, and standard nutrition data if not. Add each item as a new row at the bottom of the Food Log tab of my Google Sheet (<YOUR_SHEET_URL>), matching its column headers. Use today's date and the time I say, set Meal to Breakfast, Lunch, Dinner or Snack, and say in Notes which numbers are estimates and any portion you assumed. For a photo, name each food you see, estimate the amounts, tell me what you assumed, and ask when I ate it if I didn't say. Don't change anything else in the Daily Summary or Trends tabs. Check that the rows saved, then tell me my totals for the day and how close I am to my calorie, protein, fiber and saturated fat goals in the Daily Summary tab. If I ask you to change a goal, change only its number in the Target column of the Nutrient table there, and tell me the old and new numbers. If you can't edit the sheet, say so and give me the rows to paste.
```

Keep your sheet's link private. The [full prompt](../README.md#copy-this-prompt-no-install) also handles setup, working out targets from your stats and goals, trends and meal plans.
