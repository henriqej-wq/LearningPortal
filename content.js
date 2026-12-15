/* Chapters, lessons and question types. This is the file that changes when new topics are added.
   Math: ratios (12.10 class notes), enVision Topics 1 to 5 (family overview pages), measurement (STAAR reference sheet).
   Science: 6.8A potential and kinetic energy, forms of energy; 6.8B energy in systems (teacher review sets and answer keys).
   English Language Arts: semester 1 review (topics from the Canvas modules).
   Social Studies: Fall Final study guide. */
window.CONTENT = {
 "name": "Learning Portal OH",
 "week": "6th grade",
 "parentName": "Dad",
 "missions": [
  {
   "key": "ratio1",
   "subject": "Math",
   "icon": ":",
   "title": "Equivalent ratios and tables",
   "blurb": "From your 12.10 notes.",
   "learn": [
    {
     "h": "Ratios are multiplicative",
     "p": [
      "To find an equivalent ratio, multiply or divide both parts by the same number.",
      "You must use multiplication or division only. Adding the same number to both parts does not work."
     ],
     "viz": {
      "type": "grid",
      "head": [
       "Hits",
       "3",
       "6",
       "9",
       "12"
      ],
      "rows": [
       [
        "At bats",
        "8",
        "16",
        "24",
        "32"
       ]
      ]
     },
     "ex": "Dustin: 3 hits for every 8 at bats.\n× 2 gives 6 and 16. × 3 gives 9 and 24.",
     "check": {
      "q": "To find equivalent ratios you must use...",
      "options": [
       "Multiplication or division only",
       "Addition or subtraction"
      ],
      "answer": "Multiplication or division only"
     }
    },
    {
     "h": "A proportion",
     "p": [
      "A proportion is a comparison showing two equivalent ratios.",
      "Find what one part was multiplied by. Do the same to the other part."
     ],
     "ex": "Guppies to mollies is 4 to 5. With 15 mollies:\n5 × 3 = 15, so 4 × 3 = 12 guppies.",
     "check": {
      "q": "5 plates of fajitas for every 3 enchiladas. With 45 fajitas, how many enchiladas?",
      "options": [
       "27",
       "43",
       "135"
      ],
      "answer": "27"
     }
    },
    {
     "h": "Simplest form",
     "p": [
      "To simplify a ratio, divide both parts by the same number until you cannot divide any more."
     ],
     "ex": "12 parts red for every 8 parts white.\n12 ÷ 4 = 3 and 8 ÷ 4 = 2. Simplest form: 3 red to 2 white.",
     "check": {
      "q": "Volleyball 40 to total 140. In simplest form that is...",
      "options": [
       "2:7",
       "4:14",
       "7:2"
      ],
      "answer": "2:7"
     }
    }
   ],
   "gens": [
    "ratioScale",
    "ratioTable",
    "ratioSimplify",
    "ratioEquiv",
    "ratioMethod"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Ratio",
      "b": "A comparison of two amounts. Example: 3 hits for every 8 at bats."
     },
     {
      "f": "Equivalent ratios",
      "b": "Ratios that show the same comparison. 3:8 and 6:16 are equivalent."
     },
     {
      "f": "How do you make an equivalent ratio?",
      "b": "Multiply or divide both parts by the same number."
     },
     {
      "f": "Can you add the same number to both parts?",
      "b": "No. Ratios are multiplicative. Use multiplication or division only."
     },
     {
      "f": "Proportion",
      "b": "A comparison showing two equivalent ratios."
     },
     {
      "f": "Simplest form",
      "b": "Divide both parts until you cannot divide any more. 12:8 becomes 3:2."
     }
    ],
    "sort": {
     "a": "Equivalent to 2:3",
     "b": "Not equivalent",
     "items": [
      [
       "4:6",
       "a"
      ],
      [
       "3:4",
       "b"
      ],
      [
       "6:9",
       "a"
      ],
      [
       "4:5",
       "b"
      ],
      [
       "10:15",
       "a"
      ],
      [
       "5:6",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "A restaurant sold 5 plates of fajitas for every 3 plates of enchiladas. They sold 45 plates of fajitas. How many plates of enchiladas?",
     "s": [
      "Write the ratio: 5 fajitas to 3 enchiladas.",
      "Ask: 5 times what makes 45? 5 × 9 = 45.",
      "Do the same to the other part: 3 × 9 = 27.",
      "Answer: 27 plates of enchiladas."
     ]
    }
   },
   "teach": "Explain how to find an equivalent ratio. Why can you not just add the same number to both parts?",
   "unit": "Ratios · 12.10 class notes"
  },
  {
   "key": "ratio2",
   "subject": "Math",
   "icon": "vs",
   "title": "Comparing ratios",
   "blurb": "From your 12.10 notes and homework.",
   "learn": [
    {
     "h": "Make one part match",
     "p": [
      "Scott's mix: 2 cups almonds to 3 cups raisins. Ariel's mix: 3 cups almonds to 5 cups sunflower seeds.",
      "Both use 6 cups of almonds. Scale each ratio until the almonds are 6.",
      "Then add the parts to get the total."
     ],
     "ex": "Scott: × 3 gives 6 and 9. Total 15 cups.\nAriel: × 2 gives 6 and 10. Total 16 cups.\nAriel makes the larger batch.",
     "check": {
      "q": "Scott uses 6 cups of almonds. How many cups of raisins does he need?",
      "options": [
       "9",
       "7",
       "18"
      ],
      "answer": "9"
     }
    },
    {
     "h": "Who has the better ratio?",
     "p": [
      "Dustin had 3 hits for every 8 at bats. Adrian had 4 hits for every 10 at bats.",
      "Extend both tables until the at bats are the same number. Then compare the hits."
     ],
     "viz": {
      "type": "grid",
      "head": [
       "",
       "Hits",
       "At bats"
      ],
      "rows": [
       [
        "Dustin",
        "15",
        "40"
       ],
       [
        "Adrian",
        "16",
        "40"
       ]
      ]
     },
     "ex": "At 40 at bats, Dustin has 15 hits and Adrian has 16.\nAdrian has the better ratio.",
     "check": {
      "q": "At 40 at bats, who has more hits?",
      "options": [
       "Adrian, with 16",
       "Dustin, with 15"
      ],
      "answer": "Adrian, with 16"
     }
    },
    {
     "h": "Which tank has more fish?",
     "p": [
      "Tank 1: guppies to mollies is 4 to 5. Tank 2: angelfish to mollies is 2 to 3.",
      "Each tank has 15 mollies. Scale each ratio to 15 mollies, then add."
     ],
     "ex": "Tank 1: × 3 gives 12 guppies and 15 mollies. Total 27.\nTank 2: × 5 gives 10 angelfish and 15 mollies. Total 25.\nTank 1 has more fish.",
     "check": {
      "q": "Tank 2 is 2 angelfish to 3 mollies. With 15 mollies, how many angelfish?",
      "options": [
       "10",
       "14",
       "30"
      ],
      "answer": "10"
     }
    }
   ],
   "gens": [
    "ratioCompare",
    "ratioTotal",
    "ratioMatch",
    "ratioRate",
    "ratioCost"
   ],
   "refresh": {
    "cards": [
     {
      "f": "How do you compare two ratios?",
      "b": "Make one part match. Then compare the other part."
     },
     {
      "f": "Scott: 2 cups almonds to 3 cups raisins. He uses 6 cups of almonds.",
      "b": "× 3 gives 6 almonds and 9 raisins. 15 cups total."
     },
     {
      "f": "Ariel: 3 cups almonds to 5 cups sunflower seeds. She uses 6 cups of almonds.",
      "b": "× 2 gives 6 almonds and 10 seeds. 16 cups total. Ariel's batch is larger."
     },
     {
      "f": "Dustin 3 hits per 8 at bats. Adrian 4 hits per 10 at bats. Who is better?",
      "b": "At 40 at bats: Dustin 15 hits, Adrian 16 hits. Adrian."
     },
     {
      "f": "How do you find the total of a mix?",
      "b": "Scale the ratio first. Then add the two parts."
     },
     {
      "f": "25 people every 30 minutes. How many per hour?",
      "b": "An hour is 60 minutes. 30 × 2 = 60, so 25 × 2 = 50 people."
     }
    ],
    "sort": {
     "a": "Scott's mix, 2:3",
     "b": "Ariel's mix, 3:5",
     "items": [
      [
       "4:6",
       "a"
      ],
      [
       "6:10",
       "b"
      ],
      [
       "6:9",
       "a"
      ],
      [
       "9:15",
       "b"
      ],
      [
       "8:12",
       "a"
      ],
      [
       "12:20",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Dustin had 3 hits for every 8 at bats. Adrian had 4 hits for every 10 at bats. Who has the better ratio?",
     "s": [
      "Pick a number of at bats both tables reach: 40.",
      "Dustin: 8 × 5 = 40, so 3 × 5 = 15 hits.",
      "Adrian: 10 × 4 = 40, so 4 × 4 = 16 hits.",
      "16 is more than 15. Adrian has the better ratio."
     ]
    }
   },
   "teach": "Dustin had 3 hits for every 8 at bats. Adrian had 4 hits for every 10 at bats. Explain how you can tell who has the better ratio.",
   "unit": "Ratios · 12.10 class notes"
  },
  {
   "key": "t1_dec",
   "subject": "Math",
   "unit": "Topic 1 · Decimals and fractions",
   "icon": "0.1",
   "title": "Add, subtract and multiply decimals",
   "blurb": "Topic 1, Lessons 1-1 and 1-2.",
   "learn": [
    {
     "h": "Line up the decimal points",
     "p": [
      "To add or subtract decimals, write the numbers one under the other with the decimal points in a line.",
      "If a place is empty, fill it with a 0. Then add or subtract like whole numbers."
     ],
     "ex": "4.35 + 2.7\n  4.35\n+ 2.70\n  7.05",
     "check": {
      "q": "To add 4.35 + 2.7, what do you line up?",
      "options": [
       "The decimal points",
       "The last digits",
       "The first digits"
      ],
      "answer": "The decimal points"
     }
    },
    {
     "h": "Multiply, then count the places",
     "p": [
      "To multiply decimals, forget the decimal point at first and multiply like whole numbers.",
      "Then count the decimal places in the question. The answer gets the same number of places."
     ],
     "ex": "3.4 × 0.6\n34 × 6 = 204\nOne place + one place = two places: 2.04",
     "check": {
      "q": "3.4 × 0.6: how many decimal places does the answer have?",
      "options": [
       "2",
       "1",
       "0"
      ],
      "answer": "2"
     }
    },
    {
     "h": "Estimate to check",
     "p": [
      "Round each number to the nearest whole number and do the easy math.",
      "If your real answer is far from the estimate, the decimal point is probably in the wrong spot."
     ],
     "ex": "6.8 × 4.1 is about 7 × 4 = 28.\nSo 27.88 makes sense. 278.8 does not.",
     "check": {
      "q": "Which is the best estimate for 5.9 × 3.1?",
      "options": [
       "18",
       "15",
       "180"
      ],
      "answer": "18"
     }
    }
   ],
   "gens": [
    "decAdd",
    "decSub",
    "decMul",
    "decEst",
    "decWord"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Adding decimals",
      "b": "Line up the decimal points. Fill empty places with 0. Then add."
     },
     {
      "f": "Subtracting decimals",
      "b": "Line up the decimal points. Fill empty places with 0. Then subtract."
     },
     {
      "f": "Multiplying decimals",
      "b": "Multiply like whole numbers. Then count the decimal places in the question and give the answer that many."
     },
     {
      "f": "0.3 × 0.2",
      "b": "3 × 2 = 6. Two decimal places: 0.06."
     },
     {
      "f": "Why estimate?",
      "b": "To check the decimal point is in a sensible spot."
     },
     {
      "f": "Estimate 7.9 + 2.2",
      "b": "About 8 + 2 = 10."
     }
    ],
    "sort": {
     "a": "Line up the decimal points",
     "b": "Count the decimal places",
     "items": [
      [
       "3.5 + 1.25",
       "a"
      ],
      [
       "0.4 × 0.7",
       "b"
      ],
      [
       "9.1 − 2.63",
       "a"
      ],
      [
       "2.5 × 3",
       "b"
      ],
      [
       "6 + 0.75",
       "a"
      ],
      [
       "1.2 × 1.2",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Apples cost $1.40 a pound. How much do 3 pounds cost?",
     "s": [
      "It is the same price for each pound, so multiply: 1.40 × 3.",
      "Multiply without the decimal point: 14 × 3 = 42.",
      "1.4 has one decimal place, so the answer has one: 4.2.",
      "Answer: $4.20. Check: about 1 × 3 = 3, so $4.20 is sensible."
     ]
    }
   },
   "teach": "Explain how you know where the decimal point goes when you multiply 2.5 × 0.3."
  },
  {
   "key": "t1_div",
   "subject": "Math",
   "unit": "Topic 1 · Decimals and fractions",
   "icon": "÷",
   "title": "Divide whole numbers and decimals",
   "blurb": "Topic 1, Lesson 1-3.",
   "learn": [
    {
     "h": "Division is how many groups",
     "p": [
      "864 ÷ 24 asks: how many groups of 24 fit into 864?",
      "Work one place at a time. You can always check by multiplying the answer by the divisor."
     ],
     "ex": "864 ÷ 24 = 36\nCheck: 36 × 24 = 864",
     "check": {
      "q": "How do you check a division answer?",
      "options": [
       "Multiply the answer by the divisor",
       "Add the two numbers",
       "Divide again by 10"
      ],
      "answer": "Multiply the answer by the divisor"
     }
    },
    {
     "h": "Decimal ÷ whole number",
     "p": [
      "Divide the same way as with whole numbers.",
      "Put the decimal point in the answer straight above the decimal point in the number you are dividing."
     ],
     "ex": "7.2 ÷ 3\n72 ÷ 3 = 24, so 7.2 ÷ 3 = 2.4",
     "check": {
      "q": "7.2 ÷ 3 = ?",
      "options": [
       "2.4",
       "24",
       "0.24"
      ],
      "answer": "2.4"
     }
    },
    {
     "h": "Dividing by a decimal",
     "p": [
      "Make the divisor a whole number first. Move its decimal point to the right.",
      "Move the decimal point in the other number the same number of places. The answer stays the same."
     ],
     "ex": "4.8 ÷ 0.6\nMove one place in both: 48 ÷ 6 = 8",
     "check": {
      "q": "To work out 4.8 ÷ 0.6 you can rewrite it as...",
      "options": [
       "48 ÷ 6",
       "4.8 ÷ 6",
       "48 ÷ 0.6"
      ],
      "answer": "48 ÷ 6"
     }
    }
   ],
   "gens": [
    "divWhole",
    "divDec",
    "divDecW",
    "divMove",
    "divWord"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Dividend",
      "b": "The number being divided. In 48 ÷ 6, it is 48."
     },
     {
      "f": "Divisor",
      "b": "The number you divide by. In 48 ÷ 6, it is 6."
     },
     {
      "f": "Quotient",
      "b": "The answer to a division. In 48 ÷ 6, it is 8."
     },
     {
      "f": "Decimal ÷ whole number",
      "b": "Divide as usual. The decimal point goes straight above."
     },
     {
      "f": "Dividing by a decimal",
      "b": "Move the decimal point in both numbers until the divisor is a whole number."
     },
     {
      "f": "3.5 ÷ 0.5",
      "b": "35 ÷ 5 = 7."
     }
    ],
    "sort": {
     "a": "Answer is 8",
     "b": "Answer is not 8",
     "items": [
      [
       "4.8 ÷ 0.6",
       "a"
      ],
      [
       "48 ÷ 6",
       "a"
      ],
      [
       "4.8 ÷ 6",
       "b"
      ],
      [
       "0.48 ÷ 0.06",
       "a"
      ],
      [
       "48 ÷ 0.6",
       "b"
      ],
      [
       "480 ÷ 6",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "A 7.5 pound bag of trail mix is split into 0.5 pound servings. How many servings?",
     "s": [
      "Divide the total by the size of one serving: 7.5 ÷ 0.5.",
      "Make the divisor a whole number. Move the decimal point one place in both: 75 ÷ 5.",
      "75 ÷ 5 = 15.",
      "Answer: 15 servings. Check: 15 × 0.5 = 7.5."
     ]
    }
   },
   "teach": "Explain why 4.8 ÷ 0.6 has the same answer as 48 ÷ 6."
  },
  {
   "key": "t1_fmul",
   "subject": "Math",
   "unit": "Topic 1 · Decimals and fractions",
   "icon": "⅔",
   "title": "Multiply fractions and mixed numbers",
   "blurb": "Topic 1, Lesson 1-5.",
   "learn": [
    {
     "h": "Top times top, bottom times bottom",
     "p": [
      "To multiply fractions, multiply the top numbers (numerators). Then multiply the bottom numbers (denominators).",
      "Simplify the answer if you can."
     ],
     "ex": "2/3 × 3/4\nTops: 2 × 3 = 6. Bottoms: 3 × 4 = 12.\n6/12 = 1/2",
     "check": {
      "q": "1/2 × 3/5 = ?",
      "options": [
       "3/10",
       "4/7",
       "3/5"
      ],
      "answer": "3/10"
     }
    },
    {
     "h": "A fraction of a whole number",
     "p": [
      "Write the whole number over 1. Then multiply the same way.",
      "A shortcut: divide by the bottom number, then multiply by the top number."
     ],
     "ex": "12 × 2/3\n12 ÷ 3 = 4, and 4 × 2 = 8",
     "check": {
      "q": "10 × 1/2 = ?",
      "options": [
       "5",
       "20",
       "10"
      ],
      "answer": "5"
     }
    },
    {
     "h": "Mixed numbers: change them first",
     "p": [
      "A mixed number has a whole part and a fraction part, like 2 1/2.",
      "Before you multiply, change it to a fraction: whole number times the bottom number, plus the top number."
     ],
     "ex": "2 1/2 = 5/2  (2 × 2 + 1 = 5)\n2 1/2 × 4 = 5/2 × 4 = 20/2 = 10",
     "check": {
      "q": "Write 1 3/4 as a fraction.",
      "options": [
       "7/4",
       "4/4",
       "13/4"
      ],
      "answer": "7/4"
     }
    }
   ],
   "gens": [
    "fracMul",
    "fracMulWhole",
    "mixedToImp",
    "mixedMul"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Numerator",
      "b": "The top number of a fraction."
     },
     {
      "f": "Denominator",
      "b": "The bottom number of a fraction."
     },
     {
      "f": "How do you multiply fractions?",
      "b": "Top times top. Bottom times bottom. Then simplify."
     },
     {
      "f": "Mixed number",
      "b": "A whole number and a fraction together, like 2 1/2."
     },
     {
      "f": "2 1/2 as a fraction",
      "b": "2 × 2 + 1 = 5, so 5/2."
     },
     {
      "f": "1/2 × 1/2",
      "b": "1/4. Half of a half is a quarter."
     }
    ],
    "sort": {
     "a": "Equals 1/2",
     "b": "Does not equal 1/2",
     "items": [
      [
       "2/3 × 3/4",
       "a"
      ],
      [
       "1/2 × 1/2",
       "b"
      ],
      [
       "1 × 1/2",
       "a"
      ],
      [
       "1/4 × 2",
       "a"
      ],
      [
       "1/3 × 1/2",
       "b"
      ],
      [
       "3/4 × 1/3",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "A recipe uses 2 1/2 cups of flour. How much flour for 4 batches?",
     "s": [
      "Multiply: 2 1/2 × 4.",
      "Change the mixed number to a fraction: 2 × 2 + 1 = 5, so 5/2.",
      "5/2 × 4 = 20/2.",
      "20 ÷ 2 = 10. Answer: 10 cups."
     ]
    }
   },
   "teach": "Explain how to multiply 2 1/2 × 4. Why do you change the mixed number first?"
  },
  {
   "key": "t1_fdiv",
   "subject": "Math",
   "unit": "Topic 1 · Decimals and fractions",
   "icon": "½",
   "title": "Divide fractions and mixed numbers",
   "blurb": "Topic 1, Lessons 1-6, 1-7 and 1-8.",
   "learn": [
    {
     "h": "Reciprocals",
     "p": [
      "To find a reciprocal, flip the fraction. The top and bottom swap places.",
      "A number times its reciprocal is always 1."
     ],
     "ex": "The reciprocal of 2/3 is 3/2.\nThe reciprocal of 4 (which is 4/1) is 1/4.",
     "check": {
      "q": "What is the reciprocal of 3/5?",
      "options": [
       "5/3",
       "3/5",
       "1/5"
      ],
      "answer": "5/3"
     }
    },
    {
     "h": "Keep, change, flip",
     "p": [
      "Dividing by a fraction is the same as multiplying by its reciprocal.",
      "Keep the first number. Change ÷ to ×. Flip the second fraction."
     ],
     "ex": "3 ÷ 1/4 = 3 × 4 = 12\n(There are 4 quarters in each whole, so 12 quarters in 3.)\n2/3 ÷ 1/2 = 2/3 × 2/1 = 4/3 = 1 1/3",
     "check": {
      "q": "6 ÷ 1/2 = ?",
      "options": [
       "12",
       "3",
       "6 1/2"
      ],
      "answer": "12"
     }
    },
    {
     "h": "Mixed numbers: change them first",
     "p": [
      "Write every mixed number as a fraction before you divide.",
      "Then keep, change, flip."
     ],
     "ex": "7 1/2 ÷ 2 1/2\n15/2 ÷ 5/2 = 15/2 × 2/5 = 30/10 = 3",
     "check": {
      "q": "What is the first step for 7 1/2 ÷ 2 1/2?",
      "options": [
       "Write both as fractions",
       "Flip the first number",
       "Divide the whole numbers only"
      ],
      "answer": "Write both as fractions"
     }
    }
   ],
   "gens": [
    "recip",
    "fracDivWhole",
    "fracDivRule",
    "fracDiv",
    "mixedDiv"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Reciprocal",
      "b": "The fraction flipped. The reciprocal of 2/3 is 3/2."
     },
     {
      "f": "A number times its reciprocal",
      "b": "Always 1."
     },
     {
      "f": "How do you divide by a fraction?",
      "b": "Multiply by its reciprocal. Keep, change, flip."
     },
     {
      "f": "Which fraction flips?",
      "b": "Only the second one, the one you divide by."
     },
     {
      "f": "5 ÷ 1/3",
      "b": "5 × 3 = 15."
     },
     {
      "f": "Dividing mixed numbers",
      "b": "Change them to fractions first. Then keep, change, flip."
     }
    ],
    "sort": {
     "a": "Correct reciprocal",
     "b": "Not the reciprocal",
     "items": [
      [
       "2/3 and 3/2",
       "a"
      ],
      [
       "5 and 1/5",
       "a"
      ],
      [
       "3/4 and 3/4",
       "b"
      ],
      [
       "1/2 and 2",
       "a"
      ],
      [
       "4/5 and 4/5",
       "b"
      ],
      [
       "2/7 and 2",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "You have 3 pizzas. Each person gets 1/4 of a pizza. How many people can you feed?",
     "s": [
      "Divide: 3 ÷ 1/4.",
      "Keep 3. Change ÷ to ×. Flip 1/4 to get 4.",
      "3 × 4 = 12.",
      "Answer: 12 people. It makes sense: 4 slices in each pizza, 3 pizzas."
     ]
    }
   },
   "teach": "Explain why 3 ÷ 1/4 is 12. You can use the pizza example."
  },
  {
   "key": "t2_int",
   "subject": "Math",
   "unit": "Topic 2 · Integers and the coordinate plane",
   "icon": "±",
   "title": "Integers and number sets",
   "blurb": "Topic 2, Lessons 2-1 and 2-2.",
   "learn": [
    {
     "h": "Three sets of numbers",
     "p": [
      "Whole numbers are 0, 1, 2, 3 and so on.",
      "Integers are the whole numbers and their opposites: ...-2, -1, 0, 1, 2...",
      "Rational numbers are any numbers you can write as a fraction. That includes every integer, fraction and decimal you have met so far."
     ],
     "ex": "7 is a whole number, an integer and a rational number.\n-7 is an integer and a rational number.\n0.5 is a rational number only.",
     "check": {
      "q": "Is -4 a whole number?",
      "options": [
       "No, whole numbers are never negative",
       "Yes"
      ],
      "answer": "No, whole numbers are never negative"
     }
    },
    {
     "h": "Opposites",
     "p": [
      "Opposites are the same distance from 0, on different sides.",
      "The opposite of 5 is -5. The opposite of -5 is 5. The opposite of 0 is 0."
     ],
     "viz": {
      "type": "nline",
      "lo": -6,
      "hi": 6,
      "pts": [
       [
        -5,
        "-5"
       ],
       [
        5,
        "5"
       ]
      ]
     },
     "ex": "-5 and 5 are both 5 steps from 0.",
     "check": {
      "q": "What is the opposite of -9?",
      "options": [
       "9",
       "-9",
       "0"
      ],
      "answer": "9"
     }
    },
    {
     "h": "Comparing integers",
     "p": [
      "On a number line, numbers get bigger as you go right.",
      "So any negative number is less than any positive number. And -8 is less than -2, because -8 is farther left."
     ],
     "viz": {
      "type": "nline",
      "lo": -9,
      "hi": 3,
      "pts": [
       [
        -8,
        "-8"
       ],
       [
        -2,
        "-2"
       ]
      ]
     },
     "ex": "-8 < -2. Think of temperature: -8° is colder than -2°.",
     "check": {
      "q": "Which is greater: -8 or -2?",
      "options": [
       "-2",
       "-8"
      ],
      "answer": "-2"
     }
    }
   ],
   "gens": [
    "intClassify",
    "intOpp",
    "intCompare",
    "intOrder",
    "intReal"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Whole numbers",
      "b": "0, 1, 2, 3 and so on. No negatives, no fractions."
     },
     {
      "f": "Integers",
      "b": "Whole numbers and their opposites: ...-2, -1, 0, 1, 2..."
     },
     {
      "f": "Rational numbers",
      "b": "Any number you can write as a fraction. Includes integers, fractions and decimals."
     },
     {
      "f": "Opposites",
      "b": "Same distance from 0, on different sides. 5 and -5."
     },
     {
      "f": "Which is greater: -8 or -2?",
      "b": "-2. It is farther right on the number line."
     },
     {
      "f": "What does 0 mean for sea level?",
      "b": "Exactly at sea level. Above is positive, below is negative."
     }
    ],
    "sort": {
     "a": "Integer",
     "b": "Not an integer",
     "items": [
      [
       "-12",
       "a"
      ],
      [
       "0.5",
       "b"
      ],
      [
       "0",
       "a"
      ],
      [
       "3/4",
       "b"
      ],
      [
       "45",
       "a"
      ],
      [
       "-2.5",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Put -3, 4, -7 and 0 in order from least to greatest.",
     "s": [
      "Picture a number line. Farthest left is the least.",
      "The negatives come first. -7 is farther left than -3.",
      "Then 0, then the positive number 4.",
      "Answer: -7, -3, 0, 4."
     ]
    }
   },
   "teach": "Explain why -8 is less than -2, even though 8 is more than 2."
  },
  {
   "key": "t2_abs",
   "subject": "Math",
   "unit": "Topic 2 · Integers and the coordinate plane",
   "icon": "|x|",
   "title": "Absolute value and rational numbers",
   "blurb": "Topic 2, Lessons 2-3 and 2-4.",
   "learn": [
    {
     "h": "Fractions and decimals live on the line too",
     "p": [
      "Every rational number has its own spot on the number line.",
      "-1.5 is halfway between -1 and -2. The number to the right is always the greater one."
     ],
     "viz": {
      "type": "nline",
      "lo": -3,
      "hi": 3,
      "pts": [
       [
        -1.5,
        "-1.5"
       ],
       [
        0.5,
        "0.5"
       ]
      ]
     },
     "ex": "-1.5 < 0.5, because -1.5 is to the left.",
     "check": {
      "q": "Which is greater: -1.5 or -0.5?",
      "options": [
       "-0.5",
       "-1.5"
      ],
      "answer": "-0.5"
     }
    },
    {
     "h": "Absolute value is distance from 0",
     "p": [
      "The absolute value of a number is how far it is from 0.",
      "It is written with two bars: |-6| = 6. Distance is never negative."
     ],
     "viz": {
      "type": "nline",
      "lo": -7,
      "hi": 7,
      "pts": [
       [
        -6,
        "-6"
       ],
       [
        6,
        "6"
       ]
      ]
     },
     "ex": "|-6| = 6 and |6| = 6. Both are 6 steps from 0.",
     "check": {
      "q": "|-12| = ?",
      "options": [
       "12",
       "-12",
       "0"
      ],
      "answer": "12"
     }
    },
    {
     "h": "Bigger debt, smaller number",
     "p": [
      "Absolute value tells you the size of something. The sign tells you the direction.",
      "A balance of -$50 is a smaller number than -$20, but it is a bigger debt, because |-50| is greater than |-20|."
     ],
     "ex": "-50 < -20, but |-50| > |-20|.",
     "check": {
      "q": "Which is the bigger debt?",
      "options": [
       "A balance of -$50",
       "A balance of -$20"
      ],
      "answer": "A balance of -$50"
     }
    }
   ],
   "gens": [
    "absVal",
    "absCompare",
    "absReal",
    "ratCompare"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Absolute value",
      "b": "A number's distance from 0. Never negative."
     },
     {
      "f": "|-9|",
      "b": "9."
     },
     {
      "f": "|9|",
      "b": "9."
     },
     {
      "f": "Which is greater: -1/2 or -3/4?",
      "b": "-1/2. It is closer to 0, so it is farther right."
     },
     {
      "f": "Balance of -$40",
      "b": "A debt of $40. The absolute value gives the size."
     },
     {
      "f": "Order versus size",
      "b": "-50 is less than -20, but its absolute value is greater."
     }
    ],
    "sort": {
     "a": "Equals 7",
     "b": "Does not equal 7",
     "items": [
      [
       "|-7|",
       "a"
      ],
      [
       "|7|",
       "a"
      ],
      [
       "-7",
       "b"
      ],
      [
       "|-70|",
       "b"
      ],
      [
       "the opposite of -7",
       "a"
      ],
      [
       "-|7|",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "A fish is at -15 feet and a bird is at 10 feet. Which is farther from sea level?",
     "s": [
      "Sea level is 0. Distance from 0 is absolute value.",
      "|-15| = 15 and |10| = 10.",
      "15 is greater than 10.",
      "Answer: the fish is farther from sea level."
     ]
    }
   },
   "teach": "Explain what absolute value means. Why is |-6| the same as |6|?"
  },
  {
   "key": "t2_coord",
   "subject": "Math",
   "unit": "Topic 2 · Integers and the coordinate plane",
   "icon": "x,y",
   "title": "The coordinate plane",
   "blurb": "Topic 2, Lesson 2-6.",
   "learn": [
    {
     "h": "Two number lines make a plane",
     "p": [
      "The x-axis is the horizontal number line. The y-axis is the vertical one.",
      "They cross at the origin, the point (0, 0).",
      "The axes cut the plane into four quadrants, numbered I to IV starting at the top right and going around to the left."
     ],
     "viz": {
      "type": "plane",
      "quads": true
     },
     "ex": "Quadrant I is top right. II is top left. III is bottom left. IV is bottom right.",
     "check": {
      "q": "Where do the axes cross?",
      "options": [
       "At the origin (0, 0)",
       "In Quadrant I",
       "At (1, 1)"
      ],
      "answer": "At the origin (0, 0)"
     }
    },
    {
     "h": "Ordered pairs",
     "p": [
      "An ordered pair (x, y) tells you where a point is.",
      "Start at the origin. The first number says how far left or right. The second says how far up or down."
     ],
     "viz": {
      "type": "plane",
      "pts": [
       [
        -3,
        2,
        "P"
       ]
      ]
     },
     "ex": "P is 3 left and 2 up. P = (-3, 2).",
     "check": {
      "q": "In (4, -1), which way do you go first?",
      "options": [
       "4 to the right",
       "1 down",
       "4 up"
      ],
      "answer": "4 to the right"
     }
    },
    {
     "h": "Reflections",
     "p": [
      "Reflecting a point flips it over an axis, like a mirror.",
      "Across the x-axis: the y changes sign. Across the y-axis: the x changes sign."
     ],
     "viz": {
      "type": "plane",
      "pts": [
       [
        3,
        2,
        "A"
       ],
       [
        3,
        -2,
        "B"
       ]
      ]
     },
     "ex": "A (3, 2) reflected across the x-axis lands on B (3, -2).",
     "check": {
      "q": "Reflect (2, 5) across the y-axis.",
      "options": [
       "(-2, 5)",
       "(2, -5)",
       "(5, 2)"
      ],
      "answer": "(-2, 5)"
     }
    }
   ],
   "gens": [
    "coordRead",
    "coordQuad",
    "coordReflect",
    "coordVocab"
   ],
   "refresh": {
    "cards": [
     {
      "f": "x-axis",
      "b": "The horizontal number line. Left and right."
     },
     {
      "f": "y-axis",
      "b": "The vertical number line. Up and down."
     },
     {
      "f": "Origin",
      "b": "The point (0, 0), where the axes cross."
     },
     {
      "f": "Ordered pair",
      "b": "(x, y). First left or right, then up or down."
     },
     {
      "f": "Quadrant",
      "b": "One of the four parts of the plane. I is top right, then go around to the left: II, III, IV."
     },
     {
      "f": "Reflect across the x-axis",
      "b": "The y changes sign. (3, 2) becomes (3, -2)."
     }
    ],
    "sort": {
     "a": "Quadrant II (top left)",
     "b": "Another quadrant",
     "items": [
      [
       "(-3, 4)",
       "a"
      ],
      [
       "(3, 4)",
       "b"
      ],
      [
       "(-1, 6)",
       "a"
      ],
      [
       "(-2, -5)",
       "b"
      ],
      [
       "(-7, 1)",
       "a"
      ],
      [
       "(4, -4)",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Plot the point (-4, 3). Which quadrant is it in?",
     "s": [
      "Start at the origin (0, 0).",
      "x is -4, so go 4 to the left.",
      "y is 3, so go 3 up.",
      "Left and up is the top left: Quadrant II."
     ]
    }
   },
   "teach": "Explain how to plot the point (-4, 3). What does each number tell you?"
  },
  {
   "key": "t3_add",
   "subject": "Math",
   "unit": "Topic 3 · Integer operations",
   "icon": "+−",
   "title": "Add integers",
   "blurb": "Topic 3, Lessons 3-1 and 3-2.",
   "learn": [
    {
     "h": "Opposites add up to zero",
     "p": [
      "A number and its opposite cancel out. Their sum is 0.",
      "The opposite is also called the additive inverse."
     ],
     "ex": "5 + (-5) = 0\nYou earn $5, then spend $5. You are back where you started.",
     "check": {
      "q": "-8 + 8 = ?",
      "options": [
       "0",
       "16",
       "-16"
      ],
      "answer": "0"
     }
    },
    {
     "h": "Same signs: add and keep the sign",
     "p": [
      "When both numbers have the same sign, add their absolute values.",
      "The answer keeps that sign."
     ],
     "viz": {
      "type": "nline",
      "lo": -9,
      "hi": 1,
      "pts": [
       [
        -3,
        "-3"
       ],
       [
        -7,
        "-7"
       ]
      ]
     },
     "ex": "-3 + (-4) = -7\nStart at -3 and move 4 more to the left.",
     "check": {
      "q": "-2 + (-6) = ?",
      "options": [
       "-8",
       "8",
       "-4"
      ],
      "answer": "-8"
     }
    },
    {
     "h": "Different signs: subtract",
     "p": [
      "When the signs are different, subtract the smaller absolute value from the bigger one.",
      "The answer takes the sign of the number that is farther from 0."
     ],
     "ex": "-9 + 4: 9 − 4 = 5, and -9 is farther from 0, so -5.\n-3 + 10: 10 − 3 = 7, and 10 is farther from 0, so 7.",
     "check": {
      "q": "-9 + 4 = ?",
      "options": [
       "-5",
       "5",
       "-13"
      ],
      "answer": "-5"
     }
    }
   ],
   "gens": [
    "intAdd",
    "intAddSign",
    "intInverse",
    "intAddWord"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Additive inverse",
      "b": "The opposite of a number. A number plus its additive inverse is 0."
     },
     {
      "f": "Same signs",
      "b": "Add the absolute values. Keep the sign."
     },
     {
      "f": "Different signs",
      "b": "Subtract the absolute values. Use the sign of the number farther from 0."
     },
     {
      "f": "-4 + (-5)",
      "b": "-9."
     },
     {
      "f": "-7 + 3",
      "b": "-4."
     },
     {
      "f": "6 + (-6)",
      "b": "0. They are opposites."
     }
    ],
    "sort": {
     "a": "Sum is negative",
     "b": "Sum is positive",
     "items": [
      [
       "-8 + 3",
       "a"
      ],
      [
       "-2 + 9",
       "b"
      ],
      [
       "-4 + (-1)",
       "a"
      ],
      [
       "10 + (-6)",
       "b"
      ],
      [
       "5 + (-12)",
       "a"
      ],
      [
       "-3 + 7",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "The temperature was -4°F in the morning. It rose 9 degrees. What is it now?",
     "s": [
      "Rising means add: -4 + 9.",
      "The signs are different, so subtract: 9 − 4 = 5.",
      "9 is farther from 0 than -4, so the answer is positive.",
      "Answer: 5°F."
     ]
    }
   },
   "teach": "Explain how you add -9 + 4. How do you decide if the answer is positive or negative?"
  },
  {
   "key": "t3_sub",
   "subject": "Math",
   "unit": "Topic 3 · Integer operations",
   "icon": "−",
   "title": "Subtract integers",
   "blurb": "Topic 3, Lesson 3-3.",
   "learn": [
    {
     "h": "Subtracting is adding the opposite",
     "p": [
      "To subtract an integer, add its opposite instead.",
      "Keep the first number. Change − to +. Change the second number to its opposite."
     ],
     "ex": "5 − 8 = 5 + (-8) = -3\n-2 − 6 = -2 + (-6) = -8",
     "check": {
      "q": "5 − 8 is the same as...",
      "options": [
       "5 + (-8)",
       "-5 + 8",
       "5 + 8"
      ],
      "answer": "5 + (-8)"
     }
    },
    {
     "h": "Subtracting a negative",
     "p": [
      "The opposite of a negative number is positive.",
      "So subtracting a negative is the same as adding a positive."
     ],
     "ex": "4 − (-3) = 4 + 3 = 7\n-6 − (-2) = -6 + 2 = -4",
     "check": {
      "q": "4 − (-3) = ?",
      "options": [
       "7",
       "1",
       "-7"
      ],
      "answer": "7"
     }
    },
    {
     "h": "How far apart?",
     "p": [
      "To find the distance between two numbers, subtract the lower one from the higher one."
     ],
     "viz": {
      "type": "nline",
      "lo": -6,
      "hi": 9,
      "pts": [
       [
        -5,
        "-5"
       ],
       [
        8,
        "8"
       ]
      ]
     },
     "ex": "From -5 to 8: 8 − (-5) = 8 + 5 = 13 steps.",
     "check": {
      "q": "How far apart are -5 and 8?",
      "options": [
       "13",
       "3",
       "-13"
      ],
      "answer": "13"
     }
    }
   ],
   "gens": [
    "intSubRewrite",
    "intSub",
    "intSubWord"
   ],
   "refresh": {
    "cards": [
     {
      "f": "How do you subtract an integer?",
      "b": "Add its opposite."
     },
     {
      "f": "Keep, change, change",
      "b": "Keep the first number. Change − to +. Change the second number to its opposite."
     },
     {
      "f": "7 − (-2)",
      "b": "7 + 2 = 9."
     },
     {
      "f": "3 − 10",
      "b": "3 + (-10) = -7."
     },
     {
      "f": "-4 − 5",
      "b": "-4 + (-5) = -9."
     },
     {
      "f": "Subtracting a negative",
      "b": "Same as adding a positive."
     }
    ],
    "sort": {
     "a": "Same as 6 + 2",
     "b": "Not the same",
     "items": [
      [
       "6 − (-2)",
       "a"
      ],
      [
       "6 − 2",
       "b"
      ],
      [
       "2 − (-6)",
       "a"
      ],
      [
       "-6 − 2",
       "b"
      ],
      [
       "8",
       "a"
      ],
      [
       "6 + (-2)",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "The temperature was 3°F. It dropped 8 degrees. What is it now?",
     "s": [
      "Dropping means subtract: 3 − 8.",
      "Add the opposite: 3 + (-8).",
      "Different signs: 8 − 3 = 5. -8 is farther from 0, so the answer is negative.",
      "Answer: -5°F."
     ]
    }
   },
   "teach": "Explain why 4 − (-3) is 7. What happens when you subtract a negative number?"
  },
  {
   "key": "t3_mul",
   "subject": "Math",
   "unit": "Topic 3 · Integer operations",
   "icon": "×÷",
   "title": "Multiply and divide integers",
   "blurb": "Topic 3, Lesson 3-4.",
   "learn": [
    {
     "h": "Different signs give a negative",
     "p": [
      "Multiply the numbers as usual. Then decide the sign.",
      "Positive × negative is negative."
     ],
     "ex": "4 × (-3) = -12\nLose 3 points, 4 times: you are down 12 points.",
     "check": {
      "q": "5 × (-2) = ?",
      "options": [
       "-10",
       "10",
       "3"
      ],
      "answer": "-10"
     }
    },
    {
     "h": "Same signs give a positive",
     "p": [
      "Negative × negative is positive.",
      "Positive × positive is positive, as always."
     ],
     "ex": "-4 × (-3) = 12\n-6 × (-2) = 12",
     "check": {
      "q": "-3 × (-3) = ?",
      "options": [
       "9",
       "-9",
       "-6"
      ],
      "answer": "9"
     }
    },
    {
     "h": "Division uses the same rules",
     "p": [
      "Divide the numbers as usual. Then decide the sign the same way.",
      "Same signs: positive. Different signs: negative."
     ],
     "ex": "-20 ÷ 4 = -5\n-20 ÷ (-4) = 5",
     "check": {
      "q": "-18 ÷ (-3) = ?",
      "options": [
       "6",
       "-6",
       "-21"
      ],
      "answer": "6"
     }
    }
   ],
   "gens": [
    "intMul",
    "intDiv",
    "intSign",
    "intMulWord"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Positive × negative",
      "b": "Negative."
     },
     {
      "f": "Negative × negative",
      "b": "Positive."
     },
     {
      "f": "Negative ÷ positive",
      "b": "Negative."
     },
     {
      "f": "Negative ÷ negative",
      "b": "Positive."
     },
     {
      "f": "The one rule",
      "b": "Same signs: positive. Different signs: negative."
     },
     {
      "f": "-7 × 6",
      "b": "-42."
     }
    ],
    "sort": {
     "a": "Answer is positive",
     "b": "Answer is negative",
     "items": [
      [
       "-4 × (-5)",
       "a"
      ],
      [
       "-4 × 5",
       "b"
      ],
      [
       "-30 ÷ (-6)",
       "a"
      ],
      [
       "30 ÷ (-6)",
       "b"
      ],
      [
       "7 × 3",
       "a"
      ],
      [
       "-9 ÷ 3",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "A submarine goes down 4 feet every second. What is its change in depth after 6 seconds?",
     "s": [
      "Going down is negative: -4 each second.",
      "Multiply by the number of seconds: 6 × (-4).",
      "6 × 4 = 24. The signs are different, so the answer is negative.",
      "Answer: -24 feet."
     ]
    }
   },
   "teach": "Explain the sign rules for multiplying and dividing integers. Give one example of each."
  },
  {
   "key": "t4_exp",
   "subject": "Math",
   "unit": "Topic 4 · Expressions",
   "icon": "x²",
   "title": "Exponents and order of operations",
   "blurb": "Topic 4, Lessons 4-1 and 4-3.",
   "learn": [
    {
     "h": "Exponents are repeated multiplication",
     "p": [
      "An exponent tells you how many times to use the base as a factor.",
      "In 2⁴, the base is 2 and the exponent is 4."
     ],
     "ex": "2⁴ = 2 × 2 × 2 × 2 = 16\nIt does not mean 2 × 4.",
     "check": {
      "q": "3² = ?",
      "options": [
       "9",
       "6",
       "5"
      ],
      "answer": "9"
     }
    },
    {
     "h": "The order of operations",
     "p": [
      "When there is more than one operation, there is an agreed order.",
      "1. Parentheses. 2. Exponents. 3. Multiply and divide, left to right. 4. Add and subtract, left to right."
     ],
     "ex": "4 + 6 × 2\nMultiply first: 6 × 2 = 12\nThen add: 4 + 12 = 16",
     "check": {
      "q": "In 4 + 6 × 2, what do you do first?",
      "options": [
       "6 × 2",
       "4 + 6"
      ],
      "answer": "6 × 2"
     }
    },
    {
     "h": "Parentheses change the answer",
     "p": [
      "Anything in parentheses is done first.",
      "Moving the parentheses can give a different value."
     ],
     "ex": "(4 + 6) × 2 = 10 × 2 = 20\n4 + (6 × 2) = 4 + 12 = 16",
     "check": {
      "q": "(3 + 2) × 4 = ?",
      "options": [
       "20",
       "11",
       "14"
      ],
      "answer": "20"
     }
    }
   ],
   "gens": [
    "expEval",
    "expWrite",
    "expVocab",
    "ordOps",
    "ordFirst",
    "ordGroup"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Base",
      "b": "The number that gets multiplied by itself. In 2⁴ it is 2."
     },
     {
      "f": "Exponent",
      "b": "How many times the base is used as a factor. In 2⁴ it is 4."
     },
     {
      "f": "Power",
      "b": "A number written with a base and an exponent, like 2⁴."
     },
     {
      "f": "Evaluate",
      "b": "Work out the value."
     },
     {
      "f": "Order of operations",
      "b": "Parentheses, exponents, multiply and divide, add and subtract."
     },
     {
      "f": "Any number to the power of 0",
      "b": "1 (as long as the number is not 0)."
     }
    ],
    "sort": {
     "a": "Equals 16",
     "b": "Does not equal 16",
     "items": [
      [
       "2⁴",
       "a"
      ],
      [
       "4²",
       "a"
      ],
      [
       "2 × 4",
       "b"
      ],
      [
       "4 + 6 × 2",
       "a"
      ],
      [
       "(4 + 6) × 2",
       "b"
      ],
      [
       "8²",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Evaluate 5² − 3 × 2.",
     "s": [
      "No parentheses, so start with the exponent: 5² = 25.",
      "Next multiply: 3 × 2 = 6.",
      "Last, subtract: 25 − 6.",
      "Answer: 19."
     ]
    }
   },
   "teach": "Explain why 4 + 6 × 2 is 16 and not 20."
  },
  {
   "key": "t4_gcf",
   "subject": "Math",
   "unit": "Topic 4 · Expressions",
   "icon": "GCF",
   "title": "Prime factors, GCF and LCM",
   "blurb": "Topic 4, Lesson 4-2.",
   "learn": [
    {
     "h": "Prime factorization",
     "p": [
      "A prime number has exactly two factors: 1 and itself. A composite number has more.",
      "Every composite number can be split into prime factors. Use a factor tree and stop when every branch is prime."
     ],
     "ex": "12 = 2 × 6 = 2 × 2 × 3\nThe prime factorization of 12 is 2 × 2 × 3.",
     "check": {
      "q": "Which is the prime factorization of 12?",
      "options": [
       "2 × 2 × 3",
       "2 × 6",
       "3 × 4"
      ],
      "answer": "2 × 2 × 3"
     }
    },
    {
     "h": "Greatest common factor (GCF)",
     "p": [
      "The GCF is the biggest number that divides into both numbers.",
      "List the factors of each number and pick the biggest one in both lists."
     ],
     "ex": "12: 1, 2, 3, 4, 6, 12\n18: 1, 2, 3, 6, 9, 18\nGCF = 6. So 12 + 18 = 6(2 + 3).",
     "check": {
      "q": "What is the GCF of 12 and 18?",
      "options": [
       "6",
       "3",
       "36"
      ],
      "answer": "6"
     }
    },
    {
     "h": "Least common multiple (LCM)",
     "p": [
      "The LCM is the smallest number that both numbers go into.",
      "Count by each number and stop at the first match."
     ],
     "ex": "4: 4, 8, 12, 16...\n6: 6, 12, 18...\nLCM = 12",
     "check": {
      "q": "What is the LCM of 4 and 6?",
      "options": [
       "12",
       "2",
       "24"
      ],
      "answer": "12"
     }
    }
   ],
   "gens": [
    "primeFact",
    "primeOrComp",
    "gcfFind",
    "lcmFind",
    "lcmWord",
    "gcfDist"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Prime number",
      "b": "Has exactly two factors: 1 and itself. 2, 3, 5, 7, 11..."
     },
     {
      "f": "Composite number",
      "b": "Has more than two factors. 4, 6, 8, 9, 10..."
     },
     {
      "f": "Prime factorization",
      "b": "A number written as prime numbers multiplied together. 12 = 2 × 2 × 3."
     },
     {
      "f": "Factor tree",
      "b": "A diagram that splits a number into factors until every branch is prime."
     },
     {
      "f": "GCF",
      "b": "Greatest common factor. The biggest number that divides into both."
     },
     {
      "f": "LCM",
      "b": "Least common multiple. The smallest number both go into."
     }
    ],
    "sort": {
     "a": "Prime",
     "b": "Composite",
     "items": [
      [
       "7",
       "a"
      ],
      [
       "9",
       "b"
      ],
      [
       "13",
       "a"
      ],
      [
       "15",
       "b"
      ],
      [
       "2",
       "a"
      ],
      [
       "21",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Hot dogs come in packs of 10. Buns come in packs of 8. What is the smallest number of each so they match?",
     "s": [
      "You need a number both 10 and 8 go into: the LCM.",
      "Count by 10s: 10, 20, 30, 40.",
      "Count by 8s: 8, 16, 24, 32, 40.",
      "The first match is 40. Answer: 40 of each (4 packs of hot dogs, 5 packs of buns)."
     ]
    }
   },
   "teach": "Explain the difference between the GCF and the LCM. Use 4 and 6 as your example."
  },
  {
   "key": "t4_alg",
   "subject": "Math",
   "unit": "Topic 4 · Expressions",
   "icon": "3x",
   "title": "Write and evaluate expressions",
   "blurb": "Topic 4, Lessons 4-4 and 4-5.",
   "learn": [
    {
     "h": "A variable is a letter for a number",
     "p": [
      "An algebraic expression uses a letter, called a variable, for a number we do not know yet.",
      "3x means 3 times x. The 3 is the coefficient."
     ],
     "ex": "Frames cost $2.50 each.\n10 frames: 10 × 2.50\nAny number of frames, p: 2.5p",
     "check": {
      "q": "What does 3x mean?",
      "options": [
       "3 times x",
       "3 plus x",
       "The number 30"
      ],
      "answer": "3 times x"
     }
    },
    {
     "h": "From words to an expression",
     "p": [
      "Look for the key words.",
      "More than: add. Less than: subtract. Product: multiply. Quotient: divide.",
      "Careful: 5 less than x is x − 5, not 5 − x."
     ],
     "ex": "7 more than a number: x + 7\n5 less than a number: x − 5\nThe product of 4 and a number: 4x",
     "check": {
      "q": "Which means 5 less than a number x?",
      "options": [
       "x − 5",
       "5 − x",
       "5x"
      ],
      "answer": "x − 5"
     }
    },
    {
     "h": "Evaluate by substitution",
     "p": [
      "To evaluate an expression, swap the variable for the number you are given. This is substitution.",
      "Then follow the order of operations."
     ],
     "ex": "Evaluate 3x + 4 when x = 5\n3 × 5 + 4 = 15 + 4 = 19",
     "check": {
      "q": "Evaluate 2x + 1 when x = 4.",
      "options": [
       "9",
       "25",
       "7"
      ],
      "answer": "9"
     }
    }
   ],
   "gens": [
    "algWrite",
    "algEval",
    "algParts",
    "algReal"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Variable",
      "b": "A letter that stands for a number."
     },
     {
      "f": "Algebraic expression",
      "b": "A math phrase with at least one variable, like 3x + 4. No equals sign."
     },
     {
      "f": "Coefficient",
      "b": "The number multiplied by the variable. In 3x it is 3."
     },
     {
      "f": "Term",
      "b": "A part of an expression separated by + or −. 3x + 4 has two terms."
     },
     {
      "f": "Substitution",
      "b": "Swapping the variable for a number."
     },
     {
      "f": "5 less than x",
      "b": "x − 5."
     }
    ],
    "sort": {
     "a": "Expression",
     "b": "Equation",
     "items": [
      [
       "3x + 4",
       "a"
      ],
      [
       "3x + 4 = 19",
       "b"
      ],
      [
       "x − 5",
       "a"
      ],
      [
       "2p = 10",
       "b"
      ],
      [
       "7n",
       "a"
      ],
      [
       "y + 1 = 6",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Evaluate 4(x + 2) when x = 3.",
     "s": [
      "Swap x for 3: 4(3 + 2).",
      "Parentheses first: 3 + 2 = 5.",
      "Multiply: 4 × 5.",
      "Answer: 20."
     ]
    }
   },
   "teach": "Explain the difference between 5 less than x and 5 minus x. Write both as expressions."
  },
  {
   "key": "t4_equiv",
   "subject": "Math",
   "unit": "Topic 4 · Expressions",
   "icon": "≡",
   "title": "Equivalent expressions",
   "blurb": "Topic 4, Lessons 4-7, 4-8 and 4-9.",
   "learn": [
    {
     "h": "Equivalent means always equal",
     "p": [
      "Two expressions are equivalent if they have the same value for every number you put in.",
      "You can test with substitution: put the same number in both."
     ],
     "ex": "2(x + 3) and 2x + 6, with x = 1:\n2(1 + 3) = 8 and 2 × 1 + 6 = 8. They match.",
     "check": {
      "q": "Are 2(x + 3) and 2x + 3 equivalent?",
      "options": [
       "No, the 2 must multiply the 3 too",
       "Yes"
      ],
      "answer": "No, the 2 must multiply the 3 too"
     }
    },
    {
     "h": "The Distributive Property",
     "p": [
      "The number outside the parentheses multiplies every part inside."
     ],
     "ex": "4(x + 2) = 4 × x + 4 × 2 = 4x + 8",
     "check": {
      "q": "3(x + 5) = ?",
      "options": [
       "3x + 15",
       "3x + 5",
       "8x"
      ],
      "answer": "3x + 15"
     }
    },
    {
     "h": "Combine like terms",
     "p": [
      "Like terms have the same variable. 3x and 5x are like terms. 3x and 5 are not.",
      "To simplify, add the like terms together. Leave the others alone."
     ],
     "ex": "3x + 2 + 5x = 8x + 2",
     "check": {
      "q": "Simplify 2x + 7 + 4x.",
      "options": [
       "6x + 7",
       "13x",
       "6x + 7x"
      ],
      "answer": "6x + 7"
     }
    }
   ],
   "gens": [
    "distExpand",
    "likeTerms",
    "likeWhich",
    "equivCheck",
    "propName"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Equivalent expressions",
      "b": "Expressions that have the same value for every number you put in."
     },
     {
      "f": "Distributive Property",
      "b": "a(b + c) = ab + ac. The outside number multiplies each part inside."
     },
     {
      "f": "Like terms",
      "b": "Terms with the same variable, like 3x and 5x."
     },
     {
      "f": "Simplify",
      "b": "Combine the like terms to make the expression shorter."
     },
     {
      "f": "Commutative Property",
      "b": "You can swap the order: 3 + x = x + 3."
     },
     {
      "f": "Associative Property",
      "b": "You can move the parentheses: (x + 2) + 5 = x + (2 + 5)."
     }
    ],
    "sort": {
     "a": "Equivalent to 2x + 6",
     "b": "Not equivalent",
     "items": [
      [
       "2(x + 3)",
       "a"
      ],
      [
       "2x + 3",
       "b"
      ],
      [
       "x + x + 6",
       "a"
      ],
      [
       "8x",
       "b"
      ],
      [
       "6 + 2x",
       "a"
      ],
      [
       "2(x + 6)",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Simplify 3x + 2 + 5x.",
     "s": [
      "Find the like terms: 3x and 5x both have an x.",
      "Combine them: 3 + 5 = 8, so 8x.",
      "The 2 has no x. It stays as it is.",
      "Answer: 8x + 2."
     ]
    }
   },
   "teach": "Explain how to simplify 3x + 2 + 5x. Why can you not add the 2 to the x terms?"
  },
  {
   "key": "eq1",
   "subject": "Math",
   "unit": "Topic 5 · Equations and inequalities",
   "icon": "=",
   "title": "One-step equations",
   "blurb": "Topic 5, Lessons 5-1 to 5-5.",
   "learn": [
    {
     "h": "An equation is a balance",
     "p": [
      "An equation says two sides are equal. The equals sign is the middle of a scale.",
      "A solution is a value for the variable that makes the equation true."
     ],
     "ex": "x + 7 = 19 means: some number plus 7 makes 19.\nx = 12 is the solution, because 12 + 7 = 19.",
     "check": {
      "q": "Is x = 5 a solution of x + 4 = 9?",
      "options": [
       "Yes, 5 + 4 = 9",
       "No"
      ],
      "answer": "Yes, 5 + 4 = 9"
     }
    },
    {
     "h": "Keep it balanced",
     "p": [
      "Whatever you do to one side, do to the other. These are the properties of equality.",
      "To get x alone, use the inverse (opposite) operation. Adding and subtracting undo each other. Multiplying and dividing undo each other."
     ],
     "ex": "x + 7 = 19  →  subtract 7 from both sides  →  x = 12\n4x = 28  →  divide both sides by 4  →  x = 7",
     "check": {
      "q": "What undoes multiplying by 4?",
      "options": [
       "Dividing by 4",
       "Subtracting 4",
       "Multiplying by 4 again"
      ],
      "answer": "Dividing by 4"
     }
    },
    {
     "h": "Decimals and fractions work the same",
     "p": [
      "The steps do not change when the numbers are decimals or fractions.",
      "For a fraction times x, multiply both sides by the reciprocal."
     ],
     "ex": "3c = 9.99  →  divide both sides by 3  →  c = 3.33\n2/3 x = 8  →  multiply both sides by 3/2  →  x = 12",
     "check": {
      "q": "x + 2.5 = 7. What is x?",
      "options": [
       "4.5",
       "9.5",
       "5.5"
      ],
      "answer": "4.5"
     }
    }
   ],
   "gens": [
    "eqSteps",
    "eqSolve",
    "eqWrite",
    "eqCheck",
    "eqDec"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Equation",
      "b": "A math sentence with an equals sign. Both sides have the same value."
     },
     {
      "f": "Solution of an equation",
      "b": "The value of the variable that makes the equation true."
     },
     {
      "f": "Inverse relationship",
      "b": "Operations that undo each other: + and −, × and ÷."
     },
     {
      "f": "Properties of equality",
      "b": "Do the same thing to both sides and the equation stays balanced."
     },
     {
      "f": "x − 6 = 10",
      "b": "Add 6 to both sides. x = 16."
     },
     {
      "f": "How do you check a solution?",
      "b": "Put it back in the equation. Both sides should match."
     }
    ],
    "sort": {
     "a": "Undo with + or −",
     "b": "Undo with × or ÷",
     "items": [
      [
       "x + 9 = 15",
       "a"
      ],
      [
       "4x = 28",
       "b"
      ],
      [
       "x − 3 = 12",
       "a"
      ],
      [
       "x ÷ 5 = 6",
       "b"
      ],
      [
       "x + 2.5 = 7",
       "a"
      ],
      [
       "3c = 9.99",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "A pack of 3 roller covers costs $9.99. How much is one? Solve 3c = 9.99.",
     "s": [
      "c is the cost of one cover. 3 times c is 9.99.",
      "Undo the multiplying: divide both sides by 3.",
      "9.99 ÷ 3 = 3.33.",
      "Answer: c = 3.33, so one cover costs $3.33. Check: 3 × 3.33 = 9.99."
     ]
    }
   },
   "teach": "Your friend missed class. Explain how to solve x + 9 = 15, and how you know your answer is right."
  },
  {
   "key": "ineq1",
   "subject": "Math",
   "unit": "Topic 5 · Equations and inequalities",
   "icon": "<",
   "title": "One-step inequalities",
   "blurb": "Topic 5, Lessons 5-7 to 5-10.",
   "learn": [
    {
     "h": "More than one answer",
     "p": [
      "An equation has one answer. An inequality has many.",
      "< means less than. > means greater than. The small end always points at the smaller side.",
      "≤ and ≥ have a line under them. That line means the number itself also counts."
     ],
     "ex": "x > 5 means any number bigger than 5: 6, 7, 5.5, 100...",
     "check": {
      "q": "Does 5 make x > 5 true?",
      "options": [
       "No, 5 is not bigger than 5",
       "Yes"
      ],
      "answer": "No, 5 is not bigger than 5"
     }
    },
    {
     "h": "Solve it like an equation",
     "p": [
      "Use the same undo steps. Do the opposite operation on both sides.",
      "One thing to watch: if you multiply or divide both sides by a negative number, the symbol flips."
     ],
     "ex": "x + 4 < 10  →  subtract 4  →  x < 6\n3x ≥ 12  →  divide by 3  →  x ≥ 4\n-2x < 8  →  divide by -2 and flip  →  x > -4",
     "check": {
      "q": "x + 2 < 9. What do you do first?",
      "options": [
       "Subtract 2 from both sides",
       "Add 2 to both sides",
       "Flip the symbol"
      ],
      "answer": "Subtract 2 from both sides"
     }
    },
    {
     "h": "Show it on a number line",
     "p": [
      "Open circle: the number is not included ( < or > ).",
      "Closed circle: the number is included ( ≤ or ≥ ).",
      "The arrow points toward all the numbers that work."
     ],
     "viz": {
      "type": "line",
      "v": 4,
      "sym": "≥"
     },
     "ex": "This line shows x ≥ 4. Closed circle on 4, arrow to the right.",
     "check": {
      "q": "Which circle shows that the number is included?",
      "options": [
       "Closed circle",
       "Open circle"
      ],
      "answer": "Closed circle"
     }
    }
   ],
   "gens": [
    "inBuild",
    "inSolve",
    "inMember",
    "inLine",
    "inWords",
    "inFlip"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Inequality",
      "b": "A math sentence with <, >, ≤, ≥ or ≠. It has many solutions."
     },
     {
      "f": "<  and  >",
      "b": "Less than and greater than. The number itself is not included."
     },
     {
      "f": "≤  and  ≥",
      "b": "Less than or equal to, greater than or equal to. The number itself is included."
     },
     {
      "f": "Open circle",
      "b": "The number is not included."
     },
     {
      "f": "Closed circle",
      "b": "The number is included."
     },
     {
      "f": "When does the symbol flip?",
      "b": "When you multiply or divide both sides by a negative number."
     }
    ],
    "sort": {
     "a": "Makes x > 5 true",
     "b": "Does not",
     "items": [
      [
       "6",
       "a"
      ],
      [
       "5",
       "b"
      ],
      [
       "5.5",
       "a"
      ],
      [
       "-10",
       "b"
      ],
      [
       "100",
       "a"
      ],
      [
       "4.9",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "A gallon of paint covers 400 square feet. You have 1,250 square feet of wall. How many gallons do you need?",
     "s": [
      "You need enough paint, so use an inequality: 400p ≥ 1,250.",
      "Divide both sides by 400: p ≥ 3.125.",
      "You cannot buy part of a gallon, so round up.",
      "Answer: at least 4 gallons."
     ]
    }
   },
   "teach": "Explain the difference between x > 5 and x ≥ 5. How would each one look on a number line?"
  },
  {
   "key": "lin1",
   "subject": "Math",
   "unit": "Topic 5 · Equations and inequalities",
   "icon": "xy",
   "title": "Variables, tables and graphs",
   "blurb": "Topic 5, Lessons 5-11 and 5-12.",
   "learn": [
    {
     "h": "Two numbers that travel together",
     "p": [
      "In many situations one number depends on another.",
      "The one you choose or change is the independent variable (x). The one that responds is the dependent variable (y)."
     ],
     "ex": "The cost depends on how many tickets you buy.\nTickets = independent. Cost = dependent.",
     "check": {
      "q": "Your score depends on how many questions you get right. Which one is dependent?",
      "options": [
       "Your score",
       "The questions you get right"
      ],
      "answer": "Your score"
     }
    },
    {
     "h": "A table hides a rule",
     "p": [
      "Look at each pair. Ask: what do I do to x to get y?",
      "The same move has to work for every row."
     ],
     "viz": {
      "type": "table",
      "rows": [
       [
        1,
        5
       ],
       [
        2,
        10
       ],
       [
        3,
        15
       ],
       [
        4,
        20
       ]
      ]
     },
     "ex": "Every y is 5 times x. The rule is y = 5x.",
     "check": {
      "q": "In this table, what is y when x = 5?",
      "options": [
       "25",
       "20",
       "10"
      ],
      "answer": "25"
     }
    },
    {
     "h": "Same story, four ways",
     "p": [
      "Words, a table, a graph and an equation can all show the same relationship.",
      "Each row of the table is an ordered pair (x, y) you can plot on a graph.",
      "If you know the rule, you can find any y. Put the x value in and do the math."
     ],
     "ex": "Rule: y = x + 3. When x = 6, y = 6 + 3 = 9. That is the point (6, 9).",
     "check": {
      "q": "Rule: y = x + 3. What is y when x = 10?",
      "options": [
       "13",
       "30",
       "7"
      ],
      "answer": "13"
     }
    }
   ],
   "gens": [
    "linRule",
    "linEval",
    "linMissing",
    "linDep"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Independent variable",
      "b": "The one you choose or change. Usually x."
     },
     {
      "f": "Dependent variable",
      "b": "The one that responds. Its value depends on the other. Usually y."
     },
     {
      "f": "Rule",
      "b": "What you do to x to get y. It works for every row."
     },
     {
      "f": "y = 5x, x = 3",
      "b": "y = 15."
     },
     {
      "f": "Four ways to show a relationship",
      "b": "Words, a table, a graph and an equation."
     },
     {
      "f": "A table row as a point",
      "b": "Each row is an ordered pair (x, y)."
     }
    ],
    "sort": {
     "a": "Independent",
     "b": "Dependent",
     "items": [
      [
       "Hours you work",
       "a"
      ],
      [
       "Money you earn",
       "b"
      ],
      [
       "Tickets you buy",
       "a"
      ],
      [
       "Total cost",
       "b"
      ],
      [
       "Minutes you read",
       "a"
      ],
      [
       "Pages you finish",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "A table has x: 1, 2, 3 and y: 4, 8, 12. What is the rule?",
     "s": [
      "Look at the first pair: what turns 1 into 4? Adding 3, or multiplying by 4.",
      "Test both on the second pair: 2 + 3 = 5 (no), 2 × 4 = 8 (yes).",
      "Check the third pair: 3 × 4 = 12. It works.",
      "Answer: y = 4x."
     ]
    }
   },
   "teach": "Explain how you find the rule from a table of x and y values. Use an example."
  },
  {
   "key": "area1",
   "subject": "Math",
   "icon": "A",
   "title": "Area formulas",
   "blurb": "Triangles, rectangles, parallelograms and trapezoids.",
   "learn": [
    {
     "h": "Rectangles and parallelograms",
     "p": [
      "Area is the space inside a flat shape. It is measured in square units.",
      "For a rectangle or a parallelogram, multiply the base by the height: A = bh.",
      "In a parallelogram, the height goes straight up, not along the slanted side."
     ],
     "viz": {
      "type": "shape",
      "kind": "parallelogram",
      "b": 8,
      "h": 5,
      "u": "cm"
     },
     "ex": "A = bh = 8 × 5 = 40 square centimeters.",
     "check": {
      "q": "A rectangle has b = 6 and h = 4. What is its area?",
      "options": [
       "24",
       "10",
       "20"
      ],
      "answer": "24"
     }
    },
    {
     "h": "Triangles",
     "p": [
      "A triangle is half of a parallelogram with the same base and height.",
      "So you multiply base by height, then take half: A = ½bh."
     ],
     "viz": {
      "type": "shape",
      "kind": "triangle",
      "b": 10,
      "h": 6,
      "u": "cm"
     },
     "ex": "b × h = 10 × 6 = 60. Half of 60 is 30 square centimeters.",
     "check": {
      "q": "A triangle has b = 8 and h = 5. What is its area?",
      "options": [
       "20",
       "40",
       "13"
      ],
      "answer": "20"
     }
    },
    {
     "h": "Trapezoids",
     "p": [
      "A trapezoid has two bases, b1 and b2. They are the two parallel sides.",
      "Add the bases, multiply by the height, then take half: A = ½(b1 + b2)h."
     ],
     "viz": {
      "type": "shape",
      "kind": "trapezoid",
      "b": 4,
      "b2": 10,
      "h": 6,
      "u": "cm"
     },
     "ex": "4 + 10 = 14. 14 × 6 = 84. Half of 84 is 42 square centimeters.",
     "check": {
      "q": "What is the first step for a trapezoid?",
      "options": [
       "Add the two bases",
       "Multiply the two bases",
       "Divide the height by 2"
      ],
      "answer": "Add the two bases"
     }
    }
   ],
   "gens": [
    "areaRect",
    "areaTri",
    "areaTrap",
    "areaPick",
    "areaWord"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Area",
      "b": "The space inside a flat shape. Measured in square units."
     },
     {
      "f": "Rectangle or parallelogram",
      "b": "A = bh. Multiply the base by the height."
     },
     {
      "f": "Triangle",
      "b": "A = ½bh. Multiply base by height, then take half."
     },
     {
      "f": "Trapezoid",
      "b": "A = ½(b1 + b2)h. Add the two bases, multiply by the height, take half."
     },
     {
      "f": "Where is the height of a parallelogram?",
      "b": "Straight up from the base. Not along the slanted side."
     },
     {
      "f": "Why does a triangle use ½?",
      "b": "A triangle is half of a parallelogram with the same base and height."
     }
    ],
    "sort": {
     "a": "Formula has ½",
     "b": "No ½",
     "items": [
      [
       "Triangle",
       "a"
      ],
      [
       "Rectangle",
       "b"
      ],
      [
       "Trapezoid",
       "a"
      ],
      [
       "Parallelogram",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Find the area of a trapezoid with b1 = 4 cm, b2 = 10 cm and h = 6 cm.",
     "s": [
      "Add the bases: 4 + 10 = 14.",
      "Multiply by the height: 14 × 6 = 84.",
      "Take half: 84 ÷ 2 = 42.",
      "Answer: 42 square centimeters."
     ]
    }
   },
   "teach": "Explain how to find the area of a triangle. Why do you take half?",
   "unit": "Measurement · STAAR reference sheet"
  },
  {
   "key": "vol1",
   "subject": "Math",
   "icon": "V",
   "title": "Volume of a rectangular prism",
   "blurb": "Use V = Bh.",
   "learn": [
    {
     "h": "What volume is",
     "p": [
      "Volume is the space inside a solid shape, like a box.",
      "It is measured in cubic units."
     ],
     "viz": {
      "type": "shape",
      "kind": "prism",
      "l": 5,
      "w": 3,
      "h": 4,
      "u": "cm"
     },
     "ex": "Area covers a flat surface. Volume fills a box.",
     "check": {
      "q": "Volume is measured in...",
      "options": [
       "Cubic units",
       "Square units"
      ],
      "answer": "Cubic units"
     }
    },
    {
     "h": "V = Bh",
     "p": [
      "Capital B is the area of the base. For a rectangular prism, B = length × width.",
      "Then multiply B by the height: V = Bh."
     ],
     "viz": {
      "type": "shape",
      "kind": "prism",
      "l": 5,
      "w": 3,
      "h": 4,
      "u": "cm"
     },
     "ex": "B = 5 × 3 = 15. V = 15 × 4 = 60 cubic centimeters.",
     "check": {
      "q": "In V = Bh, the capital B is...",
      "options": [
       "The area of the base",
       "The height",
       "The length of one side"
      ],
      "answer": "The area of the base"
     }
    },
    {
     "h": "Working backward",
     "p": [
      "If you know the volume and the base area, divide to find the height.",
      "h = V ÷ B."
     ],
     "ex": "V = 60 and B = 15. h = 60 ÷ 15 = 4.",
     "check": {
      "q": "V = 40 and B = 8. What is h?",
      "options": [
       "5",
       "32",
       "48"
      ],
      "answer": "5"
     }
    }
   ],
   "gens": [
    "volLwh",
    "volBh",
    "volMissing",
    "volBase"
   ],
   "refresh": {
    "cards": [
     {
      "f": "Volume",
      "b": "The space inside a solid shape, like a box. Measured in cubic units."
     },
     {
      "f": "V = Bh",
      "b": "Volume equals the area of the base times the height."
     },
     {
      "f": "What is the capital B?",
      "b": "The area of the base. For a rectangular prism, B = length × width."
     },
     {
      "f": "Find B when l = 5 and w = 3",
      "b": "B = 5 × 3 = 15."
     },
     {
      "f": "Find h when V = 60 and B = 15",
      "b": "h = V ÷ B = 60 ÷ 15 = 4."
     },
     {
      "f": "Area or volume: which uses cubic units?",
      "b": "Volume. Area uses square units."
     }
    ],
    "sort": {
     "a": "Area (square units)",
     "b": "Volume (cubic units)",
     "items": [
      [
       "A rug on the floor",
       "a"
      ],
      [
       "Water in a fish tank",
       "b"
      ],
      [
       "A wall to paint",
       "a"
      ],
      [
       "Sand in a box",
       "b"
      ],
      [
       "A page in a book",
       "a"
      ],
      [
       "Space inside a shipping box",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Find the volume of a rectangular prism with l = 5 cm, w = 3 cm and h = 4 cm.",
     "s": [
      "Find B, the area of the base: 5 × 3 = 15.",
      "Use V = Bh: 15 × 4 = 60.",
      "Answer: 60 cubic centimeters."
     ]
    }
   },
   "teach": "Explain how to find the volume of a box using V = Bh. What is the capital B?",
   "unit": "Measurement · STAAR reference sheet"
  },
  {
   "key": "conv1",
   "subject": "Math",
   "icon": "⇄",
   "title": "Unit conversions",
   "blurb": "Length, capacity and weight.",
   "learn": [
    {
     "h": "The reference sheet has the facts",
     "p": [
      "You get this sheet on the STAAR test, so you do not need to memorize every number. You need to know how to use it.",
      "Find the line with both units. It tells you how many small units are in one big unit."
     ],
     "viz": {
      "type": "grid",
      "plain": true,
      "head": [
       "Length",
       "Capacity",
       "Weight and mass"
      ],
      "rows": [
       [
        "1 mi = 1,760 yd",
        "1 gal = 4 qt",
        "1 T = 2,000 lb"
       ],
       [
        "1 yd = 3 ft",
        "1 qt = 2 pt",
        "1 lb = 16 oz"
       ],
       [
        "1 ft = 12 in.",
        "1 pt = 2 c",
        "1 kg = 1,000 g"
       ],
       [
        "1 km = 1,000 m",
        "1 c = 8 fl oz",
        "1 g = 1,000 mg"
       ],
       [
        "1 m = 100 cm",
        "1 L = 1,000 mL",
        ""
       ],
       [
        "1 cm = 10 mm",
        "",
        ""
       ]
      ]
     },
     "ex": "1 yard = 3 feet. 1 pound = 16 ounces.",
     "check": {
      "q": "How many feet are in 1 yard?",
      "options": [
       "3",
       "12",
       "36"
      ],
      "answer": "3"
     }
    },
    {
     "h": "Big to small: multiply",
     "p": [
      "Small units are smaller, so you need more of them.",
      "Going from a bigger unit to a smaller unit, multiply."
     ],
     "ex": "5 yards to feet: 5 × 3 = 15 feet.",
     "check": {
      "q": "4 feet = how many inches?",
      "options": [
       "48",
       "3",
       "16"
      ],
      "answer": "48"
     }
    },
    {
     "h": "Small to big: divide",
     "p": [
      "Big units are bigger, so you need fewer of them.",
      "Going from a smaller unit to a bigger unit, divide."
     ],
     "ex": "32 ounces to pounds: 32 ÷ 16 = 2 pounds.",
     "check": {
      "q": "12 quarts = how many gallons?",
      "options": [
       "3",
       "48",
       "8"
      ],
      "answer": "3"
     }
    }
   ],
   "gens": [
    "convDown",
    "convUp",
    "convOp",
    "convFact"
   ],
   "refresh": {
    "cards": [
     {
      "f": "1 yard = ? feet",
      "b": "3 feet."
     },
     {
      "f": "1 foot = ? inches",
      "b": "12 inches."
     },
     {
      "f": "1 pound = ? ounces",
      "b": "16 ounces."
     },
     {
      "f": "1 gallon = ? quarts",
      "b": "4 quarts."
     },
     {
      "f": "Bigger unit to smaller unit",
      "b": "Multiply. Small units are smaller, so you need more of them."
     },
     {
      "f": "Smaller unit to bigger unit",
      "b": "Divide. Big units are bigger, so you need fewer of them."
     }
    ],
    "sort": {
     "a": "Multiply",
     "b": "Divide",
     "items": [
      [
       "Yards to feet",
       "a"
      ],
      [
       "Ounces to pounds",
       "b"
      ],
      [
       "Feet to inches",
       "a"
      ],
      [
       "Meters to kilometers",
       "b"
      ],
      [
       "Gallons to quarts",
       "a"
      ],
      [
       "Cups to pints",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "32 ounces is how many pounds?",
     "s": [
      "Find the fact on the reference sheet: 1 pound = 16 ounces.",
      "Ounces to pounds is small to big, so divide.",
      "32 ÷ 16 = 2.",
      "Answer: 2 pounds."
     ]
    }
   },
   "teach": "Explain how you know when to multiply and when to divide when you change units. Give an example.",
   "unit": "Measurement · STAAR reference sheet"
  },
  {
   "key": "sci_pe",
   "subject": "Science",
   "unit": "6.8A · Potential and kinetic energy",
   "icon": "PE",
   "title": "Potential energy",
   "blurb": "From the 6.8A review set and teacher keys.",
   "learn": [
    {
     "h": "Potential energy is stored energy",
     "p": [
      "Potential energy is energy that is stored and waiting. It is also called the energy of position.",
      "A rock sitting at the top of a cliff is not moving, but it has stored energy because of where it is."
     ],
     "ex": "A rock on a cliff, a stretched rubber band and a battery all have potential energy.",
     "check": {
      "q": "What is potential energy?",
      "options": [
       "Stored energy",
       "The energy of motion",
       "Energy that has been destroyed"
      ],
      "answer": "Stored energy"
     }
    },
    {
     "h": "Gravitational potential energy (GPE)",
     "p": [
      "GPE is energy stored between an object and the Earth because the object is up high.",
      "It depends on two things: height and mass. Higher means more GPE. Heavier means more GPE."
     ],
     "ex": "A roller coaster car has the most GPE at the top of the tallest hill and the least at the lowest point.",
     "check": {
      "q": "GPE depends on which two things?",
      "options": [
       "Height and mass",
       "Speed and color",
       "Speed and mass"
      ],
      "answer": "Height and mass"
     }
    },
    {
     "h": "Elastic and chemical potential energy",
     "p": [
      "Elastic potential energy is stored when something is stretched or compressed, like a rubber band, a spring or a trampoline.",
      "Chemical potential energy is stored in what something is made of, like a battery, food or gasoline."
     ],
     "ex": "Stretch a rubber band farther and its elastic potential energy increases.",
     "check": {
      "q": "A battery stores which kind of energy?",
      "options": [
       "Chemical potential energy",
       "Elastic potential energy",
       "Kinetic energy"
      ],
      "answer": "Chemical potential energy"
     }
    }
   ],
   "bank": [
    {
     "q": "Which word describes stored energy, or the energy of position?",
     "answer": "Potential energy",
     "options": [
      "Potential energy",
      "Kinetic energy",
      "Sound energy"
     ],
     "explain": "Potential energy is stored energy. It is also called the energy of position."
    },
    {
     "q": "Which is the best example of an object with only potential energy?",
     "answer": "A rock sitting still at the top of a cliff",
     "options": [
      "A rock sitting still at the top of a cliff",
      "A rock falling off a cliff",
      "A skateboard rolling down a ramp",
      "A ball flying through the air"
     ],
     "explain": "It is not moving, so it has no kinetic energy. It is up high, so it has stored (potential) energy.",
     "hint": "Look for the one that is not moving."
    },
    {
     "q": "What kind of energy does a rock sitting at the top of a cliff have?",
     "answer": "Gravitational potential energy",
     "options": [
      "Gravitational potential energy",
      "Kinetic energy",
      "Elastic potential energy",
      "Chemical potential energy"
     ],
     "explain": "It is up high and not moving. Energy stored because of height is gravitational potential energy."
    },
    {
     "q": "What is gravitational potential energy?",
     "answer": "Energy stored between an object and the Earth because of its height",
     "options": [
      "Energy stored between an object and the Earth because of its height",
      "Energy an object has because it is moving",
      "Energy stored in a stretched spring",
      "Energy stored in food"
     ],
     "explain": "GPE is stored because of an object's position above the ground."
    },
    {
     "q": "Which two things affect an object's gravitational potential energy?",
     "answer": "Its mass and its height",
     "options": [
      "Its mass and its height",
      "Its speed and its color",
      "Its speed and its mass",
      "Its shape and its temperature"
     ],
     "explain": "More mass means more GPE. More height means more GPE."
    },
    {
     "q": "True or false: gravitational potential energy increases when the height decreases.",
     "answer": "False",
     "options": [
      "False",
      "True"
     ],
     "explain": "GPE gets bigger as height increases, and smaller as height decreases."
    },
    {
     "q": "A bowling ball, a tennis ball and a marble are all held at the same height. Which has the most gravitational potential energy?",
     "answer": "The bowling ball",
     "options": [
      "The bowling ball",
      "The tennis ball",
      "The marble",
      "They are all the same"
     ],
     "explain": "At the same height, the object with the most mass has the most GPE.",
     "hint": "Same height, so look at mass."
    },
    {
     "q": "Three boxes with the same mass sit on a low step, a middle step and a high step. Which has the most gravitational potential energy?",
     "answer": "The box on the high step",
     "options": [
      "The box on the high step",
      "The box on the middle step",
      "The box on the low step",
      "They are all the same"
     ],
     "explain": "With the same mass, the highest object has the most GPE.",
     "hint": "Same mass, so look at height."
    },
    {
     "q": "Where does a roller coaster car have the MOST gravitational potential energy?",
     "answer": "At the top of the tallest hill",
     "options": [
      "At the top of the tallest hill",
      "At the lowest point of the track",
      "Halfway down the first hill",
      "Just as it stops at the end"
     ],
     "explain": "GPE is greatest at the highest point."
    },
    {
     "q": "Where does a roller coaster car have the LEAST gravitational potential energy?",
     "answer": "At the lowest point of the track",
     "options": [
      "At the lowest point of the track",
      "At the top of the tallest hill",
      "At the top of the second hill",
      "Halfway up a hill"
     ],
     "explain": "GPE is smallest at the lowest point."
    },
    {
     "q": "A truck is parked at the bottom of a hill. It drives up and parks at the top. Compared with before, the truck now has...",
     "answer": "More gravitational potential energy",
     "options": [
      "More gravitational potential energy",
      "Less gravitational potential energy",
      "More kinetic energy",
      "The same potential energy"
     ],
     "explain": "It is higher than before, so it has more GPE. It is parked, so it has no kinetic energy."
    },
    {
     "q": "A pendulum swings back and forth. Where does it have the most potential energy?",
     "answer": "At the highest points of the swing",
     "options": [
      "At the highest points of the swing",
      "At the lowest point of the swing",
      "Halfway down",
      "It is the same everywhere"
     ],
     "explain": "The highest points are where height, and so GPE, is greatest."
    },
    {
     "q": "When does a skateboarder on a ramp have the most potential energy?",
     "answer": "At the very top of the ramp",
     "options": [
      "At the very top of the ramp",
      "At the bottom of the ramp",
      "Halfway down the ramp",
      "While rolling on flat ground"
     ],
     "explain": "The top of the ramp is the highest point."
    },
    {
     "q": "Students roll a marble down a ruler propped on a book. What will change the potential energy the marble starts with?",
     "answer": "Adding more books to make the ramp higher",
     "options": [
      "Adding more books to make the ramp higher",
      "Using a different color ruler",
      "Rolling the marble at a different time of day",
      "Catching the marble sooner"
     ],
     "explain": "Raising the start makes it higher, so the marble starts with more GPE.",
     "hint": "What changes the height?"
    },
    {
     "q": "Energy stored when an object is stretched or compressed is called...",
     "answer": "Elastic potential energy",
     "options": [
      "Elastic potential energy",
      "Gravitational potential energy",
      "Chemical potential energy",
      "Kinetic energy"
     ],
     "explain": "Elastic potential energy is stored in things that are stretched or squashed."
    },
    {
     "q": "Elastic energy is a form of which kind of energy?",
     "answer": "Potential energy",
     "options": [
      "Potential energy",
      "Kinetic energy"
     ],
     "explain": "It is stored energy, so it is a form of potential energy."
    },
    {
     "q": "When a spring is compressed, its elastic potential energy...",
     "answer": "Increases",
     "options": [
      "Increases",
      "Decreases",
      "Stays the same",
      "Disappears"
     ],
     "explain": "Squashing a spring stores more energy in it."
    },
    {
     "q": "When a rubber band is stretched, its elastic potential energy...",
     "answer": "Increases",
     "options": [
      "Increases",
      "Decreases",
      "Stays the same"
     ],
     "explain": "The more it is stretched, the more energy is stored."
    },
    {
     "q": "A coiled spring has which kind of energy?",
     "answer": "Elastic potential energy",
     "options": [
      "Elastic potential energy",
      "Chemical potential energy",
      "Gravitational potential energy",
      "Kinetic energy"
     ],
     "explain": "A coiled or compressed spring stores elastic potential energy."
    },
    {
     "q": "Which shows the greatest amount of elastic potential energy?",
     "answer": "A rubber band stretched as far as it can go",
     "options": [
      "A rubber band stretched as far as it can go",
      "A rubber band stretched a little",
      "A rubber band lying on a desk"
     ],
     "explain": "The more something is stretched, the more elastic potential energy it stores."
    },
    {
     "q": "Which is an example of chemical potential energy?",
     "answer": "The food you eat",
     "options": [
      "The food you eat",
      "A stretched rubber band",
      "A book on a high shelf",
      "A rolling ball"
     ],
     "explain": "Food stores energy in what it is made of. Batteries and gasoline do too."
    },
    {
     "q": "True or false: a battery is an example of kinetic energy.",
     "answer": "False",
     "options": [
      "False",
      "True"
     ],
     "explain": "A battery stores energy. It is chemical potential energy."
    },
    {
     "q": "Gasoline going into a car is an example of which form of potential energy?",
     "answer": "Chemical potential energy",
     "options": [
      "Chemical potential energy",
      "Elastic potential energy",
      "Gravitational potential energy"
     ],
     "explain": "Fuel stores energy in what it is made of."
    },
    {
     "q": "A flower pot sitting on a table is an example of which form of potential energy?",
     "answer": "Gravitational potential energy",
     "options": [
      "Gravitational potential energy",
      "Elastic potential energy",
      "Chemical potential energy"
     ],
     "explain": "It is up off the ground, so it has energy stored because of its height."
    },
    {
     "q": "Kids pushing down into a trampoline is an example of which form of potential energy?",
     "answer": "Elastic potential energy",
     "options": [
      "Elastic potential energy",
      "Gravitational potential energy",
      "Chemical potential energy"
     ],
     "explain": "The trampoline is stretched, so it stores elastic potential energy."
    },
    {
     "q": "A bow pulled back with an arrow is an example of which form of potential energy?",
     "answer": "Elastic potential energy",
     "options": [
      "Elastic potential energy",
      "Gravitational potential energy",
      "Chemical potential energy"
     ],
     "explain": "The bow is bent and the string is stretched. That stores elastic potential energy."
    },
    {
     "q": "Potential energy is BEST described as...",
     "answer": "Energy that is stored and waiting to be used",
     "options": [
      "Energy that is stored and waiting to be used",
      "Energy of motion",
      "Energy that has been used up",
      "Energy carried by sound"
     ],
     "explain": "Potential energy is stored energy."
    },
    {
     "q": "Which correctly compares gravitational and elastic potential energy?",
     "answer": "Both are stored energy. Gravitational depends on height. Elastic depends on stretching or squashing.",
     "options": [
      "Both are stored energy. Gravitational depends on height. Elastic depends on stretching or squashing.",
      "Both are energy of motion",
      "Gravitational is stored, elastic is motion",
      "They are exactly the same thing"
     ],
     "explain": "Both are stored. What stores them is different: height for one, a change of shape for the other."
    },
    {
     "q": "Four identical books sit on four shelves. Which book has the greatest gravitational potential energy?",
     "answer": "The book on the highest shelf",
     "options": [
      "The book on the highest shelf",
      "The book on the lowest shelf",
      "The book in the middle",
      "They are all the same"
     ],
     "explain": "The books are identical, so the highest one has the most GPE."
    },
    {
     "q": "Allie says: a battery sitting on a desk has no energy because it is not moving. Is she right?",
     "answer": "No. The battery stores chemical potential energy",
     "options": [
      "No. The battery stores chemical potential energy",
      "Yes. Nothing that is still has energy",
      "Yes. Batteries only have energy inside a toy"
     ],
     "explain": "Stored energy does not need motion. A battery stores chemical potential energy."
    },
    {
     "q": "Claim: the bottom of a roller coaster hill is where the coaster has the most gravitational potential energy. Do you agree?",
     "answer": "No. It has the most at the top of the hill",
     "options": [
      "No. It has the most at the top of the hill",
      "Yes. The bottom is where it is fastest",
      "Yes. The bottom is closest to the Earth"
     ],
     "explain": "GPE is greatest where the coaster is highest above the ground."
    },
    {
     "q": "A student groups these together: gasoline, food, a battery, a stretched spring. Which does not belong?",
     "answer": "The stretched spring",
     "options": [
      "The stretched spring",
      "Gasoline",
      "Food",
      "The battery"
     ],
     "explain": "The spring stores elastic potential energy. The other three store chemical potential energy."
    },
    {
     "q": "Chemical potential energy is stored inside what?",
     "answer": "Chemical bonds",
     "options": [
      "Chemical bonds",
      "Height",
      "Motion"
     ],
     "explain": "Food, fuel and batteries store energy in their chemical bonds."
    },
    {
     "q": "What increases the elastic potential energy of a rubber band?",
     "answer": "More stretch",
     "options": [
      "More stretch",
      "Less stretch",
      "The same height"
     ],
     "explain": "The more it is stretched, the more energy it stores."
    },
    {
     "q": "A skier stands still at the top of a slope. The skier has maximum...",
     "answer": "Gravitational potential energy",
     "options": [
      "Gravitational potential energy",
      "Kinetic energy",
      "Elastic potential energy",
      "Zero potential energy"
     ],
     "explain": "Highest point, not moving: all of the energy is gravitational potential."
    },
    {
     "q": "A wound-up spring stores which type of energy?",
     "answer": "Elastic potential energy",
     "options": [
      "Elastic potential energy",
      "Kinetic energy",
      "Gravitational potential energy"
     ],
     "explain": "Winding a spring changes its shape and stores elastic potential energy."
    },
    {
     "q": "A pulled-back bowstring stores which type of energy?",
     "answer": "Elastic potential energy",
     "options": [
      "Elastic potential energy",
      "Gravitational potential energy",
      "Kinetic energy"
     ],
     "explain": "The bow is bent and the string is stretched."
    },
    {
     "q": "Which object has the MOST chemical potential energy?",
     "answer": "A full tank of gasoline",
     "options": [
      "A full tank of gasoline",
      "A pendulum at the top of its swing",
      "A ball dropped from a building",
      "A compressed spring"
     ],
     "explain": "Fuel stores chemical potential energy. The others store gravitational or elastic energy."
    },
    {
     "q": "Which list includes ONLY forms of potential energy?",
     "answer": "Gravitational, elastic, chemical",
     "options": [
      "Gravitational, elastic, chemical",
      "Sound, thermal, electrical",
      "Mechanical, radiant, sound",
      "Thermal, kinetic, gravitational"
     ],
     "explain": "The three kinds of stored energy are gravitational, elastic and chemical."
    },
    {
     "q": "What energy does wood hold before it is burned?",
     "answer": "Chemical potential energy",
     "options": [
      "Chemical potential energy",
      "Elastic potential energy",
      "Kinetic energy"
     ],
     "explain": "Wood is a fuel. Burning releases the chemical potential energy stored in it."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Potential energy",
      "b": "Stored energy. Also called the energy of position."
     },
     {
      "f": "Gravitational potential energy (GPE)",
      "b": "Energy stored between an object and the Earth because of its height."
     },
     {
      "f": "What does GPE depend on?",
      "b": "Height and mass."
     },
     {
      "f": "Elastic potential energy",
      "b": "Energy stored when something is stretched or compressed."
     },
     {
      "f": "Chemical potential energy",
      "b": "Energy stored in what something is made of: batteries, food, fuel."
     },
     {
      "f": "Most GPE on a roller coaster",
      "b": "At the top of the tallest hill."
     }
    ],
    "sort": {
     "a": "Elastic",
     "b": "Chemical",
     "items": [
      [
       "Stretched rubber band",
       "a"
      ],
      [
       "Battery",
       "b"
      ],
      [
       "Compressed spring",
       "a"
      ],
      [
       "Gasoline",
       "b"
      ],
      [
       "Trampoline pushed down",
       "a"
      ],
      [
       "A slice of cake",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Three boxes have the same mass. One is on the floor, one on a chair and one on a high shelf. Put them in order from most GPE to least.",
     "s": [
      "GPE depends on height and mass.",
      "The mass is the same, so only the height matters.",
      "Higher means more GPE.",
      "Answer: shelf, then chair, then floor."
     ]
    }
   },
   "teach": "Explain the three kinds of potential energy: gravitational, elastic and chemical. Give one example of each."
  },
  {
   "key": "sci_ke",
   "subject": "Science",
   "unit": "6.8A · Potential and kinetic energy",
   "icon": "KE",
   "title": "Kinetic energy and energy changes",
   "blurb": "From the 6.8A review set and teacher keys.",
   "learn": [
    {
     "h": "Kinetic energy is the energy of motion",
     "p": [
      "Anything that is moving has kinetic energy.",
      "If it is not moving, it has no kinetic energy."
     ],
     "ex": "A moving skateboard, a falling rock and a running dog all have kinetic energy.",
     "check": {
      "q": "What is kinetic energy?",
      "options": [
       "The energy of motion",
       "Stored energy",
       "Energy in a battery"
      ],
      "answer": "The energy of motion"
     }
    },
    {
     "h": "Speed and mass",
     "p": [
      "Kinetic energy depends on two things: speed and mass.",
      "The faster an object moves, the more kinetic energy it has. At the same speed, the object with more mass has more kinetic energy."
     ],
     "ex": "A truck and a bike move at the same speed. The truck has more kinetic energy because it has more mass.",
     "check": {
      "q": "The faster an object moves, the ___ kinetic energy it has.",
      "options": [
       "more",
       "less",
       "same"
      ],
      "answer": "more"
     }
    },
    {
     "h": "Energy changes form",
     "p": [
      "Energy cannot be created or destroyed. It only changes from one form to another.",
      "As something falls or rolls downhill, its potential energy goes down and its kinetic energy goes up."
     ],
     "ex": "A roller coaster at the top of a hill has mostly potential energy. At the bottom it has mostly kinetic energy.",
     "check": {
      "q": "A boulder rolls down a hill. What happens to its kinetic energy?",
      "options": [
       "It increases",
       "It decreases",
       "It is destroyed"
      ],
      "answer": "It increases"
     }
    }
   ],
   "bank": [
    {
     "q": "The energy an object has because of its motion is called...",
     "answer": "Kinetic energy",
     "options": [
      "Kinetic energy",
      "Potential energy",
      "Chemical potential energy"
     ],
     "explain": "Kinetic energy is the energy of motion."
    },
    {
     "q": "Which example best shows kinetic energy?",
     "answer": "A girl swinging on a swing",
     "options": [
      "A girl swinging on a swing",
      "A car parked at the top of a hill",
      "A stretched rubber band held still",
      "A book on a shelf"
     ],
     "explain": "She is moving, so she has kinetic energy.",
     "hint": "Look for the one that is moving."
    },
    {
     "q": "What kind of energy does a moving skateboard have?",
     "answer": "Kinetic energy",
     "options": [
      "Kinetic energy",
      "Elastic potential energy",
      "Chemical potential energy"
     ],
     "explain": "It is moving, so it has kinetic energy."
    },
    {
     "q": "What is the best example of something that has kinetic energy?",
     "answer": "A soccer ball rolling across a field",
     "options": [
      "A soccer ball rolling across a field",
      "A soccer ball sitting on the grass",
      "A battery in a drawer",
      "A rock at the top of a cliff"
     ],
     "explain": "Only the rolling ball is moving."
    },
    {
     "q": "The faster an object moves, the ___ kinetic energy it has.",
     "answer": "more",
     "options": [
      "more",
      "less",
      "same"
     ],
     "explain": "More speed means more kinetic energy."
    },
    {
     "q": "Kinetic energy depends on which two things?",
     "answer": "Mass and speed",
     "options": [
      "Mass and speed",
      "Mass and height",
      "Height and color",
      "Shape and height"
     ],
     "explain": "More mass means more kinetic energy. More speed means more kinetic energy."
    },
    {
     "q": "True or false: decreasing an object's speed will increase its kinetic energy.",
     "answer": "False",
     "options": [
      "False",
      "True"
     ],
     "explain": "Slowing down means less kinetic energy."
    },
    {
     "q": "A bowling ball, a baseball and a ping-pong ball all fall at the same speed. Which has the most kinetic energy?",
     "answer": "The bowling ball",
     "options": [
      "The bowling ball",
      "The baseball",
      "The ping-pong ball",
      "They are all the same"
     ],
     "explain": "At the same speed, the object with the most mass has the most kinetic energy.",
     "hint": "Same speed, so look at mass."
    },
    {
     "q": "A snowball sits at the top of a hill. What will increase its kinetic energy?",
     "answer": "Rolling it down the hill so it speeds up",
     "options": [
      "Rolling it down the hill so it speeds up",
      "Leaving it where it is",
      "Holding it still",
      "Packing it into a box"
     ],
     "explain": "It has kinetic energy only when it moves. The faster it rolls, the more it has."
    },
    {
     "q": "As a boulder rolls from the top of a hill to the bottom, how do its energies change?",
     "answer": "Potential energy decreases and kinetic energy increases",
     "options": [
      "Potential energy decreases and kinetic energy increases",
      "Potential energy increases and kinetic energy decreases",
      "Both increase",
      "Both stay the same"
     ],
     "explain": "It gets lower, so GPE goes down. It gets faster, so kinetic energy goes up."
    },
    {
     "q": "Energy cannot be ___ or ___.",
     "answer": "created or destroyed",
     "options": [
      "created or destroyed",
      "stored or moved",
      "stretched or compressed",
      "heated or cooled"
     ],
     "explain": "Energy only changes from one form to another."
    },
    {
     "q": "True or false: energy cannot be created or destroyed, only converted from one form to another.",
     "answer": "True",
     "options": [
      "True",
      "False"
     ],
     "explain": "This is the law of conservation of energy."
    },
    {
     "q": "A roller coaster car sits at the top of the first hill, at position A. It has mostly...",
     "answer": "Potential energy",
     "options": [
      "Potential energy",
      "Kinetic energy"
     ],
     "explain": "It is at its highest point and moving slowly, so most of its energy is potential."
    },
    {
     "q": "A roller coaster car is speeding through the bottom of the hill, at position B. It has mostly...",
     "answer": "Kinetic energy",
     "options": [
      "Kinetic energy",
      "Potential energy"
     ],
     "explain": "It is at its lowest point and moving fastest, so most of its energy is kinetic."
    },
    {
     "q": "When a ball hits the floor and squashes, it loses kinetic energy and gains...",
     "answer": "Elastic potential energy",
     "options": [
      "Elastic potential energy",
      "Chemical potential energy",
      "More speed"
     ],
     "explain": "The ball is compressed for a moment, so its energy is stored as elastic potential energy. Then it bounces back."
    },
    {
     "q": "A pendulum swings back and forth. Where does it have the most kinetic energy?",
     "answer": "At the lowest point of the swing",
     "options": [
      "At the lowest point of the swing",
      "At the highest points of the swing",
      "Just as it stops to turn around"
     ],
     "explain": "It moves fastest at the bottom of the swing."
    },
    {
     "q": "A car is parked at the top of a hill. It has...",
     "answer": "Potential energy but no kinetic energy",
     "options": [
      "Potential energy but no kinetic energy",
      "Kinetic energy but no potential energy",
      "No energy at all"
     ],
     "explain": "It is up high, so it has GPE. It is not moving, so it has no kinetic energy."
    },
    {
     "q": "You stretch a rubber band and let it go. What energy change happens?",
     "answer": "Elastic potential energy changes to kinetic energy",
     "options": [
      "Elastic potential energy changes to kinetic energy",
      "Kinetic energy changes to chemical energy",
      "Energy is destroyed"
     ],
     "explain": "The stored energy turns into motion as the rubber band flies."
    },
    {
     "q": "A diver stands still on a high board, then jumps. As the diver falls...",
     "answer": "Potential energy changes to kinetic energy",
     "options": [
      "Potential energy changes to kinetic energy",
      "Kinetic energy changes to potential energy",
      "All the energy disappears"
     ],
     "explain": "Height goes down and speed goes up."
    },
    {
     "q": "Which has more kinetic energy?",
     "answer": "A bike moving fast",
     "options": [
      "A bike moving fast",
      "The same bike moving slowly",
      "The same bike parked"
     ],
     "explain": "For the same object, more speed means more kinetic energy."
    },
    {
     "q": "Which scenario shows kinetic energy being converted BACK into potential energy?",
     "answer": "A bouncing ball rising back up after hitting the floor",
     "options": [
      "A bouncing ball rising back up after hitting the floor",
      "A ball rolling down a ramp",
      "A rock falling off a cliff",
      "A car speeding up on flat ground"
     ],
     "explain": "As the ball rises it slows down and gets higher: kinetic energy changes back to gravitational potential energy."
    },
    {
     "q": "A student holds a basketball 2 meters above the ground, then drops it. At the moment it is released, the ball has...",
     "answer": "Maximum gravitational potential energy and zero kinetic energy",
     "options": [
      "Maximum gravitational potential energy and zero kinetic energy",
      "Maximum kinetic energy and zero potential energy",
      "Equal kinetic and potential energy",
      "No energy at all"
     ],
     "explain": "It is at its highest and has not started moving yet."
    },
    {
     "q": "A ball thrown straight up stops for a moment at its peak. At that moment it has...",
     "answer": "Maximum gravitational potential energy and zero kinetic energy",
     "options": [
      "Maximum gravitational potential energy and zero kinetic energy",
      "Maximum kinetic energy",
      "Zero energy of any kind",
      "Equal kinetic and potential energy"
     ],
     "explain": "Highest point and not moving for an instant."
    },
    {
     "q": "A ball at its peak height has zero what?",
     "answer": "Kinetic energy",
     "options": [
      "Kinetic energy",
      "Gravitational potential energy",
      "Potential energy"
     ],
     "explain": "For an instant it is not moving, so its kinetic energy is zero."
    },
    {
     "q": "The bottom of a roller coaster hill is where the car has maximum...",
     "answer": "Kinetic energy",
     "options": [
      "Kinetic energy",
      "Potential energy",
      "Chemical energy"
     ],
     "explain": "Lowest point, fastest speed."
    },
    {
     "q": "Compare a moving bike and a bike sitting at the top of a hill.",
     "answer": "The moving bike has kinetic energy. The bike on the hill has potential energy",
     "options": [
      "The moving bike has kinetic energy. The bike on the hill has potential energy",
      "Both have only kinetic energy",
      "Both have only potential energy",
      "Neither has energy"
     ],
     "explain": "Kinetic energy is energy of motion. Potential energy is stored."
    },
    {
     "q": "A skateboarder rolls down a ramp. What happens to her gravitational potential energy?",
     "answer": "It decreases",
     "options": [
      "It decreases",
      "It increases",
      "It stays the same",
      "It disappears"
     ],
     "explain": "She gets lower, so GPE goes down. It changes into kinetic energy. It does not disappear."
    },
    {
     "q": "A coaster car climbs a hill, slowing down. Which pair of changes happens?",
     "answer": "Kinetic energy goes down, potential energy goes up",
     "options": [
      "Kinetic energy goes down, potential energy goes up",
      "Kinetic energy goes up, potential energy goes down",
      "Both go up",
      "Both go down"
     ],
     "explain": "Slower means less kinetic. Higher means more potential."
    },
    {
     "q": "A skateboarder waits still at the top of a ramp. What energy does she have?",
     "answer": "Gravitational potential energy only",
     "options": [
      "Gravitational potential energy only",
      "Kinetic energy only",
      "Both forms equally",
      "No energy at all"
     ],
     "explain": "She is up high and not moving."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Kinetic energy",
      "b": "The energy of motion."
     },
     {
      "f": "What does kinetic energy depend on?",
      "b": "Mass and speed."
     },
     {
      "f": "Faster means...",
      "b": "More kinetic energy."
     },
     {
      "f": "Law of conservation of energy",
      "b": "Energy cannot be created or destroyed. It only changes form."
     },
     {
      "f": "Rolling downhill",
      "b": "Potential energy goes down. Kinetic energy goes up."
     },
     {
      "f": "Top of the hill versus bottom",
      "b": "Top: mostly potential. Bottom: mostly kinetic."
     }
    ],
    "sort": {
     "a": "Kinetic energy",
     "b": "Potential energy",
     "items": [
      [
       "A moving skateboard",
       "a"
      ],
      [
       "A rock on a cliff",
       "b"
      ],
      [
       "A falling snowball",
       "a"
      ],
      [
       "A stretched rubber band",
       "b"
      ],
      [
       "A girl swinging",
       "a"
      ],
      [
       "A battery",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "A boulder sits at the top of a hill, then rolls to the bottom. Describe its energy.",
     "s": [
      "At the top it is high and still: mostly potential energy.",
      "As it rolls down it gets lower, so potential energy decreases.",
      "It also gets faster, so kinetic energy increases.",
      "At the bottom it is low and fast: mostly kinetic energy. No energy was created or destroyed."
     ]
    }
   },
   "teach": "Explain what happens to the energy of a roller coaster car as it goes from the top of a hill to the bottom."
  },
  {
   "key": "sci_forms",
   "subject": "Science",
   "unit": "6.8A · Potential and kinetic energy",
   "icon": "E",
   "title": "Forms of energy",
   "blurb": "From the Task Cards and Crack the Code keys.",
   "learn": [
    {
     "h": "Two big families",
     "p": [
      "Every form of energy belongs to one of two families.",
      "Potential energy is stored. Kinetic energy is energy of motion."
     ],
     "viz": {
      "type": "grid",
      "head": [
       "Potential (stored)",
       "Kinetic (motion)"
      ],
      "rows": [
       [
        "Gravitational",
        "Mechanical"
       ],
       [
        "Elastic",
        "Sound"
       ],
       [
        "Chemical",
        "Thermal"
       ],
       [
        "",
        "Radiant"
       ],
       [
        "",
        "Electrical"
       ]
      ]
     },
     "ex": "A rock on a cliff: potential. A rolling boulder: kinetic.",
     "check": {
      "q": "Which list has only forms of potential energy?",
      "options": [
       "Gravitational, elastic, chemical",
       "Sound, thermal, electrical",
       "Mechanical, radiant, sound"
      ],
      "answer": "Gravitational, elastic, chemical"
     }
    },
    {
     "h": "Mechanical, sound and thermal",
     "p": [
      "Mechanical energy is the motion of large objects, like a rolling ball or a moving bike.",
      "Sound energy is vibrations moving through matter.",
      "Thermal energy is the total kinetic energy of all the moving particles in a substance. We feel it as heat."
     ],
     "ex": "A boulder rolling downhill: mechanical.\nA speaker playing music: sound.\nThe heat from a campfire: thermal.",
     "check": {
      "q": "A speaker is playing music. Which energy is that?",
      "options": [
       "Sound energy",
       "Elastic potential energy",
       "Chemical potential energy"
      ],
      "answer": "Sound energy"
     }
    },
    {
     "h": "Radiant and electrical",
     "p": [
      "Radiant energy travels in electromagnetic waves, like sunlight.",
      "Electrical energy is electric charges moving through a wire."
     ],
     "ex": "Sunlight traveling through space: radiant.\nCharges moving through a wire: electrical.",
     "check": {
      "q": "Sunlight traveling through space is which type of energy?",
      "options": [
       "Radiant energy",
       "Sound energy",
       "Gravitational potential energy"
      ],
      "answer": "Radiant energy"
     }
    }
   ],
   "bank": [
    {
     "q": "Which term describes energy caused by the motion of objects or particles?",
     "answer": "Kinetic energy",
     "options": [
      "Kinetic energy",
      "Potential energy",
      "Chemical potential energy"
     ],
     "explain": "Kinetic energy is the energy of motion."
    },
    {
     "q": "Sunlight traveling through space is an example of what type of energy?",
     "answer": "Radiant energy",
     "options": [
      "Radiant energy",
      "Sound energy",
      "Elastic potential energy",
      "Gravitational potential energy"
     ],
     "explain": "Radiant energy travels in electromagnetic waves."
    },
    {
     "q": "Which example best shows electrical energy?",
     "answer": "Charges moving through a wire",
     "options": [
      "Charges moving through a wire",
      "A backpack on a hook",
      "A stretched slingshot",
      "A rock on a cliff"
     ],
     "explain": "Electrical energy is moving electric charges."
    },
    {
     "q": "Which list includes only examples of kinetic energy?",
     "answer": "Moving car, vibrating drum, warm soup",
     "options": [
      "Moving car, vibrating drum, warm soup",
      "Battery, sandwich, stretched spring",
      "Rock on a shelf, bow, gasoline",
      "Book on a desk, hanging backpack, flashlight battery"
     ],
     "explain": "A moving car is mechanical, a vibrating drum is sound and warm soup is thermal. All three are energy of motion."
    },
    {
     "q": "A speaker is playing music. Which type of kinetic energy is shown most clearly?",
     "answer": "Sound energy",
     "options": [
      "Sound energy",
      "Chemical potential energy",
      "Gravitational potential energy",
      "Elastic potential energy"
     ],
     "explain": "Sound is vibrations moving through matter."
    },
    {
     "q": "Which scenario shows mechanical kinetic energy?",
     "answer": "A boulder rolling down a hill",
     "options": [
      "A boulder rolling down a hill",
      "A battery sitting unused on a table",
      "Wood waiting to be burned",
      "A stretched bungee cord"
     ],
     "explain": "Mechanical energy is the motion of large objects."
    },
    {
     "q": "Which type of energy is most directly connected to the motion of large objects?",
     "answer": "Mechanical energy",
     "options": [
      "Mechanical energy",
      "Chemical potential energy",
      "Gravitational potential energy",
      "Elastic potential energy"
     ],
     "explain": "A rolling ball or a moving bike has mechanical energy."
    },
    {
     "q": "The heat felt from a campfire is an example of...",
     "answer": "Thermal energy",
     "options": [
      "Thermal energy",
      "Elastic potential energy",
      "Chemical potential energy",
      "Gravitational potential energy"
     ],
     "explain": "Heat you can feel is thermal energy."
    },
    {
     "q": "Which form of energy is most directly connected to the movement of electric charges?",
     "answer": "Electrical energy",
     "options": [
      "Electrical energy",
      "Gravitational potential energy",
      "Elastic potential energy",
      "Chemical potential energy"
     ],
     "explain": "Electrical energy is charges moving."
    },
    {
     "q": "Thermal energy is best described as...",
     "answer": "The total kinetic energy of all the moving particles in a substance",
     "options": [
      "The total kinetic energy of all the moving particles in a substance",
      "Energy stored in the height of an object",
      "Energy stored in chemical bonds",
      "Energy carried by electromagnetic waves"
     ],
     "explain": "The faster the particles move, the more thermal energy there is."
    },
    {
     "q": "Sound energy is a type of kinetic energy because it...",
     "answer": "Involves vibrations moving through matter",
     "options": [
      "Involves vibrations moving through matter",
      "Is stored in chemical bonds",
      "Needs objects to be up high",
      "Depends only on an object's mass"
     ],
     "explain": "Vibrations are motion."
    },
    {
     "q": "Which correctly pairs an energy type with its family?",
     "answer": "Electrical energy: kinetic",
     "options": [
      "Electrical energy: kinetic",
      "Gravitational potential energy: kinetic",
      "Thermal energy: potential",
      "Elastic potential energy: kinetic"
     ],
     "explain": "Electrical energy is moving charges, so it belongs to the kinetic family."
    },
    {
     "q": "A moving car has both thermal energy and...",
     "answer": "Mechanical kinetic energy",
     "options": [
      "Mechanical kinetic energy",
      "Elastic potential energy",
      "Nuclear potential energy"
     ],
     "explain": "The car is a large moving object, so it has mechanical energy."
    },
    {
     "q": "What type of potential energy is stored in food?",
     "answer": "Chemical potential energy",
     "options": [
      "Chemical potential energy",
      "Gravitational potential energy",
      "Elastic potential energy"
     ],
     "explain": "Food stores energy in its chemical bonds."
    },
    {
     "q": "Compare mechanical energy and radiant energy.",
     "answer": "Mechanical is the motion of large objects. Radiant moves in electromagnetic waves",
     "options": [
      "Mechanical is the motion of large objects. Radiant moves in electromagnetic waves",
      "Both are stored energy",
      "Mechanical is stored, radiant is motion",
      "Radiant is the motion of large objects"
     ],
     "explain": "Both are in the kinetic family because both involve energy in motion."
    },
    {
     "q": "A student rubs their hands together quickly. Which two forms of energy are involved?",
     "answer": "Kinetic (mechanical) energy and thermal energy",
     "options": [
      "Kinetic (mechanical) energy and thermal energy",
      "Chemical and elastic energy",
      "Radiant and electrical energy",
      "Gravitational and sound energy only"
     ],
     "explain": "The moving hands have kinetic energy. Rubbing turns some of it into thermal energy, so the hands feel warm."
    },
    {
     "q": "A lit light bulb gives off light. Light is which form of energy?",
     "answer": "Radiant energy",
     "options": [
      "Radiant energy",
      "Sound energy",
      "Mechanical energy"
     ],
     "explain": "Light is radiant energy."
    },
    {
     "q": "Which is the BEST example of gravitational potential energy?",
     "answer": "A rock sitting at the edge of a cliff",
     "options": [
      "A rock sitting at the edge of a cliff",
      "A lit candle",
      "A battery connected to a light",
      "A moving bicycle"
     ],
     "explain": "It is up high and not moving."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Mechanical energy",
      "b": "The motion of large objects. A rolling ball, a moving bike."
     },
     {
      "f": "Sound energy",
      "b": "Vibrations moving through matter."
     },
     {
      "f": "Thermal energy",
      "b": "The total kinetic energy of the moving particles in a substance. Heat."
     },
     {
      "f": "Radiant energy",
      "b": "Energy that travels in electromagnetic waves. Sunlight."
     },
     {
      "f": "Electrical energy",
      "b": "Electric charges moving through a wire."
     },
     {
      "f": "The three potential energies",
      "b": "Gravitational, elastic and chemical."
     }
    ],
    "sort": {
     "a": "Kinetic family",
     "b": "Potential family",
     "items": [
      [
       "Sound",
       "a"
      ],
      [
       "Chemical",
       "b"
      ],
      [
       "Thermal",
       "a"
      ],
      [
       "Elastic",
       "b"
      ],
      [
       "Radiant",
       "a"
      ],
      [
       "Gravitational",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Is warm soup an example of kinetic or potential energy?",
     "s": [
      "Warm means it has thermal energy.",
      "Thermal energy is the motion of the tiny particles in the soup.",
      "Motion means kinetic.",
      "Answer: kinetic energy, even though the bowl is sitting still."
     ]
    }
   },
   "teach": "Name the five kinds of kinetic energy and the three kinds of potential energy. Give an example of two of them."
  },
  {
   "key": "sci_cons",
   "subject": "Science",
   "unit": "6.8B · Energy in systems",
   "icon": "⇄",
   "title": "Energy transfer and conservation",
   "blurb": "From the 6.8B test review and Gallery Walk key.",
   "learn": [
    {
     "h": "Transfer or transformation?",
     "p": [
      "Energy is transferred when it moves from one place or object to another.",
      "Energy is transformed when it changes into a different type."
     ],
     "ex": "Transfer: a rolling bowling ball knocks down the pins. The motion moves from ball to pins.\nTransformation: a stretched rubber band is let go. Elastic potential changes into kinetic.",
     "check": {
      "q": "A bowling ball crashes into pins and knocks them down. This is a...",
      "options": [
       "Transfer of energy",
       "Transformation of energy"
      ],
      "answer": "Transfer of energy"
     }
    },
    {
     "h": "The Law of Conservation of Energy",
     "p": [
      "Energy is not created or destroyed. It is only transferred or transformed.",
      "So in a closed system, like a swinging pendulum, the total energy stays the same even though it keeps changing form."
     ],
     "ex": "A hot light bulb did not make new energy. Some electrical energy turned into thermal energy instead of light.",
     "check": {
      "q": "Energy is never...",
      "options": [
       "Destroyed",
       "Transformed",
       "Transferred"
      ],
      "answer": "Destroyed"
     }
    },
    {
     "h": "Back and forth on a roller coaster",
     "p": [
      "On a roller coaster, gravitational potential energy (GPE) and kinetic energy (KE) trade back and forth.",
      "Top of a hill: mostly GPE. Rushing down: GPE changes into KE. Climbing again: KE changes back into GPE.",
      "Halfway down, the two are about equal. The total stays the same the whole time."
     ],
     "viz": {
      "type": "grid",
      "head": [
       "Place on the ramp",
       "Potential",
       "Kinetic",
       "Total"
      ],
      "rows": [
       [
        "Top",
        "High",
        "None",
        "Same"
       ],
       [
        "Halfway",
        "Medium",
        "Medium",
        "Same"
       ],
       [
        "Bottom",
        "None",
        "High",
        "Same"
       ]
      ]
     },
     "ex": "More of the energy is kinetic on the way down and at the bottom of each hill.",
     "check": {
      "q": "A coaster rushes down a hill. Its GPE transforms mainly into...",
      "options": [
       "Kinetic energy",
       "Chemical energy",
       "Elastic energy"
      ],
      "answer": "Kinetic energy"
     }
    }
   ],
   "bank": [
    {
     "q": "What happens when energy is transferred?",
     "answer": "The energy moves from one place or object to another",
     "options": [
      "The energy moves from one place or object to another",
      "The energy changes into a different type",
      "The energy is destroyed",
      "New energy is created"
     ],
     "explain": "Transfer means the energy moves."
    },
    {
     "q": "What happens when energy is transformed?",
     "answer": "The energy changes into a different type",
     "options": [
      "The energy changes into a different type",
      "The energy moves to another object without changing",
      "The energy is used up and gone",
      "The energy is created from nothing"
     ],
     "explain": "Transform means change form."
    },
    {
     "q": "What does the Law of Conservation of Energy say?",
     "answer": "Energy is not created or destroyed, only transferred or transformed",
     "options": [
      "Energy is not created or destroyed, only transferred or transformed",
      "Energy is created when things move",
      "Energy is destroyed when things stop",
      "Energy always turns into mass"
     ],
     "explain": "The total amount of energy stays the same."
    },
    {
     "q": "Conservation of energy means energy is never what?",
     "answer": "Destroyed",
     "options": [
      "Destroyed",
      "Transformed",
      "Transferred"
     ],
     "explain": "Energy can be transformed and transferred, but never created or destroyed."
    },
    {
     "q": "What happens to the total energy in a closed system, like a pendulum swinging back and forth?",
     "answer": "It stays the same, even though it changes forms",
     "options": [
      "It stays the same, even though it changes forms",
      "It increases constantly",
      "It decreases until it is gone",
      "It turns into mass"
     ],
     "explain": "Energy changes form but the total is conserved."
    },
    {
     "q": "A student stretches a rubber band and lets go. What transformation happens at that moment?",
     "answer": "Elastic potential energy → kinetic energy",
     "options": [
      "Elastic potential energy → kinetic energy",
      "Kinetic energy → elastic potential energy",
      "Chemical energy → thermal energy",
      "Gravitational potential energy → chemical energy"
     ],
     "explain": "The stored energy turns into motion."
    },
    {
     "q": "A compressed spring pushes a toy car forward. Which energy change happens?",
     "answer": "Elastic potential energy to kinetic energy",
     "options": [
      "Elastic potential energy to kinetic energy",
      "Kinetic energy to elastic potential energy",
      "Chemical energy to gravitational potential energy",
      "Radiant energy to sound energy"
     ],
     "explain": "The spring's stored energy becomes the car's motion."
    },
    {
     "q": "A rollercoaster car is pulled to the very top of the first hill and hangs there for a second. Which energy is at its maximum?",
     "answer": "Gravitational potential energy",
     "options": [
      "Gravitational potential energy",
      "Kinetic energy",
      "Thermal energy",
      "Elastic potential energy"
     ],
     "explain": "It is at its highest point and barely moving."
    },
    {
     "q": "When a rollercoaster rushes down the hill, gravitational potential energy transforms mainly into...",
     "answer": "Kinetic energy",
     "options": [
      "Kinetic energy",
      "Chemical energy",
      "Elastic energy",
      "Electrical energy"
     ],
     "explain": "It gets lower and faster."
    },
    {
     "q": "What forms of energy are transformed back and forth during a roller coaster ride?",
     "answer": "Gravitational potential energy and kinetic energy",
     "options": [
      "Gravitational potential energy and kinetic energy",
      "Chemical energy and sound energy",
      "Elastic energy and radiant energy",
      "Electrical energy and thermal energy"
     ],
     "explain": "GPE on the way up, KE on the way down, over and over."
    },
    {
     "q": "On a roller coaster, where is more of the energy kinetic rather than potential?",
     "answer": "On the way down and at the bottom of the hills",
     "options": [
      "On the way down and at the bottom of the hills",
      "At the top of the tallest hill",
      "Waiting at the top before the drop",
      "It is never kinetic"
     ],
     "explain": "Low and fast means mostly kinetic."
    },
    {
     "q": "On a roller coaster, where is the car's gravitational potential energy greatest?",
     "answer": "At the top of the first hill",
     "options": [
      "At the top of the first hill",
      "At the bottom of a dip",
      "On flat ground at the station",
      "At the bottom of the last drop"
     ],
     "explain": "The first hill is the highest point."
    },
    {
     "q": "A coaster car rolls down a steep hill. What happens to its kinetic energy?",
     "answer": "It increases",
     "options": [
      "It increases",
      "It decreases",
      "It stays the same the whole time",
      "It turns into elastic energy"
     ],
     "explain": "It speeds up."
    },
    {
     "q": "A ball rolls down a ramp. At the very top, before it moves, a bar graph of its energy would show...",
     "answer": "A tall potential bar and no kinetic bar",
     "options": [
      "A tall potential bar and no kinetic bar",
      "A tall kinetic bar and no potential bar",
      "Equal potential and kinetic bars",
      "No bars at all"
     ],
     "explain": "All of its energy is potential at the top."
    },
    {
     "q": "A ball rolls down a ramp. At the very bottom, a bar graph of its energy would show...",
     "answer": "A tall kinetic bar and no potential bar",
     "options": [
      "A tall kinetic bar and no potential bar",
      "A tall potential bar and no kinetic bar",
      "Equal potential and kinetic bars"
     ],
     "explain": "All of its energy is kinetic at the bottom."
    },
    {
     "q": "A ball rolls down a ramp. Halfway down, a bar graph of its energy would show...",
     "answer": "Potential and kinetic bars about equal",
     "options": [
      "Potential and kinetic bars about equal",
      "Only a potential bar",
      "Only a kinetic bar"
     ],
     "explain": "Half of the potential energy has changed into kinetic energy."
    },
    {
     "q": "A ball rolls down a ramp. What happens to the TOTAL energy bar on the graph?",
     "answer": "It stays the same height at every point",
     "options": [
      "It stays the same height at every point",
      "It gets shorter as the ball goes down",
      "It gets taller as the ball speeds up"
     ],
     "explain": "Energy is conserved. Only the split between potential and kinetic changes."
    },
    {
     "q": "Which activity in gym class best shows a TRANSFER of energy?",
     "answer": "A rolling bowling ball crashing into pins and knocking them down",
     "options": [
      "A rolling bowling ball crashing into pins and knocking them down",
      "A student using energy from lunch to kick a ball",
      "Turning on the light switch so a bulb lights up",
      "Students clapping hands to make loud sounds"
     ],
     "explain": "The ball's kinetic energy moves to the pins. The other three change the type of energy."
    },
    {
     "q": "A pole vaulter runs, bends the pole, rises over the bar, then falls. Which energy is greatest while the pole is bent?",
     "answer": "Elastic potential energy",
     "options": [
      "Elastic potential energy",
      "Chemical potential energy",
      "Gravitational potential energy",
      "Kinetic energy"
     ],
     "explain": "A bent pole stores elastic potential energy."
    },
    {
     "q": "A pole vaulter is at the very top, above the bar. Which energy is greatest?",
     "answer": "Gravitational potential energy",
     "options": [
      "Gravitational potential energy",
      "Elastic potential energy",
      "Kinetic energy",
      "Chemical energy"
     ],
     "explain": "Highest point."
    },
    {
     "q": "A pole vaulter is falling toward the mat. Which energy is greatest?",
     "answer": "Kinetic (mechanical) energy",
     "options": [
      "Kinetic (mechanical) energy",
      "Elastic potential energy",
      "Gravitational potential energy"
     ],
     "explain": "Falling fast means kinetic energy."
    },
    {
     "q": "A pole vaulter is about to start running. Where does the energy for the run come from?",
     "answer": "Chemical energy from food",
     "options": [
      "Chemical energy from food",
      "Elastic energy in the pole",
      "Gravitational energy from the bar"
     ],
     "explain": "The body gets its energy from food, which stores chemical energy."
    },
    {
     "q": "A swing ride lifts riders up and drops them down. Why is the total energy the same?",
     "answer": "Energy changes form between potential and kinetic, but none is created or destroyed",
     "options": [
      "Energy changes form between potential and kinetic, but none is created or destroyed",
      "New energy is made at the top",
      "Energy is destroyed at the bottom",
      "The riders have no energy"
     ],
     "explain": "That is the Law of Conservation of Energy."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Energy transfer",
      "b": "Energy moves from one place or object to another."
     },
     {
      "f": "Energy transformation",
      "b": "Energy changes into a different type."
     },
     {
      "f": "Law of Conservation of Energy",
      "b": "Energy is not created or destroyed, only transferred or transformed."
     },
     {
      "f": "Closed system",
      "b": "The total energy stays the same, even as it changes form."
     },
     {
      "f": "Roller coaster energies",
      "b": "GPE and KE trade back and forth."
     },
     {
      "f": "Halfway down a ramp",
      "b": "Potential and kinetic are about equal. The total is unchanged."
     }
    ],
    "sort": {
     "a": "Transfer (moves)",
     "b": "Transformation (changes type)",
     "items": [
      [
       "Bowling ball hits pins",
       "a"
      ],
      [
       "Rubber band let go",
       "b"
      ],
      [
       "Heat spreads into the air",
       "a"
      ],
      [
       "Battery lights a bulb",
       "b"
      ],
      [
       "One marble hits another",
       "a"
      ],
      [
       "Plant turns sunlight into sugar",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "A ball rolls from the top of a ramp to the bottom. Describe the energy at the top, halfway and at the bottom.",
     "s": [
      "Top: high and not moving. All potential, no kinetic.",
      "Halfway: lower and moving. Potential and kinetic are about equal.",
      "Bottom: lowest and fastest. All kinetic, no potential.",
      "The total is the same at every point. Energy only changed form."
     ]
    }
   },
   "teach": "Explain the Law of Conservation of Energy using a roller coaster as your example."
  },
  {
   "key": "sci_circ",
   "subject": "Science",
   "unit": "6.8B · Energy in systems",
   "icon": "CKT",
   "title": "Energy in circuits and devices",
   "blurb": "From the 6.8B test review and Gallery Walk key.",
   "learn": [
    {
     "h": "A battery and a bulb",
     "p": [
      "A battery stores chemical energy.",
      "In a circuit, the chemical energy transforms into electrical energy. In the bulb, the electrical energy transforms into light and thermal energy."
     ],
     "viz": {
      "type": "grid",
      "head": [
       "Part",
       "Energy"
      ],
      "rows": [
       [
        "Battery",
        "Chemical → electrical"
       ],
       [
        "Wire",
        "Electrical moves along"
       ],
       [
        "Bulb",
        "Electrical → light and thermal"
       ]
      ]
     },
     "ex": "Battery-powered toy car: chemical → electrical → kinetic.",
     "check": {
      "q": "In a battery-powered toy, the energy starts as which kind?",
      "options": [
       "Chemical",
       "Kinetic",
       "Solar"
      ],
      "answer": "Chemical"
     }
    },
    {
     "h": "Wasted heat is not lost energy",
     "p": [
      "A lamp only turns part of its electrical energy into light. Some is given off as heat.",
      "That heat moves into the air around it. It is not destroyed. It has simply moved from one place to another."
     ],
     "ex": "A light bulb feels hot: electrical energy transforming into wasted thermal energy.",
     "check": {
      "q": "A light bulb feels hot. That heat is...",
      "options": [
       "Electrical energy transforming into thermal energy",
       "Energy being created from nothing",
       "Energy being destroyed"
      ],
      "answer": "Electrical energy transforming into thermal energy"
     }
    },
    {
     "h": "Read the device",
     "p": [
      "You can spot a device by what it does with energy.",
      "A fan: electrical to kinetic and sound. A wind turbine does the reverse: kinetic to electrical.",
      "A campfire: chemical energy in the wood to thermal and light."
     ],
     "ex": "Electrical → kinetic and sound: a fan.\nElectrical → sound: a speaker.\nElectrical → light and thermal: a lamp.",
     "check": {
      "q": "Which device transforms kinetic energy into electrical energy?",
      "options": [
       "A wind turbine",
       "A stove",
       "A campfire"
      ],
      "answer": "A wind turbine"
     }
    }
   ],
   "bank": [
    {
     "q": "In a battery-powered toy car, the energy begins as which kind of energy stored in the battery?",
     "answer": "Chemical",
     "options": [
      "Chemical",
      "Electrical",
      "Kinetic",
      "Solar"
     ],
     "explain": "A battery stores chemical energy."
    },
    {
     "q": "In a circuit, which energy change happens in the battery?",
     "answer": "Chemical energy to electrical energy",
     "options": [
      "Chemical energy to electrical energy",
      "Electrical energy to chemical energy",
      "Light energy to electrical energy",
      "Sound energy to electrical energy"
     ],
     "explain": "The stored chemical energy becomes electrical energy."
    },
    {
     "q": "When the switch is closed, which energy change happens in the bulb?",
     "answer": "Electrical energy to light and thermal energy",
     "options": [
      "Electrical energy to light and thermal energy",
      "Light energy to electrical energy",
      "Kinetic energy to sound energy",
      "Chemical energy to elastic energy"
     ],
     "explain": "The bulb glows and gets warm."
    },
    {
     "q": "What happens to the energy in a battery-and-bulb circuit over time?",
     "answer": "Chemical → electrical → light and thermal, and the heat moves into the air",
     "options": [
      "Chemical → electrical → light and thermal, and the heat moves into the air",
      "The energy is used up and destroyed",
      "Light → electrical → chemical",
      "The battery creates new energy forever"
     ],
     "explain": "The thermal energy transfers to the surrounding air. It is not lost."
    },
    {
     "q": "A lamp is plugged in and the bulb feels hot. The heat is an example of...",
     "answer": "Electrical energy transforming into wasted thermal energy",
     "options": [
      "Electrical energy transforming into wasted thermal energy",
      "Energy being created from nothing",
      "Energy being destroyed",
      "Useful light energy"
     ],
     "explain": "Not all the electrical energy becomes light. Some becomes heat."
    },
    {
     "q": "A lamp gives off only part of its energy as light. Why?",
     "answer": "Some of the energy is emitted as heat",
     "options": [
      "Some of the energy is emitted as heat",
      "Some of the energy is lost during the transformation",
      "Light energy is not as strong as electrical energy",
      "Some of the energy is destroyed in the wire"
     ],
     "explain": "Energy is never lost. The rest becomes thermal energy."
    },
    {
     "q": "A device transforms electrical energy into kinetic and sound energy. Which device is it most likely to be?",
     "answer": "A fan",
     "options": [
      "A fan",
      "A lamp",
      "A flashlight",
      "A speaker"
     ],
     "explain": "A fan's blades move (kinetic) and it hums (sound)."
    },
    {
     "q": "A device transforms electrical energy into light and thermal energy. Which is it most likely to be?",
     "answer": "A lamp",
     "options": [
      "A lamp",
      "A fan",
      "A speaker",
      "A doorbell"
     ],
     "explain": "A lamp gives light and gets warm."
    },
    {
     "q": "Which device transforms kinetic energy into electrical energy?",
     "answer": "A wind turbine",
     "options": [
      "A wind turbine",
      "A solar panel",
      "A fireplace",
      "A stove"
     ],
     "explain": "Moving air turns the blades. That motion is turned into electrical energy."
    },
    {
     "q": "When you burn wood in a campfire, the chemical energy in the wood is transformed into...",
     "answer": "Thermal (heat) energy and radiant (light) energy",
     "options": [
      "Thermal (heat) energy and radiant (light) energy",
      "Electrical energy and sound",
      "Kinetic energy and elastic energy",
      "Gravitational energy and magnetic energy"
     ],
     "explain": "A fire gives heat and light."
    },
    {
     "q": "A battery powers a small fan. What happens to the energy?",
     "answer": "Stored chemical potential energy becomes the kinetic energy of the spinning blades",
     "options": [
      "Stored chemical potential energy becomes the kinetic energy of the spinning blades",
      "Kinetic energy is stored in the battery",
      "The fan creates energy for the battery"
     ],
     "explain": "Chemical → electrical → kinetic."
    },
    {
     "q": "Turning on a switch makes a toy car move. Which energy is stored at the start and what does it become?",
     "answer": "Chemical potential energy becomes kinetic energy",
     "options": [
      "Chemical potential energy becomes kinetic energy",
      "Kinetic energy becomes chemical energy",
      "Elastic energy becomes sound energy"
     ],
     "explain": "The battery's chemical energy ends up as motion."
    },
    {
     "q": "How does a battery show chemical potential energy?",
     "answer": "Energy is stored in chemical bonds and released as electrical energy when the circuit is complete",
     "options": [
      "Energy is stored in chemical bonds and released as electrical energy when the circuit is complete",
      "It is always moving inside",
      "It is stored because the battery is up high"
     ],
     "explain": "Complete the circuit and the stored energy is released."
    },
    {
     "q": "The thermal energy from a hot bulb goes into the air around it. Is that energy lost?",
     "answer": "No. It has moved from one place to another",
     "options": [
      "No. It has moved from one place to another",
      "Yes. Heat is destroyed energy",
      "Yes. It disappears once the bulb cools"
     ],
     "explain": "Energy that spreads out is transferred, not destroyed."
    },
    {
     "q": "A solar panel transforms which energy into electrical energy?",
     "answer": "Radiant (light) energy",
     "options": [
      "Radiant (light) energy",
      "Kinetic energy",
      "Sound energy",
      "Chemical energy"
     ],
     "explain": "A solar panel uses sunlight."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Battery",
      "b": "Stores chemical energy. In a circuit it becomes electrical energy."
     },
     {
      "f": "Light bulb",
      "b": "Electrical → light and thermal."
     },
     {
      "f": "Fan",
      "b": "Electrical → kinetic and sound."
     },
     {
      "f": "Wind turbine",
      "b": "Kinetic → electrical."
     },
     {
      "f": "Campfire",
      "b": "Chemical → thermal and light."
     },
     {
      "f": "Wasted heat",
      "b": "Energy that became thermal instead of something useful. It is not destroyed."
     }
    ],
    "sort": {
     "a": "Starts with electrical energy",
     "b": "Starts with chemical energy",
     "items": [
      [
       "A plugged-in lamp",
       "a"
      ],
      [
       "A campfire",
       "b"
      ],
      [
       "A plugged-in fan",
       "a"
      ],
      [
       "A battery",
       "b"
      ],
      [
       "A speaker",
       "a"
      ],
      [
       "Burning gasoline",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Trace the energy in a flashlight from the battery to the light.",
     "s": [
      "The battery stores chemical energy.",
      "When you switch it on, chemical energy transforms into electrical energy.",
      "In the bulb, electrical energy transforms into light and thermal energy.",
      "The heat moves into the air. No energy was destroyed."
     ]
    }
   },
   "teach": "Explain what happens to the energy in a circuit with a battery and a light bulb. Is any energy lost?"
  },
  {
   "key": "sci_life",
   "subject": "Science",
   "unit": "6.8B · Energy in systems",
   "icon": "WEB",
   "title": "Photosynthesis and food webs",
   "blurb": "From the 6.8B test review and Energy Test Review key.",
   "learn": [
    {
     "h": "Photosynthesis is a transformation",
     "p": [
      "Sunlight carries radiant energy.",
      "A plant's leaves absorb it and change it into chemical energy stored in sugar (glucose).",
      "It is a transformation, not a transfer, because the energy changes type."
     ],
     "ex": "Radiant (Sun) → chemical (glucose)",
     "check": {
      "q": "Which transformation happens in photosynthesis?",
      "options": [
       "Radiant → chemical",
       "Chemical → radiant",
       "Kinetic → potential"
      ],
      "answer": "Radiant → chemical"
     }
    },
    {
     "h": "Energy moves up the food web",
     "p": [
      "A producer makes its own food. Plants are producers.",
      "When an animal eats a plant, it gets the chemical energy stored in the plant.",
      "In a food web, each arrow points from the food to the eater. The arrow shows where the energy goes."
     ],
     "ex": "Grass → grasshopper → frog → hawk",
     "check": {
      "q": "In a food web, what does each arrow show?",
      "options": [
       "The food points to the eater",
       "The eater points to its food"
      ],
      "answer": "The food points to the eater"
     }
    },
    {
     "h": "Why not 100 percent?",
     "p": [
      "An animal uses most of the energy it eats to live: to move, grow and keep warm.",
      "That energy is given off as thermal energy (heat). So less energy is passed on at each step.",
      "The energy is not destroyed. It changes form and spreads out."
     ],
     "ex": "A snake uses energy to move and make body heat. A hawk that eats the snake gets only what is left.",
     "check": {
      "q": "Where does the energy go that is not passed up the food web?",
      "options": [
       "It is given off as heat",
       "It is destroyed",
       "It turns into sunlight"
      ],
      "answer": "It is given off as heat"
     }
    }
   ],
   "bank": [
    {
     "q": "Which energy transformation occurs during photosynthesis?",
     "answer": "Radiant (Sun) → chemical (glucose)",
     "options": [
      "Radiant (Sun) → chemical (glucose)",
      "Chemical (glucose) → radiant (Sun)",
      "Thermal → mechanical",
      "Kinetic → potential"
     ],
     "explain": "The plant changes light into chemical energy stored in sugar."
    },
    {
     "q": "In photosynthesis, a plant takes radiant energy from the sun and changes it into what form?",
     "answer": "Chemical energy stored in sugar",
     "options": [
      "Chemical energy stored in sugar",
      "Kinetic energy of moving wind",
      "Elastic energy in a bent stem",
      "Gravitational potential energy in leaves"
     ],
     "explain": "Sugar stores chemical energy."
    },
    {
     "q": "Why is photosynthesis called a transformation of energy rather than a transfer?",
     "answer": "Light energy from the Sun changes into chemical energy",
     "options": [
      "Light energy from the Sun changes into chemical energy",
      "The energy only moves from the Sun to the plant without changing",
      "The plant creates new energy",
      "The energy is destroyed in the leaf"
     ],
     "explain": "A transformation is a change of type."
    },
    {
     "q": "How does energy get from the sun into a plant's sugar?",
     "answer": "Leaves absorb radiant energy and change it into chemical energy",
     "options": [
      "Leaves absorb radiant energy and change it into chemical energy",
      "Roots pull thermal energy from the soil",
      "Wind pushes kinetic energy into the stem",
      "The plant makes energy from nothing"
     ],
     "explain": "The energy changes form. None is created or lost."
    },
    {
     "q": "In a food web, a cow eats grass. Where does the cow's energy come from?",
     "answer": "The chemical energy stored in the grass",
     "options": [
      "The chemical energy stored in the grass",
      "The kinetic energy of the wind blowing the grass",
      "The gravitational energy of the grass standing up",
      "The thermal energy from the soil"
     ],
     "explain": "Food stores chemical energy."
    },
    {
     "q": "In a food web, what does each arrow show?",
     "answer": "The food points to the eater",
     "options": [
      "The food points to the eater",
      "The eater points to its food",
      "The sun points to every organism",
      "The top predator points to the grass"
     ],
     "explain": "The arrow follows the energy: from what is eaten to what eats it."
    },
    {
     "q": "In a meadow food web with grass, a grasshopper, a frog and a hawk, which is the producer?",
     "answer": "The grass",
     "options": [
      "The grass",
      "The grasshopper",
      "The frog",
      "The hawk"
     ],
     "explain": "Producers make their own food from sunlight. Plants are producers."
    },
    {
     "q": "When a hawk eats a snake, why doesn't the hawk get 100% of the energy the snake had?",
     "answer": "The snake used some energy to move and make body heat before it was eaten",
     "options": [
      "The snake used some energy to move and make body heat before it was eaten",
      "The energy disappeared into the air",
      "The hawk cannot digest chemical energy",
      "Energy transfer is always 100% efficient"
     ],
     "explain": "Most energy is used for life processes and given off as heat."
    },
    {
     "q": "Energy in a food web gets smaller at each step. Where does the rest go?",
     "answer": "It is used for life processes and given off as thermal energy",
     "options": [
      "It is used for life processes and given off as thermal energy",
      "It is destroyed",
      "It goes back to the sun",
      "It turns into more grass"
     ],
     "explain": "Energy is not destroyed. It changes form and spreads out."
    },
    {
     "q": "What is the first source of energy for almost every food web?",
     "answer": "The Sun",
     "options": [
      "The Sun",
      "The soil",
      "The top predator",
      "The wind"
     ],
     "explain": "Producers capture radiant energy from the Sun."
    },
    {
     "q": "A student uses energy from their lunch to kick a ball. Which transformation is that?",
     "answer": "Chemical energy to kinetic energy",
     "options": [
      "Chemical energy to kinetic energy",
      "Kinetic energy to chemical energy",
      "Radiant energy to sound energy"
     ],
     "explain": "Food stores chemical energy. The kick is motion."
    },
    {
     "q": "Which arrow is drawn correctly?",
     "answer": "Grass → grasshopper",
     "options": [
      "Grass → grasshopper",
      "Grasshopper → grass",
      "Hawk → frog",
      "Frog → grasshopper"
     ],
     "explain": "The arrow points from the food to the eater."
    },
    {
     "q": "Which form of energy is stored in glucose?",
     "answer": "Chemical energy",
     "options": [
      "Chemical energy",
      "Radiant energy",
      "Kinetic energy",
      "Elastic energy"
     ],
     "explain": "Glucose is a sugar. Sugars store chemical energy."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Photosynthesis",
      "b": "Plants change radiant energy from the Sun into chemical energy stored in sugar."
     },
     {
      "f": "Glucose",
      "b": "The sugar a plant makes. It stores chemical energy."
     },
     {
      "f": "Producer",
      "b": "An organism that makes its own food. Plants."
     },
     {
      "f": "Food web arrows",
      "b": "Point from the food to the eater. They show where the energy goes."
     },
     {
      "f": "Why less energy at each step?",
      "b": "Most is used for life processes and given off as heat."
     },
     {
      "f": "Is that energy destroyed?",
      "b": "No. It changes form and spreads out."
     }
    ],
    "sort": {
     "a": "Producer",
     "b": "Consumer",
     "items": [
      [
       "Grass",
       "a"
      ],
      [
       "Grasshopper",
       "b"
      ],
      [
       "Oak tree",
       "a"
      ],
      [
       "Frog",
       "b"
      ],
      [
       "Algae",
       "a"
      ],
      [
       "Hawk",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Follow the energy: Sun, grass, cow.",
     "s": [
      "The Sun gives off radiant energy.",
      "The grass absorbs it and transforms it into chemical energy stored in sugar.",
      "The cow eats the grass and gets that chemical energy.",
      "The cow uses most of it to live and gives it off as heat. No energy is destroyed."
     ]
    }
   },
   "teach": "Explain how energy gets from the Sun to a hawk in a food web. Why does the hawk not get all of it?"
  },
  {
   "key": "ela_genre",
   "subject": "English Language Arts",
   "unit": "Semester 1 review",
   "icon": "Aa",
   "title": "Genres: fiction, nonfiction, poetry, drama",
   "blurb": "This week's genre review.",
   "learn": [
    {
     "h": "Fiction or nonfiction?",
     "p": [
      "Fiction is a made-up story. It has characters, a setting, a plot and a theme.",
      "Nonfiction is about real people, places and events. Its job is to inform, explain or persuade."
     ],
     "ex": "The Wild Robot: fiction.\nAn article about how robots are built: nonfiction.",
     "check": {
      "q": "A made-up story with characters and a plot is...",
      "options": [
       "Fiction",
       "Nonfiction"
      ],
      "answer": "Fiction"
     }
    },
    {
     "h": "Poetry",
     "p": [
      "Poetry is written in lines and stanzas, not sentences and paragraphs.",
      "Poets use rhyme, rhythm and figurative language to create a feeling or a picture in your mind."
     ],
     "ex": "A stanza is a group of lines, like a paragraph in a poem.",
     "check": {
      "q": "A group of lines in a poem is called a...",
      "options": [
       "Stanza",
       "Paragraph",
       "Scene"
      ],
      "answer": "Stanza"
     }
    },
    {
     "h": "Drama",
     "p": [
      "Drama is a story written to be performed. It is told through dialogue.",
      "It is split into acts and scenes. Stage directions tell the actors what to do."
     ],
     "ex": "Dr. Jekyll and Mr. Hyde, written as a play: drama.",
     "check": {
      "q": "Which genre is written to be performed on a stage?",
      "options": [
       "Drama",
       "Poetry",
       "Nonfiction"
      ],
      "answer": "Drama"
     }
    }
   ],
   "bank": [
    {
     "q": "Which genre tells about real people, places and events?",
     "answer": "Nonfiction",
     "options": [
      "Nonfiction",
      "Fiction",
      "Drama",
      "Poetry"
     ],
     "explain": "Nonfiction is factual."
    },
    {
     "q": "Which genre is written in lines and stanzas?",
     "answer": "Poetry",
     "options": [
      "Poetry",
      "Drama",
      "Nonfiction",
      "Fiction"
     ],
     "explain": "Poems are built from lines grouped into stanzas."
    },
    {
     "q": "Which genre is told mostly through dialogue and stage directions?",
     "answer": "Drama",
     "options": [
      "Drama",
      "Poetry",
      "Nonfiction",
      "Fiction"
     ],
     "explain": "A drama is a script for actors."
    },
    {
     "q": "A story about a robot who learns to live with animals on an island is...",
     "answer": "Fiction",
     "options": [
      "Fiction",
      "Nonfiction",
      "Drama"
     ],
     "explain": "It is a made-up story told in paragraphs."
    },
    {
     "q": "A biography of a real inventor is...",
     "answer": "Nonfiction",
     "options": [
      "Nonfiction",
      "Fiction",
      "Poetry",
      "Drama"
     ],
     "explain": "A biography tells the true story of a real person's life."
    },
    {
     "q": "What is the plot of a story?",
     "answer": "The events that happen, in order",
     "options": [
      "The events that happen, in order",
      "Where and when it happens",
      "The lesson of the story",
      "The person telling the story"
     ],
     "explain": "Plot is what happens."
    },
    {
     "q": "What is the setting of a story?",
     "answer": "Where and when it happens",
     "options": [
      "Where and when it happens",
      "The main problem",
      "The lesson or message",
      "The main character"
     ],
     "explain": "Setting is the time and place."
    },
    {
     "q": "What is the theme of a story?",
     "answer": "The message or lesson about life",
     "options": [
      "The message or lesson about life",
      "The list of characters",
      "The title",
      "The place it happens"
     ],
     "explain": "Theme is the big idea the author wants you to take away."
    },
    {
     "q": "The problem a character faces in a story is called the...",
     "answer": "Conflict",
     "options": [
      "Conflict",
      "Setting",
      "Theme",
      "Stanza"
     ],
     "explain": "Conflict is the struggle that drives the plot."
    },
    {
     "q": "What is the main purpose of most nonfiction?",
     "answer": "To inform or explain",
     "options": [
      "To inform or explain",
      "To be performed on stage",
      "To rhyme",
      "To tell a made-up story"
     ],
     "explain": "Nonfiction gives real information."
    },
    {
     "q": "\"The wind whispered through the trees\" is an example of...",
     "answer": "Personification",
     "options": [
      "Personification",
      "Simile",
      "Rhyme",
      "Dialogue"
     ],
     "explain": "The wind is given a human action: whispering."
    },
    {
     "q": "\"Her smile was as bright as the sun\" is an example of...",
     "answer": "A simile",
     "options": [
      "A simile",
      "A metaphor",
      "Personification",
      "A stage direction"
     ],
     "explain": "A simile compares two things using like or as."
    },
    {
     "q": "\"The classroom was a zoo\" is an example of...",
     "answer": "A metaphor",
     "options": [
      "A metaphor",
      "A simile",
      "Rhyme",
      "A fact"
     ],
     "explain": "A metaphor says one thing is another, without like or as."
    },
    {
     "q": "Words in a play that tell actors how to move or speak are called...",
     "answer": "Stage directions",
     "options": [
      "Stage directions",
      "Dialogue",
      "Stanzas",
      "Captions"
     ],
     "explain": "They are usually in italics or parentheses."
    },
    {
     "q": "Which features would you expect in a nonfiction article?",
     "answer": "Headings, captions and diagrams",
     "options": [
      "Headings, captions and diagrams",
      "Acts and scenes",
      "Stanzas and rhyme",
      "A cast of characters"
     ],
     "explain": "Text features help readers find and understand information."
    },
    {
     "q": "Who is the narrator?",
     "answer": "The voice that tells the story",
     "options": [
      "The voice that tells the story",
      "The author's best friend",
      "The main problem",
      "The person who performs it"
     ],
     "explain": "The narrator tells the story to the reader."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Fiction",
      "b": "A made-up story with characters, setting, plot and theme."
     },
     {
      "f": "Nonfiction",
      "b": "Writing about real people, places and events. It informs or explains."
     },
     {
      "f": "Poetry",
      "b": "Written in lines and stanzas. Uses rhyme, rhythm and figurative language."
     },
     {
      "f": "Drama",
      "b": "A story written to be performed. Told through dialogue and stage directions."
     },
     {
      "f": "Theme",
      "b": "The message or lesson about life."
     },
     {
      "f": "Stanza",
      "b": "A group of lines in a poem."
     }
    ],
    "sort": {
     "a": "Fiction",
     "b": "Nonfiction",
     "items": [
      [
       "A novel about a talking robot",
       "a"
      ],
      [
       "A news article",
       "b"
      ],
      [
       "A fairy tale",
       "a"
      ],
      [
       "A biography",
       "b"
      ],
      [
       "A science fiction story",
       "a"
      ],
      [
       "A how-to guide",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "You are given a text. How do you tell which genre it is?",
     "s": [
      "Look at the shape. Lines and stanzas mean poetry.",
      "Character names followed by their words, plus stage directions, mean drama.",
      "Paragraphs about real facts, with headings or captions, mean nonfiction.",
      "Paragraphs telling a made-up story mean fiction."
     ]
    }
   },
   "teach": "Explain how you can tell a poem, a drama, a fiction story and a nonfiction article apart."
  },
  {
   "key": "ela_drama",
   "subject": "English Language Arts",
   "unit": "Semester 1 review",
   "icon": "Act",
   "title": "Elements of drama and making inferences",
   "blurb": "From the drama unit (Nov 16 to Dec 4).",
   "learn": [
    {
     "h": "The parts of a play",
     "p": [
      "A play is divided into acts. Acts are divided into scenes.",
      "The cast of characters lists who is in the play. The script is the written text."
     ],
     "ex": "Act 1, Scene 2 means the second scene of the first act.",
     "check": {
      "q": "A play is divided into acts, and acts are divided into...",
      "options": [
       "Scenes",
       "Stanzas",
       "Chapters"
      ],
      "answer": "Scenes"
     }
    },
    {
     "h": "Dialogue and stage directions",
     "p": [
      "Dialogue is the words the characters say. It comes after the character's name.",
      "Stage directions tell actors how to move or speak. They are not read aloud."
     ],
     "ex": "JIMMY: (quietly, looking at the door) I have to go.\n\"(quietly, looking at the door)\" is the stage direction.",
     "check": {
      "q": "In a script, the words in parentheses are usually...",
      "options": [
       "Stage directions",
       "Dialogue",
       "The title"
      ],
      "answer": "Stage directions"
     }
    },
    {
     "h": "Making inferences",
     "p": [
      "An inference is a smart guess. You use clues from the text plus what you already know.",
      "In a play there is often no narrator to explain feelings, so you infer them from what characters say and do."
     ],
     "ex": "A character slams the door and will not speak.\nInference: the character is angry.",
     "check": {
      "q": "An inference is based on...",
      "options": [
       "Text clues plus what you already know",
       "Only the title",
       "A wild guess"
      ],
      "answer": "Text clues plus what you already know"
     }
    }
   ],
   "bank": [
    {
     "q": "What is dialogue?",
     "answer": "The words the characters speak",
     "options": [
      "The words the characters speak",
      "Directions for the actors",
      "The list of characters",
      "The place the play happens"
     ],
     "explain": "Dialogue is the conversation."
    },
    {
     "q": "What do stage directions do?",
     "answer": "Tell actors how to move, speak or what the stage looks like",
     "options": [
      "Tell actors how to move, speak or what the stage looks like",
      "Tell the audience the theme",
      "List the rhyming words",
      "Give the author's biography"
     ],
     "explain": "They guide the performance."
    },
    {
     "q": "What is a script?",
     "answer": "The written text of a play",
     "options": [
      "The written text of a play",
      "A group of lines in a poem",
      "A true story",
      "A summary of a novel"
     ],
     "explain": "Actors read from the script."
    },
    {
     "q": "The list of people in a play is called the...",
     "answer": "Cast of characters",
     "options": [
      "Cast of characters",
      "Glossary",
      "Table of contents",
      "Stanza"
     ],
     "explain": "It appears at the start of the script."
    },
    {
     "q": "What is a scene?",
     "answer": "A smaller part of an act, in one time and place",
     "options": [
      "A smaller part of an act, in one time and place",
      "The lesson of the play",
      "The whole play",
      "A stage direction"
     ],
     "explain": "A new scene usually means a new time or place."
    },
    {
     "q": "A playwright is...",
     "answer": "The person who writes a play",
     "options": [
      "The person who writes a play",
      "The main actor",
      "The person who builds the stage",
      "The narrator"
     ],
     "explain": "Playwright means play writer."
    },
    {
     "q": "Objects that actors use on stage are called...",
     "answer": "Props",
     "options": [
      "Props",
      "Acts",
      "Captions",
      "Themes"
     ],
     "explain": "A letter, a key or a cup can be props."
    },
    {
     "q": "In a drama, how do you mostly learn what a character is like?",
     "answer": "From what the character says and does",
     "options": [
      "From what the character says and does",
      "From the table of contents",
      "From long descriptions by a narrator",
      "From the rhyme scheme"
     ],
     "explain": "Dialogue and actions reveal character."
    },
    {
     "q": "A character keeps checking the clock and tapping her foot. What can you infer?",
     "answer": "She is impatient or nervous",
     "options": [
      "She is impatient or nervous",
      "She is asleep",
      "She is very calm",
      "She is hungry"
     ],
     "explain": "The actions are clues to her feelings."
    },
    {
     "q": "A character says \"I'm fine\" while wiping away tears. What can you infer?",
     "answer": "The character is upset but hiding it",
     "options": [
      "The character is upset but hiding it",
      "The character is truly fine",
      "The character is laughing",
      "The character is bored"
     ],
     "explain": "The action tells you more than the words."
    },
    {
     "q": "Which is the best evidence for an inference?",
     "answer": "A quote or detail from the text",
     "options": [
      "A quote or detail from the text",
      "Your favorite part",
      "The number of pages",
      "What a friend thinks"
     ],
     "explain": "Inferences must be supported by the text."
    },
    {
     "q": "In Dr. Jekyll and Mr. Hyde, one man has two very different sides. That idea, that people can have good and bad in them, is the...",
     "answer": "Theme",
     "options": [
      "Theme",
      "Setting",
      "Stage direction",
      "Cast"
     ],
     "explain": "A theme is a message about life."
    },
    {
     "q": "What is a monologue?",
     "answer": "A long speech by one character",
     "options": [
      "A long speech by one character",
      "A talk between two characters",
      "A list of props",
      "The end of a scene"
     ],
     "explain": "Mono means one."
    },
    {
     "q": "How is a drama different from a fiction story?",
     "answer": "It is written as dialogue to be performed",
     "options": [
      "It is written as dialogue to be performed",
      "It is always true",
      "It never has characters",
      "It has no plot"
     ],
     "explain": "Both tell stories, but a drama is a script."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Act",
      "b": "A large part of a play."
     },
     {
      "f": "Scene",
      "b": "A smaller part of an act, in one time and place."
     },
     {
      "f": "Dialogue",
      "b": "The words the characters speak."
     },
     {
      "f": "Stage directions",
      "b": "Notes that tell actors how to move or speak. Not read aloud."
     },
     {
      "f": "Playwright",
      "b": "The person who writes a play."
     },
     {
      "f": "Inference",
      "b": "A smart guess from text clues plus what you already know."
     }
    ],
    "sort": {
     "a": "Dialogue",
     "b": "Stage direction",
     "items": [
      [
       "\"I have to go.\"",
       "a"
      ],
      [
       "(slams the door)",
       "b"
      ],
      [
       "\"Where were you?\"",
       "a"
      ],
      [
       "(whispering)",
       "b"
      ],
      [
       "\"It wasn't me!\"",
       "a"
      ],
      [
       "(lights dim)",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "A character in a play reads a letter, crumples it and throws it in the fire. How does the character feel?",
     "s": [
      "Find the clues: crumples the letter, throws it in the fire.",
      "Think about what you know: people destroy things that upset them.",
      "Put them together: the letter had bad or upsetting news.",
      "Inference: the character is angry or upset. The evidence is the action."
     ]
    }
   },
   "teach": "Explain what an inference is. Give an example using something a character does."
  },
  {
   "key": "ela_nonfic",
   "subject": "English Language Arts",
   "unit": "Semester 1 review",
   "icon": "¶",
   "title": "Text features and text structures",
   "blurb": "From the nonfiction unit (October).",
   "learn": [
    {
     "h": "Text features",
     "p": [
      "Text features are the parts of a nonfiction text that are not the main paragraphs.",
      "They help you find information and understand it."
     ],
     "viz": {
      "type": "grid",
      "head": [
       "Feature",
       "What it does"
      ],
      "rows": [
       [
        "Heading",
        "Tells what a section is about"
       ],
       [
        "Caption",
        "Explains a picture"
       ],
       [
        "Bold word",
        "Marks an important term"
       ],
       [
        "Glossary",
        "Gives meanings of key words"
       ],
       [
        "Diagram",
        "Shows the parts of something"
       ]
      ]
     },
     "ex": "Not sure what a section is about? Read the heading first.",
     "check": {
      "q": "Which text feature explains a picture?",
      "options": [
       "Caption",
       "Glossary",
       "Index"
      ],
      "answer": "Caption"
     }
    },
    {
     "h": "Text structures",
     "p": [
      "Text structure is how an author organizes the information.",
      "The five common ones: description, sequence, compare and contrast, cause and effect, problem and solution."
     ],
     "ex": "Signal words help you spot the structure.\nFirst, next, finally: sequence.\nBecause, as a result: cause and effect.",
     "check": {
      "q": "\"First, next, then, finally\" signal which structure?",
      "options": [
       "Sequence",
       "Compare and contrast",
       "Problem and solution"
      ],
      "answer": "Sequence"
     }
    },
    {
     "h": "Main idea and details",
     "p": [
      "The main idea is what the text is mostly about.",
      "Supporting details are the facts and examples that prove or explain the main idea."
     ],
     "ex": "Main idea: Bees are important to farms.\nDetail: Bees pollinate many fruit crops.",
     "check": {
      "q": "The main idea is...",
      "options": [
       "What the text is mostly about",
       "One small fact",
       "The first word"
      ],
      "answer": "What the text is mostly about"
     }
    }
   ],
   "bank": [
    {
     "q": "Which text feature tells you what a section is about?",
     "answer": "Heading",
     "options": [
      "Heading",
      "Caption",
      "Glossary",
      "Index"
     ],
     "explain": "Headings label sections."
    },
    {
     "q": "Where would you look to find the meaning of a bold word?",
     "answer": "The glossary",
     "options": [
      "The glossary",
      "The title page",
      "The caption",
      "The heading"
     ],
     "explain": "A glossary is a mini dictionary at the back."
    },
    {
     "q": "Which text feature lists topics in ABC order with page numbers?",
     "answer": "The index",
     "options": [
      "The index",
      "The table of contents",
      "The glossary",
      "A caption"
     ],
     "explain": "The index is at the back, in alphabetical order."
    },
    {
     "q": "Which text feature lists chapters in the order they appear?",
     "answer": "The table of contents",
     "options": [
      "The table of contents",
      "The index",
      "The glossary",
      "A diagram"
     ],
     "explain": "It is at the front of the book."
    },
    {
     "q": "A labeled drawing that shows the parts of something is a...",
     "answer": "Diagram",
     "options": [
      "Diagram",
      "Caption",
      "Heading",
      "Glossary"
     ],
     "explain": "Diagrams show how something looks or works."
    },
    {
     "q": "\"Unlike frogs, toads have dry, bumpy skin. Both are amphibians.\" Which text structure is this?",
     "answer": "Compare and contrast",
     "options": [
      "Compare and contrast",
      "Sequence",
      "Cause and effect",
      "Problem and solution"
     ],
     "explain": "Unlike and both are signal words for comparing."
    },
    {
     "q": "\"Because the river flooded, the town lost power.\" Which text structure is this?",
     "answer": "Cause and effect",
     "options": [
      "Cause and effect",
      "Sequence",
      "Description",
      "Compare and contrast"
     ],
     "explain": "Because signals a cause."
    },
    {
     "q": "\"Too much trash was filling the park. So students started a recycling club.\" Which structure?",
     "answer": "Problem and solution",
     "options": [
      "Problem and solution",
      "Compare and contrast",
      "Sequence",
      "Description"
     ],
     "explain": "A problem is stated, then how it was solved."
    },
    {
     "q": "\"First mix the flour. Next add the eggs. Finally bake.\" Which structure?",
     "answer": "Sequence",
     "options": [
      "Sequence",
      "Cause and effect",
      "Problem and solution",
      "Compare and contrast"
     ],
     "explain": "Steps in order."
    },
    {
     "q": "A paragraph that tells what a rainforest looks, sounds and smells like uses which structure?",
     "answer": "Description",
     "options": [
      "Description",
      "Sequence",
      "Problem and solution",
      "Cause and effect"
     ],
     "explain": "It describes a topic with details."
    },
    {
     "q": "Which signal words point to cause and effect?",
     "answer": "Because, so, as a result",
     "options": [
      "Because, so, as a result",
      "First, next, last",
      "Both, unlike, however",
      "For example, such as"
     ],
     "explain": "They link what happened to why."
    },
    {
     "q": "What are supporting details?",
     "answer": "Facts and examples that explain the main idea",
     "options": [
      "Facts and examples that explain the main idea",
      "The title and author",
      "The page numbers",
      "Words in the glossary"
     ],
     "explain": "Details back up the main idea."
    },
    {
     "q": "Literary nonfiction is...",
     "answer": "A true story told like a story",
     "options": [
      "A true story told like a story",
      "A made-up story",
      "A poem about nature",
      "A play"
     ],
     "explain": "It is factual but uses storytelling."
    },
    {
     "q": "What is the author's purpose in a text that explains how volcanoes erupt?",
     "answer": "To inform",
     "options": [
      "To inform",
      "To entertain",
      "To persuade you to buy something"
     ],
     "explain": "It gives information."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Text features",
      "b": "Headings, captions, bold words, diagrams, glossary, index. They help you find and understand information."
     },
     {
      "f": "Text structure",
      "b": "How the author organizes the information."
     },
     {
      "f": "Sequence",
      "b": "Events or steps in order. First, next, finally."
     },
     {
      "f": "Compare and contrast",
      "b": "How things are alike and different. Both, unlike, however."
     },
     {
      "f": "Cause and effect",
      "b": "What happened and why. Because, so, as a result."
     },
     {
      "f": "Main idea",
      "b": "What the text is mostly about."
     }
    ],
    "sort": {
     "a": "Cause and effect words",
     "b": "Sequence words",
     "items": [
      [
       "because",
       "a"
      ],
      [
       "first",
       "b"
      ],
      [
       "as a result",
       "a"
      ],
      [
       "next",
       "b"
      ],
      [
       "so",
       "a"
      ],
      [
       "finally",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "How do you find the text structure of a paragraph?",
     "s": [
      "Read it once and ask: what is the author doing?",
      "Look for signal words: first, because, both, problem.",
      "Match them: order means sequence, why means cause and effect, alike and different means compare and contrast.",
      "Check: does the whole paragraph fit that pattern?"
     ]
    }
   },
   "teach": "Pick two text structures and explain how you can tell them apart. Use signal words."
  },
  {
   "key": "ela_sent",
   "subject": "English Language Arts",
   "unit": "Semester 1 review",
   "icon": ", and",
   "title": "Sentences, conjunctions and adverbs",
   "blurb": "From the grammar lessons (September and October).",
   "learn": [
    {
     "h": "Simple and compound sentences",
     "p": [
      "A simple sentence has one complete thought: a subject and a verb.",
      "A compound sentence joins two complete thoughts with a comma and a conjunction."
     ],
     "ex": "Simple: The dog barked.\nCompound: The dog barked, and the cat ran.",
     "check": {
      "q": "\"The dog barked, and the cat ran.\" This sentence is...",
      "options": [
       "Compound",
       "Simple"
      ],
      "answer": "Compound"
     }
    },
    {
     "h": "Conjunctions: FANBOYS",
     "p": [
      "The joining words for compound sentences are for, and, nor, but, or, yet, so. The first letters spell FANBOYS.",
      "Put a comma before the conjunction when it joins two complete thoughts."
     ],
     "ex": "I wanted to play, but it started to rain.",
     "check": {
      "q": "Which word is a FANBOYS conjunction?",
      "options": [
       "but",
       "because",
       "quickly"
      ],
      "answer": "but"
     }
    },
    {
     "h": "Complex sentences and adverbs",
     "p": [
      "A complex sentence has one complete thought and one part that cannot stand alone. That part starts with a word like because, when, if or although.",
      "An adverb describes a verb. It tells how, when or where. Many end in -ly."
     ],
     "ex": "Complex: When the bell rang, we went to lunch.\nAdverb: She ran quickly. (How did she run?)",
     "check": {
      "q": "\"She ran quickly.\" Which word is the adverb?",
      "options": [
       "quickly",
       "ran",
       "She"
      ],
      "answer": "quickly"
     }
    }
   ],
   "bank": [
    {
     "q": "\"Maria reads every night.\" What kind of sentence is this?",
     "answer": "Simple",
     "options": [
      "Simple",
      "Compound",
      "Complex"
     ],
     "explain": "One subject, one verb, one complete thought."
    },
    {
     "q": "\"I studied hard, so I passed the test.\" What kind of sentence is this?",
     "answer": "Compound",
     "options": [
      "Compound",
      "Simple",
      "Complex"
     ],
     "explain": "Two complete thoughts joined by a comma and so."
    },
    {
     "q": "\"Because it was raining, we stayed inside.\" What kind of sentence is this?",
     "answer": "Complex",
     "options": [
      "Complex",
      "Simple",
      "Compound"
     ],
     "explain": "\"Because it was raining\" cannot stand alone."
    },
    {
     "q": "\"We stayed inside because it was raining.\" What kind of sentence is this?",
     "answer": "Complex",
     "options": [
      "Complex",
      "Simple",
      "Compound"
     ],
     "explain": "It still has a part starting with because that cannot stand alone."
    },
    {
     "q": "What does FANBOYS stand for?",
     "answer": "for, and, nor, but, or, yet, so",
     "options": [
      "for, and, nor, but, or, yet, so",
      "first, after, next, before, only, yes, soon",
      "fast, and, never, because, often, yet, since"
     ],
     "explain": "These seven conjunctions join complete thoughts."
    },
    {
     "q": "Which sentence uses the comma correctly?",
     "answer": "I like pizza, but my sister likes pasta.",
     "options": [
      "I like pizza, but my sister likes pasta.",
      "I like pizza but, my sister likes pasta.",
      "I like, pizza but my sister likes pasta.",
      "I like pizza but my sister, likes pasta."
     ],
     "explain": "The comma goes before the conjunction."
    },
    {
     "q": "Which conjunction fits best? \"I was tired, ___ I went to bed early.\"",
     "answer": "so",
     "options": [
      "so",
      "but",
      "or",
      "nor"
     ],
     "explain": "So shows a result."
    },
    {
     "q": "Which conjunction fits best? \"He wanted to go outside, ___ it was too cold.\"",
     "answer": "but",
     "options": [
      "but",
      "so",
      "and",
      "for"
     ],
     "explain": "But shows a contrast."
    },
    {
     "q": "Which is a complete sentence?",
     "answer": "The team won the game.",
     "options": [
      "The team won the game.",
      "Because the team won.",
      "Running down the hall.",
      "When the bell rang."
     ],
     "explain": "It has a subject and a verb and makes sense alone."
    },
    {
     "q": "\"When the bell rang.\" Why is this not a complete sentence?",
     "answer": "It does not finish the thought",
     "options": [
      "It does not finish the thought",
      "It has no capital letter",
      "It is too short",
      "It has no adverb"
     ],
     "explain": "When makes it depend on another thought."
    },
    {
     "q": "What does an adverb describe?",
     "answer": "A verb, telling how, when or where",
     "options": [
      "A verb, telling how, when or where",
      "A noun, telling what kind",
      "A person or place",
      "The subject only"
     ],
     "explain": "Adverbs add detail to the action."
    },
    {
     "q": "\"The turtle moved slowly.\" Which word is the adverb?",
     "answer": "slowly",
     "options": [
      "slowly",
      "turtle",
      "moved",
      "The"
     ],
     "explain": "Slowly tells how it moved."
    },
    {
     "q": "\"We will leave tomorrow.\" Which word is the adverb?",
     "answer": "tomorrow",
     "options": [
      "tomorrow",
      "leave",
      "We",
      "will"
     ],
     "explain": "Tomorrow tells when."
    },
    {
     "q": "Which word can start the part of a complex sentence that cannot stand alone?",
     "answer": "although",
     "options": [
      "although",
      "and",
      "but",
      "or"
     ],
     "explain": "Words like although, because, when and if do this job."
    },
    {
     "q": "\"Sam ran and jumped.\" What kind of sentence is this?",
     "answer": "Simple",
     "options": [
      "Simple",
      "Compound",
      "Complex"
     ],
     "explain": "One subject doing two things is still one complete thought."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Simple sentence",
      "b": "One complete thought."
     },
     {
      "f": "Compound sentence",
      "b": "Two complete thoughts joined by a comma and a FANBOYS word."
     },
     {
      "f": "Complex sentence",
      "b": "One complete thought plus a part that cannot stand alone."
     },
     {
      "f": "FANBOYS",
      "b": "for, and, nor, but, or, yet, so."
     },
     {
      "f": "Where does the comma go?",
      "b": "Before the conjunction in a compound sentence."
     },
     {
      "f": "Adverb",
      "b": "Describes a verb. Tells how, when or where."
     }
    ],
    "sort": {
     "a": "Compound",
     "b": "Complex",
     "items": [
      [
       "I ran, and she walked.",
       "a"
      ],
      [
       "I ran because I was late.",
       "b"
      ],
      [
       "It rained, so we left.",
       "a"
      ],
      [
       "When it rained, we left.",
       "b"
      ],
      [
       "He called, but nobody answered.",
       "a"
      ],
      [
       "If you call, I will answer.",
       "b"
      ]
     ]
    },
    "steps": {
     "q": "Is this compound or complex? \"Although it was late, we kept reading.\"",
     "s": [
      "Find the two parts: \"Although it was late\" and \"we kept reading\".",
      "Can each stand alone? \"We kept reading\" can. \"Although it was late\" cannot.",
      "One complete thought plus one that cannot stand alone.",
      "Answer: complex."
     ]
    }
   },
   "teach": "Explain the difference between a compound sentence and a complex sentence. Write one of each."
  },
  {
   "key": "ss_land",
   "subject": "Social Studies",
   "icon": "▲",
   "title": "Landforms, people and culture",
   "blurb": "Fall final, part 1 of 5.",
   "learn": [
    {
     "h": "Four landforms",
     "p": [
      "Peninsula: land just off the mainland with water on three sides.",
      "Isthmus: a narrow strip of land that connects two larger areas of land.",
      "Island: an area of land surrounded by water.",
      "Canyon: a deep valley with steep rock sides, often with a stream or river flowing through it."
     ],
     "ex": "Three sides of water = peninsula.\nWater all around = island.",
     "check": {
      "q": "Land with water on three sides is a...",
      "options": [
       "Peninsula",
       "Island",
       "Isthmus"
      ],
      "answer": "Peninsula"
     }
    },
    {
     "h": "Adapt or modify",
     "p": [
      "Adapt: you change yourself to fit into the environment.",
      "Modify: you change the environment so you can live in it."
     ],
     "ex": "Adapt: wearing a jacket, stilts on a house.\nModify: building a road, building a seawall.",
     "check": {
      "q": "Building a seawall is an example of...",
      "options": [
       "Modify",
       "Adapt"
      ],
      "answer": "Modify"
     }
    },
    {
     "h": "Culture and resources",
     "p": [
      "Culture: the way of life of a group of people with common values and beliefs. Remember HAGGERS from class.",
      "Cultural diffusion: spreading new goods, products or ideas from one culture to another.",
      "Natural resource: raw materials found in nature that are used to produce goods and services."
     ],
     "ex": "Cultural diffusion: McDonald's in Europe, religion spreading to new areas.\nNatural resources: cotton, fossil fuels, iron.",
     "check": {
      "q": "McDonald's opening in Europe is an example of...",
      "options": [
       "Cultural diffusion",
       "A natural resource",
       "Adapting"
      ],
      "answer": "Cultural diffusion"
     }
    }
   ],
   "bank": [
    {
     "q": "A narrow strip of land that connects two larger areas of land is...",
     "options": [
      "An isthmus",
      "A peninsula",
      "A canyon",
      "An island"
     ],
     "answer": "An isthmus",
     "explain": "An isthmus is the narrow land bridge between two bigger pieces of land.",
     "hint": "Think of a bridge made of land."
    },
    {
     "q": "An area of land surrounded by water is...",
     "options": [
      "An island",
      "A peninsula",
      "An isthmus",
      "A canyon"
     ],
     "answer": "An island",
     "explain": "Water is all the way around an island.",
     "hint": "Water on every side."
    },
    {
     "q": "A deep valley with steep rock sides, often with a river flowing through it, is...",
     "options": [
      "A canyon",
      "An island",
      "An isthmus",
      "A peninsula"
     ],
     "answer": "A canyon",
     "explain": "A canyon is a deep valley with steep rock walls.",
     "hint": "Steep rock sides."
    },
    {
     "q": "An area of land just off the mainland, surrounded by water on three sides, is...",
     "options": [
      "A peninsula",
      "An island",
      "A canyon",
      "An isthmus"
     ],
     "answer": "A peninsula",
     "explain": "Three sides of water and one side joined to the mainland makes a peninsula.",
     "hint": "Count the sides with water."
    },
    {
     "q": "Wearing a jacket when it is cold is an example of...",
     "options": [
      "Adapting",
      "Modifying"
     ],
     "answer": "Adapting",
     "explain": "You changed yourself to fit the environment. That is adapting.",
     "hint": "Did you change yourself or the environment?"
    },
    {
     "q": "Building a road is an example of...",
     "options": [
      "Modifying",
      "Adapting"
     ],
     "answer": "Modifying",
     "explain": "A road changes the environment. That is modifying.",
     "hint": "Did you change yourself or the environment?"
    },
    {
     "q": "Putting a house on stilts is an example of...",
     "options": [
      "Adapting",
      "Modifying"
     ],
     "answer": "Adapting",
     "explain": "The study guide lists stilts on a house as adapting: fitting into the environment.",
     "hint": "It is one of the two examples under Adapt."
    },
    {
     "q": "To change the environment so you can live in it is to...",
     "options": [
      "Modify",
      "Adapt"
     ],
     "answer": "Modify",
     "explain": "Modify means you change the environment.",
     "hint": "Seawalls and roads."
    },
    {
     "q": "The way of life of a group of people with common values and beliefs is called...",
     "options": [
      "Culture",
      "Cultural diffusion",
      "Scarcity",
      "A natural resource"
     ],
     "answer": "Culture",
     "explain": "Culture is a group's way of life.",
     "hint": "HAGGERS goes with this word."
    },
    {
     "q": "Religion spreading to new areas is an example of...",
     "options": [
      "Cultural diffusion",
      "Modifying",
      "A natural resource",
      "Scarcity"
     ],
     "answer": "Cultural diffusion",
     "explain": "Ideas moving from one culture to another is cultural diffusion.",
     "hint": "Something is spreading."
    },
    {
     "q": "Raw materials found in nature that are used to produce goods and services are...",
     "options": [
      "Natural resources",
      "Cultures",
      "Landforms",
      "Industries"
     ],
     "answer": "Natural resources",
     "explain": "Natural resources are raw materials from nature.",
     "hint": "Cotton, fossil fuels and iron are examples."
    },
    {
     "q": "Which of these is a natural resource?",
     "options": [
      "Cotton",
      "A car",
      "A road",
      "A store"
     ],
     "answer": "Cotton",
     "explain": "Cotton is found in nature. The others are made by people.",
     "hint": "Which one comes straight from nature?"
    },
    {
     "q": "Maya's town sits on land with water on three sides. The fourth side joins the mainland. Her town is on...",
     "options": [
      "A peninsula",
      "An island",
      "An isthmus",
      "A canyon"
     ],
     "answer": "A peninsula",
     "explain": "Water on three sides and joined to the mainland makes a peninsula.",
     "hint": "Count the sides with water."
    },
    {
     "q": "Two large areas of land are joined by a thin strip of land. The thin strip is...",
     "options": [
      "An isthmus",
      "A peninsula",
      "An island",
      "A canyon"
     ],
     "answer": "An isthmus",
     "explain": "An isthmus connects two larger areas of land.",
     "hint": "It connects two bigger pieces."
    },
    {
     "q": "A river flows through a deep valley with steep rock walls. This landform is...",
     "options": [
      "A canyon",
      "An isthmus",
      "A peninsula",
      "An island"
     ],
     "answer": "A canyon",
     "explain": "A canyon is a deep valley with steep rock sides, often with a river.",
     "hint": "Steep rock sides."
    },
    {
     "q": "People in a cold place wear thick coats. They are...",
     "options": [
      "Adapting",
      "Modifying"
     ],
     "answer": "Adapting",
     "explain": "They changed themselves to fit the environment.",
     "hint": "Who changed: the people or the land?"
    },
    {
     "q": "Workers clear land and build a road. They are...",
     "options": [
      "Modifying",
      "Adapting"
     ],
     "answer": "Modifying",
     "explain": "They changed the environment.",
     "hint": "Who changed: the people or the land?"
    },
    {
     "q": "Which is an example of adapting?",
     "options": [
      "Wearing a jacket",
      "Building a seawall",
      "Building a road"
     ],
     "answer": "Wearing a jacket",
     "explain": "Wearing a jacket changes you, not the environment.",
     "hint": "Two of these change the land."
    },
    {
     "q": "Which is an example of modifying?",
     "options": [
      "Building a seawall",
      "Wearing a jacket",
      "Putting a house on stilts"
     ],
     "answer": "Building a seawall",
     "explain": "A seawall changes the environment.",
     "hint": "Two of these are listed under Adapt."
    },
    {
     "q": "HAGGERS is the example in your study guide for which word?",
     "options": [
      "Culture",
      "Cultural diffusion",
      "Natural resource",
      "Canyon"
     ],
     "answer": "Culture",
     "explain": "The study guide lists HAGGERS as the example for culture.",
     "hint": "It is about a group's way of life."
    },
    {
     "q": "Iron and fossil fuels are examples of...",
     "options": [
      "Natural resources",
      "Cultural diffusion",
      "Landforms",
      "Culture"
     ],
     "answer": "Natural resources",
     "explain": "They are raw materials found in nature.",
     "hint": "They come from nature."
    },
    {
     "q": "A new idea spreads from one culture to another. This is called...",
     "options": [
      "Cultural diffusion",
      "Adapting",
      "Scarcity",
      "A natural resource"
     ],
     "answer": "Cultural diffusion",
     "explain": "Spreading goods, products or ideas between cultures is cultural diffusion.",
     "hint": "Something is spreading."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Peninsula",
      "b": "Land just off the mainland with water on three sides."
     },
     {
      "f": "Isthmus",
      "b": "A narrow strip of land that connects two larger areas of land."
     },
     {
      "f": "Island",
      "b": "An area of land surrounded by water."
     },
     {
      "f": "Canyon",
      "b": "A deep valley with steep rock sides, often with a river flowing through it."
     },
     {
      "f": "Culture",
      "b": "The way of life of a group of people with common values and beliefs."
     },
     {
      "f": "Cultural diffusion",
      "b": "Spreading new goods, products or ideas from one culture to another. Example: McDonald's in Europe."
     },
     {
      "f": "Natural resource",
      "b": "Raw materials found in nature used to produce goods and services. Examples: cotton, fossil fuels, iron."
     }
    ],
    "sort": {
     "a": "Adapt (change yourself)",
     "b": "Modify (change the environment)",
     "items": [
      [
       "Wearing a jacket",
       "a"
      ],
      [
       "Building a road",
       "b"
      ],
      [
       "Stilts on a house",
       "a"
      ],
      [
       "Building a seawall",
       "b"
      ]
     ]
    }
   },
   "teach": "Explain the difference between adapting and modifying. Give one example of each."
  },
  {
   "key": "ss_map",
   "subject": "Social Studies",
   "icon": "✛",
   "title": "Maps and the globe",
   "blurb": "Fall final, part 2 of 5.",
   "learn": [
    {
     "h": "Latitude and longitude",
     "p": [
      "Lines of latitude run across (horizontal). They measure north and south.",
      "Lines of longitude run up and down (vertical). They measure east and west.",
      "To locate a point, say the latitude first, then the longitude."
     ],
     "viz": {
      "type": "geo",
      "lat": 30,
      "lon": -60
     },
     "ex": "The red dot is at 30°N, 60°W.",
     "check": {
      "q": "Horizontal lines that measure north and south are lines of...",
      "options": [
       "Latitude",
       "Longitude"
      ],
      "answer": "Latitude"
     }
    },
    {
     "h": "Two lines split the Earth",
     "p": [
      "The equator divides the Earth into the Northern and Southern hemispheres.",
      "The prime meridian divides the Earth into the Western and Eastern hemispheres.",
      "On the map, the Tropic of Cancer is north of the equator and the Tropic of Capricorn is south of it. The Arctic Circle is near the top and the Antarctic Circle is near the bottom."
     ],
     "ex": "Equator: north and south.\nPrime meridian: west and east.",
     "check": {
      "q": "The prime meridian divides the Earth into the...",
      "options": [
       "Western and Eastern hemispheres",
       "Northern and Southern hemispheres"
      ],
      "answer": "Western and Eastern hemispheres"
     }
    },
    {
     "h": "Map tools",
     "p": [
      "Compass: a tool to help find direction on a map.",
      "Cardinal directions: the four main directions, N, S, E and W.",
      "Intermediate directions: the points halfway between them, NE, SE, NW and SW.",
      "Scale: the relationship between distance on the map and distance in real life.",
      "Legend (key): explains the colors and symbols. On your map: polar zones are cold, tropic zone is hot, and temperate zones are in between."
     ],
     "ex": "Continents on the map: North America, South America, Europe, Asia, Africa, Australia, Antarctica.\nOceans: Pacific, Atlantic, Indian, Arctic, Southern.",
     "check": {
      "q": "Which tool shows the relationship between distance on the map and distance in real life?",
      "options": [
       "Scale",
       "Compass",
       "Legend"
      ],
      "answer": "Scale"
     }
    }
   ],
   "gens": [
    "latlon",
    "latlon",
    "latlon"
   ],
   "bank": [
    {
     "q": "Vertical lines that measure east and west are lines of...",
     "options": [
      "Longitude",
      "Latitude"
     ],
     "answer": "Longitude",
     "explain": "Longitude lines run up and down and measure east and west.",
     "hint": "Long lines go from top to bottom."
    },
    {
     "q": "Horizontal lines that measure north and south are lines of...",
     "options": [
      "Latitude",
      "Longitude"
     ],
     "answer": "Latitude",
     "explain": "Latitude lines run across and measure north and south.",
     "hint": "These lines run across the map."
    },
    {
     "q": "The equator divides the Earth into the...",
     "options": [
      "Northern and Southern hemispheres",
      "Western and Eastern hemispheres"
     ],
     "answer": "Northern and Southern hemispheres",
     "explain": "The equator runs across the middle, so it splits north from south.",
     "hint": "The equator runs across."
    },
    {
     "q": "Which line divides the Earth into the Western and Eastern hemispheres?",
     "options": [
      "The prime meridian",
      "The equator",
      "The Tropic of Cancer",
      "The Arctic Circle"
     ],
     "answer": "The prime meridian",
     "explain": "The prime meridian runs up and down and splits west from east.",
     "hint": "It runs up and down."
    },
    {
     "q": "Which are the four cardinal directions?",
     "options": [
      "N, S, E, W",
      "NE, SE, NW, SW",
      "Up, down, left, right"
     ],
     "answer": "N, S, E, W",
     "explain": "Cardinal directions are the four main directions.",
     "hint": "The four main ones."
    },
    {
     "q": "NE, SE, NW and SW are called...",
     "options": [
      "Intermediate directions",
      "Cardinal directions",
      "Lines of latitude"
     ],
     "answer": "Intermediate directions",
     "explain": "They are the points halfway between the four main directions.",
     "hint": "They are in between."
    },
    {
     "q": "A tool that helps you find direction on a map is a...",
     "options": [
      "Compass",
      "Scale",
      "Legend"
     ],
     "answer": "Compass",
     "explain": "The compass shows which way is north, south, east and west.",
     "hint": "It points north."
    },
    {
     "q": "On your map's climate legend, the polar zones are...",
     "options": [
      "Cold",
      "Hot",
      "In between"
     ],
     "answer": "Cold",
     "explain": "The legend marks polar zones as cold and the tropic zone as hot.",
     "hint": "Think of the poles."
    },
    {
     "q": "On your map's climate legend, the tropic zone is...",
     "options": [
      "Hot",
      "Cold",
      "In between"
     ],
     "answer": "Hot",
     "explain": "The tropic zone is around the equator and is marked hot.",
     "hint": "It is around the equator."
    },
    {
     "q": "On the map, which tropic is north of the equator?",
     "options": [
      "Tropic of Cancer",
      "Tropic of Capricorn"
     ],
     "answer": "Tropic of Cancer",
     "explain": "The Tropic of Cancer is above the equator and the Tropic of Capricorn is below it.",
     "hint": "Capricorn is the southern one."
    },
    {
     "q": "Which of these is an ocean?",
     "options": [
      "Indian",
      "Africa",
      "Europe",
      "Antarctica"
     ],
     "answer": "Indian",
     "explain": "The Indian Ocean is on the map between Africa and Australia. The others are continents.",
     "hint": "Three of these are continents."
    },
    {
     "q": "Which continent is at the very bottom of the map?",
     "options": [
      "Antarctica",
      "Australia",
      "South America",
      "Africa"
     ],
     "answer": "Antarctica",
     "explain": "Antarctica is at the bottom, below the Antarctic Circle.",
     "hint": "It shares its name with a circle."
    },
    {
     "q": "Lines of latitude run...",
     "options": [
      "Across (horizontal)",
      "Up and down (vertical)"
     ],
     "answer": "Across (horizontal)",
     "explain": "Latitude lines are horizontal and measure north and south.",
     "hint": "Think of the equator."
    },
    {
     "q": "Lines of longitude measure...",
     "options": [
      "East and west",
      "North and south"
     ],
     "answer": "East and west",
     "explain": "Longitude lines are vertical and measure east and west.",
     "hint": "Think of the prime meridian."
    },
    {
     "q": "A city is north of the equator. Which hemisphere is it in?",
     "options": [
      "Northern",
      "Southern"
     ],
     "answer": "Northern",
     "explain": "The equator divides the Earth into Northern and Southern hemispheres.",
     "hint": "North of the equator."
    },
    {
     "q": "A city is east of the prime meridian. Which hemisphere is it in?",
     "options": [
      "Eastern",
      "Western"
     ],
     "answer": "Eastern",
     "explain": "The prime meridian divides the Earth into Western and Eastern hemispheres.",
     "hint": "East of the prime meridian."
    },
    {
     "q": "Which part of a map explains its colors and symbols?",
     "options": [
      "Legend (key)",
      "Scale",
      "Compass"
     ],
     "answer": "Legend (key)",
     "explain": "The legend, or key, tells you what the colors and symbols mean.",
     "hint": "Your map's one shows cold, hot and in between."
    },
    {
     "q": "Which of these is a cardinal direction?",
     "options": [
      "West",
      "Northeast",
      "Southwest"
     ],
     "answer": "West",
     "explain": "The cardinal directions are N, S, E and W.",
     "hint": "The four main directions have one letter."
    },
    {
     "q": "Which of these is an intermediate direction?",
     "options": [
      "Southeast",
      "South",
      "East"
     ],
     "answer": "Southeast",
     "explain": "Intermediate directions are halfway between: NE, SE, NW and SW.",
     "hint": "It has two letters."
    },
    {
     "q": "On your map's climate legend, the temperate zones are...",
     "options": [
      "In between hot and cold",
      "The coldest",
      "The hottest"
     ],
     "answer": "In between hot and cold",
     "explain": "Polar is cold, tropic is hot, and temperate is in between.",
     "hint": "Not the poles and not the equator."
    },
    {
     "q": "Which of these is a continent?",
     "options": [
      "Asia",
      "Atlantic",
      "Pacific",
      "Arctic"
     ],
     "answer": "Asia",
     "explain": "Asia is a continent. The other three are oceans.",
     "hint": "Three of these are oceans."
    },
    {
     "q": "On the map, the Tropic of Capricorn is...",
     "options": [
      "South of the equator",
      "North of the equator"
     ],
     "answer": "South of the equator",
     "explain": "The Tropic of Cancer is north of the equator and the Tropic of Capricorn is south.",
     "hint": "Cancer is the northern one."
    },
    {
     "q": "Which circle is near the top of the map?",
     "options": [
      "Arctic Circle",
      "Antarctic Circle"
     ],
     "answer": "Arctic Circle",
     "explain": "The Arctic Circle is near the top and the Antarctic Circle is near the bottom.",
     "hint": "Antarctica is at the bottom."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Latitude",
      "b": "Horizontal lines that measure north and south."
     },
     {
      "f": "Longitude",
      "b": "Vertical lines that measure east and west."
     },
     {
      "f": "Equator",
      "b": "Divides the Earth into the Northern and Southern hemispheres."
     },
     {
      "f": "Prime meridian",
      "b": "Divides the Earth into the Western and Eastern hemispheres."
     },
     {
      "f": "Compass",
      "b": "A tool to help find direction on a map."
     },
     {
      "f": "Cardinal directions",
      "b": "The four main directions: N, S, E and W."
     },
     {
      "f": "Intermediate directions",
      "b": "The points halfway between: NE, SE, NW and SW."
     },
     {
      "f": "Scale",
      "b": "The relationship between distance on the map and distance in real life."
     }
    ],
    "sort": {
     "a": "Continent",
     "b": "Ocean",
     "items": [
      [
       "Africa",
       "a"
      ],
      [
       "Pacific",
       "b"
      ],
      [
       "Asia",
       "a"
      ],
      [
       "Indian",
       "b"
      ],
      [
       "Antarctica",
       "a"
      ],
      [
       "Atlantic",
       "b"
      ],
      [
       "Europe",
       "a"
      ],
      [
       "Arctic",
       "b"
      ]
     ]
    }
   },
   "teach": "Explain the difference between latitude and longitude. What do the equator and the prime meridian divide?"
  },
  {
   "key": "ss_gov",
   "subject": "Social Studies",
   "icon": "★",
   "title": "Governments and economic systems",
   "blurb": "Fall final, part 3 of 5.",
   "learn": [
    {
     "h": "Limited or unlimited",
     "p": [
      "Limited government: limits are placed on leaders' powers by a constitution or the people.",
      "Unlimited government: those who make the laws are not required to obey them. There are no limits on the leaders' power."
     ],
     "ex": "Limited: democracy, republic, constitutional monarchy.\nUnlimited: dictatorship, absolute monarchy.",
     "check": {
      "q": "A dictatorship is an example of...",
      "options": [
       "Unlimited government",
       "Limited government"
      ],
      "answer": "Unlimited government"
     }
    },
    {
     "h": "Three kinds of government",
     "p": [
      "Democracy: the people participate. Citizens vote directly on each and every issue.",
      "Dictatorship: leaders rise to power, or take it by force, and have complete power. Usually there is military control.",
      "Absolute monarchy: a king or queen is born into power, governs with complete power, and has authority over all matters of the country."
     ],
     "ex": "Born into power = absolute monarchy.\nTakes power by force = dictatorship.",
     "check": {
      "q": "A king or queen who is born into power and has complete power is...",
      "options": [
       "An absolute monarchy",
       "A democracy",
       "A dictatorship"
      ],
      "answer": "An absolute monarchy"
     }
    },
    {
     "h": "Three economic systems",
     "p": [
      "They sit on a line from a command economy to a market economy.",
      "Free enterprise has the most privately owned businesses."
     ],
     "viz": {
      "type": "grid",
      "head": [
       "System",
       "What it means"
      ],
      "rows": [
       [
        "Communist",
        "Command economy. High degree of government control."
       ],
       [
        "Socialist",
        "Some public ownership (land and/or natural resources)."
       ],
       [
        "Free enterprise",
        "Market economy. Low degree of government control."
       ]
      ]
     },
     "ex": "Most government control: communist.\nLeast government control: free enterprise.",
     "check": {
      "q": "Which system has the most privately owned businesses?",
      "options": [
       "Free enterprise",
       "Socialist",
       "Communist"
      ],
      "answer": "Free enterprise"
     }
    }
   ],
   "bank": [
    {
     "q": "Limits are placed on leaders' powers by a constitution or the people. This is...",
     "options": [
      "Limited government",
      "Unlimited government"
     ],
     "answer": "Limited government",
     "explain": "When leaders have limits, it is a limited government.",
     "hint": "The leaders have limits."
    },
    {
     "q": "Those who make the laws are not required to obey them. This is...",
     "options": [
      "Unlimited government",
      "Limited government"
     ],
     "answer": "Unlimited government",
     "explain": "No limits on the leaders' power means unlimited government.",
     "hint": "No limits."
    },
    {
     "q": "Which is an example of limited government?",
     "options": [
      "A republic",
      "A dictatorship",
      "An absolute monarchy"
     ],
     "answer": "A republic",
     "explain": "Democracy, republic and constitutional monarchy are the limited examples.",
     "hint": "Two of these are unlimited."
    },
    {
     "q": "Which is an example of unlimited government?",
     "options": [
      "An absolute monarchy",
      "A republic",
      "A constitutional monarchy"
     ],
     "answer": "An absolute monarchy",
     "explain": "Dictatorship and absolute monarchy are the unlimited examples.",
     "hint": "Look for the word absolute."
    },
    {
     "q": "A constitutional monarchy is an example of...",
     "options": [
      "Limited government",
      "Unlimited government"
     ],
     "answer": "Limited government",
     "explain": "A constitution places limits on the leader.",
     "hint": "A constitution sets limits."
    },
    {
     "q": "Citizens participate and vote directly on each and every issue. This is a...",
     "options": [
      "Democracy",
      "Dictatorship",
      "Absolute monarchy"
     ],
     "answer": "Democracy",
     "explain": "In a democracy the people take part and vote.",
     "hint": "The people vote."
    },
    {
     "q": "A leader takes power by force and has complete power, usually with military control. This is a...",
     "options": [
      "Dictatorship",
      "Democracy",
      "Absolute monarchy"
     ],
     "answer": "Dictatorship",
     "explain": "Taking power by force with complete control is a dictatorship.",
     "hint": "Power by force."
    },
    {
     "q": "Which system is a command economy with a high degree of government control?",
     "options": [
      "Communist",
      "Socialist",
      "Free enterprise"
     ],
     "answer": "Communist",
     "explain": "Communist is at the command economy end of the line.",
     "hint": "The most government control."
    },
    {
     "q": "Which system has some public ownership of land and/or natural resources?",
     "options": [
      "Socialist",
      "Communist",
      "Free enterprise"
     ],
     "answer": "Socialist",
     "explain": "Socialist is in the middle, with some public ownership.",
     "hint": "It is the one in the middle."
    },
    {
     "q": "Which system is a market economy with a low degree of government control?",
     "options": [
      "Free enterprise",
      "Socialist",
      "Communist"
     ],
     "answer": "Free enterprise",
     "explain": "Free enterprise is at the market economy end of the line.",
     "hint": "The least government control."
    },
    {
     "q": "Free enterprise is also called a...",
     "options": [
      "Free market",
      "Command economy",
      "Absolute monarchy"
     ],
     "answer": "Free market",
     "explain": "The study guide calls it free enterprise or free market.",
     "hint": "It has the word free in it."
    },
    {
     "q": "In which system would you find the most privately owned businesses?",
     "options": [
      "Free enterprise",
      "Communist",
      "Socialist"
     ],
     "answer": "Free enterprise",
     "explain": "Low government control means more businesses owned by people.",
     "hint": "Least government control."
    },
    {
     "q": "In one country, the leader must follow the constitution like everyone else. This is...",
     "options": [
      "Limited government",
      "Unlimited government"
     ],
     "answer": "Limited government",
     "explain": "A constitution places limits on the leader's power.",
     "hint": "The leader has limits."
    },
    {
     "q": "In one country, the ruler makes the laws but does not have to obey them. This is...",
     "options": [
      "Unlimited government",
      "Limited government"
     ],
     "answer": "Unlimited government",
     "explain": "Lawmakers who do not have to obey the laws means unlimited government.",
     "hint": "No limits on the ruler."
    },
    {
     "q": "A queen is born into power and has authority over all matters of the country. This is...",
     "options": [
      "An absolute monarchy",
      "A democracy",
      "A dictatorship"
     ],
     "answer": "An absolute monarchy",
     "explain": "Born into power with complete power is an absolute monarchy.",
     "hint": "Born into power."
    },
    {
     "q": "A general takes over a country by force and uses the military to keep control. This is...",
     "options": [
      "A dictatorship",
      "An absolute monarchy",
      "A democracy"
     ],
     "answer": "A dictatorship",
     "explain": "Taking power by force with military control is a dictatorship.",
     "hint": "Power by force."
    },
    {
     "q": "How does a ruler get power in an absolute monarchy?",
     "options": [
      "Born into it",
      "Takes it by force",
      "Voted in on every issue"
     ],
     "answer": "Born into it",
     "explain": "A king or queen is born into power.",
     "hint": "Think of a royal family."
    },
    {
     "q": "On the line from command economy to market economy, which system is in the middle?",
     "options": [
      "Socialist",
      "Communist",
      "Free enterprise"
     ],
     "answer": "Socialist",
     "explain": "Communist is at the command end, free enterprise at the market end, and socialist is between them.",
     "hint": "Some public ownership."
    },
    {
     "q": "A high degree of government control describes a...",
     "options": [
      "Command economy",
      "Market economy"
     ],
     "answer": "Command economy",
     "explain": "In a command economy the government has a high degree of control.",
     "hint": "The government commands."
    },
    {
     "q": "A low degree of government control describes a...",
     "options": [
      "Market economy",
      "Command economy"
     ],
     "answer": "Market economy",
     "explain": "In a market economy the government has a low degree of control.",
     "hint": "Free enterprise."
    },
    {
     "q": "Which pair are both unlimited governments?",
     "options": [
      "Dictatorship and absolute monarchy",
      "Democracy and republic",
      "Republic and constitutional monarchy"
     ],
     "answer": "Dictatorship and absolute monarchy",
     "explain": "Those are the two unlimited examples in your study guide.",
     "hint": "Complete power."
    },
    {
     "q": "Which pair are both limited governments?",
     "options": [
      "Democracy and republic",
      "Dictatorship and absolute monarchy",
      "Dictatorship and democracy"
     ],
     "answer": "Democracy and republic",
     "explain": "Democracy, republic and constitutional monarchy are the limited examples.",
     "hint": "Leaders have limits."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Limited government",
      "b": "Limits are placed on leaders' powers by a constitution or the people."
     },
     {
      "f": "Unlimited government",
      "b": "Those who make the laws are not required to obey them. No limits on leaders' power."
     },
     {
      "f": "Democracy",
      "b": "The people participate. Citizens vote directly on each and every issue."
     },
     {
      "f": "Dictatorship",
      "b": "Leaders rise to power, or take it by force, and have complete power. Usually military control."
     },
     {
      "f": "Absolute monarchy",
      "b": "A king or queen is born into power and governs with complete power."
     },
     {
      "f": "Communist",
      "b": "Command economy. High degree of government control."
     },
     {
      "f": "Socialist",
      "b": "Some public ownership of land and/or natural resources."
     },
     {
      "f": "Free enterprise",
      "b": "Market economy. Low degree of government control. Most privately owned businesses."
     }
    ],
    "sort": {
     "a": "Limited government",
     "b": "Unlimited government",
     "items": [
      [
       "Democracy",
       "a"
      ],
      [
       "Dictatorship",
       "b"
      ],
      [
       "Republic",
       "a"
      ],
      [
       "Absolute monarchy",
       "b"
      ],
      [
       "Constitutional monarchy",
       "a"
      ]
     ]
    }
   },
   "teach": "Explain the difference between limited and unlimited government. Give one example of each."
  },
  {
   "key": "ss_econ",
   "subject": "Social Studies",
   "icon": "$",
   "title": "Scarcity, supply and demand",
   "blurb": "Fall final, part 4 of 5.",
   "learn": [
    {
     "h": "Scarcity",
     "p": [
      "Scarcity is a shortage of a good. The want is greater than the supply."
     ],
     "ex": "Bottled water during a hurricane: many people want it and there is not enough.",
     "check": {
      "q": "Scarcity means the want is ___ than the supply.",
      "options": [
       "Greater",
       "Smaller"
      ],
      "answer": "Greater"
     }
    },
    {
     "h": "Supply and demand",
     "p": [
      "Supply is how much there is. Demand is how much people want it.",
      "Low demand and high supply: the price falls.",
      "High demand and low supply: the price rises."
     ],
     "ex": "Lots of it and few buyers = price falls.\nNot much of it and many buyers = price rises.",
     "check": {
      "q": "High demand and low supply make the price...",
      "options": [
       "Rise",
       "Fall"
      ],
      "answer": "Rise"
     }
    },
    {
     "h": "Developed or developing",
     "p": [
      "Developed country: high standard of living, high literacy rate, high GDP per capita, high life expectancy.",
      "Developing country: low standard of living, low literacy rate, low GDP per capita, low life expectancy.",
      "In this table the U.S.A. is more developed and India is developing."
     ],
     "viz": {
      "type": "grid",
      "head": [
       "Country",
       "Literacy rate",
       "Life expectancy",
       "GDP per capita"
      ],
      "rows": [
       [
        "U.S.A.",
        "99%",
        "79",
        "$55,800"
       ],
       [
        "India",
        "71%",
        "68",
        "$6,200"
       ],
       [
        "Venezuela",
        "96%",
        "74",
        "$16,700"
       ],
       [
        "China",
        "96%",
        "76",
        "$14,100"
       ],
       [
        "Germany",
        "99%",
        "81",
        "$46,900"
       ]
      ]
     },
     "ex": "High numbers = developed. Low numbers = developing.",
     "check": {
      "q": "A high literacy rate is a sign of a...",
      "options": [
       "Developed country",
       "Developing country"
      ],
      "answer": "Developed country"
     }
    }
   ],
   "gens": [
    "devTable",
    "devTable",
    "devTable"
   ],
   "bank": [
    {
     "q": "A shortage of a good, when the want is greater than the supply, is called...",
     "options": [
      "Scarcity",
      "Supply",
      "Culture",
      "Capital"
     ],
     "answer": "Scarcity",
     "explain": "Scarcity is a shortage: people want more than there is.",
     "hint": "There is not enough."
    },
    {
     "q": "Which is an example of scarcity?",
     "options": [
      "Bottled water during a hurricane",
      "A full shelf of bottled water",
      "A store with too many toys"
     ],
     "answer": "Bottled water during a hurricane",
     "explain": "During a hurricane many people want water and there is not enough.",
     "hint": "Where is there not enough?"
    },
    {
     "q": "Low demand and high supply make the price...",
     "options": [
      "Fall",
      "Rise"
     ],
     "answer": "Fall",
     "explain": "There is a lot of it and few people want it, so the price falls.",
     "hint": "Lots of it, few buyers."
    },
    {
     "q": "High demand and low supply make the price...",
     "options": [
      "Rise",
      "Fall"
     ],
     "answer": "Rise",
     "explain": "Many people want it and there is not much, so the price rises.",
     "hint": "Not much of it, many buyers."
    },
    {
     "q": "The price is falling. Which situation fits?",
     "options": [
      "Low demand, high supply",
      "High demand, low supply",
      "High demand, high supply"
     ],
     "answer": "Low demand, high supply",
     "explain": "Price falls when few people want it and there is plenty.",
     "hint": "Box A in your diagram."
    },
    {
     "q": "The price is rising. Which situation fits?",
     "options": [
      "High demand, low supply",
      "Low demand, high supply",
      "Low demand, low supply"
     ],
     "answer": "High demand, low supply",
     "explain": "Price rises when many people want it and there is little.",
     "hint": "Box B in your diagram."
    },
    {
     "q": "High GDP per capita is a sign of a...",
     "options": [
      "Developed country",
      "Developing country"
     ],
     "answer": "Developed country",
     "explain": "High GDP per capita goes with developed countries.",
     "hint": "High numbers."
    },
    {
     "q": "Low life expectancy is a sign of a...",
     "options": [
      "Developing country",
      "Developed country"
     ],
     "answer": "Developing country",
     "explain": "Low life expectancy goes with developing countries.",
     "hint": "Low numbers."
    },
    {
     "q": "Which belongs to a developed country?",
     "options": [
      "High standard of living",
      "Low literacy rate",
      "Low GDP per capita"
     ],
     "answer": "High standard of living",
     "explain": "Developed countries have a high standard of living.",
     "hint": "Look for the word high."
    },
    {
     "q": "Which belongs to a developing country?",
     "options": [
      "Low literacy rate",
      "High life expectancy",
      "High GDP per capita"
     ],
     "answer": "Low literacy rate",
     "explain": "Developing countries have a low literacy rate.",
     "hint": "Look for the word low."
    },
    {
     "q": "A new game comes out. Stores have only a few copies and everyone wants one. The price will...",
     "options": [
      "Rise",
      "Fall"
     ],
     "answer": "Rise",
     "explain": "High demand and low supply make the price rise.",
     "hint": "Many buyers, few copies."
    },
    {
     "q": "A store has far too many winter coats and few people want them. The price will...",
     "options": [
      "Fall",
      "Rise"
     ],
     "answer": "Fall",
     "explain": "Low demand and high supply make the price fall.",
     "hint": "Few buyers, lots of coats."
    },
    {
     "q": "During a hurricane, stores run out of bottled water while many people still want it. This is...",
     "options": [
      "Scarcity",
      "Cultural diffusion",
      "Low demand"
     ],
     "answer": "Scarcity",
     "explain": "The want is greater than the supply. That is scarcity.",
     "hint": "There is not enough."
    },
    {
     "q": "Scarcity happens when...",
     "options": [
      "The want is greater than the supply",
      "The supply is greater than the want",
      "Supply and want are equal"
     ],
     "answer": "The want is greater than the supply",
     "explain": "Scarcity is a shortage: people want more than there is.",
     "hint": "A shortage."
    },
    {
     "q": "Country X has a high literacy rate, high life expectancy and high GDP per capita. It is...",
     "options": [
      "Developed",
      "Developing"
     ],
     "answer": "Developed",
     "explain": "High numbers on these measures describe a developed country.",
     "hint": "High numbers."
    },
    {
     "q": "Country Y has a low standard of living and a low literacy rate. It is...",
     "options": [
      "Developing",
      "Developed"
     ],
     "answer": "Developing",
     "explain": "Low numbers on these measures describe a developing country.",
     "hint": "Low numbers."
    },
    {
     "q": "In box A of your diagram, demand is low and supply is high. What happens to the price?",
     "options": [
      "It falls",
      "It rises"
     ],
     "answer": "It falls",
     "explain": "Low demand and high supply: the price falls.",
     "hint": "Lots of it, few buyers."
    },
    {
     "q": "In box B of your diagram, demand is high and supply is low. What happens to the price?",
     "options": [
      "It rises",
      "It falls"
     ],
     "answer": "It rises",
     "explain": "High demand and low supply: the price rises.",
     "hint": "Not much of it, many buyers."
    },
    {
     "q": "Which list describes a developing country?",
     "options": [
      "Low standard of living, low literacy rate, low GDP per capita",
      "High standard of living, high literacy rate, high GDP per capita"
     ],
     "answer": "Low standard of living, low literacy rate, low GDP per capita",
     "explain": "Developing countries have low numbers on these measures.",
     "hint": "Look for low."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Scarcity",
      "b": "A shortage of a good. The want is greater than the supply. Example: bottled water during a hurricane."
     },
     {
      "f": "Low demand and high supply",
      "b": "The price falls."
     },
     {
      "f": "High demand and low supply",
      "b": "The price rises."
     },
     {
      "f": "Developed country",
      "b": "High standard of living, high literacy rate, high GDP per capita, high life expectancy."
     },
     {
      "f": "Developing country",
      "b": "Low standard of living, low literacy rate, low GDP per capita, low life expectancy."
     },
     {
      "f": "In the table, which is more developed: U.S.A. or India?",
      "b": "The U.S.A. India is developing: 71% literacy, life expectancy 68, GDP per capita $6,200."
     }
    ],
    "sort": {
     "a": "Developed country",
     "b": "Developing country",
     "items": [
      [
       "High standard of living",
       "a"
      ],
      [
       "Low life expectancy",
       "b"
      ],
      [
       "High literacy rate",
       "a"
      ],
      [
       "Low literacy rate",
       "b"
      ],
      [
       "High GDP per capita",
       "a"
      ],
      [
       "Low GDP per capita",
       "b"
      ],
      [
       "High life expectancy",
       "a"
      ],
      [
       "Low standard of living",
       "b"
      ]
     ]
    }
   },
   "teach": "Explain what happens to the price when demand is high and supply is low. Give an example."
  },
  {
   "key": "ss_ind",
   "subject": "Social Studies",
   "icon": "⬢",
   "title": "Factors of production and industries",
   "blurb": "Fall final, part 5 of 5.",
   "learn": [
    {
     "h": "Four factors of production",
     "p": [
      "Factors of production are the inputs available to supply goods and services in an economy."
     ],
     "viz": {
      "type": "grid",
      "head": [
       "Factor",
       "What it is",
       "Examples"
      ],
      "rows": [
       [
        "Land",
        "Natural resources available for production",
        "Cotton, fossil fuels"
       ],
       [
        "Labor",
        "The human input into the production process",
        "Fast food workers, factory workers, farmers"
       ],
       [
        "Entrepreneur",
        "Individuals who organize the factors of production and take risks",
        "Shark Tank, Steve Jobs"
       ],
       [
        "Capital",
        "Goods used in the supply of other products",
        "Machines, tractors, buildings"
       ]
      ]
     },
     "ex": "Land, labor, entrepreneur, capital.",
     "check": {
      "q": "Machines, tractors and buildings are which factor of production?",
      "options": [
       "Capital",
       "Land",
       "Labor"
      ],
      "answer": "Capital"
     }
    },
    {
     "h": "Agriculture and manufacturing",
     "p": [
      "Agriculture: the development of crops and the raising of animals for food and labor.",
      "Manufacturing: production of goods by hand or by machinery, generally in a factory on a large scale using assembly lines."
     ],
     "ex": "Agriculture: dairy farm, chicken farm, corn farm.\nManufacturing: car factory, furniture factory.",
     "check": {
      "q": "A car factory is which type of industry?",
      "options": [
       "Manufacturing",
       "Agriculture",
       "Retail"
      ],
      "answer": "Manufacturing"
     }
    },
    {
     "h": "Wholesale, retail and service",
     "p": [
      "Wholesale: the middleman. Buys products in bulk and sells them to retailers.",
      "Retail: sells goods individually or in small quantities to us, the consumers.",
      "Service: provides services rather than goods."
     ],
     "ex": "Wholesale: Costco, Sam's Club.\nRetail: stores in the mall, Target, Under Armour, Nike.\nService: teacher, doctor, hairstylist, lawyer.",
     "check": {
      "q": "A doctor works in which type of industry?",
      "options": [
       "Service",
       "Retail",
       "Wholesale"
      ],
      "answer": "Service"
     }
    }
   ],
   "bank": [
    {
     "q": "Natural resources available for production, like cotton and fossil fuels, are which factor?",
     "options": [
      "Land",
      "Labor",
      "Capital",
      "Entrepreneur"
     ],
     "answer": "Land",
     "explain": "Land means the natural resources used in production.",
     "hint": "It comes from nature."
    },
    {
     "q": "The human input into production, like factory workers and farmers, is which factor?",
     "options": [
      "Labor",
      "Land",
      "Capital",
      "Entrepreneur"
     ],
     "answer": "Labor",
     "explain": "Labor is the work people do.",
     "hint": "People doing the work."
    },
    {
     "q": "Individuals who organize the factors of production and take risks are...",
     "options": [
      "Entrepreneurs",
      "Labor",
      "Capital",
      "Land"
     ],
     "answer": "Entrepreneurs",
     "explain": "Entrepreneurs organize everything and take the risk.",
     "hint": "Think of Shark Tank."
    },
    {
     "q": "Goods used to make other products, like machines and buildings, are which factor?",
     "options": [
      "Capital",
      "Land",
      "Labor",
      "Entrepreneur"
     ],
     "answer": "Capital",
     "explain": "Capital is the equipment and buildings used to make other things.",
     "hint": "Tools and machines."
    },
    {
     "q": "A tractor is an example of which factor of production?",
     "options": [
      "Capital",
      "Land",
      "Labor"
     ],
     "answer": "Capital",
     "explain": "A tractor is a machine used to produce other goods.",
     "hint": "It is a machine."
    },
    {
     "q": "Growing crops and raising animals for food and labor is...",
     "options": [
      "Agriculture",
      "Manufacturing",
      "Retail",
      "Service"
     ],
     "answer": "Agriculture",
     "explain": "Agriculture is farming: crops and animals.",
     "hint": "Farms."
    },
    {
     "q": "Making goods in a factory on a large scale using assembly lines is...",
     "options": [
      "Manufacturing",
      "Agriculture",
      "Wholesale",
      "Service"
     ],
     "answer": "Manufacturing",
     "explain": "Manufacturing is producing goods, usually in a factory.",
     "hint": "Factories."
    },
    {
     "q": "The middleman that buys products in bulk and sells them to retailers is...",
     "options": [
      "Wholesale",
      "Retail",
      "Service",
      "Agriculture"
     ],
     "answer": "Wholesale",
     "explain": "Wholesale buys in bulk and sells to retailers.",
     "hint": "Buys in bulk."
    },
    {
     "q": "Selling goods individually or in small quantities to consumers is...",
     "options": [
      "Retail",
      "Wholesale",
      "Manufacturing",
      "Service"
     ],
     "answer": "Retail",
     "explain": "Retail sells straight to us, the consumers.",
     "hint": "Stores in the mall."
    },
    {
     "q": "An industry that provides services rather than goods is...",
     "options": [
      "Service",
      "Retail",
      "Wholesale",
      "Manufacturing"
     ],
     "answer": "Service",
     "explain": "Teachers, doctors, hairstylists and lawyers provide services.",
     "hint": "No goods, only help."
    },
    {
     "q": "Costco and Sam's Club are examples of...",
     "options": [
      "Wholesale",
      "Retail",
      "Service",
      "Manufacturing"
     ],
     "answer": "Wholesale",
     "explain": "The study guide lists them as wholesale: they sell in bulk.",
     "hint": "Everything comes in bulk."
    },
    {
     "q": "A dairy farm is an example of...",
     "options": [
      "Agriculture",
      "Manufacturing",
      "Retail",
      "Service"
     ],
     "answer": "Agriculture",
     "explain": "A dairy farm raises animals for food.",
     "hint": "It is a farm."
    },
    {
     "q": "A hairstylist works in which type of industry?",
     "options": [
      "Service",
      "Retail",
      "Agriculture",
      "Wholesale"
     ],
     "answer": "Service",
     "explain": "A hairstylist provides a service, not a good.",
     "hint": "No goods are sold."
    },
    {
     "q": "Target and Nike stores are examples of...",
     "options": [
      "Retail",
      "Wholesale",
      "Manufacturing",
      "Service"
     ],
     "answer": "Retail",
     "explain": "They sell goods in small quantities to consumers.",
     "hint": "You shop there yourself."
    },
    {
     "q": "A farmer's tractor is which factor of production?",
     "options": [
      "Capital",
      "Land",
      "Labor",
      "Entrepreneur"
     ],
     "answer": "Capital",
     "explain": "A tractor is a machine used to produce other goods. That is capital.",
     "hint": "It is a machine."
    },
    {
     "q": "Fossil fuels used to make products are which factor of production?",
     "options": [
      "Land",
      "Labor",
      "Capital",
      "Entrepreneur"
     ],
     "answer": "Land",
     "explain": "Land means natural resources, like cotton and fossil fuels.",
     "hint": "They come from nature."
    },
    {
     "q": "Factory workers are which factor of production?",
     "options": [
      "Labor",
      "Land",
      "Capital",
      "Entrepreneur"
     ],
     "answer": "Labor",
     "explain": "Labor is the human input into production.",
     "hint": "People doing the work."
    },
    {
     "q": "A person who starts a business, organizes everything and takes the risk is...",
     "options": [
      "An entrepreneur",
      "Labor",
      "Capital",
      "Land"
     ],
     "answer": "An entrepreneur",
     "explain": "Entrepreneurs organize the factors of production and take risks.",
     "hint": "They take the risk."
    },
    {
     "q": "A corn farm is part of which industry?",
     "options": [
      "Agriculture",
      "Manufacturing",
      "Retail",
      "Wholesale"
     ],
     "answer": "Agriculture",
     "explain": "Agriculture is growing crops and raising animals.",
     "hint": "It grows crops."
    },
    {
     "q": "A furniture factory is part of which industry?",
     "options": [
      "Manufacturing",
      "Agriculture",
      "Service",
      "Retail"
     ],
     "answer": "Manufacturing",
     "explain": "Manufacturing is producing goods, usually in a factory.",
     "hint": "It is a factory."
    },
    {
     "q": "A lawyer works in which industry?",
     "options": [
      "Service",
      "Retail",
      "Wholesale",
      "Manufacturing"
     ],
     "answer": "Service",
     "explain": "A lawyer provides a service rather than a good.",
     "hint": "No goods are sold."
    },
    {
     "q": "A store in the mall sells you one pair of shoes. Which industry is that?",
     "options": [
      "Retail",
      "Wholesale",
      "Manufacturing",
      "Agriculture"
     ],
     "answer": "Retail",
     "explain": "Retail sells goods in small quantities to consumers.",
     "hint": "It sells straight to you."
    },
    {
     "q": "A company buys thousands of shirts in bulk and sells them to stores. Which industry is that?",
     "options": [
      "Wholesale",
      "Retail",
      "Service",
      "Agriculture"
     ],
     "answer": "Wholesale",
     "explain": "Wholesale is the middleman: it buys in bulk and sells to retailers.",
     "hint": "It sells to stores, not to you."
    },
    {
     "q": "The inputs available to supply goods and services in an economy are called...",
     "options": [
      "Factors of production",
      "Types of industry",
      "Natural resources only",
      "Economic systems"
     ],
     "answer": "Factors of production",
     "explain": "Land, labor, entrepreneur and capital are the factors of production.",
     "hint": "There are four of them."
    }
   ],
   "refresh": {
    "cards": [
     {
      "f": "Land",
      "b": "Natural resources available for production. Examples: cotton, fossil fuels."
     },
     {
      "f": "Labor",
      "b": "The human input into production. Examples: fast food workers, factory workers, farmers."
     },
     {
      "f": "Entrepreneur",
      "b": "Individuals who organize the factors of production and take risks."
     },
     {
      "f": "Capital",
      "b": "Goods used in the supply of other products. Examples: machines, tractors, buildings."
     },
     {
      "f": "Agriculture",
      "b": "Growing crops and raising animals for food and labor. Example: dairy farm."
     },
     {
      "f": "Manufacturing",
      "b": "Producing goods by hand or machinery, usually in a factory. Example: car factory."
     },
     {
      "f": "Wholesale",
      "b": "The middleman. Buys in bulk and sells to retailers. Examples: Costco, Sam's Club."
     },
     {
      "f": "Retail",
      "b": "Sells goods in small quantities to consumers. Examples: stores in the mall, Target."
     },
     {
      "f": "Service",
      "b": "Provides services rather than goods. Examples: teacher, doctor, hairstylist, lawyer."
     }
    ],
    "sort": {
     "a": "Factor of production",
     "b": "Type of industry",
     "items": [
      [
       "Land",
       "a"
      ],
      [
       "Retail",
       "b"
      ],
      [
       "Labor",
       "a"
      ],
      [
       "Service",
       "b"
      ],
      [
       "Capital",
       "a"
      ],
      [
       "Agriculture",
       "b"
      ],
      [
       "Entrepreneur",
       "a"
      ],
      [
       "Wholesale",
       "b"
      ]
     ]
    }
   },
   "teach": "Explain the difference between wholesale and retail. Give one example of each."
  }
 ]
};
