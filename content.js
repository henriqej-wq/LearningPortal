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
      teach:"Explain how you can tell if a rule is additive or multiplicative. Give one example of each." },

    /* ===== Math: ratios, from the 12.10 class notes and homework ===== */
    { key:"ratio1", subject:"Math", icon:":", title:"Equivalent ratios and tables", blurb:"From your 12.10 notes.",
      learn:[
        {h:"Ratios are multiplicative", p:["To find an equivalent ratio, multiply or divide both parts by the same number.","You must use multiplication or division only. Adding the same number to both parts does not work."], viz:{type:"grid", head:["Hits","3","6","9","12"], rows:[["At bats","8","16","24","32"]]}, ex:"Dustin: 3 hits for every 8 at bats.\n× 2 gives 6 and 16. × 3 gives 9 and 24.",
         check:{q:"To find equivalent ratios you must use...", options:["Multiplication or division only","Addition or subtraction"], answer:"Multiplication or division only"}},
        {h:"A proportion", p:["A proportion is a comparison showing two equivalent ratios.","Find what one part was multiplied by. Do the same to the other part."], ex:"Guppies to mollies is 4 to 5. With 15 mollies:\n5 × 3 = 15, so 4 × 3 = 12 guppies.",
         check:{q:"5 plates of fajitas for every 3 enchiladas. With 45 fajitas, how many enchiladas?", options:["27","43","135"], answer:"27"}},
        {h:"Simplest form", p:["To simplify a ratio, divide both parts by the same number until you cannot divide any more."], ex:"12 parts red for every 8 parts white.\n12 ÷ 4 = 3 and 8 ÷ 4 = 2. Simplest form: 3 red to 2 white.",
         check:{q:"Volleyball 40 to total 140. In simplest form that is...", options:["2:7","4:14","7:2"], answer:"2:7"}}
      ],
      gens:["ratioScale","ratioTable","ratioSimplify","ratioEquiv","ratioMethod"],
      teach:"Explain how to find an equivalent ratio. Why can you not just add the same number to both parts?" },

    { key:"ratio2", subject:"Math", icon:"vs", title:"Comparing ratios", blurb:"From your 12.10 notes and homework.",
      learn:[
        {h:"Make one part match", p:["Scott's mix: 2 cups almonds to 3 cups raisins. Ariel's mix: 3 cups almonds to 5 cups sunflower seeds.","Both use 6 cups of almonds. Scale each ratio until the almonds are 6.","Then add the parts to get the total."], ex:"Scott: × 3 gives 6 and 9. Total 15 cups.\nAriel: × 2 gives 6 and 10. Total 16 cups.\nAriel makes the larger batch.",
         check:{q:"Scott uses 6 cups of almonds. How many cups of raisins does he need?", options:["9","7","18"], answer:"9"}},
        {h:"Who has the better ratio?", p:["Dustin had 3 hits for every 8 at bats. Adrian had 4 hits for every 10 at bats.","Extend both tables until the at bats are the same number. Then compare the hits."], viz:{type:"grid", head:["","Hits","At bats"], rows:[["Dustin","15","40"],["Adrian","16","40"]]}, ex:"At 40 at bats, Dustin has 15 hits and Adrian has 16.\nAdrian has the better ratio.",
         check:{q:"At 40 at bats, who has more hits?", options:["Adrian, with 16","Dustin, with 15"], answer:"Adrian, with 16"}},
        {h:"Which tank has more fish?", p:["Tank 1: guppies to mollies is 4 to 5. Tank 2: angelfish to mollies is 2 to 3.","Each tank has 15 mollies. Scale each ratio to 15 mollies, then add."], ex:"Tank 1: × 3 gives 12 guppies and 15 mollies. Total 27.\nTank 2: × 5 gives 10 angelfish and 15 mollies. Total 25.\nTank 1 has more fish.",
         check:{q:"Tank 2 is 2 angelfish to 3 mollies. With 15 mollies, how many angelfish?", options:["10","14","30"], answer:"10"}}
      ],
      gens:["ratioCompare","ratioTotal","ratioMatch","ratioRate","ratioCost"],
      teach:"Dustin had 3 hits for every 8 at bats. Adrian had 4 hits for every 10 at bats. Explain how you can tell who has the better ratio." },

    /* ===== Math: STAAR grade 6 reference sheet ===== */
    { key:"area1", subject:"Math", icon:"A", title:"Area formulas", blurb:"Triangles, rectangles, parallelograms and trapezoids.",
      learn:[
        {h:"Rectangles and parallelograms", p:["Area is the space inside a flat shape. It is measured in square units.","For a rectangle or a parallelogram, multiply the base by the height: A = bh.","In a parallelogram, the height goes straight up, not along the slanted side."], viz:{type:"shape", kind:"parallelogram", b:8, h:5, u:"cm"}, ex:"A = bh = 8 × 5 = 40 square centimeters.",
         check:{q:"A rectangle has b = 6 and h = 4. What is its area?", options:["24","10","20"], answer:"24"}},
        {h:"Triangles", p:["A triangle is half of a parallelogram with the same base and height.","So you multiply base by height, then take half: A = ½bh."], viz:{type:"shape", kind:"triangle", b:10, h:6, u:"cm"}, ex:"b × h = 10 × 6 = 60. Half of 60 is 30 square centimeters.",
         check:{q:"A triangle has b = 8 and h = 5. What is its area?", options:["20","40","13"], answer:"20"}},
        {h:"Trapezoids", p:["A trapezoid has two bases, b1 and b2. They are the two parallel sides.","Add the bases, multiply by the height, then take half: A = ½(b1 + b2)h."], viz:{type:"shape", kind:"trapezoid", b:4, b2:10, h:6, u:"cm"}, ex:"4 + 10 = 14. 14 × 6 = 84. Half of 84 is 42 square centimeters.",
         check:{q:"What is the first step for a trapezoid?", options:["Add the two bases","Multiply the two bases","Divide the height by 2"], answer:"Add the two bases"}}
      ],
      gens:["areaRect","areaTri","areaTrap","areaPick","areaWord"],
      teach:"Explain how to find the area of a triangle. Why do you take half?" },

    { key:"vol1", subject:"Math", icon:"V", title:"Volume of a rectangular prism", blurb:"Use V = Bh.",
      learn:[
        {h:"What volume is", p:["Volume is the space inside a solid shape, like a box.","It is measured in cubic units."], viz:{type:"shape", kind:"prism", l:5, w:3, h:4, u:"cm"}, ex:"Area covers a flat surface. Volume fills a box.",
         check:{q:"Volume is measured in...", options:["Cubic units","Square units"], answer:"Cubic units"}},
        {h:"V = Bh", p:["Capital B is the area of the base. For a rectangular prism, B = length × width.","Then multiply B by the height: V = Bh."], viz:{type:"shape", kind:"prism", l:5, w:3, h:4, u:"cm"}, ex:"B = 5 × 3 = 15. V = 15 × 4 = 60 cubic centimeters.",
         check:{q:"In V = Bh, the capital B is...", options:["The area of the base","The height","The length of one side"], answer:"The area of the base"}},
        {h:"Working backward", p:["If you know the volume and the base area, divide to find the height.","h = V ÷ B."], ex:"V = 60 and B = 15. h = 60 ÷ 15 = 4.",
         check:{q:"V = 40 and B = 8. What is h?", options:["5","32","48"], answer:"5"}}
      ],
      gens:["volLwh","volBh","volMissing","volBase"],
      teach:"Explain how to find the volume of a box using V = Bh. What is the capital B?" },

    { key:"conv1", subject:"Math", icon:"⇄", title:"Unit conversions", blurb:"Length, capacity and weight.",
      learn:[
        {h:"The reference sheet has the facts", p:["You get this sheet on the STAAR test, so you do not need to memorize every number. You need to know how to use it.","Find the line with both units. It tells you how many small units are in one big unit."], viz:{type:"grid", plain:true, head:["Length","Capacity","Weight and mass"], rows:[["1 mi = 1,760 yd","1 gal = 4 qt","1 T = 2,000 lb"],["1 yd = 3 ft","1 qt = 2 pt","1 lb = 16 oz"],["1 ft = 12 in.","1 pt = 2 c","1 kg = 1,000 g"],["1 km = 1,000 m","1 c = 8 fl oz","1 g = 1,000 mg"],["1 m = 100 cm","1 L = 1,000 mL",""],["1 cm = 10 mm","",""]]}, ex:"1 yard = 3 feet. 1 pound = 16 ounces.",
         check:{q:"How many feet are in 1 yard?", options:["3","12","36"], answer:"3"}},
        {h:"Big to small: multiply", p:["Small units are smaller, so you need more of them.","Going from a bigger unit to a smaller unit, multiply."], ex:"5 yards to feet: 5 × 3 = 15 feet.",
         check:{q:"4 feet = how many inches?", options:["48","3","16"], answer:"48"}},
        {h:"Small to big: divide", p:["Big units are bigger, so you need fewer of them.","Going from a smaller unit to a bigger unit, divide."], ex:"32 ounces to pounds: 32 ÷ 16 = 2 pounds.",
         check:{q:"12 quarts = how many gallons?", options:["3","48","8"], answer:"3"}}
      ],
      gens:["convDown","convUp","convOp","convFact"],
      teach:"Explain how you know when to multiply and when to divide when you change units. Give an example." },

    /* ===== Social Studies: Fall final study guide ===== */
    { key:"ss_land", subject:"Social Studies", icon:"▲", title:"Landforms, people and culture", blurb:"Fall final, part 1 of 5.",
      learn:[
        {h:"Four landforms", p:["Peninsula: land just off the mainland with water on three sides.","Isthmus: a narrow strip of land that connects two larger areas of land.","Island: an area of land surrounded by water.","Canyon: a deep valley with steep rock sides, often with a stream or river flowing through it."], ex:"Three sides of water = peninsula.\nWater all around = island.",
         check:{q:"Land with water on three sides is a...", options:["Peninsula","Island","Isthmus"], answer:"Peninsula"}},
        {h:"Adapt or modify", p:["Adapt: you change yourself to fit into the environment.","Modify: you change the environment so you can live in it."], ex:"Adapt: wearing a jacket, stilts on a house.\nModify: building a road, building a seawall.",
         check:{q:"Building a seawall is an example of...", options:["Modify","Adapt"], answer:"Modify"}},
        {h:"Culture and resources", p:["Culture: the way of life of a group of people with common values and beliefs. Remember HAGGERS from class.","Cultural diffusion: spreading new goods, products or ideas from one culture to another.","Natural resource: raw materials found in nature that are used to produce goods and services."], ex:"Cultural diffusion: McDonald's in Europe, religion spreading to new areas.\nNatural resources: cotton, fossil fuels, iron.",
         check:{q:"McDonald's opening in Europe is an example of...", options:["Cultural diffusion","A natural resource","Adapting"], answer:"Cultural diffusion"}}
      ],
      bank:[
        {q:"A narrow strip of land that connects two larger areas of land is...", options:["An isthmus","A peninsula","A canyon","An island"], answer:"An isthmus", explain:"An isthmus is the narrow land bridge between two bigger pieces of land.", hint:"Think of a bridge made of land."},
        {q:"An area of land surrounded by water is...", options:["An island","A peninsula","An isthmus","A canyon"], answer:"An island", explain:"Water is all the way around an island.", hint:"Water on every side."},
        {q:"A deep valley with steep rock sides, often with a river flowing through it, is...", options:["A canyon","An island","An isthmus","A peninsula"], answer:"A canyon", explain:"A canyon is a deep valley with steep rock walls.", hint:"Steep rock sides."},
        {q:"An area of land just off the mainland, surrounded by water on three sides, is...", options:["A peninsula","An island","A canyon","An isthmus"], answer:"A peninsula", explain:"Three sides of water and one side joined to the mainland makes a peninsula.", hint:"Count the sides with water."},
        {q:"Wearing a jacket when it is cold is an example of...", options:["Adapting","Modifying"], answer:"Adapting", explain:"You changed yourself to fit the environment. That is adapting.", hint:"Did you change yourself or the environment?"},
        {q:"Building a road is an example of...", options:["Modifying","Adapting"], answer:"Modifying", explain:"A road changes the environment. That is modifying.", hint:"Did you change yourself or the environment?"},
        {q:"Putting a house on stilts is an example of...", options:["Adapting","Modifying"], answer:"Adapting", explain:"The study guide lists stilts on a house as adapting: fitting into the environment.", hint:"It is one of the two examples under Adapt."},
        {q:"To change the environment so you can live in it is to...", options:["Modify","Adapt"], answer:"Modify", explain:"Modify means you change the environment.", hint:"Seawalls and roads."},
        {q:"The way of life of a group of people with common values and beliefs is called...", options:["Culture","Cultural diffusion","Scarcity","A natural resource"], answer:"Culture", explain:"Culture is a group's way of life.", hint:"HAGGERS goes with this word."},
        {q:"Religion spreading to new areas is an example of...", options:["Cultural diffusion","Modifying","A natural resource","Scarcity"], answer:"Cultural diffusion", explain:"Ideas moving from one culture to another is cultural diffusion.", hint:"Something is spreading."},
        {q:"Raw materials found in nature that are used to produce goods and services are...", options:["Natural resources","Cultures","Landforms","Industries"], answer:"Natural resources", explain:"Natural resources are raw materials from nature.", hint:"Cotton, fossil fuels and iron are examples."},
        {q:"Which of these is a natural resource?", options:["Cotton","A car","A road","A store"], answer:"Cotton", explain:"Cotton is found in nature. The others are made by people.", hint:"Which one comes straight from nature?"}
      ],
      teach:"Explain the difference between adapting and modifying. Give one example of each." },

    { key:"ss_map", subject:"Social Studies", icon:"✛", title:"Maps and the globe", blurb:"Fall final, part 2 of 5.",
      learn:[
        {h:"Latitude and longitude", p:["Lines of latitude run across (horizontal). They measure north and south.","Lines of longitude run up and down (vertical). They measure east and west.","To locate a point, say the latitude first, then the longitude."], viz:{type:"geo", lat:30, lon:-60}, ex:"The red dot is at 30°N, 60°W.",
         check:{q:"Horizontal lines that measure north and south are lines of...", options:["Latitude","Longitude"], answer:"Latitude"}},
        {h:"Two lines split the Earth", p:["The equator divides the Earth into the Northern and Southern hemispheres.","The prime meridian divides the Earth into the Western and Eastern hemispheres.","On the map, the Tropic of Cancer is north of the equator and the Tropic of Capricorn is south of it. The Arctic Circle is near the top and the Antarctic Circle is near the bottom."], ex:"Equator: north and south.\nPrime meridian: west and east.",
         check:{q:"The prime meridian divides the Earth into the...", options:["Western and Eastern hemispheres","Northern and Southern hemispheres"], answer:"Western and Eastern hemispheres"}},
        {h:"Map tools", p:["Compass: a tool to help find direction on a map.","Cardinal directions: the four main directions, N, S, E and W.","Intermediate directions: the points halfway between them, NE, SE, NW and SW.","Scale: the relationship between distance on the map and distance in real life.","Legend (key): explains the colors and symbols. On your map: polar zones are cold, tropic zone is hot, and temperate zones are in between."], ex:"Continents on the map: North America, South America, Europe, Asia, Africa, Australia, Antarctica.\nOceans: Pacific, Atlantic, Indian, Arctic, Southern.",
         check:{q:"Which tool shows the relationship between distance on the map and distance in real life?", options:["Scale","Compass","Legend"], answer:"Scale"}}
      ],
      gens:["latlon","latlon","latlon"],
      bank:[
        {q:"Vertical lines that measure east and west are lines of...", options:["Longitude","Latitude"], answer:"Longitude", explain:"Longitude lines run up and down and measure east and west.", hint:"Long lines go from top to bottom."},
        {q:"Horizontal lines that measure north and south are lines of...", options:["Latitude","Longitude"], answer:"Latitude", explain:"Latitude lines run across and measure north and south.", hint:"These lines run across the map."},
        {q:"The equator divides the Earth into the...", options:["Northern and Southern hemispheres","Western and Eastern hemispheres"], answer:"Northern and Southern hemispheres", explain:"The equator runs across the middle, so it splits north from south.", hint:"The equator runs across."},
        {q:"Which line divides the Earth into the Western and Eastern hemispheres?", options:["The prime meridian","The equator","The Tropic of Cancer","The Arctic Circle"], answer:"The prime meridian", explain:"The prime meridian runs up and down and splits west from east.", hint:"It runs up and down."},
        {q:"Which are the four cardinal directions?", options:["N, S, E, W","NE, SE, NW, SW","Up, down, left, right"], answer:"N, S, E, W", explain:"Cardinal directions are the four main directions.", hint:"The four main ones."},
        {q:"NE, SE, NW and SW are called...", options:["Intermediate directions","Cardinal directions","Lines of latitude"], answer:"Intermediate directions", explain:"They are the points halfway between the four main directions.", hint:"They are in between."},
        {q:"A tool that helps you find direction on a map is a...", options:["Compass","Scale","Legend"], answer:"Compass", explain:"The compass shows which way is north, south, east and west.", hint:"It points north."},
        {q:"On your map's climate legend, the polar zones are...", options:["Cold","Hot","In between"], answer:"Cold", explain:"The legend marks polar zones as cold and the tropic zone as hot.", hint:"Think of the poles."},
        {q:"On your map's climate legend, the tropic zone is...", options:["Hot","Cold","In between"], answer:"Hot", explain:"The tropic zone is around the equator and is marked hot.", hint:"It is around the equator."},
        {q:"On the map, which tropic is north of the equator?", options:["Tropic of Cancer","Tropic of Capricorn"], answer:"Tropic of Cancer", explain:"The Tropic of Cancer is above the equator and the Tropic of Capricorn is below it.", hint:"Capricorn is the southern one."},
        {q:"Which of these is an ocean?", options:["Indian","Africa","Europe","Antarctica"], answer:"Indian", explain:"The Indian Ocean is on the map between Africa and Australia. The others are continents.", hint:"Three of these are continents."},
        {q:"Which continent is at the very bottom of the map?", options:["Antarctica","Australia","South America","Africa"], answer:"Antarctica", explain:"Antarctica is at the bottom, below the Antarctic Circle.", hint:"It shares its name with a circle."}
      ],
      teach:"Explain the difference between latitude and longitude. What do the equator and the prime meridian divide?" },

    { key:"ss_gov", subject:"Social Studies", icon:"★", title:"Governments and economic systems", blurb:"Fall final, part 3 of 5.",
      learn:[
        {h:"Limited or unlimited", p:["Limited government: limits are placed on leaders' powers by a constitution or the people.","Unlimited government: those who make the laws are not required to obey them. There are no limits on the leaders' power."], ex:"Limited: democracy, republic, constitutional monarchy.\nUnlimited: dictatorship, absolute monarchy.",
         check:{q:"A dictatorship is an example of...", options:["Unlimited government","Limited government"], answer:"Unlimited government"}},
        {h:"Three kinds of government", p:["Democracy: the people participate. Citizens vote directly on each and every issue.","Dictatorship: leaders rise to power, or take it by force, and have complete power. Usually there is military control.","Absolute monarchy: a king or queen is born into power, governs with complete power, and has authority over all matters of the country."], ex:"Born into power = absolute monarchy.\nTakes power by force = dictatorship.",
         check:{q:"A king or queen who is born into power and has complete power is...", options:["An absolute monarchy","A democracy","A dictatorship"], answer:"An absolute monarchy"}},
        {h:"Three economic systems", p:["They sit on a line from a command economy to a market economy.","Free enterprise has the most privately owned businesses."], viz:{type:"grid", head:["System","What it means"], rows:[["Communist","Command economy. High degree of government control."],["Socialist","Some public ownership (land and/or natural resources)."],["Free enterprise","Market economy. Low degree of government control."]]}, ex:"Most government control: communist.\nLeast government control: free enterprise.",
         check:{q:"Which system has the most privately owned businesses?", options:["Free enterprise","Socialist","Communist"], answer:"Free enterprise"}}
      ],
      bank:[
        {q:"Limits are placed on leaders' powers by a constitution or the people. This is...", options:["Limited government","Unlimited government"], answer:"Limited government", explain:"When leaders have limits, it is a limited government.", hint:"The leaders have limits."},
        {q:"Those who make the laws are not required to obey them. This is...", options:["Unlimited government","Limited government"], answer:"Unlimited government", explain:"No limits on the leaders' power means unlimited government.", hint:"No limits."},
        {q:"Which is an example of limited government?", options:["A republic","A dictatorship","An absolute monarchy"], answer:"A republic", explain:"Democracy, republic and constitutional monarchy are the limited examples.", hint:"Two of these are unlimited."},
        {q:"Which is an example of unlimited government?", options:["An absolute monarchy","A republic","A constitutional monarchy"], answer:"An absolute monarchy", explain:"Dictatorship and absolute monarchy are the unlimited examples.", hint:"Look for the word absolute."},
        {q:"A constitutional monarchy is an example of...", options:["Limited government","Unlimited government"], answer:"Limited government", explain:"A constitution places limits on the leader.", hint:"A constitution sets limits."},
        {q:"Citizens participate and vote directly on each and every issue. This is a...", options:["Democracy","Dictatorship","Absolute monarchy"], answer:"Democracy", explain:"In a democracy the people take part and vote.", hint:"The people vote."},
        {q:"A leader takes power by force and has complete power, usually with military control. This is a...", options:["Dictatorship","Democracy","Absolute monarchy"], answer:"Dictatorship", explain:"Taking power by force with complete control is a dictatorship.", hint:"Power by force."},
        {q:"Which system is a command economy with a high degree of government control?", options:["Communist","Socialist","Free enterprise"], answer:"Communist", explain:"Communist is at the command economy end of the line.", hint:"The most government control."},
        {q:"Which system has some public ownership of land and/or natural resources?", options:["Socialist","Communist","Free enterprise"], answer:"Socialist", explain:"Socialist is in the middle, with some public ownership.", hint:"It is the one in the middle."},
        {q:"Which system is a market economy with a low degree of government control?", options:["Free enterprise","Socialist","Communist"], answer:"Free enterprise", explain:"Free enterprise is at the market economy end of the line.", hint:"The least government control."},
        {q:"Free enterprise is also called a...", options:["Free market","Command economy","Absolute monarchy"], answer:"Free market", explain:"The study guide calls it free enterprise or free market.", hint:"It has the word free in it."},
        {q:"In which system would you find the most privately owned businesses?", options:["Free enterprise","Communist","Socialist"], answer:"Free enterprise", explain:"Low government control means more businesses owned by people.", hint:"Least government control."}
      ],
      teach:"Explain the difference between limited and unlimited government. Give one example of each." },

    { key:"ss_econ", subject:"Social Studies", icon:"$", title:"Scarcity, supply and demand", blurb:"Fall final, part 4 of 5.",
      learn:[
        {h:"Scarcity", p:["Scarcity is a shortage of a good. The want is greater than the supply."], ex:"Bottled water during a hurricane: many people want it and there is not enough.",
         check:{q:"Scarcity means the want is ___ than the supply.", options:["Greater","Smaller"], answer:"Greater"}},
        {h:"Supply and demand", p:["Supply is how much there is. Demand is how much people want it.","Low demand and high supply: the price falls.","High demand and low supply: the price rises."], ex:"Lots of it and few buyers = price falls.\nNot much of it and many buyers = price rises.",
         check:{q:"High demand and low supply make the price...", options:["Rise","Fall"], answer:"Rise"}},
        {h:"Developed or developing", p:["Developed country: high standard of living, high literacy rate, high GDP per capita, high life expectancy.","Developing country: low standard of living, low literacy rate, low GDP per capita, low life expectancy.","In this table the U.S.A. is more developed and India is developing."], viz:{type:"grid", head:["Country","Literacy rate","Life expectancy","GDP per capita"], rows:[["U.S.A.","99%","79","$55,800"],["India","71%","68","$6,200"],["Venezuela","96%","74","$16,700"],["China","96%","76","$14,100"],["Germany","99%","81","$46,900"]]}, ex:"High numbers = developed. Low numbers = developing.",
         check:{q:"A high literacy rate is a sign of a...", options:["Developed country","Developing country"], answer:"Developed country"}}
      ],
      gens:["devTable","devTable","devTable"],
      bank:[
        {q:"A shortage of a good, when the want is greater than the supply, is called...", options:["Scarcity","Supply","Culture","Capital"], answer:"Scarcity", explain:"Scarcity is a shortage: people want more than there is.", hint:"There is not enough."},
        {q:"Which is an example of scarcity?", options:["Bottled water during a hurricane","A full shelf of bottled water","A store with too many toys"], answer:"Bottled water during a hurricane", explain:"During a hurricane many people want water and there is not enough.", hint:"Where is there not enough?"},
        {q:"Low demand and high supply make the price...", options:["Fall","Rise"], answer:"Fall", explain:"There is a lot of it and few people want it, so the price falls.", hint:"Lots of it, few buyers."},
        {q:"High demand and low supply make the price...", options:["Rise","Fall"], answer:"Rise", explain:"Many people want it and there is not much, so the price rises.", hint:"Not much of it, many buyers."},
        {q:"The price is falling. Which situation fits?", options:["Low demand, high supply","High demand, low supply","High demand, high supply"], answer:"Low demand, high supply", explain:"Price falls when few people want it and there is plenty.", hint:"Box A in your diagram."},
        {q:"The price is rising. Which situation fits?", options:["High demand, low supply","Low demand, high supply","Low demand, low supply"], answer:"High demand, low supply", explain:"Price rises when many people want it and there is little.", hint:"Box B in your diagram."},
        {q:"High GDP per capita is a sign of a...", options:["Developed country","Developing country"], answer:"Developed country", explain:"High GDP per capita goes with developed countries.", hint:"High numbers."},
        {q:"Low life expectancy is a sign of a...", options:["Developing country","Developed country"], answer:"Developing country", explain:"Low life expectancy goes with developing countries.", hint:"Low numbers."},
        {q:"Which belongs to a developed country?", options:["High standard of living","Low literacy rate","Low GDP per capita"], answer:"High standard of living", explain:"Developed countries have a high standard of living.", hint:"Look for the word high."},
        {q:"Which belongs to a developing country?", options:["Low literacy rate","High life expectancy","High GDP per capita"], answer:"Low literacy rate", explain:"Developing countries have a low literacy rate.", hint:"Look for the word low."}
      ],
      teach:"Explain what happens to the price when demand is high and supply is low. Give an example." },

    { key:"ss_ind", subject:"Social Studies", icon:"⬢", title:"Factors of production and industries", blurb:"Fall final, part 5 of 5.",
      learn:[
        {h:"Four factors of production", p:["Factors of production are the inputs available to supply goods and services in an economy."], viz:{type:"grid", head:["Factor","What it is","Examples"], rows:[["Land","Natural resources available for production","Cotton, fossil fuels"],["Labor","The human input into the production process","Fast food workers, factory workers, farmers"],["Entrepreneur","Individuals who organize the factors of production and take risks","Shark Tank, Steve Jobs"],["Capital","Goods used in the supply of other products","Machines, tractors, buildings"]]}, ex:"Land, labor, entrepreneur, capital.",
         check:{q:"Machines, tractors and buildings are which factor of production?", options:["Capital","Land","Labor"], answer:"Capital"}},
        {h:"Agriculture and manufacturing", p:["Agriculture: the development of crops and the raising of animals for food and labor.","Manufacturing: production of goods by hand or by machinery, generally in a factory on a large scale using assembly lines."], ex:"Agriculture: dairy farm, chicken farm, corn farm.\nManufacturing: car factory, furniture factory.",
         check:{q:"A car factory is which type of industry?", options:["Manufacturing","Agriculture","Retail"], answer:"Manufacturing"}},
        {h:"Wholesale, retail and service", p:["Wholesale: the middleman. Buys products in bulk and sells them to retailers.","Retail: sells goods individually or in small quantities to us, the consumers.","Service: provides services rather than goods."], ex:"Wholesale: Costco, Sam's Club.\nRetail: stores in the mall, Target, Under Armour, Nike.\nService: teacher, doctor, hairstylist, lawyer.",
         check:{q:"A doctor works in which type of industry?", options:["Service","Retail","Wholesale"], answer:"Service"}}
      ],
      bank:[
        {q:"Natural resources available for production, like cotton and fossil fuels, are which factor?", options:["Land","Labor","Capital","Entrepreneur"], answer:"Land", explain:"Land means the natural resources used in production.", hint:"It comes from nature."},
        {q:"The human input into production, like factory workers and farmers, is which factor?", options:["Labor","Land","Capital","Entrepreneur"], answer:"Labor", explain:"Labor is the work people do.", hint:"People doing the work."},
        {q:"Individuals who organize the factors of production and take risks are...", options:["Entrepreneurs","Labor","Capital","Land"], answer:"Entrepreneurs", explain:"Entrepreneurs organize everything and take the risk.", hint:"Think of Shark Tank."},
        {q:"Goods used to make other products, like machines and buildings, are which factor?", options:["Capital","Land","Labor","Entrepreneur"], answer:"Capital", explain:"Capital is the equipment and buildings used to make other things.", hint:"Tools and machines."},
        {q:"A tractor is an example of which factor of production?", options:["Capital","Land","Labor"], answer:"Capital", explain:"A tractor is a machine used to produce other goods.", hint:"It is a machine."},
        {q:"Growing crops and raising animals for food and labor is...", options:["Agriculture","Manufacturing","Retail","Service"], answer:"Agriculture", explain:"Agriculture is farming: crops and animals.", hint:"Farms."},
        {q:"Making goods in a factory on a large scale using assembly lines is...", options:["Manufacturing","Agriculture","Wholesale","Service"], answer:"Manufacturing", explain:"Manufacturing is producing goods, usually in a factory.", hint:"Factories."},
        {q:"The middleman that buys products in bulk and sells them to retailers is...", options:["Wholesale","Retail","Service","Agriculture"], answer:"Wholesale", explain:"Wholesale buys in bulk and sells to retailers.", hint:"Buys in bulk."},
        {q:"Selling goods individually or in small quantities to consumers is...", options:["Retail","Wholesale","Manufacturing","Service"], answer:"Retail", explain:"Retail sells straight to us, the consumers.", hint:"Stores in the mall."},
        {q:"An industry that provides services rather than goods is...", options:["Service","Retail","Wholesale","Manufacturing"], answer:"Service", explain:"Teachers, doctors, hairstylists and lawyers provide services.", hint:"No goods, only help."},
        {q:"Costco and Sam's Club are examples of...", options:["Wholesale","Retail","Service","Manufacturing"], answer:"Wholesale", explain:"The study guide lists them as wholesale: they sell in bulk.", hint:"Everything comes in bulk."},
        {q:"A dairy farm is an example of...", options:["Agriculture","Manufacturing","Retail","Service"], answer:"Agriculture", explain:"A dairy farm raises animals for food.", hint:"It is a farm."},
        {q:"A hairstylist works in which type of industry?", options:["Service","Retail","Agriculture","Wholesale"], answer:"Service", explain:"A hairstylist provides a service, not a good.", hint:"No goods are sold."},
        {q:"Target and Nike stores are examples of...", options:["Retail","Wholesale","Manufacturing","Service"], answer:"Retail", explain:"They sell goods in small quantities to consumers.", hint:"You shop there yourself."}
      ],
      teach:"Explain the difference between wholesale and retail. Give one example of each." }
  ]
};
