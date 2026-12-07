const extraSentences = [
  [
    "Two ~ share this bedroom.",
    "Only ~ can enter the junior race.",
    "Both ~ heard the owl.",
    "Six ~ painted the mural."
  ],
  [
    "We need ~ ladder.",
    "He drives ~ taxi.",
    "She rented ~ cottage.",
    "May I borrow ~ pencil?"
  ],
  [
    "Where is my ~?",
    "Our ~ was damaged.",
    "Your ~ looks heavy.",
    "Their ~ arrived late."
  ],
  [
    "She raised ~ eyebrow.",
    "I heard ~ owl.",
    "We booked ~ apartment.",
    "He carried ~ umbrella."
  ],
  [
    "I lost a ring. ~ ring was silver.",
    "We hired a van. ~ van broke down.",
    "He saw a fox. ~ fox ran off.",
    "I ordered a lamp. ~ lamp arrived today."
  ],
  [
    "~ make wonderful gifts.",
    "~ can preserve oral histories.",
    "~ help children explore ideas.",
    "~ often inspire films."
  ],
  [
    "Please move ~ crates.",
    "Did you mend ~ curtains?",
    "Who owns ~ bicycles?",
    "I recognise ~ voices."
  ],
  [
    "We cannot find ~ matches.",
    "Have you seen ~ otters?",
    "They never received ~ letters.",
    "We hardly had ~ supplies."
  ],
  [
    "How ~ flour is left?",
    "How ~ luck did we need?",
    "How ~ noise can you hear?",
    "How ~ fuel fits inside?"
  ],
  [
    "Add a ~ pepper.",
    "We still have a ~ energy.",
    "I speak a ~ Italian.",
    "Allow a ~ space for the hinge."
  ],
  [
    "Each ~ rehearses alone.",
    "Every ~ knows the ending.",
    "Is each ~ ready?",
    "Give every ~ a copy."
  ],
  [
    "Either ~ opens onto the garden.",
    "Neither ~ has a lock.",
    "Try either ~ on this floor.",
    "Neither ~ needs painting."
  ],
  [
    "The ~ toys were muddy.",
    "She edits ~ books.",
    "Our ~ choir meets today.",
    "Who folded the ~ shirts?"
  ],
  [
    "Two tram ~ are closed.",
    "Count the bus ~ on this route.",
    "All the coach ~ have shelters.",
    "How many railway ~ are there?"
  ],
  [
    "Most ~ these apples are ripe.",
    "Some ~ my friends cycle.",
    "All ~ them agreed.",
    "Many ~ the guests stayed."
  ],
  [
    "Some dishes broke. The ~ survived.",
    "Two lamps flicker. The ~ work.",
    "I washed one towel and folded the ~.",
    "A few seats face west. The ~ face east."
  ],
  [
    "The people next door ~ friendly.",
    "How many people ~ coming?",
    "Four people ~ on duty.",
    "Those people ~ waiting outside."
  ],
  [
    "It was a ten-~ voyage.",
    "We finished a three-~ trial.",
    "Book a seven-~ pass.",
    "They planned a four-~ walk."
  ],
  [
    "The driver waited for ~.",
    "She lent ~ her map.",
    "Come with ~ tomorrow.",
    "They waved at ~."
  ],
  [
    "My scarf is grey. Which one is ~?",
    "That sketchbook is ~.",
    "Mine is upstairs and ~ is here.",
    "The suitcase beside mine is ~."
  ],
  [
    "The clock lost ~ hands.",
    "A fox protects ~ cubs.",
    "The plant dropped ~ leaves.",
    "Our school changed ~ name."
  ],
  [
    "Mina taught ~ to skate.",
    "The girl wrapped ~ in a blanket.",
    "Anna blamed ~ for the delay.",
    "My aunt made the dress ~."
  ],
  [
    "We waved to ~ across the field.",
    "The puppies followed ~ home.",
    "They rarely interrupt ~.",
    "The friends recognised ~ immediately."
  ],
  [
    "Someone ~ moved the bench.",
    "Everybody ~ a ticket.",
    "Nobody ~ called today.",
    "Everything ~ a price."
  ],
  [
    "~ is a storm coming.",
    "~ are two paths ahead.",
    "~ was a knock at midnight.",
    "~ were no empty lockers."
  ],
  [
    "The jar of shells ~ heavy.",
    "A bunch of keys ~ missing.",
    "The price of oranges ~ rising.",
    "That collection of maps ~ valuable."
  ],
  [
    "Both blue ~ are mine.",
    "Which ~ would fit these frames?",
    "These red ~ are softer.",
    "Try the larger ~ on both feet."
  ],
  [
    "~ signature is this?",
    "~ dog is barking?",
    "~ bags did you carry?",
    "~ photograph won?"
  ],
  [
    "All the boxes look ~.",
    "Keep both aisles ~.",
    "The shelves seem ~.",
    "They found the rooms ~."
  ],
  [
    "We restored a ~ desk.",
    "She inherited a ~ chest.",
    "He sold a ~ bench.",
    "I kept the ~ frame."
  ],
  [
    "I was ~ by the tide pools.",
    "The visitors were ~ by the machine.",
    "She felt ~ by the puzzle.",
    "We were ~ by the demonstration."
  ],
  [
    "Measure the fabric ~.",
    "He listened ~ to the instructions.",
    "The nurse labelled each box ~.",
    "Please lift the lid ~."
  ],
  [
    "She ~ brings soup.",
    "We are ~ early.",
    "They ~ walk home.",
    "The tide is ~ low at noon."
  ],
  [
    "My boots are warmer ~ yours.",
    "This fabric is thinner ~ silk.",
    "Our lane is narrower ~ theirs.",
    "She arrived earlier ~ I did."
  ],
  [
    "Which is the ~ of the five designs?",
    "He picked the ~ of all twelve entries.",
    "Of the six options, this works ~.",
    "She gave the ~ performance of the entire season."
  ],
  [
    "Your bag is as light ~ mine.",
    "The river is as wide ~ the road.",
    "Is the copy as clear ~ the original?",
    "He ran as fast ~ his sister."
  ],
  [
    "The water is warm ~ for swimming.",
    "Is the shelf strong ~ for books?",
    "The path is narrow ~ to block a car.",
    "The rope is long ~ to reach the boat."
  ],
  [
    "It was ~ a cold night.",
    "That is ~ a useful tool.",
    "We had ~ a quiet journey.",
    "It made ~ a difference."
  ],
  [
    "I could ~ see through the fog.",
    "She could ~ lift the stone.",
    "They could ~ believe their luck.",
    "I can ~ hear you above the drill."
  ],
  [
    "The faster we walk, the ~ we arrive.",
    "The closer the hotel, the ~ we can rest.",
    "The shorter the queue, the ~ we board.",
    "The sooner you pay, the ~ they ship."
  ],
  [
    "My cousin ~ home at six.",
    "The ferry ~ after sunset.",
    "Our teacher ~ a note each Friday.",
    "The nurse ~ before dawn."
  ],
  [
    "Keep quiet; we ~ the interview now.",
    "We ~ this message live right now.",
    "Please wait; we ~ the last verse now.",
    "Look at the red light: we ~ you now."
  ],
  [
    "That cabin ~ to my grandmother.",
    "The red folder ~ in this drawer.",
    "This collar ~ to our dog.",
    "The boat ~ to the rescue team."
  ],
  [
    "Yesterday we ~ cards.",
    "Last June the band ~ in York.",
    "She ~ tennis last night.",
    "On Monday he ~ his final match before retiring."
  ],
  [
    "At noon yesterday we ~ the fence.",
    "When the bell rang last night, they ~ a mural.",
    "While you slept last night, we ~ your room.",
    "At this time last Friday we ~ the shutters."
  ],
  [
    "She has ~ a new recipe.",
    "They have ~ to the mayor.",
    "I have ~ down the address.",
    "He has ~ the final chapter."
  ],
  [
    "We have been ~ the car.",
    "They have been ~ dishes all evening.",
    "I have been ~ paint off my hands.",
    "She has been ~ uniforms since noon."
  ],
  [
    "He has lived here ~ 2011.",
    "We have waited ~ breakfast.",
    "It has rained ~ Thursday.",
    "I have known her ~ childhood."
  ],
  [
    "The ice had ~ before lunch.",
    "By then the crowd had ~ home.",
    "She realised the keys had ~ missing.",
    "Our train had ~ by the time we arrived."
  ],
  [
    "I had been ~ in the rain.",
    "They had been ~ near the door.",
    "We had been ~ for hours.",
    "She had been ~ beside me."
  ],
  [
    "I am going ~ learn Welsh.",
    "It is going ~ snow.",
    "They are going ~ sell the cottage.",
    "We are going ~ miss the ferry."
  ],
  [
    "The coach ~ at midnight.",
    "Her flight ~ next Wednesday.",
    "The boat ~ at high tide.",
    "Our bus ~ from gate four."
  ],
  [
    "At dawn we will be ~ the border.",
    "By noon they will be ~ the bay.",
    "At three I will be ~ the bridge.",
    "This time tomorrow she will be ~ the desert."
  ],
  [
    "By May we will have ~ a greenhouse.",
    "By next week they will have ~ the ramp.",
    "He will have ~ two boats by then.",
    "By winter we will have ~ a stove."
  ],
  [
    "The shop used to ~ on Sundays.",
    "We used to ~ the shutters at dusk.",
    "She used to ~ her stall early.",
    "The library used to ~ for lunch."
  ],
  [
    "I am used to ~ alone.",
    "They are used to ~ at sea.",
    "He got used to ~ outdoors.",
    "Are you used to ~ in pairs?"
  ],
  [
    "Has the parcel come ~?",
    "The paint has not dried ~.",
    "Have they announced a winner ~?",
    "We have not opened it ~."
  ],
  [
    "He promised he would ~ soon.",
    "She knew the birds would ~ in spring.",
    "They expected we would ~ together.",
    "I said I would ~ the key."
  ],
  [
    "We must ~ the lid.",
    "Can she ~ this bag?",
    "You should ~ with both hands.",
    "The crane might ~ the beam."
  ],
  [
    "Are you able ~ swim?",
    "We were allowed ~ stay.",
    "He may be able ~ help.",
    "Will she be able ~ walk?"
  ],
  [
    "The lift is optional. You ~ use it.",
    "You ~ reserve a seat, but you may.",
    "The tour is free. You ~ pay, though tips are welcome.",
    "You ~ bring food because lunch is provided, but you may."
  ],
  [
    "We had better ~ immediately.",
    "They had better ~ a note.",
    "I had better ~ the gate open.",
    "You had better ~ before dark."
  ],
  [
    "That sound might ~ thunder.",
    "The box must ~ heavy.",
    "She could ~ at work.",
    "These tracks may ~ fresh."
  ],
  [
    "He might have ~ the bus.",
    "We should have ~ an umbrella.",
    "She must have ~ a shortcut.",
    "I could have ~ the earlier train."
  ],
  [
    "The curtains were ~ at dusk.",
    "The plans were ~ in ink.",
    "Her portrait was ~ in pencil.",
    "The boundaries were ~ in red."
  ],
  [
    "The wallet has been ~.",
    "The two hikers have been ~.",
    "No damage has been ~.",
    "A safer route has been ~."
  ],
  [
    "She had her violin ~.",
    "We got both pianos ~.",
    "Have the engine ~ first.",
    "He had his guitar ~ before the recital."
  ],
  [
    "You needn’t ~ cash.",
    "She needn’t ~ a map.",
    "We needn’t ~ our boots.",
    "They needn’t ~ tickets."
  ],
  [
    "I hope ~ visit soon.",
    "They decided ~ split the bill.",
    "She agreed ~ write again.",
    "We plan ~ leave early."
  ],
  [
    "He avoids ~ in ink.",
    "They finished ~ the harbour.",
    "Try to enjoy ~ faces.",
    "I miss ~ in the park."
  ],
  [
    "We stopped ~ a map.",
    "He paused ~ a drink.",
    "She went out ~ some bread.",
    "They saved enough ~ a canoe."
  ],
  [
    "Thanks for ~ my guests.",
    "He spoke about ~ the author.",
    "We dream of ~ the cast.",
    "They insisted on ~ in person."
  ],
  [
    "Let him ~ inside.",
    "She made them ~ outside.",
    "Please let us ~ here.",
    "The delay made me ~ overnight."
  ],
  [
    "Read the note ~ us.",
    "He described the boat ~ me.",
    "They explained the fare ~ her.",
    "I sent the file ~ them."
  ],
  [
    "The kettle is loud. Turn ~.",
    "The volume is high. Turn ~.",
    "This offer is unfair. Turn ~.",
    "That job is unsuitable. Turn ~."
  ],
  [
    "Having ~ the task, we rested.",
    "Having ~ lunch, she left.",
    "Having ~ his shift, he cycled home.",
    "Having ~ the map, I packed it."
  ],
  [
    "They called ~ the date.",
    "She wrote ~ her address.",
    "I sent a message ~ the price.",
    "He rang back ~ the booking."
  ],
  [
    "I heard them ~ the gravel.",
    "She watched me ~ the road.",
    "We saw the fox ~ the field.",
    "Did you see him ~ the finish line?"
  ],
  [
    "Does the fare ~ breakfast?",
    "Did the plan ~ a lift?",
    "Does her salary ~ bonuses?",
    "Did your box ~ a manual?"
  ],
  [
    "Who ~ that notice?",
    "Who ~ the score?",
    "Who ~ these letters?",
    "Who ~ the winning essay?"
  ],
  [
    "I wonder where ~ lately.",
    "Nobody knows where ~ now.",
    "Please tell me where ~ on Fridays.",
    "Have you heard where ~ these days?"
  ],
  [
    "You packed the rope, ~?",
    "You saw the sign, ~?",
    "You paid the bill, ~?",
    "You found the key, ~?"
  ],
  [
    "He did not ~ my voice.",
    "Did she ~ the tune?",
    "We didn’t ~ the pattern.",
    "They failed to ~ the danger."
  ],
  [
    "Did Sam call? Yes, he ~.",
    "Did the lights work? Yes, they ~.",
    "Did you open it? Yes, I ~.",
    "Did she mind? Yes, she ~."
  ],
  [
    "Please ~ the receipt.",
    "Always ~ a spare key.",
    "Do ~ in touch.",
    "Please ~ your voice low."
  ],
  [
    "~ the lift working?",
    "~ the pilot ready?",
    "~ that your bag?",
    "~ it getting late?"
  ],
  [
    "~ a kind gesture!",
    "~ a glorious day!",
    "~ an odd reply!",
    "~ a tiny room!"
  ],
  [
    "The nurse ~ helped me was new.",
    "A cyclist ~ saw it called us.",
    "The guest ~ spoke first was Welsh.",
    "The child ~ found it smiled."
  ],
  [
    "My bicycle, ~ is red, was stolen.",
    "This vase, ~ is cracked, was valuable.",
    "The inn, ~ has six rooms, is full.",
    "The ramp, ~ is new, feels steep."
  ],
  [
    "The guest ~ coat was lost stayed late.",
    "Meet the chef ~ bread won a prize.",
    "She hired a guide ~ English was excellent.",
    "Who knows the boy ~ bike was stolen?"
  ],
  [
    "Nina told ~ the news.",
    "They told ~ where to wait.",
    "He told ~ he was retiring.",
    "She told ~ about the prize."
  ],
  [
    "Maya asked him ~ enter.",
    "They warned us ~ touch it.",
    "I told her ~ reply yet.",
    "The sign reminds us ~ run."
  ],
  [
    "Wait here until he ~.",
    "I will leave when the bus ~.",
    "Ring as soon as the parcel ~.",
    "We will eat after she ~."
  ],
  [
    "Despite ~, they played.",
    "We walked home in spite of ~.",
    "Despite ~, the stage was dry.",
    "The fair went ahead despite ~."
  ],
  [
    "If you call, we will ~ the gate.",
    "If it gets hot, I will ~ a window.",
    "If they win, we will ~ the champagne.",
    "If you knock, she will ~ up."
  ],
  [
    "If I had a camera, I would ~ the dance.",
    "If we owned a studio, we could ~ here.",
    "If she had time, she would ~ a podcast.",
    "If he were here, he might ~ the speech."
  ],
  [
    "We could have ~ the tram.",
    "She might have ~ a cold.",
    "I would have ~ the ball.",
    "They should have ~ that error."
  ],
  [
    "I wish I had ~ the ticket.",
    "He wishes he had ~ in touch.",
    "We wish we had ~ our skis.",
    "She wished she had ~ a copy."
  ],
  [
    "We will go ~ it snows.",
    "Keep walking ~ you feel dizzy.",
    "He will join us ~ he is delayed.",
    "It stays shut ~ you have a key."
  ],
  [
    "I wonder ~ to stay or leave.",
    "She asked ~ or not we agreed.",
    "We debated ~ to walk or drive.",
    "He is unsure ~ to laugh or cry."
  ],
  [
    "The lamps ~ by Jo sold quickly.",
    "The stage ~ for the opera rotated.",
    "The coat ~ in Paris won a prize.",
    "The houses ~ by Ana use little energy."
  ],
  [
    "I drew a map so she ~ follow us.",
    "They moved aside so we ~ enter.",
    "He spoke slowly so I ~ understand.",
    "She lowered the shelf so he ~ reach it."
  ],
  [
    "He smiled as ~ he knew.",
    "She stared as ~ amazed.",
    "It looks as ~ it might snow.",
    "They behaved as ~ nothing had happened."
  ],
  [
    "Meet me ~ Friday.",
    "The fair opens ~ 2 May.",
    "We landed ~ Monday evening.",
    "I saw him ~ New Year’s Day."
  ],
  [
    "The stamp is ~ the envelope.",
    "The glass stood ~ a tray.",
    "A poster hangs ~ the wall.",
    "Your coat is ~ the hook."
  ],
  [
    "Submit the form ~ Friday at the latest.",
    "Pay ~ noon at the latest.",
    "Be back ~ ten at the latest.",
    "Finish ~ March at the latest."
  ],
  [
    "I read ~ she cooked.",
    "Stay here ~ I pay.",
    "He rang ~ we were eating.",
    "We waited ~ the tide rose."
  ],
  [
    "She insists ~ checking it.",
    "This depends ~ the tide.",
    "He relies ~ his sister.",
    "Concentrate ~ the question."
  ],
  [
    "We discussed ~ yesterday.",
    "They discussed ~ at lunch.",
    "May I discuss ~ with you?",
    "The board will discuss ~ next."
  ],
  [
    "Both Jo ~ Sam came.",
    "It takes both time ~ patience.",
    "She can both sing ~ dance.",
    "Pack both coats ~ boots."
  ],
  [
    "Rarely ~ felt so welcome.",
    "Only then ~ understood the cost of our earlier choices.",
    "Never ~ travelled so far before that summer.",
    "Scarcely ~ sat down when the bell rang."
  ],
  [
    "It was Nina ~ won.",
    "It was my uncle ~ called.",
    "It was the pilot ~ warned us.",
    "It was her neighbour ~ found the cat."
  ],
  [
    "They insisted the gate ~ locked.",
    "I recommend that he ~ invited.",
    "We request that it ~ recorded.",
    "She demanded that the vote ~ repeated."
  ],
  [
    "I have never skied. Neither ~ we.",
    "They have finished. So ~ I.",
    "We have not eaten. Neither ~ they.",
    "I have visited Cork. So ~ my parents."
  ],
  [
    "The dog barked, ~ the gate swung open.",
    "We stopped, ~ the others continued.",
    "She nodded, ~ I signed.",
    "The sun rose, ~ the mist lifted."
  ],
  [
    "Had I ~ earlier, I would have called.",
    "Had she ~ the code, she could have entered.",
    "Had we ~ his name, we might have asked.",
    "Had they ~ the route, they would have walked."
  ],
  [
    "~ is easy to forget.",
    "~ is wise to carry water.",
    "~ was painful to watch.",
    "~ seems unfair to charge twice."
  ],
  [
    "I did ~ a reply.",
    "He does ~ a card every year.",
    "They do ~ reminders.",
    "She did ~ for help."
  ],
  [
    "The box was light. ~, it was awkward to carry.",
    "The path was steep. ~, we kept walking.",
    "She was tired. ~, she finished.",
    "The hall was cold. ~, the audience stayed."
  ]
];

