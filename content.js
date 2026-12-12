/* Chapters, lessons and question types. This is the file that changes when new topics are added. */
window.CONTENT = {
  name: "Learning Portal OH",
  week: "6th grade",
  parentName: "Dad",
  missions: [
    { key:"eq1", subject:"Math", icon:"=", color:"#0F6E7A", title:"One-step equations", blurb:"Find the mystery number x.",
      learn:[
        {h:"An equation is a balance", p:["An equation says two sides are equal. The equals sign is the middle of a scale.","x is a mystery number. Your job is to find the number that keeps the scale balanced."], ex:"x + 7 = 19 means: some number plus 7 makes 19.",
         check:{q:"In x + 7 = 19, what is x?", options:["A mystery number","The answer 19","A plus sign"], answer:"A mystery number"}},
        {h:"Undo it with the opposite", p:["To get x alone, do the opposite operation on both sides.","Adding and subtracting undo each other. Multiplying and dividing undo each other."], ex:"x + 7 = 19  →  subtract 7 from both sides  →  x = 12\n4x = 28  →  divide both sides by 4  →  x = 7",
         check:{q:"What undoes adding 7?", options:["Subtracting 7","Adding 7 again","Multiplying by 7"], answer:"Subtracting 7"}},
        {h:"Check by plugging in", p:["Put your answer back where x was. If both sides match, you are right.","This check takes ten seconds and catches most mistakes."], ex:"Is x = 12 right for x + 7 = 19?  12 + 7 = 19. Yes.",
         check:{q:"Is x = 5 right for x + 4 = 9?", options:["Yes, 5 + 4 = 9","No"], answer:"Yes, 5 + 4 = 9"}}
      ],
      gens:["eqSteps","eqSolve","eqWrite","eqCheck"],
      teach:"Your friend missed class. Explain how to solve x + 9 = 15, and how you know your answer is right." },

    { key:"ineq1", subject:"Math", icon:"<", color:"#7A4FBF", title:"One-step inequalities", blurb:"Find all the numbers that work.",
      learn:[
        {h:"More than one answer", p:["An equation has one answer. An inequality has many.","< means less than. > means greater than. The small end always points at the smaller side.","≤ and ≥ have a line under them. That line means the number itself also counts."], ex:"x > 5 means any number bigger than 5: 6, 7, 5.5, 100...",
         check:{q:"Does 5 make x > 5 true?", options:["No, 5 is not bigger than 5","Yes"], answer:"No, 5 is not bigger than 5"}},
        {h:"Solve it like an equation", p:["Use the same undo steps. Do the opposite operation on both sides and keep the symbol the same."], ex:"x + 4 < 10  →  subtract 4  →  x < 6\n3x ≥ 12  →  divide by 3  →  x ≥ 4",
         check:{q:"x + 2 < 9. What do you do first?", options:["Subtract 2 from both sides","Add 2 to both sides","Flip the symbol"], answer:"Subtract 2 from both sides"}},
        {h:"Show it on a number line", p:["Open circle: the number is not included ( < or > ).","Closed circle: the number is included ( ≤ or ≥ ).","The arrow points toward all the numbers that work."], viz:{type:"line", v:4, sym:"≥"}, ex:"This line shows x ≥ 4. Closed circle on 4, arrow to the right.",
         check:{q:"Which circle shows that the number is included?", options:["Closed circle","Open circle"], answer:"Closed circle"}}
      ],
      gens:["inBuild","inSolve","inMember","inLine","inWords"],
      teach:"Explain the difference between x > 5 and x ≥ 5. How would each one look on a number line?" },

    { key:"lin1", subject:"Math", icon:"xy", color:"#C2571A", title:"Tables, rules and graphs", blurb:"Find the rule that links x and y.",
      learn:[
        {h:"Two numbers that travel together", p:["In many situations one number depends on another.","The one you choose or change is the independent variable (x). The one that responds is the dependent variable (y)."], ex:"The cost depends on how many tickets you buy.\nTickets = independent. Cost = dependent.",
         check:{q:"Your score depends on how many questions you get right. Which one is dependent?", options:["Your score","The questions you get right"], answer:"Your score"}},
        {h:"A table hides a rule", p:["Look at each pair. Ask: what do I do to x to get y?","The same move has to work for every row."], viz:{type:"table", rows:[[1,5],[2,10],[3,15],[4,20]]}, ex:"Every y is 5 times x. The rule is y = 5x.",
         check:{q:"In this table, what is y when x = 5?", options:["25","20","10"], answer:"25"}},
        {h:"Same story, four ways", p:["Words, a table, a graph and an equation can all show the same relationship.","If you know the rule, you can find any y. Put the x value in and do the math."], ex:"Rule: y = x + 3. When x = 6, y = 6 + 3 = 9.",
         check:{q:"Rule: y = x + 3. What is y when x = 10?", options:["13","30","7"], answer:"13"}}
      ],
      gens:["linRule","linEval","linMissing","linDep"],
      teach:"Explain how you find the rule from a table of x and y values. Use an example." },

    { key:"am1", subject:"Math", icon:"+\u00D7", color:"#1E8E5A", title:"Adding vs multiplying rules", blurb:"Tell y = x + a apart from y = ax.",
      learn:[
        {h:"Two kinds of rules", p:["Additive: you add the same number to x every time. It looks like y = x + a.","Multiplicative: you multiply x by the same number every time. It looks like y = ax."], ex:"y = x + 4 is additive.\ny = 4x is multiplicative.",
         check:{q:"y = 6x is...", options:["Multiplicative","Additive"], answer:"Multiplicative"}},
        {h:"Spot it in a table", p:["Check the first row. Then test your idea on the other rows.","If y minus x is always the same, it is additive. If y divided by x is always the same, it is multiplicative."], viz:{type:"table", rows:[[1,4],[2,5],[3,6],[4,7]]}, ex:"y − x is 3 in every row. Additive: y = x + 3.",
         check:{q:"In this table, y − x is always 3. So the rule is...", options:["y = x + 3","y = 3x"], answer:"y = x + 3"}},
        {h:"Spot it on a graph", p:["Both make straight lines.","A multiplicative rule always passes through (0, 0), because anything times 0 is 0.","An additive rule starts higher up, at (0, a)."], viz:{type:"graph"}, ex:"Blue line: y = 2x goes through (0, 0). Yellow line: y = x + 2 starts at (0, 2).",
         check:{q:"Which kind of rule always goes through (0, 0)?", options:["Multiplicative","Additive"], answer:"Multiplicative"}}
      ],
      gens:["amRule","amTable","amStory","amOrigin"],
      teach:"Explain how you can tell if a rule is additive or multiplicative. Give one example of each." }
  ]
};
