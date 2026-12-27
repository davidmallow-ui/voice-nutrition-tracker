# Formula Reference

The same formulas as the ready-made spreadsheet and the full prompt, for building the sheet by hand. Paste each block into cell A1 of its tab. They count every row in `Food Log`, however long it gets.

## Food Log

Headers only. Your entries go below.

```text
Date	Time	Meal	Food	Amount	Calories	Protein (g)	Carbs (g)	Net Carbs (g)	Fat (g)	Fiber (g)	Sugar (g)	Sodium (mg)	Notes
```

## Daily Summary

Shows one day. Change the date in B1 to see another. Format B1 as a date and E3:E10 as percentages.

```text
Date to show	=TODAY()
Nutrient	Target	Eaten	Left	Percent of target
Calories	2000	=SUMIFS('Food Log'!F:F,'Food Log'!A:A,$B$1)	=IF(N(B3)=0,"",B3-C3)	=IF(N(B3)=0,"",C3/B3)
Protein (g)	50	=SUMIFS('Food Log'!G:G,'Food Log'!A:A,$B$1)	=IF(N(B4)=0,"",B4-C4)	=IF(N(B4)=0,"",C4/B4)
Carbs (g)	275	=SUMIFS('Food Log'!H:H,'Food Log'!A:A,$B$1)	=IF(N(B5)=0,"",B5-C5)	=IF(N(B5)=0,"",C5/B5)
Net Carbs (g)		=SUMIFS('Food Log'!I:I,'Food Log'!A:A,$B$1)	=IF(N(B6)=0,"",B6-C6)	=IF(N(B6)=0,"",C6/B6)
Fat (g)	78	=SUMIFS('Food Log'!J:J,'Food Log'!A:A,$B$1)	=IF(N(B7)=0,"",B7-C7)	=IF(N(B7)=0,"",C7/B7)
Fiber (g)	28	=SUMIFS('Food Log'!K:K,'Food Log'!A:A,$B$1)	=IF(N(B8)=0,"",B8-C8)	=IF(N(B8)=0,"",C8/B8)
Sugar (g)		=SUMIFS('Food Log'!L:L,'Food Log'!A:A,$B$1)	=IF(N(B9)=0,"",B9-C9)	=IF(N(B9)=0,"",C9/B9)
Sodium (mg)	2300	=SUMIFS('Food Log'!M:M,'Food Log'!A:A,$B$1)	=IF(N(B10)=0,"",B10-C10)	=IF(N(B10)=0,"",C10/B10)

Meal	Calories	Protein (g)	Carbs (g)	Net Carbs (g)	Fat (g)	Fiber (g)	Sugar (g)	Sodium (mg)
Breakfast	=SUMIFS('Food Log'!F:F,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A13)	=SUMIFS('Food Log'!G:G,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A13)	=SUMIFS('Food Log'!H:H,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A13)	=SUMIFS('Food Log'!I:I,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A13)	=SUMIFS('Food Log'!J:J,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A13)	=SUMIFS('Food Log'!K:K,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A13)	=SUMIFS('Food Log'!L:L,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A13)	=SUMIFS('Food Log'!M:M,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A13)
Lunch	=SUMIFS('Food Log'!F:F,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A14)	=SUMIFS('Food Log'!G:G,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A14)	=SUMIFS('Food Log'!H:H,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A14)	=SUMIFS('Food Log'!I:I,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A14)	=SUMIFS('Food Log'!J:J,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A14)	=SUMIFS('Food Log'!K:K,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A14)	=SUMIFS('Food Log'!L:L,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A14)	=SUMIFS('Food Log'!M:M,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A14)
Dinner	=SUMIFS('Food Log'!F:F,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A15)	=SUMIFS('Food Log'!G:G,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A15)	=SUMIFS('Food Log'!H:H,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A15)	=SUMIFS('Food Log'!I:I,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A15)	=SUMIFS('Food Log'!J:J,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A15)	=SUMIFS('Food Log'!K:K,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A15)	=SUMIFS('Food Log'!L:L,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A15)	=SUMIFS('Food Log'!M:M,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A15)
Snack	=SUMIFS('Food Log'!F:F,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A16)	=SUMIFS('Food Log'!G:G,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A16)	=SUMIFS('Food Log'!H:H,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A16)	=SUMIFS('Food Log'!I:I,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A16)	=SUMIFS('Food Log'!J:J,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A16)	=SUMIFS('Food Log'!K:K,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A16)	=SUMIFS('Food Log'!L:L,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A16)	=SUMIFS('Food Log'!M:M,'Food Log'!$A:$A,$B$1,'Food Log'!$C:$C,$A16)
```

## Trends

Copy row 7 down to row 35. Format column A as dates.

```text
Average per logged day	Days logged	Calories	Protein (g)	Carbs (g)	Net Carbs (g)	Fat (g)	Fiber (g)	Sugar (g)	Sodium (mg)
Last 7 full days	=COUNTIF($B$6:$B$12,">0")	=IFERROR(AVERAGEIF($B$6:$B$12,">0",C$6:C$12),"")	=IFERROR(AVERAGEIF($B$6:$B$12,">0",D$6:D$12),"")	=IFERROR(AVERAGEIF($B$6:$B$12,">0",E$6:E$12),"")	=IFERROR(AVERAGEIF($B$6:$B$12,">0",F$6:F$12),"")	=IFERROR(AVERAGEIF($B$6:$B$12,">0",G$6:G$12),"")	=IFERROR(AVERAGEIF($B$6:$B$12,">0",H$6:H$12),"")	=IFERROR(AVERAGEIF($B$6:$B$12,">0",I$6:I$12),"")	=IFERROR(AVERAGEIF($B$6:$B$12,">0",J$6:J$12),"")
Last 30 full days	=COUNTIF($B$6:$B$35,">0")	=IFERROR(AVERAGEIF($B$6:$B$35,">0",C$6:C$35),"")	=IFERROR(AVERAGEIF($B$6:$B$35,">0",D$6:D$35),"")	=IFERROR(AVERAGEIF($B$6:$B$35,">0",E$6:E$35),"")	=IFERROR(AVERAGEIF($B$6:$B$35,">0",F$6:F$35),"")	=IFERROR(AVERAGEIF($B$6:$B$35,">0",G$6:G$35),"")	=IFERROR(AVERAGEIF($B$6:$B$35,">0",H$6:H$35),"")	=IFERROR(AVERAGEIF($B$6:$B$35,">0",I$6:I$35),"")	=IFERROR(AVERAGEIF($B$6:$B$35,">0",J$6:J$35),"")

Date	Entries	Calories	Protein (g)	Carbs (g)	Net Carbs (g)	Fat (g)	Fiber (g)	Sugar (g)	Sodium (mg)
=TODAY()-1	=COUNTIFS('Food Log'!$A:$A,$A6)	=SUMIFS('Food Log'!F:F,'Food Log'!$A:$A,$A6)	=SUMIFS('Food Log'!G:G,'Food Log'!$A:$A,$A6)	=SUMIFS('Food Log'!H:H,'Food Log'!$A:$A,$A6)	=SUMIFS('Food Log'!I:I,'Food Log'!$A:$A,$A6)	=SUMIFS('Food Log'!J:J,'Food Log'!$A:$A,$A6)	=SUMIFS('Food Log'!K:K,'Food Log'!$A:$A,$A6)	=SUMIFS('Food Log'!L:L,'Food Log'!$A:$A,$A6)	=SUMIFS('Food Log'!M:M,'Food Log'!$A:$A,$A6)
=A6-1	=COUNTIFS('Food Log'!$A:$A,$A7)	=SUMIFS('Food Log'!F:F,'Food Log'!$A:$A,$A7)	=SUMIFS('Food Log'!G:G,'Food Log'!$A:$A,$A7)	=SUMIFS('Food Log'!H:H,'Food Log'!$A:$A,$A7)	=SUMIFS('Food Log'!I:I,'Food Log'!$A:$A,$A7)	=SUMIFS('Food Log'!J:J,'Food Log'!$A:$A,$A7)	=SUMIFS('Food Log'!K:K,'Food Log'!$A:$A,$A7)	=SUMIFS('Food Log'!L:L,'Food Log'!$A:$A,$A7)	=SUMIFS('Food Log'!M:M,'Food Log'!$A:$A,$A7)
```
