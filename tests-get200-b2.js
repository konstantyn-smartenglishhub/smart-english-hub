window.GET200_B2_TESTS = [
  {
                id: 5001,
                unitNum: 1,
                unitBadge: "UNIT 01 • VOCABULARY",
                isStandard20: true,
                maxGrade: 11,
                title: "Get 200(2) — Unit 01: Vocabulary (Transport, Accommodation & Holidays)",
                description: "20 questions • Max 11 pts (Transport, Lodging & Holidays Vocabulary, Reading Split-View, Travel Collocations, Key Word Transformations + Explanations).",
                    vocab: [
                { en: "self-catering cottage", uk: "котедж із власною кухнею та самообслуговуванням" },
                { en: "passport control", uk: "паспортний контроль в аеропорту" },
                { en: "departure lounge", uk: "зал очікування вильоту" },
                { en: "youth hostel", uk: "молодіжний хостел" },
                { en: "package holiday", uk: "пакетний тур (усе включено)" },
                { en: "boarding pass", uk: "посадковий талон" },
                { en: "luggage rack", uk: "багажна полиця" },
                { en: "level crossing", uk: "залізничний переїзд" },
                { en: "taxi rank", uk: "стоянка таксі" },
                { en: "delayed flight", uk: "затриманий рейс" },
                { en: "book in advance", uk: "бронювати заздалегідь" },
                { en: "check in / check out", uk: "заселятися / виселятися з готелю" },
                { en: "single / return ticket", uk: "квиток в один бік / туди й назад" },
                { en: "all-inclusive resort", uk: "курорт за системою «усе включено»" },
                { en: "sightseeing tour", uk: "оглядова екскурсія" },
                { en: "go abroad", uk: "їхати за кордон" }
            ],
                sections: [
                    {
                        sectionTitle: "Part 1. Vocabulary & Collocations: Transport, Accommodation & Holidays (MC)",
                        sectionInstructions: "Choose the word or phrase (A, B, C, or D) that best completes each sentence. (6 × 0.45 pts)",
                        questions: [
                            {
                                type: "mc", weight: 0.45,
                                question: "Because we were travelling with two young children and wanted to cook our own meals, we rented a ________ near the beach.",
                                options: ["youth hostel", "self-catering cottage", "five-star hotel", "waiting room"],
                                correct: 1,
                                explanation: "«Self-catering cottage» — котедж із власною кухнею та самообслуговуванням."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Our flight was delayed by three hours, so we waited in the departure lounge just past ________.",
                                options: ["passport control", "level crossing", "taxi rank", "luggage rack"],
                                correct: 0,
                                explanation: "«Passport control» — зона паспортного контролю в аеропорту перед виходом на посадку."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "To avoid getting stuck in a ________, we always leave for work before 7.15 a.m.",
                                options: ["cruise liner", "traffic jam", "sailing boat", "camper van"],
                                correct: 1,
                                explanation: "«Get stuck in a traffic jam» — застрягти в дорожньому заторі."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "The boutique hotel is ________, so we were able to bring our golden retriever with us.",
                                options: ["all-inclusive", "en suite", "dog-friendly", "fully booked"],
                                correct: 2,
                                explanation: "«Dog-friendly» — готель або заклад, де дозволено перебування з собаками."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "When our coach broke down on the motorway, the driver immediately phoned the ________ for assistance.",
                                options: ["ticket office", "rescue service", "tour guide", "holiday representative"],
                                correct: 1,
                                explanation: "«Rescue service» — служба технічної допомоги на дорозі / рятувальна служба."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Instead of lying on the sand all week, they booked an ________ in the mountains involving rafting and rock climbing.",
                                options: ["adventure holiday", "beach holiday", "city break", "cruise"],
                                correct: 0,
                                explanation: "«Adventure holiday» — активний, пригодницький відпочинок (рафтинг, скелелазіння тощо)."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 2. Reading Comprehension: Smart Ways to Travel on a Budget (T/F)",
                        sectionInstructions: "Read the article on the left and decide whether statements 7–11 are True or False. (5 × 0.45 pts)",
                        splitLayout: true,
                        contextHtml: "<div class='space-y-3 text-sm sm:text-base text-slate-800'><p class='font-bold text-indigo-950 text-lg'>Exploring Europe Without Breaking the Bank</p><p>Many young travellers assume that seeing famous European capitals requires a generous bank balance. In reality, planning ahead makes travelling on a tight budget entirely realistic. Booking intercity coaches or regional trains well in advance often reduces ticket prices by more than half compared to buying them at the station on the day of departure.</p><p>Accommodation is another major expense that can easily be trimmed. Rather than choosing expensive city-centre hotels, budget-conscious tourists opt for youth hostels with bunk beds or family-run bed and breakfasts slightly outside the tourist hub. Checking local public transport timetables ensures you can still reach major places of interest within twenty minutes.</p><p>Finally, savvy visitors pick up free city leaflets at the tourist information office to check museum admission charges. Many national galleries offer free entry on specific evenings, allowing travellers to enjoy architectural wonders and cultural events while saving money for authentic local food.</p></div>",
                        questions: [
                            {
                                type: "tf", weight: 0.45,
                                question: "Purchasing train or coach tickets early is usually much cheaper than buying them on the day you travel.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "У першому абзаці зазначено, що бронювання заздалегідь («well in advance») часто знижує ціну квитків більш ніж удвічі."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Staying in a youth hostel with bunk beds is recommended as a way to save money on lodging.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "У другому абзаці вказано, що економні туристи обирають молодіжні хостели з двоярусними ліжками («youth hostels with bunk beds»)."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Choosing accommodation slightly outside the city centre makes it impossible to visit main attractions quickly.",
                                options: ["True", "False"],
                                correct: 1,
                                explanation: "Навпаки: перевірка розкладу громадського транспорту гарантує, що до визначних місць можна дістатися за 20 хвилин."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Tourists have to pay a high fee to get city leaflets at the tourist information office.",
                                options: ["True", "False"],
                                correct: 1,
                                explanation: "У третьому абзаці сказано, що туристи беруть безкоштовні буклети («pick up free city leaflets»)."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Some state galleries allow visitors to enter without paying during certain evening hours.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "Останнє речення підтверджує це: «Many national galleries offer free entry on specific evenings»."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 3. Use of English: Travel Distinctions & Prepositions (MC)",
                        sectionInstructions: "Choose the correct option (A, B, C, or D) to complete questions 12–16. (5 × 0.45 pts)",
                        questions: [
                            {
                                type: "mc", weight: 0.45,
                                question: "Before boarding the ferry, remember to ________ your car with petrol because fuel is much more expensive on the island.",
                                options: ["fill up", "get off", "check in", "break down"],
                                correct: 0,
                                explanation: "«Fill up (the car)» — заправити повний бак автомобіля."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Christopher Columbus's first ________ across the Atlantic Ocean in 1492 lasted over two months.",
                                options: ["excursion", "flight", "voyage", "commute"],
                                correct: 2,
                                explanation: "«Voyage» — тривала морська або космічна подорож."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Every single room at the mountain resort is ________ for the New Year holidays, so we need to look elsewhere.",
                                options: ["en suite", "fully booked", "dog-friendly", "self-catering"],
                                correct: 1,
                                explanation: "«Fully booked» — повністю заброньований (вільних місць немає)."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Don't forget to print ________ your e-tickets before leaving for the railway station.",
                                options: ["in", "off", "out", "up"],
                                correct: 2,
                                explanation: "Фразове дієслово «print out» — роздрукувати документ або квиток."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "While driving along the narrow mountain road, the driver swerved to avoid a deer and crashed ________ a wooden fence.",
                                options: ["into", "onto", "over", "through"],
                                correct: 0,
                                explanation: "Дієслово «crash» вимагає прийменника «into» («crash into something» — врізатися у щось)."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 4. Key Word Transformations (Type-in)",
                        sectionInstructions: "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in BOLD. Use 2–5 words. (4 × 0.95 pts)",
                        questions: [
                            {
                                type: "writing", weight: 0.95, hint: "Use: ADVANCE",
                                question: "Original: If you reserve your ferry tickets early, you will get a 30% discount.\nRewrite: If you ________________________, you will get a 30% discount.",
                                acceptedAnswers: ["book your ferry tickets in advance", "book ferry tickets in advance", "book in advance"],
                                explanation: "Бронювати заздалегідь — «book ... in advance»."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: MINUTE",
                                question: "Original: Never wait until the final moment to arrange your summer accommodation.\nRewrite: Never leave ________________________ to arrange your summer accommodation.",
                                acceptedAnswers: ["it until the last minute", "it till the last minute", "it to the last minute"],
                                explanation: "Відкладати до останньої хвилини — «leave it until / till the last minute»."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: MOST",
                                question: "Original: We only have two days in Lisbon, so let's enjoy every moment of our stay.\nRewrite: We only have two days in Lisbon, so let's ________________________ our stay.",
                                acceptedAnswers: ["make the most of"],
                                explanation: "Отримати максимум задоволення / користі від чогось — «make the most of something»."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: BREAK",
                                question: "Original: My parents are planning a short weekend trip to Vienna next month.\nRewrite: My parents are planning to go on a ________________________ to Vienna next month.",
                                acceptedAnswers: ["city break", "weekend city break"],
                                explanation: "Коротка поїздка до міста на вихідні — «a city break»."
                            }
                        ]
                    }
                ]
            },
            {
                id: 5002,
                unitNum: 1,
                unitBadge: "UNIT 01 • READING",
                isStandard20: true,
                maxGrade: 11,
                title: "Get 200(2) — Unit 01: Reading (Seaside Living & Holiday Preferences)",
                description: "20 questions • Max 11 pts (B2 Reading Lexis, Reading Split-View, Speaking & Opinion Phrases, Key Word Transformations + Explanations).",
                vocab: [
                { en: "seaside resort", uk: "морський курорт" },
                { en: "sandy beach", uk: "піщаний пляж" },
                { en: "pebble beach", uk: "гальковий пляж" },
                { en: "breathtaking view", uk: "захопливий краєвид" },
                { en: "coastal town", uk: "прибережне містечко" },
                { en: "off the beaten track", uk: "далеко від туристичних маршрутів" },
                { en: "overcrowded", uk: "переповнений людьми" },
                { en: "sunbathe", uk: "засмагати" },
                { en: "holidaymaker", uk: "відпочивальник, турист" },
                { en: "unspoilt nature", uk: "незаймана природа" },
                { en: "local cuisine", uk: "місцева кухня" },
                { en: "affordable prices", uk: "доступні ціни" },
                { en: "peaceful atmosphere", uk: "спокійна атмосфера" },
                { en: "get away from it all", uk: "втекти від буденної метушні" }
            ],
                sections: [
                    {
                        sectionTitle: "Part 1. Vocabulary & Collocations: B2 Reading Lexis (MC)",
                        sectionInstructions: "Choose the word or phrase (A, B, C, or D) that best completes each sentence. (6 × 0.45 pts)",
                        questions: [
                            {
                                type: "mc", weight: 0.45,
                                question: "During the August festival, every hotel and guesthouse in the harbour town is full to ________.",
                                options: ["capacity", "downside", "remnant", "patch"],
                                correct: 0,
                                explanation: "«Full to capacity» — заповнений вщент, до максимуму."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "One major ________ of working in the tourism industry is having to work long hours on weekends and public holidays.",
                                options: ["patch", "downside", "relief", "extent"],
                                correct: 1,
                                explanation: "«Downside» — недолік, негативний бік чогось."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Because the coastal town enjoys a ________ climate, palm trees grow easily in the public gardens.",
                                options: ["vast", "mild", "guaranteed", "trebled"],
                                correct: 1,
                                explanation: "«Mild climate» — м'який, помірний клімат без екстремальних морозів."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "When the last ferry of summer left the island, the exhausted shopkeepers breathed a sigh of ________.",
                                options: ["capacity", "relief", "truth", "seasickness"],
                                correct: 1,
                                explanation: "Ідіома «breathe a sigh of relief» — зітхнути з полегшенням."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "I live right next to the national park, so miles of forest trails are literally on my ________.",
                                options: ["doorstep", "downside", "transport link", "patch"],
                                correct: 0,
                                explanation: "Ідіома «on one's doorstep» — зовсім поруч, під самим боком."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Unlike tourists who stay inside resorts, I prefer to ________ with the locals to learn about their everyday culture.",
                                options: ["clear up", "stick", "mix", "go about"],
                                correct: 2,
                                explanation: "«Mix with the locals» — спілкуватися, проводити час із місцевими жителями."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 2. Reading Comprehension: The Reality of Overtourism (T/F)",
                        sectionInstructions: "Read the article on the left and decide whether statements 7–11 are True or False. (5 × 0.45 pts)",
                        splitLayout: true,
                        contextHtml: "<div class='space-y-3 text-sm sm:text-base text-slate-800'><p class='font-bold text-indigo-950 text-lg'>When Paradise Gets Too Crowded</p><p>For decades, coastal towns relied on summer holidaymakers to keep local cafés, shops, and hotels thriving. Yet in recent years, rapid growth in budget flights has caused visitor numbers to treble in several historic seaside resorts. While local businesses welcome the extra income, permanent residents increasingly complain that daily life becomes nearly impossible between June and September.</p><p>Simple routines such as driving to work or finding a guaranteed parking space turn into exhausting challenges. Moreover, park wardens spend every morning clearing up plastic bottles and remnants of fast food left behind by careless day-trippers who fail to use public bins.</p><p>To restore balance, several coastal councils have started promoting visits out of season. By offering discounted ferry tickets and hosting autumn food festivals, towns hope to attract respectful travellers who want to explore landscaped coastal paths in peace rather than crowd the beaches in July.</p></div>",
                        questions: [
                            {
                                type: "tf", weight: 0.45,
                                question: "Cheaper air travel has contributed to a dramatic increase in summer tourists in some coastal towns.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "У першому абзаці зазначено, що швидке зростання бюджетних авіарейсів призвело до потроєння кількості туристів («rapid growth in budget flights has caused visitor numbers to treble»)."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Permanent residents say their daily commute becomes much easier during the summer months.",
                                options: ["True", "False"],
                                correct: 1,
                                explanation: "Навпаки: місцеві мешканці скаржаться, що повсякденне життя стає майже неможливим, а поїздка на роботу перетворюється на виснажливе випробування."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Some visitors leave litter and leftover food in parks instead of putting them in rubbish bins.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "У другому абзаці сказано, що доглядачі парків щоранку прибирають пластикові пляшки та рештки фастфуду, залишені туристами."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Local authorities are trying to discourage tourists from visiting their towns in autumn.",
                                options: ["True", "False"],
                                correct: 1,
                                explanation: "У третьому абзаці сказано протилежне: ради прибережних міст заохочують поїздки у міжсезоння («promoting visits out of season»)."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Reduced ferry fares and autumn festivals are used to attract visitors outside the peak summer period.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "Останнє речення підтверджує це: «By offering discounted ferry tickets and hosting autumn food festivals...»."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 3. Use of English: Phrasal Verbs & Speaking Phrases (MC)",
                        sectionInstructions: "Choose the correct option (A, B, C, or D) to complete questions 12–16. (5 × 0.45 pts)",
                        questions: [
                            {
                                type: "mc", weight: 0.45,
                                question: "Even when streets are packed with sightseers, local residents still have to go ________ their everyday routines.",
                                options: ["about", "over", "after", "through"],
                                correct: 0,
                                explanation: "Фразове дієслово «go about (one's daily business / routine)» — займатися своїми повсякденними справами."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "I see your ________ about all-inclusive resorts being convenient, but I find them far too artificial.",
                                options: ["view", "point", "idea", "side"],
                                correct: 1,
                                explanation: "Дискусійна фраза «I see your point, but...» — «Я розумію твою точку зору, але...»."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "People assume living on a tropical island is completely stress-free, but nothing could be ________ from the truth.",
                                options: ["farther", "further", "deeper", "wider"],
                                correct: 1,
                                explanation: "Стала ідіома «nothing could be further from the truth» — «ніщо не може бути дальшим від істини»."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Before booking a two-week sailing trip, why don't we ________ out a short weekend boat tour first to check if you get seasick?",
                                options: ["try", "clear", "go", "stick"],
                                correct: 0,
                                explanation: "Фразове дієслово «try out» — випробувати, протестувати щось на практиці."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "When visiting foreign countries, my younger brother refuses to try new dishes and always sticks ________ a familiar diet.",
                                options: ["at", "with", "to", "on"],
                                correct: 2,
                                explanation: "Стале словосполучення «stick to a familiar diet» — дотримуватися звичного раціону."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 4. Key Word Transformations (Type-in)",
                        sectionInstructions: "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in BOLD. Use 2–5 words. (4 × 0.95 pts)",
                        questions: [
                            {
                                type: "writing", weight: 0.95, hint: "Use: BEYOND",
                                question: "Original: It is impossible for me to understand why people drop litter in national parks.\nRewrite: Why people drop litter in national parks ________________________.",
                                acceptedAnswers: ["is completely beyond me", "is beyond me"],
                                explanation: "«Be beyond somebody» — бути незбагненним, незрозумілим для когось."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: EXTENT",
                                question: "Original: I partly agree with your argument that travelling alone builds confidence.\nRewrite: You are right ________________________ that travelling alone builds confidence.",
                                acceptedAnswers: ["to some extent", "to a certain extent"],
                                explanation: "«To some extent» — певною мірою."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: SEASON",
                                question: "Original: Hotel prices drop dramatically when tourists are not visiting the resort.\nRewrite: Hotel prices drop dramatically ________________________.",
                                acceptedAnswers: ["out of season"],
                                explanation: "У міжсезоння (не в туристичний сезон) — «out of season»."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: ASK",
                                question: "Original: Personally, I think travelling by train is far more relaxing than flying.\nRewrite: If ________________________, travelling by train is far more relaxing than flying.",
                                acceptedAnswers: ["you ask me, I'd say", "you ask me, I would say", "you ask me"],
                                explanation: "Розмовне кліше для висловлення думки: «If you ask me (, I'd say)...»."
                            }
                        ]
                    }
                ]
            },
            {
                id: 5003,
                unitNum: 1,
                unitBadge: "UNIT 01 • USE OF ENGLISH",
                isStandard20: true,
                maxGrade: 11,
                title: "Get 200(2) — Unit 01: Use of English (Collocations & Word Formation)",
                description: "20 questions • Max 11 pts (Confusable Words & Collocations, Reading Split-View, Word Formation Families, Key Word Transformations + Explanations).",
                vocab: [
                { en: "historic / historical", uk: "історично важливий / пов’язаний з історією" },
                { en: "vibrant", uk: "яскравий, жвавий, сповнений життя" },
                { en: "journey", uk: "подорож, поїздка (з пункту А в пункт Б)" },
                { en: "voyage", uk: "морська або космічна подорож" },
                { en: "trip", uk: "коротка поїздка (екскурсія, відрядження)" },
                { en: "excursion", uk: "організована екскурсія" },
                { en: "reach a destination", uk: "дістатися пункту призначення" },
                { en: "arrive at / in", uk: "прибувати в (аеропорт / місто)" },
                { en: "set off", uk: "вирушати в дорогу" },
                { en: "see somebody off", uk: "проводжати когось" },
                { en: "put somebody up", uk: "дати комусь притулок / розмістити на ніч" },
                { en: "take off / land", uk: "злітати / приземлятися (про літак)" },
                { en: "cancellation", uk: "скасування (рейсу, бронювання)" },
                { en: "unforgettable", uk: "незабутній" }
            ],
                sections: [
                    {
                        sectionTitle: "Part 1. Vocabulary & Confusable Words (MC)",
                        sectionInstructions: "Choose the word or phrase (A, B, C, or D) that best completes each sentence. (6 × 0.45 pts)",
                        questions: [
                            {
                                type: "mc", weight: 0.45,
                                question: "The signing of the peace treaty in 1919 was a truly ________ moment that changed the map of Europe.",
                                options: ["historic", "historical", "history", "historian"],
                                correct: 0,
                                explanation: "«Historic» означає «історично важливий, переломний», тоді як «historical» — «пов'язаний з історією, старовинний»."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Barcelona is such a ________ city, full of street performers, colourful markets, and late-night cafés.",
                                options: ["unfortunate", "vibrant", "supposedly", "dreadful"],
                                correct: 1,
                                explanation: "«Vibrant» — яскравий, жвавий, сповнений життя та енергії."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Because the ________ cancelled our package tour at short notice, we received a full refund.",
                                options: ["tour operator", "travel guidebook", "inhabitant", "sightseer"],
                                correct: 0,
                                explanation: "«Tour operator» — туристичний оператор, компанія, що організовує тури."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "According to local legend, an ancient ________ brings bad weather to any ship that sails past the rocky cape.",
                                options: ["pride", "curse", "festivity", "belief"],
                                correct: 1,
                                explanation: "«Curse» — прокляття (за легендою)."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "How many pieces of ________ are we allowed to check into the hold on this international flight?",
                                options: ["suitcase", "luggage", "bag", "case"],
                                correct: 1,
                                explanation: "«Luggage» — незлічуваний іменник, що вживається у конструкції «pieces of luggage»."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "The town's annual lantern ________ attracted thousands of visitors from neighbouring countries.",
                                options: ["misfortunes", "festivities", "curses", "losses"],
                                correct: 1,
                                explanation: "«Festivities» — святкування, урочисті заходи."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 2. Reading Comprehension: Why Some Destinations Earn Strange Reputations (T/F)",
                        sectionInstructions: "Read the article on the left and decide whether statements 7–11 are True or False. (5 × 0.45 pts)",
                        splitLayout: true,
                        contextHtml: "<div class='space-y-3 text-sm sm:text-base text-slate-800'><p class='font-bold text-indigo-950 text-lg'>Myths, Misfortune, and Travel Legends</p><p>While most cities work hard to enjoy a good reputation among international travellers, a few places around the world have become famous for supposedly bringing bad luck. From remote mountain passes to rocky coastal straits, travel guidebooks often mention old stories of sailors or explorers experiencing sudden misfortune.</p><p>In reality, historians point out that these dramatic legends usually have practical explanations. Dangerous underwater currents, unpredictable fog, or sudden storms were far more likely to delay a departure or sink a ship than any mysterious curse. Nevertheless, local inhabitants often keep such tales alive because they fascinate curious tourists.</p><p>Today, clever tour operators even include these legendary locations on evening walking tours. Far from scaring visitors away, stories of mystery and adventure frequently make a great impression on sightseers looking for something more memorable than standard museum visits.</p></div>",
                        questions: [
                            {
                                type: "tf", weight: 0.45,
                                question: "Every destination in the world tries to avoid being associated with stories of bad luck.",
                                options: ["True", "False"],
                                correct: 1,
                                explanation: "У першому абзаці зазначено, що хоча більшість міст прагнуть гарної репутації, деякі місця стали відомими саме завдяки легендам про невдачі."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Historians believe natural weather hazards caused most past accidents rather than supernatural curses.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "У другому абзаці сказано, що небезпечні течії, туман або шторми були набагато ймовірнішою причиною, ніж прокляття."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Local residents refuse to talk about old legends because they worry tourists will stop coming.",
                                options: ["True", "False"],
                                correct: 1,
                                explanation: "Навпаки: місцеві мешканці підтримують ці історії, бо вони захоплюють допитливих туристів («they fascinate curious tourists»)."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Some travel companies now feature mysterious locations in their evening sightseeing routes.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "У третьому абзаці вказано, що туроператори включають ці легендарні місця до вечірніх пішохідних екскурсій."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Stories of mystery often leave a positive, memorable impression on visitors.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "Останнє речення підтверджує, що такі історії справляють чудове враження на туристів («make a great impression on sightseers»)."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 3. Use of English: Collocations & Word Families (MC)",
                        sectionInstructions: "Choose the correct option (A, B, C, or D) to complete questions 12–16. (5 × 0.45 pts)",
                        questions: [
                            {
                                type: "mc", weight: 0.45,
                                question: "The city of Edinburgh is closely associated ________ literature and its world-famous summer arts festival.",
                                options: ["with", "to", "for", "on"],
                                correct: 0,
                                explanation: "Стала конструкція «be associated with something» — асоціюватися / бути пов'язаним із чимось."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "The young chef's creative menu did not go ________ by international food critics, who awarded the restaurant two stars.",
                                options: ["unnoticed", "unfortunate", "guaranteed", "promised"],
                                correct: 0,
                                explanation: "Стала фраза «not go unnoticed» — не залишитися непоміченим."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Heavy fog at the airport delayed our ________ by almost four hours.",
                                options: ["departure", "reputation", "misfortune", "impression"],
                                correct: 0,
                                explanation: "«Delay a departure» — затримати відправлення (рейсу, поїзда)."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "With so many ________ destinations to choose from, deciding where to spend our summer break was a tough choice.",
                                options: ["promising", "proud", "historic", "broad"],
                                correct: 0,
                                explanation: "«Promising» — перспективний, багатообіцяючий."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "It came as ________ surprise when the coastal village was voted the friendliest destination in Europe.",
                                options: ["no", "not", "none", "never"],
                                correct: 0,
                                explanation: "Стала ідіома «come as no surprise» — не викликати подиву, бути цілком очікуваним."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 4. Key Word Transformations (Type-in)",
                        sectionInstructions: "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in BOLD. Use 2–5 words. (4 × 0.95 pts)",
                        questions: [
                            {
                                type: "writing", weight: 0.95, hint: "Use: VISIT",
                                question: "Original: If you are ever in Prague, you should definitely go and see the Old Town Square.\nRewrite: If you are ever in Prague, you should definitely ________________________ the Old Town Square.",
                                acceptedAnswers: ["pay a visit to"],
                                explanation: "Відвідати, завітати до якогось місця — «pay a visit to»."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: GAVE",
                                question: "Original: After waiting at the ferry terminal for two hours, we stopped hoping the boat would arrive.\nRewrite: After waiting at the ferry terminal for two hours, we ________________________ for the boat to arrive.",
                                acceptedAnswers: ["gave up waiting"],
                                explanation: "Припинити щось робити (здатися) — «give up + V-ing» («gave up waiting»)."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: REPUTATION",
                                question: "Original: Tourists know and respect this family hotel for its outstanding hospitality.\nRewrite: This family hotel ________________________ for its outstanding hospitality.",
                                acceptedAnswers: ["enjoys a good reputation", "has a good reputation"],
                                explanation: "Користуватися гарною репутацією — «enjoy a good reputation»."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: BROADEN",
                                question: "Original: Living in another country for a year really expands your mind and cultural understanding.\nRewrite: Living in another country for a year really helps ________________________.",
                                acceptedAnswers: ["broaden your horizons", "broaden your mind", "to broaden your horizons", "to broaden your mind"],
                                explanation: "Розширювати кругозір — «broaden your horizons / mind»."
                            }
                        ]
                    }
                ]
            },
            {
                id: 5004,
                unitNum: 1,
                unitBadge: "UNIT 01 • WRITING & REVISION",
                isStandard20: true,
                maxGrade: 11,
                title: "Get 200(2) — Unit 01: Writing & Cumulative Revision",
                description: "20 questions • Max 11 pts (Article Hooks & Style, Reading Split-View, Unit 01 Phrasal Verbs, Key Word Transformations + Explanations).",
                vocab: [
                { en: "lively / engaging tone", uk: "жвавий, цікавий, динамічний стиль" },
                { en: "Have you ever wondered...?", uk: "Ви коли-небудь замислювалися...?" },
                { en: "If you are looking for...", uk: "Якщо ви шукаєте..." },
                { en: "Without a doubt", uk: "Без сумніву" },
                { en: "What is more", uk: "Більше того" },
                { en: "On the one hand / On the other hand", uk: "З одного боку / З іншого боку" },
                { en: "To sum up", uk: "Підсумовуючи" },
                { en: "I would definitely recommend...", uk: "Я б точно порекомендував..." },
                { en: "worth visiting", uk: "вартий відвідування" },
                { en: "broaden one's horizons", uk: "розширювати кругозір" },
                { en: "experience new cultures", uk: "пізнавати нові культури" },
                { en: "make lasting memories", uk: "залишити спогади надовго" },
                { en: "run out of", uk: "закінчитися (про запас чогось)" },
                { en: "look forward to + -ing", uk: "з нетерпінням чекати на щось" }
            ],
                sections: [
                    {
                        sectionTitle: "Part 1. Vocabulary & Article Writing Style (MC)",
                        sectionInstructions: "Choose the word or phrase (A, B, C, or D) that best completes each sentence. (6 × 0.45 pts)",
                        questions: [
                            {
                                type: "mc", weight: 0.45,
                                question: "When writing an article for a student magazine, use a ________, engaging tone rather than overly formal academic language.",
                                options: ["lively", "dreadful", "mild", "vast"],
                                correct: 0,
                                explanation: "«Lively style / tone» — жвавий, цікавий, динамічний стиль написання статті."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "After a six-hour delay at the airport and lost luggage, we finally reached our holiday ________ at three in the morning.",
                                options: ["excursion", "destination", "souvenir", "voyage"],
                                correct: 1,
                                explanation: "«Destination» — місце призначення, кінцевий пункт подорожі."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Opening your travel article with a direct question is an effective way to ________ the reader's attention.",
                                options: ["catch", "make", "give", "put"],
                                correct: 0,
                                explanation: "Стале словосполучення «catch the reader's attention» — привернути увагу читача."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "The weather during our camping weekend was so ________ that our tent flooded within an hour.",
                                options: ["vibrant", "guaranteed", "dreadful", "promising"],
                                correct: 2,
                                explanation: "«Dreadful» — жахливий, огидний (про погоду чи умови)."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "I bought a small ceramic lighthouse as a ________ to remind me of our summer trip to Brittany.",
                                options: ["sightseer", "souvenir", "remnant", "brochure"],
                                correct: 1,
                                explanation: "«Souvenir» — пам'ятна річ, сувенір із подорожі."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "________ in all, even though we missed our connecting train, our weekend in Krakow was a memorable adventure.",
                                options: ["All", "In", "At", "On"],
                                correct: 0,
                                explanation: "Вступна фраза для підсумку в статті: «All in all» — «загалом, у підсумку»."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 2. Reading Comprehension: What Makes a Great Travel Article? (T/F)",
                        sectionInstructions: "Read the guide on the left and decide whether statements 7–11 are True or False. (5 × 0.45 pts)",
                        splitLayout: true,
                        contextHtml: "<div class='space-y-3 text-sm sm:text-base text-slate-800'><p class='font-bold text-indigo-950 text-lg'>Writing Travel Stories Readers Love</p><p>A memorable travel article does much more than list museum opening times and hotel prices. To catch the reader's attention from the very first line, experienced writers often begin with a vivid anecdote or a rhetorical question such as 'Have you ever wondered what happens when everything goes wrong on holiday?'</p><p>In the main paragraphs, descriptive adjectives and linking phrases help bring the journey to life. Instead of simply saying a trip was 'bad', strong writers explain how a sudden storm hit, and how, to make matters worse, their coach broke down miles from the nearest village. Sharing honest, humorous details makes the story relatable.</p><p>Finally, a strong conclusion ties the experience together. Even if a journey was chaotic, ending with a clear personal reflection—such as explaining why the destination is still worth visiting out of season—leaves a lasting impression on the reader.</p></div>",
                        questions: [
                            {
                                type: "tf", weight: 0.45,
                                question: "According to the text, a good travel article should mainly focus on listing ticket prices and timetables.",
                                options: ["True", "False"],
                                correct: 1,
                                explanation: "У першому реченні сказано протилежне: гарна стаття робить набагато більше, ніж просто перелічує години роботи музеїв та ціни на готелі."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Starting an article with a question or short personal story helps engage readers immediately.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "У першому абзаці зазначено, що досвідчені автори починають із яскравого епізоду або риторичного питання, щоб привернути увагу читача."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Writers should avoid mentioning travel problems or humorous mishaps in magazine articles.",
                                options: ["True", "False"],
                                correct: 1,
                                explanation: "У другому абзаці вказано, що чесні, кумедні деталі про негаразди роблять історію живою та близькою читачеві («makes the story relatable»)."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Linking phrases like 'to make matters worse' help connect events effectively in the body paragraphs.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "Другий абзац наводить приклад використання фрази «to make matters worse» для поєднання подій у тексті."
                            },
                            {
                                type: "tf", weight: 0.45,
                                question: "Ending an article with a personal recommendation or reflection creates a memorable conclusion.",
                                options: ["True", "False"],
                                correct: 0,
                                explanation: "Останній абзац підтверджує, що особистий висновок (наприклад, порада відвідати місце у міжсезоння) залишає тривале враження."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 3. Use of English: Unit 01 Phrasal Verbs & Discourse Markers (MC)",
                        sectionInstructions: "Choose the correct option (A, B, C, or D) to complete questions 12–16. (5 × 0.45 pts)",
                        questions: [
                            {
                                type: "mc", weight: 0.45,
                                question: "Hotel guests must check ________ of their rooms before 11 a.m. on the day of departure.",
                                options: ["out", "in", "off", "up"],
                                correct: 0,
                                explanation: "«Check out (of a hotel)» — виселитися з готелю (на відміну від «check in» — заселитися)."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "________ it or not, we met our next-door neighbours at a tiny café in the middle of Rome!",
                                options: ["Believe", "Trust", "Think", "Guess"],
                                correct: 0,
                                explanation: "Вступне кліше «Believe it or not» — «Вірте чи ні, але...»."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "Because the last bus had already left, we ended ________ walking five kilometres back to the campsite in the rain.",
                                options: ["up", "off", "out", "away"],
                                correct: 0,
                                explanation: "«End up + V-ing» — зрештою опинитися в певній ситуації або зробити щось."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "After working non-stop for six months, Sarah desperately needed to get ________ for a quiet weekend by the sea.",
                                options: ["away", "off", "out", "about"],
                                correct: 0,
                                explanation: "Фразове дієслово «get away» — вирватися на відпочинок, змінити обстановку."
                            },
                            {
                                type: "mc", weight: 0.45,
                                question: "________ how I felt when I opened my backpack at the check-in desk and realised I had grabbed my brother's passport!",
                                options: ["Imagine", "Wonder", "Suppose", "Consider"],
                                correct: 0,
                                explanation: "Емоційне кліше для статті: «Imagine how I felt when...» — «Уявіть, що я відчув, коли...»."
                            }
                        ]
                    },
                    {
                        sectionTitle: "Part 4. Key Word Transformations (Type-in)",
                        sectionInstructions: "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in BOLD. Use 2–5 words. (4 × 0.95 pts)",
                        questions: [
                            {
                                type: "writing", weight: 0.95, hint: "Use: WORTH",
                                question: "Original: You should definitely visit the historic castle if you travel to Edinburgh.\nRewrite: The historic castle is definitely ________________________ if you travel to Edinburgh.",
                                acceptedAnswers: ["worth visiting"],
                                explanation: "«Be worth + V-ing» («be worth visiting») — бути вартим відвідування."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: WORSE",
                                question: "Original: We missed our ferry, and an even worse problem was that all nearby hotels were full.\nRewrite: We missed our ferry, and ________________________, all nearby hotels were full.",
                                acceptedAnswers: ["to make matters worse"],
                                explanation: "«To make matters worse» — що ще гірше, на довершення всього."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: DOUBT",
                                question: "Original: That road trip across Scotland was certainly the best holiday of my life.\nRewrite: ________________________, that road trip across Scotland was the best holiday of my life.",
                                acceptedAnswers: ["Without a doubt"],
                                explanation: "«Without a doubt» — без сумніву."
                            },
                            {
                                type: "writing", weight: 0.95, hint: "Use: UP",
                                question: "Original: Whenever I visit Warsaw, my Polish friend lets me sleep at his apartment.\nRewrite: Whenever I visit Warsaw, my Polish friend ________________________ at his apartment.",
                                acceptedAnswers: ["puts me up"],
                                explanation: "«Put somebody up» — поселити когось у себе, дати притулок на ніч / вихідні."
                            }
                        ]
                    }
                ]
            },
  // ================= UNIT 02 (CULTURE) =================
    {
        id: 5005,
        unitNum: 2,
        unitBadge: "UNIT 02 • VOCABULARY",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 02: Vocabulary (Arts, Creators, Creative Jobs & Media)",
        description: "20 questions • Max 11 pts (Forms of Culture, Creative Professions, Theatre & Journalism Idioms + Explanations).",
        vocab: [
            { en: "playwright", uk: "драматург" },
            { en: "interval", uk: "антракт, перерва" },
            { en: "still life", uk: "натюрморт" },
            { en: "blockbuster", uk: "блокбастер, касовий фільм" },
            { en: "choreographer", uk: "хореограф" },
            { en: "stuntman", uk: "каскадер" },
            { en: "blurb", uk: "анотація (на обкладинці книги)" },
            { en: "sequel", uk: "сиквел, продовження" },
            { en: "busker", uk: "вуличний музикант" },
            { en: "voice-over artist", uk: "актор озвучування" },
            { en: "ghostwriter", uk: "літературний «негр» (автор за іншого)" },
            { en: "standing ovation", uk: "овація стоячи" },
            { en: "understudy", uk: "дублер" },
            { en: "stage fright", uk: "страх перед сценою" },
            { en: "obituary", uk: "некролог" },
            { en: "be glued to the screen", uk: "прикипіти до екрана" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Arts, Jobs & Media)",
                questions: [
                    {
                        q: "1. The historical drama is _____ in 19th-century London, and the period costumes look remarkably authentic.",
                        options: ["placed", "set", "put", "located"],
                        correct: 1,
                        explanation: "Стійке дієслівне сполучення: be set in (відбуватися в певному місці чи часі)."
                    },
                    {
                        q: "2. The play boasts a star-studded _____ who gave truly unforgettable performances on opening night.",
                        options: ["crew", "band", "orchestra", "cast"],
                        correct: 3,
                        explanation: "Cast — акторський склад вистави або фільму (на відміну від crew — знімальної групи)."
                    },
                    {
                        q: "3. Tickets for the open-air music festival completely sold _____ within minutes at the box office.",
                        options: ["off", "up", "out", "away"],
                        correct: 2,
                        explanation: "Фразове дієслово sell out — розпродати всі квитки."
                    },
                    {
                        q: "4. Between sets, we watched a talented _____ artist creating 3D chalk drawings on the asphalt.",
                        options: ["street", "pavement", "road", "path"],
                        correct: 1,
                        explanation: "Pavement artist — вуличний художник, який малює крейдою на тротуарі/асфальті."
                    },
                    {
                        q: "5. Although the young actor playing the _____ role suffered from stage fright, he remembered all his lines.",
                        options: ["name", "title", "head", "top"],
                        correct: 1,
                        explanation: "Title role — головна (заголовна) роль у п'єсі чи фільмі."
                    },
                    {
                        q: "6. Despite having only a minor part, the young comedian practically _____ the show!",
                        options: ["stole", "robbed", "took", "won"],
                        correct: 0,
                        explanation: "Ідіома steal the show — затьмарити всіх, зірвати головні овації."
                    },
                    {
                        q: "7. Today's _____ newspapers printed glowing reviews on the front page.",
                        options: ["daytime", "everyday", "daily", "day"],
                        correct: 2,
                        explanation: "Daily newspaper — щоденна газета."
                    },
                    {
                        q: "8. The detective novel was so enthralling that I simply couldn't _____ it down until 3 a.m.",
                        options: ["lay", "set", "put", "drop"],
                        correct: 2,
                        explanation: "Ідіома can't put a book down — не могти відірватися від книги."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. Anton Chekhov was a brilliant Russian _____ and short-story writer. [PLAY]",
                        options: ["player", "playwriter", "playwright", "playmaker"],
                        correct: 2,
                        explanation: "Playwright — драматург (зверніть увагу на правопис -wright)."
                    },
                    {
                        q: "10. The _____ spent weeks rehearsing the intricate dance routine with the cast. [CHOREOGRAPHY]",
                        options: ["choreographer", "choreographist", "choreograph", "choreographic"],
                        correct: 0,
                        explanation: "Choreographer — хореограф, постановник танців."
                    },
                    {
                        q: "11. His latest book is a deeply moving _____ novel about his childhood. [BIOGRAPHY]",
                        options: ["biographical", "autobiographical", "biography", "autobiography"],
                        correct: 1,
                        explanation: "Autobiographical novel — автобіографічний роман (про власне дитинство)."
                    },
                    {
                        q: "12. Working for a daily newspaper means constantly racing to meet strict _____. [DEAD]",
                        options: ["dead-ends", "deadlines", "deadlocks", "deadbeats"],
                        correct: 1,
                        explanation: "Meet deadlines — вкладатися у встановлені терміни здачі матеріалу."
                    },
                    {
                        q: "13. When the lead actor fell ill, his understudy took _____ the main role at the last minute.",
                        options: ["up", "in", "over", "on"],
                        correct: 2,
                        explanation: "Фразове дієслово take over — перейняти роль або обов'язки."
                    },
                    {
                        q: "14. We watched a tense psychological thriller that kept us on the _____ of our seats.",
                        options: ["side", "tip", "border", "edge"],
                        correct: 3,
                        explanation: "Ідіома be on the edge of one's seat — сидіти в напрузі, не відриваючись від подій."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [SET]: The action of the new drama takes place in 18th-century Vienna. → The new drama _____ 18th-century Vienna.",
                        options: ["is set in", "has set at", "was setting on", "is set at"],
                        correct: 0,
                        explanation: "Be set in + місце/час дії."
                    },
                    {
                        q: "16. Rewrite using [HEART]: I memorised the entire monologue before the audition. → I learned the entire monologue _____ before the audition.",
                        options: ["in heart", "by heart", "with heart", "from heart"],
                        correct: 1,
                        explanation: "Learn by heart — вивчити напам'ять."
                    },
                    {
                        q: "17. Rewrite using [NIGHTMARES]: The horror film was so frightening that I had bad dreams for a week. → The horror film _____ for a week.",
                        options: ["gave me nightmares", "made me nightmares", "did me nightmares", "put me nightmares"],
                        correct: 0,
                        explanation: "Стійке сполучення give sb nightmares — викликати нічні жахи."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'I never read the summary on the back cover because I hate spoilers.'",
                        options: ["index", "blurb", "caption", "note"],
                        correct: 1,
                        explanation: "Коротка анотація на звороті обкладинки книги називається blurb."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'I prefer watching foreign movies with subtitles rather than translated voices.'",
                        options: ["dubbed", "recorded", "voiced", "scripted"],
                        correct: 0,
                        explanation: "Дубльований фільм/озвучка — dubbed (subtitles vs dubbed)."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'The museum is exhibiting a lovely quiet life painting of fruit and flowers.'",
                        options: ["calm life", "still life", "silent life", "dead life"],
                        correct: 1,
                        explanation: "Натюрморт англійською — still life."
                    }
                ]
            }
        ]
    },
    {
        id: 5006,
        unitNum: 2,
        unitBadge: "UNIT 02 • READING & SPEAKING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 02: Reading & Speaking (Pirate Radio, Virtual Choir & Stage Idioms)",
        description: "20 questions • Max 11 pts (Fish for Words Collocations, Stage Performance Idioms & Expressing Preferences).",
        vocab: [
            { en: "bridge the gap", uk: "подолати прірву / поєднати" },
            { en: "broadcast", uk: "транслювати, вести мовлення" },
            { en: "alike", uk: "однаковою мірою (як ..., так і ...)" },
            { en: "sign up for", uk: "записатися, зареєструватися на" },
            { en: "conductor", uk: "диригент" },
            { en: "well worth watching", uk: "безумовно вартий перегляду" },
            { en: "expectant", uk: "сповнений очікування, схвильований" },
            { en: "distracted", uk: "неуважний, відволічений" },
            { en: "one's mind goes blank", uk: "у голові стає порожньо" },
            { en: "come to sb's rescue", uk: "прийти комусь на порятунок" },
            { en: "a huge wave of relief", uk: "величезна хвиля полегшення" },
            { en: "open to a full house", uk: "відкритися при повному аншлагу" },
            { en: "few dry eyes in the house", uk: "майже ніхто в залі не стримав сліз" },
            { en: "bookworm", uk: "завзятий читач, «книжковий хробак»" },
            { en: "film adaptation", uk: "екранізація" },
            { en: "appeal to sb", uk: "приваблювати, подобатися комусь" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Pirate Radio & Stage Performance)",
                questions: [
                    {
                        q: "1. In the 1960s, young people had a very different _____ in music from their parents.",
                        options: ["style", "taste", "sense", "choice"],
                        correct: 1,
                        explanation: "Стійке сполучення: taste in music (музичний смак)."
                    },
                    {
                        q: "2. Parents and politicians _____ were furious and blamed pirate stations for corrupting youth.",
                        options: ["same", "both", "alike", "equal"],
                        correct: 2,
                        explanation: "Parents and politicians alike — як батьки, так і політики (однаковою мірою)."
                    },
                    {
                        q: "3. Modern composers use the internet to _____ the gap between classical and pop music.",
                        options: ["cross", "fill", "close", "bridge"],
                        correct: 3,
                        explanation: "Ідіома bridge the gap between — поєднати, подолати прірву між двома явищами."
                    },
                    {
                        q: "4. Thousands of singers from around the globe have signed _____ for virtual choirs.",
                        options: ["in", "up", "on", "out"],
                        correct: 1,
                        explanation: "Фразове дієслово sign up for — записатися / зареєструватися на проєкт."
                    },
                    {
                        q: "5. The new drama opened to a full _____, and the audience sat quiet and expectant as the curtain rose.",
                        options: ["home", "room", "house", "hall"],
                        correct: 2,
                        explanation: "Театральна ідіома open to a full house — відкритися при повному аншлагу."
                    },
                    {
                        q: "6. Midway through Act 1, the actress became distracted and her mind went completely _____.",
                        options: ["empty", "blank", "white", "clear"],
                        correct: 1,
                        explanation: "One's mind goes blank — у голові стає порожньо, все вилетіло з голови."
                    },
                    {
                        q: "7. Fortunately, her co-star quickly came to her _____ by improvising a question.",
                        options: ["help", "support", "rescue", "save"],
                        correct: 2,
                        explanation: "Come to sb's rescue — прийти комусь на порятунок."
                    },
                    {
                        q: "8. The final scene was so moving that there were few dry _____ in the auditorium.",
                        options: ["faces", "cheeks", "tears", "eyes"],
                        correct: 3,
                        explanation: "Ідіома few dry eyes in the house — майже всі в залі плакали від розчулення."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Prepositions",
                questions: [
                    {
                        q: "9. The symphony orchestra followed every movement of the famous _____. [CONDUCT]",
                        options: ["conductant", "conductor", "conduction", "conductive"],
                        correct: 1,
                        explanation: "Conductor — диригент оркестру або хору."
                    },
                    {
                        q: "10. The final performance of the five-thousand-voice choir was _____ moving. [IMAGINE]",
                        options: ["imaginatively", "imaginably", "unimaginably", "imaginary"],
                        correct: 2,
                        explanation: "Unimaginably moving — неймовірно, невимовно зворушливий."
                    },
                    {
                        q: "11. The film _____ of the classic novel received five Academy Award nominations. [ADAPT]",
                        options: ["adapter", "adaptability", "adaptation", "adapting"],
                        correct: 2,
                        explanation: "Film adaptation — екранізація книги."
                    },
                    {
                        q: "12. Her _____ for Best Actress at the festival came as a wonderful surprise. [NOMINATE]",
                        options: ["nominee", "nomination", "nominating", "nominative"],
                        correct: 1,
                        explanation: "Nomination for an award — номінація на нагороду."
                    },
                    {
                        q: "13. In 1967, British lawmakers banned offshore radio ships _____ transmitting near the coast.",
                        options: ["to", "of", "from", "for"],
                        correct: 2,
                        explanation: "Граматична модель: ban sb from doing sth."
                    },
                    {
                        q: "14. Visiting modern art galleries doesn't really appeal _____ me; I'd rather attend a live concert.",
                        options: ["for", "to", "at", "with"],
                        correct: 1,
                        explanation: "Appeal to sb — приваблювати, подобатися комусь."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [WORTH]: You should definitely watch that film about 1960s rock music. → That film _____.",
                        options: ["is well worth watching", "is well worth to watch", "worth well watching", "is worth well to watch"],
                        correct: 0,
                        explanation: "Стійка конструкція: be well worth doing sth."
                    },
                    {
                        q: "16. Rewrite using [RATHER]: I prefer going to a live concert to visiting an art exhibition. → I _____ a live concert than visit an art exhibition.",
                        options: ["would rather going to", "would rather go to", "rather would go to", "would rather to go to"],
                        correct: 1,
                        explanation: "Конструкція would rather + інфінітив без to ... than ..."
                    },
                    {
                        q: "17. Rewrite using [READ]: He reads books all the time, so he knows a great deal about literature. → Because he is a bookworm, he is very _____ in literature.",
                        options: ["good-read", "well-read", "much-read", "high-read"],
                        correct: 1,
                        explanation: "Well-read — начитаний, освічений."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'The film made badly at the box office, even though reviewers praised the soundtrack.'",
                        options: ["did", "went", "got", "played"],
                        correct: 0,
                        explanation: "Do badly / well at the box office — провалитися / мати успіх у прокаті."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'The singers' ages ranged between seven years old to eighty-five.'",
                        options: ["from", "since", "across", "among"],
                        correct: 0,
                        explanation: "Парний прийменник: range from ... to ..."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'She felt a huge wave of release when her fellow actor reminded her of the line.'",
                        options: ["relief", "relax", "rescue", "liberty"],
                        correct: 0,
                        explanation: "A huge wave of relief — величезна хвиля полегшення."
                    }
                ]
            }
        ]
    },
    {
        id: 5007,
        unitNum: 2,
        unitBadge: "UNIT 02 • USE OF ENGLISH",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 02: Use of English (Street Art, Dialogues & Verb Patterns)",
        description: "20 questions • Max 11 pts (Conversational Responses, Verb Patterns, Sentence Transformations & Error Correction, pp. 30–31).",
        vocab: [
            { en: "mural", uk: "мурал, настінний розпис" },
            { en: "vandalism", uk: "вандалізм" },
            { en: "fancy doing sth", uk: "мати бажання / хотіти щось зробити" },
            { en: "I couldn't agree more", uk: "цілком згоден / важко не погодитися" },
            { en: "Not at all", uk: "зовсім ні / будь ласка (у відповідь на дозвіл)" },
            { en: "It's out of the question", uk: "про це не може бути й мови / виключено" },
            { en: "I wouldn't mind doing sth", uk: "я був би не проти щось зробити" },
            { en: "I'm off to", uk: "я пішов / вирушаю до..." },
            { en: "ask the price of sth", uk: "запитати ціну чогось" },
            { en: "never give up (on sth)", uk: "ніколи не здаватися / не кидати" },
            { en: "not remember doing sth", uk: "не пам'ятати, як робив щось" },
            { en: "confuse sb with sb else", uk: "сплутати когось з кимось іншим" },
            { en: "ask how long it took to...", uk: "запитати, скільки часу зайняло..." },
            { en: "encourage sb to do sth", uk: "заохочувати когось зробити щось" },
            { en: "communicate a message", uk: "передавати ідею / посил" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Street Art & Conversational English)",
                questions: [
                    {
                        q: "1. Last weekend, my friend asked if I fancied _____ to Lodz, which is famous across Poland as 'the city of murals'.",
                        options: ["go", "to go", "going", "went"],
                        correct: 2,
                        explanation: "Після дієслова fancy вживається герундій (V-ing): fancy going."
                    },
                    {
                        q: "2. Although some critics dismiss street graffiti as _____, I couldn't agree more with those who see it as vibrant art.",
                        options: ["vandalism", "fiction", "coverage", "rehearsal"],
                        correct: 0,
                        explanation: "Vandalism — вандалізм (протиставляється вуличному мистецтву)."
                    },
                    {
                        q: "3. 'Graffiti is an interesting form of artistic expression.' — 'I couldn't agree _____.'",
                        options: ["much", "more", "most", "better"],
                        correct: 1,
                        explanation: "Стійка розмовна фраза повної згоди: I couldn't agree more."
                    },
                    {
                        q: "4. While walking downtown, we saw a pavement artist selling sketches, so I stopped to ask the _____ of a small portrait.",
                        options: ["cost", "value", "price", "fee"],
                        correct: 2,
                        explanation: "Стійке сполучення: ask the price of sth (запитати ціну чогось)."
                    },
                    {
                        q: "5. We met a local painter who told us she had never given _____ her dream of brightening grey neighbourhoods.",
                        options: ["off", "out", "away", "up"],
                        correct: 3,
                        explanation: "Фразове дієслово give up — здаватися, кидати справу."
                    },
                    {
                        q: "6. Her colourful walls communicate a powerful _____ of hope to everyone passing by.",
                        options: ["message", "note", "caption", "headline"],
                        correct: 0,
                        explanation: "Communicate a message — передавати ідею / соціальний посил."
                    },
                    {
                        q: "7. The street murals were wonderful; I wouldn't _____ seeing them again next spring.",
                        options: ["care", "mind", "object", "refuse"],
                        correct: 1,
                        explanation: "I wouldn't mind + V-ing — я був би не проти щось зробити."
                    },
                    {
                        q: "8. 'Do you mind if I take a photograph of your mural?' — 'Not _____ all, go ahead!'",
                        options: ["in", "on", "at", "by"],
                        correct: 2,
                        explanation: "Ввічлива відповідь на дозвіл (Do you mind...?): Not at all."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Verb Patterns",
                questions: [
                    {
                        q: "9. Spraying graffiti without permission on historic buildings is considered _____. [VANDAL]",
                        options: ["vandal", "vandalise", "vandalism", "vandalising"],
                        correct: 2,
                        explanation: "Vandalism — вандалізм."
                    },
                    {
                        q: "10. She was completely _____ by the gigantic 3D murals on the factory walls. [FASCINATE]",
                        options: ["fascinating", "fascinated", "fascination", "fascinate"],
                        correct: 1,
                        explanation: "Be fascinated by — бути захопленим / зачарованим чимось."
                    },
                    {
                        q: "11. My art teacher gave me the _____ I needed to apply to art college. [ENCOURAGE]",
                        options: ["encouraging", "encouraged", "encouragement", "courage"],
                        correct: 2,
                        explanation: "Іменник encouragement — заохочення, підтримка."
                    },
                    {
                        q: "12. Street art is an exciting form of creative _____ in modern cities. [EXPRESS]",
                        options: ["express", "expressive", "expression", "expressing"],
                        correct: 2,
                        explanation: "Creative expression — творче самовираження."
                    },
                    {
                        q: "13. Teresa had encouraged me _____ see that photography exhibition, so I went on Sunday.",
                        options: ["for", "to", "in", "on"],
                        correct: 1,
                        explanation: "Модель керування дієслова: encourage sb to do sth."
                    },
                    {
                        q: "14. She was fascinated by my wall paintings and asked me _____ long it took to paint each one.",
                        options: ["what", "how", "so", "which"],
                        correct: 1,
                        explanation: "Непряме запитання про тривалість: ask how long it took to..."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [QUESTION]: It is completely impossible for us to finish the mural before tomorrow. → Finishing the mural before tomorrow is completely _____.",
                        options: ["out of the question", "out from the question", "off the question", "out of a question"],
                        correct: 0,
                        explanation: "Ідіома: out of the question — абсолютно виключено."
                    },
                    {
                        q: "16. Rewrite using [FANCY]: Would you like to go to the open-air art festival with us? → Do you _____ the open-air art festival with us?",
                        options: ["fancy going to", "fancy to go to", "fancy go to", "fancy for going to"],
                        correct: 0,
                        explanation: "Конструкція: Do you fancy + V-ing?"
                    },
                    {
                        q: "17. Rewrite using [REMEMBER]: I have no memory of visiting that exhibition last month. → I don't _____ that exhibition last month.",
                        options: ["remember visiting", "remember to visit", "remember visited", "remember of visiting"],
                        correct: 0,
                        explanation: "Not remember + V-ing — не пам'ятати дію, що відбулася в минулому."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'You must have confused me to my brother — we look very similar.'",
                        options: ["with", "by", "from", "for"],
                        correct: 0,
                        explanation: "Confuse sb with sb else — сплутати когось із кимось іншим."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Do you fancy to visit the new street art exhibition in Lodz this weekend?'",
                        options: ["visiting", "visit", "for visiting", "visited"],
                        correct: 0,
                        explanation: "Після fancy завжди вживається герундій (visiting)."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'The street performances were terrific; I wouldn't mind to see them again.'",
                        options: ["seeing", "see", "for seeing", "saw"],
                        correct: 0,
                        explanation: "Після wouldn't mind вживається герундій (seeing)."
                    }
                ]
            }
        ]
    },
    {
        id: 5008,
        unitNum: 2,
        unitBadge: "UNIT 02 • WRITING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 02: Writing (Cultural Events Letter & Classic Literature Essay)",
        description: "20 questions • Max 11 pts (Informal Letter Phrases, For & Against Essay Linkers, Word Formation & Transformations, pp. 32–33).",
        vocab: [
            { en: "wedding anniversary", uk: "річниця весілля" },
            { en: "attend a cultural event", uk: "відвідати культурний захід" },
            { en: "arrange a cultural event", uk: "організувати культурний захід" },
            { en: "responsibilities for", uk: "обов'язки щодо (організації)" },
            { en: "relate the course of events", uk: "переповісти перебіг подій" },
            { en: "not be disappointed", uk: "не розчаруватися" },
            { en: "familiarise oneself with", uk: "ознайомитися з чимось" },
            { en: "compulsory reading list", uk: "обов'язковий список літератури" },
            { en: "school curriculum", uk: "шкільна навчальна програма" },
            { en: "on the one hand ... on the other hand", uk: "з одного боку ... з другого боку" },
            { en: "irrelevant / irrelevancy", uk: "неактуальний / неактуальність" },
            { en: "old-fashioned language", uk: "застаріла мова" },
            { en: "struggle through a book", uk: "насилу продиратися крізь книгу" },
            { en: "put sb off reading", uk: "відбити охоту до читання" },
            { en: "bear sth out", uk: "підтверджувати (думку, теорію)" },
            { en: "in spite of", uk: "незважаючи на" },
            { en: "enrich", uk: "збагачувати (духовно, інтелектуально)" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (For & Against Essay: Classic Literature)",
                questions: [
                    {
                        q: "1. Many educators debate whether classic novels should remain on the _____ reading list at school.",
                        options: ["necessary", "compulsory", "forced", "required"],
                        correct: 1,
                        explanation: "Compulsory reading list — обов'язковий список літератури."
                    },
                    {
                        q: "2. On the _____ hand, teenagers often find the vocabulary old-fashioned and difficult to understand.",
                        options: ["first", "single", "one", "left"],
                        correct: 2,
                        explanation: "Вступна конструкція протиставлення в есе: On the one hand ... on the other hand."
                    },
                    {
                        q: "3. Students often have to struggle _____ long, complex 19th-century chapters.",
                        options: ["through", "across", "over", "along"],
                        correct: 0,
                        explanation: "Struggle through a book — насилу продиратися крізь складну книгу."
                    },
                    {
                        q: "4. Forcing teenagers to read boring classics can easily put them _____ reading altogether.",
                        options: ["away", "down", "out", "off"],
                        correct: 3,
                        explanation: "Put sb off reading — відбити охоту до читання."
                    },
                    {
                        q: "5. On the other hand, popular modern film adaptations bear _____ the idea that timeless themes still appeal to youth.",
                        options: ["up", "on", "out", "in"],
                        correct: 2,
                        explanation: "Фразове дієслово bear out — підтверджувати теорію або думку."
                    },
                    {
                        q: "6. In _____ of the difficulty of the language, classic literature remains an essential part of culture.",
                        options: ["despite", "spite", "view", "case"],
                        correct: 1,
                        explanation: "Прийменниковий зворот: In spite of (незважаючи на)."
                    },
                    {
                        q: "7. Studying great authors helps _____ students' cultural awareness and imagination.",
                        options: ["enrich", "increase", "enlarge", "widen"],
                        correct: 0,
                        explanation: "Enrich — збагачувати духовно й інтелектуально."
                    },
                    {
                        q: "8. Removing great writers from the school _____ completely would be a serious mistake.",
                        options: ["schedule", "timetable", "curriculum", "subject"],
                        correct: 2,
                        explanation: "School curriculum — шкільна навчальна програма."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Informal Letter Collocations",
                questions: [
                    {
                        q: "9. Reading classic literature is still _____ in most secondary schools. [COMPEL]",
                        options: ["compelling", "compulsory", "compulsion", "compelled"],
                        correct: 1,
                        explanation: "Compulsory — обов'язковий за правилами або програмою."
                    },
                    {
                        q: "10. Some students complain about the _____ of historical novels to modern life. [RELEVANT]",
                        options: ["irrelevance", "relevant", "relevantly", "irrelevant"],
                        correct: 0,
                        explanation: "Irrelevance / irrelevancy — неактуальність."
                    },
                    {
                        q: "11. I'm writing to tell you about a wonderful _____ event I attended last weekend. [CULTURE]",
                        options: ["culture", "culturally", "cultural", "cultured"],
                        correct: 2,
                        explanation: "Cultural event — культурний захід."
                    },
                    {
                        q: "12. Everyone had praised the musical, and we certainly weren't _____. [DISAPPOINT]",
                        options: ["disappointing", "disappointed", "disappointment", "disappoint"],
                        correct: 1,
                        explanation: "We weren't disappointed — ми не розчарувалися."
                    },
                    {
                        q: "13. Last month I helped arrange a school drama festival and was responsible _____ welcoming the guests.",
                        options: ["to", "of", "for", "with"],
                        correct: 2,
                        explanation: "Be responsible for — відповідати за щось."
                    },
                    {
                        q: "14. I bought tickets for The Phantom of the Opera to celebrate my parents' wedding _____.",
                        options: ["ceremony", "anniversary", "celebration", "festival"],
                        correct: 1,
                        explanation: "Wedding anniversary — річниця весілля."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [SPITE]: Even though the language is difficult, classic plays are still worth studying. → In _____ the difficult language, classic plays are still worth studying.",
                        options: ["spite of", "spite", "spite from", "spite on"],
                        correct: 0,
                        explanation: "In spite of + іменник / іменна група."
                    },
                    {
                        q: "16. Rewrite using [BEAR]: Recent film adaptations prove that old stories still entertain today's youth. → Recent film adaptations _____ the idea that old stories still entertain youth.",
                        options: ["bear out", "bear up", "bear on", "bear off"],
                        correct: 0,
                        explanation: "Bear out — підтверджувати ідею чи теорію."
                    },
                    {
                        q: "17. Rewrite using [FAMILIARISE]: You should learn more about the achievements of Ukrainian film directors. → I encourage you to _____ the achievements of Ukrainian film directors.",
                        options: ["familiarise yourself with", "familiarise yourself to", "familiarise you with", "familiarise yourself about"],
                        correct: 0,
                        explanation: "Familiarise oneself with sth — ознайомитися з чимось."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Despite of the irrelevancy of some historical issues, classic novels remain important.'",
                        options: ["In spite", "Although", "Even", "However"],
                        correct: 0,
                        explanation: "Після Despite не ставиться of; правильно: In spite of."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'On the one side, classic literature is educational; on the other hand, it can be hard to read.'",
                        options: ["hand", "part", "way", "point"],
                        correct: 0,
                        explanation: "Парна конструкція в есе: On the one hand ... on the other hand."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'Students often have to struggle across long, complicated novels at school.'",
                        options: ["through", "over", "along", "into"],
                        correct: 0,
                        explanation: "Struggle through — насилу продиратися крізь складний текст."
                    }
                ]
            }
        ]
    },
  // ================= UNIT 03 (SPORT) =================
    {
        id: 5009,
        unitNum: 3,
        unitBadge: "UNIT 03 • VOCABULARY",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 03: Vocabulary (Types of Sport, Venues, Equipment & Match Results)",
        description: "20 questions • Max 11 pts (Extreme Sports, Venues & Gear, Match Results & Sports Commentaries, pp. 36–39).",
        vocab: [
            { en: "archery", uk: "стрільба з лука" },
            { en: "whitewater rafting", uk: "рафтинг (сплав по гірській річці)" },
            { en: "zorbing", uk: "зорбінг" },
            { en: "pitch", uk: "футбольне / регбійне поле" },
            { en: "court", uk: "корт (тенісний, баскетбольний)" },
            { en: "rink", uk: "ковзанка" },
            { en: "goggles", uk: "захисні / плавальні окуляри" },
            { en: "wetsuit", uk: "гідрокостюм" },
            { en: "oar", uk: "весло" },
            { en: "runner-up", uk: "призер (друге місце)" },
            { en: "photo finish", uk: "фотофініш" },
            { en: "hat trick", uk: "хет-трик (три голи одного гравця)" },
            { en: "double fault", uk: "подвійна помилка (у тенісі)" },
            { en: "defending champion", uk: "чинний чемпіон" },
            { en: "narrow the gap", uk: "скоротити відставання" },
            { en: "retain a title", uk: "захистити / утримати титул" },
            { en: "neck and neck", uk: "ніздря в ніздрю, нарівні" },
            { en: "endorse a product", uk: "рекламувати товар (бути обличчям бренду)" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Sports, Gear & Championships)",
                questions: [
                    {
                        q: "1. On the first day of our mountain camp, we decided to _____ whitewater rafting on a fast river.",
                        options: ["play", "do", "go", "make"],
                        correct: 2,
                        explanation: "З видами спорту на -ing (rafting, canoeing, skydiving) вживається дієслово go."
                    },
                    {
                        q: "2. Before getting into the boat, our instructor told us to put on a thick rubber _____ and a safety helmet.",
                        options: ["tracksuit", "wetsuit", "swimsuit", "uniform"],
                        correct: 1,
                        explanation: "Wetsuit — гідрокостюм для захисту від холодної води."
                    },
                    {
                        q: "3. In the evening, we played tennis on an outdoor _____ until sunset.",
                        options: ["pitch", "rink", "track", "court"],
                        correct: 3,
                        explanation: "Тенісний або баскетбольний майданчик називається court (на відміну від футбольного поля — pitch)."
                    },
                    {
                        q: "4. Over thirty thousand _____ were cheering along the riverbank during the final lap.",
                        options: ["audience", "viewers", "spectators", "witnesses"],
                        correct: 2,
                        explanation: "Глядачі на стадіоні чи відкритих змаганнях — spectators (audience — у театрі/залі)."
                    },
                    {
                        q: "5. The British boat and the _____ champions from France were neck and neck near the finish.",
                        options: ["defending", "protecting", "keeping", "guarding"],
                        correct: 0,
                        explanation: "Defending champion — чинний чемпіон, який захищає свій титул."
                    },
                    {
                        q: "6. Determined to _____ their title for the second year running, the French rowers increased their pace.",
                        options: ["remain", "hold", "retain", "stay"],
                        correct: 2,
                        explanation: "Retain a title — захистити / втримати чемпіонський титул."
                    },
                    {
                        q: "7. The British crew sprinted desperately to _____ the gap in the final 200 metres.",
                        options: ["shorten", "narrow", "lower", "tighten"],
                        correct: 1,
                        explanation: "Стійке сполучення: narrow the gap (скоротити відставання)."
                    },
                    {
                        q: "8. They crossed the line half a length behind and had to settle for the silver medal as _____.",
                        options: ["runners-up", "finalists", "losers", "substitutes"],
                        correct: 0,
                        explanation: "Runner-up — спортсмен або команда, яка посіла друге місце."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. Heavy _____ requires tremendous upper-body strength and discipline. [WEIGHT]",
                        options: ["weightlift", "weightlifting", "weightlifter", "weighty"],
                        correct: 1,
                        explanation: "Weightlifting — важка атлетика."
                    },
                    {
                        q: "10. Having won her semi-final heat, Elena _____ for the national finals. [QUALIFY]",
                        options: ["qualification", "qualified", "qualifier", "qualifying"],
                        correct: 1,
                        explanation: "Qualify for — кваліфікуватися на змагання (Past Simple: qualified)."
                    },
                    {
                        q: "11. The swimmer set a new _____ best in the 200-metre freestyle. [PERSON]",
                        options: ["personality", "personally", "personal", "person"],
                        correct: 2,
                        explanation: "Personal best — особистий рекорд спортсмена."
                    },
                    {
                        q: "12. If a team finishes bottom of the table, it is _____ to a lower division. [RELEGATE]",
                        options: ["relegated", "relegation", "relegating", "relegate"],
                        correct: 0,
                        explanation: "Be relegated to a lower league/division — вилетіти в нижчу лігу."
                    },
                    {
                        q: "13. After winning an Olympic gold medal, the young boxer decided to _____ professional.",
                        options: ["turn", "go", "get", "make"],
                        correct: 1,
                        explanation: "Стійкий вираз: go professional (перейти у професійний спорт)."
                    },
                    {
                        q: "14. The sprinter was disqualified after making a _____ start in the 100-metre final.",
                        options: ["wrong", "bad", "false", "fake"],
                        correct: 2,
                        explanation: "False start — фальстарт (передчасний старт)."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [DREW]: Both teams finished the match with two goals each. → One team _____ the other 2–2.",
                        options: ["drew with", "drew against", "drew to", "drew by"],
                        correct: 0,
                        explanation: "Draw with sb — зіграти внічию з кимось (Past Simple: drew with)."
                    },
                    {
                        q: "16. Rewrite using [RUNNING]: The French team won the European trophy last year and this year as well. → The French team won the trophy _____.",
                        options: ["for the second year running", "in the second year running", "for a second running year", "on the second year running"],
                        correct: 0,
                        explanation: "Ідіома: for the second year running (другий рік поспіль)."
                    },
                    {
                        q: "17. Rewrite using [ENDORSE]: Famous athletes earn millions when they advertise sportswear brands. → Famous athletes earn millions when they _____.",
                        options: ["endorse sportswear brands", "endorse on sportswear brands", "endorse for sportswear brands", "endorse with sportswear brands"],
                        correct: 0,
                        explanation: "Endorse a product / brand — рекламувати товар або бренд."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Make sure you wear a warm tracksuit when going whitewater rafting in cold rivers.'",
                        options: ["wetsuit", "swimsuit", "raincoat", "uniform"],
                        correct: 0,
                        explanation: "Для рафтингу в холодній воді одягають гідрокостюм — wetsuit."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Our striker made three goals to achieve an incredible hat trick.'",
                        options: ["scored", "did", "hit", "won"],
                        correct: 0,
                        explanation: "Забивати голи — score goals."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'The two leading boats are head and head just fifty metres from the finish line.'",
                        options: ["neck and neck", "side and side", "nose and nose", "eye and eye"],
                        correct: 0,
                        explanation: "Ідіома: neck and neck (йти ніздря в ніздрю, нарівні)."
                    }
                ]
            }
        ]
    },
    {
        id: 5010,
        unitNum: 3,
        unitBadge: "UNIT 03 • READING & SPEAKING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 03: Reading & Speaking (Fitness, Rivalry & Photo Description)",
        description: "20 questions • Max 11 pts (Attitude to Sport, Leisure Facilities, Sibling Rivalry & Describing Photographs, pp. 42–45).",
        vocab: [
            { en: "be into something", uk: "захоплюватися чимось" },
            { en: "put on weight", uk: "набрати вагу" },
            { en: "keep fit", uk: "підтримувати фізичну форму" },
            { en: "be lost without", uk: "не уявляти життя без чогось" },
            { en: "pour with rain", uk: "лити як з відра (про дощ)" },
            { en: "cope with", uk: "впоратися з (навантаженням, потоком)" },
            { en: "make a big difference", uk: "суттєво змінити на краще" },
            { en: "be worth the wait", uk: "бути вартим очікування" },
            { en: "gruelling", uk: "виснажливий, надзвичайно важкий" },
            { en: "excel (at / in)", uk: "відзначатися, досягати видатних успіхів" },
            { en: "friction", uk: "тертя, конфлікти, напруженість" },
            { en: "push someone to the limits", uk: "змушувати викладатися на повну" },
            { en: "keep one's word", uk: "дотримати слова (обіцянки)" },
            { en: "for the duration of", uk: "протягом усього часу (матчу/події)" },
            { en: "countless", uk: "незліченний, безліч" },
            { en: "in the foreground", uk: "на передньому плані" },
            { en: "give the impression of", uk: "справляти враження" },
            { en: "work out", uk: "тренуватися (в залі)" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Healthy Lifestyle & Sports Siblings)",
                questions: [
                    {
                        q: "1. Two years ago, I wasn't really _____ sports at all and spent most of my free time playing video games.",
                        options: ["onto", "into", "about", "over"],
                        correct: 1,
                        explanation: "Be into something — захоплюватися чимось."
                    },
                    {
                        q: "2. Construction of the complex took nearly two years, but the modern Olympic pool was definitely _____ the wait.",
                        options: ["deserving", "valuable", "worth", "good"],
                        correct: 2,
                        explanation: "Be worth the wait — бути вартим очікування."
                    },
                    {
                        q: "3. Even when it is pouring _____ rain outside, the indoor hall can easily cope with hundreds of visitors.",
                        options: ["of", "by", "from", "with"],
                        correct: 3,
                        explanation: "Стійке сполучення: pour with rain (лити як з відра)."
                    },
                    {
                        q: "4. Alistair and Jonathan Brownlee specialise in the Olympic triathlon, which ends with a _____ ten-kilometre run.",
                        options: ["gruelling", "gentle", "relaxing", "effortless"],
                        correct: 0,
                        explanation: "Gruelling — виснажливий, надзвичайно важкий."
                    },
                    {
                        q: "5. Being close in age and ability _____ fierce competition between the two brothers.",
                        options: ["burned", "lit", "fuelled", "fired"],
                        correct: 2,
                        explanation: "Fuel fierce competition — підживлювати запеклу конкуренцію."
                    },
                    {
                        q: "6. Instead of causing _____ in the family, their rivalry actually helped them push each other to their limits.",
                        options: ["fraction", "friction", "fracture", "fusion"],
                        correct: 1,
                        explanation: "Friction — тертя, напруженість у стосунках."
                    },
                    {
                        q: "7. Both athletes _____ in endurance events and have won countless international medals.",
                        options: ["succeed", "excel", "achieve", "master"],
                        correct: 1,
                        explanation: "Excel in / at sth — досягати видатних успіхів у чомусь."
                    },
                    {
                        q: "8. The Williams sisters put their close family bond aside for the _____ of each match.",
                        options: ["duration", "period", "interval", "span"],
                        correct: 0,
                        explanation: "For the duration of — протягом усього часу тривання матчу чи події."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Photo Description Phrases",
                questions: [
                    {
                        q: "9. Doctors encourage young people to lead an active, _____ lifestyle. [HEALTH]",
                        options: ["healthful", "healthy", "healthily", "health"],
                        correct: 1,
                        explanation: "Lead a healthy lifestyle — вести здоровий спосіб життя."
                    },
                    {
                        q: "10. The Williams sisters have won _____ trophies together in doubles. [COUNT]",
                        options: ["uncounted", "counting", "countless", "counter"],
                        correct: 2,
                        explanation: "Countless — незліченний, безліч."
                    },
                    {
                        q: "11. Her sheer _____ helped her recover from injury and win gold. [DETERMINE]",
                        options: ["determined", "determination", "determining", "determinant"],
                        correct: 1,
                        explanation: "Determination — рішучість, цілеспрямованість."
                    },
                    {
                        q: "12. Winning major titles takes years of hard work and strong _____. [CONVINCE]",
                        options: ["convincing", "convinced", "conviction", "convince"],
                        correct: 2,
                        explanation: "Conviction — непохитна впевненість, переконаність."
                    },
                    {
                        q: "13. In the _____, I can see a man working out in the gym while other people are stretching behind him.",
                        options: ["frontground", "foreground", "forefront", "background"],
                        correct: 1,
                        explanation: "In the foreground — на передньому плані фотографії."
                    },
                    {
                        q: "14. Judging _____ her broad smile, she is thrilled with her silver medal.",
                        options: ["from", "with", "by", "on"],
                        correct: 2,
                        explanation: "Вставна фраза для опису фото: Judging by... (судячи з...)."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [LOST]: I couldn't imagine my life without playing basketball every weekend. → I _____ playing basketball every weekend.",
                        options: ["would be lost without", "would be lost of", "am lost of", "will lost without"],
                        correct: 0,
                        explanation: "Be lost without sth — не уявляти життя без чогось."
                    },
                    {
                        q: "16. Rewrite using [DIFFERENCE]: Opening a local gym has greatly improved life for people in our town. → Opening a local gym has _____ to people in our town.",
                        options: ["made a big difference", "done a big difference", "had a big difference", "given a big difference"],
                        correct: 0,
                        explanation: "Make a big difference — суттєво змінити ситуацію на краще."
                    },
                    {
                        q: "17. Rewrite using [WORD]: The Klitschko brothers did what they promised their mother and never fought each other. → The Klitschko brothers _____ to their mother.",
                        options: ["kept their word", "held their word", "saved their word", "carried their word"],
                        correct: 0,
                        explanation: "Keep one's word — дотримати слова / обіцянки."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'The new car park can easily cope up with large numbers of visitors.'",
                        options: ["cope with", "cope by", "cope on", "cope at"],
                        correct: 0,
                        explanation: "Після дієслова cope вживається лише прийменник with (без up)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'He looks like if he goes to the gym every single day.'",
                        options: ["as if", "such as", "like as", "so if"],
                        correct: 0,
                        explanation: "Конструкція порівняння: look as if / as though (виглядати так, ніби)."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'I've taken on some weight recently, so I've started running every morning.'",
                        options: ["put on", "got on", "added on", "made on"],
                        correct: 0,
                        explanation: "Put on weight — набрати вагу."
                    }
                ]
            }
        ]
    },
    {
        id: 5011,
        unitNum: 3,
        unitBadge: "UNIT 03 • USE OF ENGLISH",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 03: Use of English (Collocations, Phrasal Verbs & Transformations)",
        description: "20 questions • Max 11 pts (Collocations with make/take/do/give, Phrasal Verbs & Sentence Transformations, pp. 46–47).",
        vocab: [
            { en: "make a decision / progress", uk: "прийняти рішення / досягти прогресу" },
            { en: "make the most of", uk: "використати на повну" },
            { en: "take place / part", uk: "відбуватися / брати участь" },
            { en: "take pride in", uk: "пишатися чимось" },
            { en: "take something seriously", uk: "ставитися до чогось серйозно" },
            { en: "do your best", uk: "зробити все можливе" },
            { en: "give someone a hand", uk: "допомогти комусь" },
            { en: "what it takes", uk: "те, що потрібно (необхідні якості)" },
            { en: "carry on (doing)", uk: "продовжувати (щось робити)" },
            { en: "put up with", uk: "миритися з, терпіти" },
            { en: "get down to", uk: "взятися за (роботу, тренування)" },
            { en: "cheer on", uk: "підбадьорювати, вболівати за" },
            { en: "turn down", uk: "відхилити (запит, пропозицію)" },
            { en: "look up to", uk: "поважати, брати приклад з" },
            { en: "stand out (from)", uk: "виділятися (з-поміж інших)" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Chess Boxing & Collocations)",
                questions: [
                    {
                        q: "1. Inspired by a French comic book, Dutch artist Iepe Rubingh _____ a decision to organise the first chess boxing match.",
                        options: ["did", "made", "gave", "took"],
                        correct: 1,
                        explanation: "Стійке словосполучення: make a decision (прийняти рішення)."
                    },
                    {
                        q: "2. Since 2003, chess boxing events have _____ place in major cities from Berlin to Calcutta.",
                        options: ["made", "had", "taken", "done"],
                        correct: 2,
                        explanation: "Take place — відбуватися, проходити (про подію)."
                    },
                    {
                        q: "3. Competitors _____ great pride in possessing both physical strength and intellectual skill.",
                        options: ["make", "take", "give", "have"],
                        correct: 1,
                        explanation: "Take pride in sth — пишатися чимось."
                    },
                    {
                        q: "4. To reach the top, athletes must _____ up with exhausting daily training schedules.",
                        options: ["get", "go", "put", "come"],
                        correct: 2,
                        explanation: "Фразове дієслово put up with — терпіти, миритися з чимось складним."
                    },
                    {
                        q: "5. Elite athletes must _____ on practising even when they feel tired or discouraged.",
                        options: ["carry", "keep", "hold", "stay"],
                        correct: 0,
                        explanation: "Carry on + V-ing — продовжувати щось робити."
                    },
                    {
                        q: "6. Few fans truly understand what it _____ to switch from heavy punching to calm strategic thinking.",
                        options: ["needs", "makes", "requires", "takes"],
                        correct: 3,
                        explanation: "Ідіома: what it takes — необхідні якості, зусилля та характер для успіху."
                    },
                    {
                        q: "7. During matches, spectators loudly _____ on their favourites from the stands.",
                        options: ["cheer", "shout", "call", "cry"],
                        correct: 0,
                        explanation: "Фразове дієслово cheer on — підбадьорювати, вболівати за когось."
                    },
                    {
                        q: "8. Although some traditional federations initially _____ down requests to recognise the sport, its popularity continues to grow.",
                        options: ["put", "turned", "gave", "took"],
                        correct: 1,
                        explanation: "Turn down — відхилити прохання, пропозицію або заявку."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Grammar Structures",
                questions: [
                    {
                        q: "9. Several companies refused his request for financial _____. [SPONSOR]",
                        options: ["sponsoring", "sponsorship", "sponsored", "sponsor"],
                        correct: 1,
                        explanation: "Financial sponsorship — фінансове спонсорство."
                    },
                    {
                        q: "10. He has made remarkable _____ in his swimming technique this year. [PROGRESSIVE]",
                        options: ["progression", "progress", "progressively", "progressed"],
                        correct: 1,
                        explanation: "Make progress — досягти прогресу (незлічуваний іменник)."
                    },
                    {
                        q: "11. Chess boxing requires both physical endurance and mental _____. [STRONG]",
                        options: ["strengthen", "strongly", "strength", "strongness"],
                        correct: 2,
                        explanation: "Mental strength — сила духу / розумова витривалість."
                    },
                    {
                        q: "12. His _____ to train every morning impressed the national coach. [WILLING]",
                        options: ["willingness", "willingly", "will", "willed"],
                        correct: 0,
                        explanation: "Willingness — готовність, бажання щось робити."
                    },
                    {
                        q: "13. After a short warm-up, the coach told the players to get _____ to serious practice.",
                        options: ["up", "down", "on", "off"],
                        correct: 1,
                        explanation: "Get down to sth — серйозно взятися за роботу чи тренування."
                    },
                    {
                        q: "14. Her extraordinary speed and agility make her stand _____ from all the other runners.",
                        options: ["up", "by", "out", "over"],
                        correct: 2,
                        explanation: "Stand out from — виділятися з-поміж інших."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [TURNED]: Several companies refused his request for financial support. → Several companies _____ his request for financial support.",
                        options: ["turned down", "turned off", "turned out", "turned away"],
                        correct: 0,
                        explanation: "Turn down — відхилити запит або пропозицію."
                    },
                    {
                        q: "16. Rewrite using [TIME]: People ought to realise that professional sport requires huge effort. → It's _____ that professional sport requires huge effort.",
                        options: ["time people realised", "time people realise", "time for people realising", "time people have realised"],
                        correct: 0,
                        explanation: "Після конструкції It's (high) time + підмет вживається Past Simple (realised)."
                    },
                    {
                        q: "17. Rewrite using [TOOK]: She started playing tennis seriously when she was five years old. → She _____ when she was five years old.",
                        options: ["took up tennis", "took on tennis", "took in tennis", "took over tennis"],
                        correct: 0,
                        explanation: "Take up a sport / hobby — почати займатися новим видом спорту."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Locals in Gloucestershire take the annual cheese-rolling race very serious.'",
                        options: ["seriously", "seriousness", "in serious", "with serious"],
                        correct: 0,
                        explanation: "Після дієслова take потрібен прислівник: take something seriously."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'We should do the most of the sunny weather and play tennis outdoors today.'",
                        options: ["make", "take", "get", "have"],
                        correct: 0,
                        explanation: "Стійка ідіома: make the most of sth (використати щось максимально ефективно)."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'Professional athletes have to put up to a harsh daily training routine.'",
                        options: ["with", "for", "at", "by"],
                        correct: 0,
                        explanation: "Фразове дієслово: put up with (миритися з чимось)."
                    }
                ]
            }
        ]
    },
    {
        id: 5012,
        unitNum: 3,
        unitBadge: "UNIT 03 • WRITING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 03: Writing (Sports Camps, Competitive Sport Essays & Live Coverage)",
        description: "20 questions • Max 11 pts (Informal Letter about Sports Camps, For/Against Essay on School Competitions & Live Coverage, pp. 48–49).",
        vocab: [
            { en: "sports camp", uk: "спортивний табір" },
            { en: "paddle", uk: "веслувати (байдарковим веслом)" },
            { en: "challenging route", uk: "складний маршрут" },
            { en: "membership", uk: "членство (в клубі)" },
            { en: "whereabouts", uk: "місцезнаходження" },
            { en: "competitive sport", uk: "змагальний спорт" },
            { en: "as regards", uk: "щодо, стосовно" },
            { en: "final vote", uk: "підсумкове голосування" },
            { en: "humiliated and ashamed", uk: "принижений і засоромлений" },
            { en: "turn someone off sport", uk: "відбити бажання займатися спортом" },
            { en: "encourage vs. force", uk: "заохочувати проти змушувати" },
            { en: "live coverage", uk: "пряма трансляція" },
            { en: "biased commentary", uk: "упереджений коментар" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Debate on Competitive Sport at School)",
                questions: [
                    {
                        q: "1. Last week, our English class held a lively debate on _____ sport in schools.",
                        options: ["competing", "competitive", "competition", "competitor"],
                        correct: 1,
                        explanation: "Competitive sport — змагальний спорт."
                    },
                    {
                        q: "2. Many students argued against mandatory tournaments, especially as _____ young children under ten.",
                        options: ["regards", "regarding", "concerns", "respects"],
                        correct: 0,
                        explanation: "Вставний зворот есе: as regards (щодо, стосовно)."
                    },
                    {
                        q: "3. Losing publicly in front of classmates can make less athletic pupils feel _____ and ashamed.",
                        options: ["proud", "thrilled", "humiliated", "relieved"],
                        correct: 2,
                        explanation: "Humiliated and ashamed — принижений і засоромлений."
                    },
                    {
                        q: "4. Putting too much pressure on beginners might _____ them off physical exercise for the rest of their lives.",
                        options: ["put", "take", "get", "turn"],
                        correct: 3,
                        explanation: "Turn sb off sport — відбити в когось інтерес до спорту."
                    },
                    {
                        q: "5. The _____ vote at the end of the lesson showed that the vast majority of the class agreed with this view.",
                        options: ["last", "ending", "final", "closing"],
                        correct: 2,
                        explanation: "Final vote — підсумкове голосування."
                    },
                    {
                        q: "6. Instead of _____ children to compete, teachers should guide them gently.",
                        options: ["making", "forcing", "letting", "having"],
                        correct: 1,
                        explanation: "Модель керування: force sb to do sth (змушувати когось щось робити)."
                    },
                    {
                        q: "7. Teachers should _____ young people to participate voluntarily in games and sports.",
                        options: ["encourage", "prevent", "forbid", "avoid"],
                        correct: 0,
                        explanation: "Encourage sb to do sth — заохочувати, підтримувати."
                    },
                    {
                        q: "8. Voluntary participation helps young people lead a _____ lifestyle in adulthood.",
                        options: ["wealthier", "healthier", "heavier", "busier"],
                        correct: 1,
                        explanation: "Lead a healthy / healthier lifestyle — вести здоровий спосіб життя."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Sports Camp Vocabulary",
                questions: [
                    {
                        q: "9. Mountain river routes are much more _____ than calm lakes. [CHALLENGE]",
                        options: ["challenged", "challenging", "challenge", "challenger"],
                        correct: 1,
                        explanation: "Challenging route — складний маршрут, що випробовує навички."
                    },
                    {
                        q: "10. I have just renewed my annual _____ at the local sports club. [MEMBER]",
                        options: ["membership", "member", "membering", "members"],
                        correct: 0,
                        explanation: "Club membership — членство у спортивному клубі."
                    },
                    {
                        q: "11. Children should be given _____ rather than forced to compete. [ENCOURAGE]",
                        options: ["encouraging", "encouraged", "encouragement", "courage"],
                        correct: 2,
                        explanation: "Encouragement — заохочення, підтримка."
                    },
                    {
                        q: "12. Fans criticised the _____ commentary during the championship final. [BIAS]",
                        options: ["biasing", "biased", "bias", "unbias"],
                        correct: 1,
                        explanation: "Biased commentary — упереджений коментар."
                    },
                    {
                        q: "13. Last night I watched live _____ of the European Swimming Championships on TV.",
                        options: ["cover", "coverage", "covering", "broadcasting"],
                        correct: 1,
                        explanation: "Live coverage — пряма теле- або радіотрансляція події."
                    },
                    {
                        q: "14. Let me tell you about the _____ of our new fitness club near the town centre.",
                        options: ["whereabouts", "wherever", "whereas", "whereby"],
                        correct: 0,
                        explanation: "Whereabouts — точне місцезнаходження."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [OFF]: Forcing children to enter competitions may make them stop liking sport. → Forcing children to enter competitions may _____ sport.",
                        options: ["turn them off", "turn them out", "turn them away", "turn them down"],
                        correct: 0,
                        explanation: "Turn sb off sth — відбити бажання чи інтерес до чогось."
                    },
                    {
                        q: "16. Rewrite using [REGARDS]: Many students disagreed, especially concerning young children. → Many students disagreed, especially _____ young children.",
                        options: ["as regards", "as regarding", "in regards", "for regards"],
                        correct: 0,
                        explanation: "As regards — щодо, стосовно."
                    },
                    {
                        q: "17. Rewrite using [COVERAGE]: We watched the athletics championship on television as it was happening. → We watched _____ the athletics championship on television.",
                        options: ["live coverage of", "living coverage of", "live coverage for", "alive coverage of"],
                        correct: 0,
                        explanation: "Live coverage of sth — пряма трансляція чогось."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'On the first day of the canoeing camp, I couldn't row very long with my double paddle.'",
                        options: ["paddle", "sail", "steer", "swim"],
                        correct: 0,
                        explanation: "Веслувати на байдарці чи каное — paddle (row — на академічному човні з кочетами)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Children should be encouraged entering school competitions voluntarily.'",
                        options: ["to enter", "for entering", "enter", "entered"],
                        correct: 0,
                        explanation: "Після encourage вживається інфінітив з часткою to: encourage sb to do sth."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'We organised a class discussion, and the last vote was quite surprising.'",
                        options: ["final", "ending", "latest", "closing"],
                        correct: 0,
                        explanation: "Стійке сполучення: final vote (підсумкове голосування)."
                    }
                ]
            }
        ]
    },
  // ================= UNIT 04 (HEALTH) =================
    {
        id: 5013,
        unitNum: 4,
        unitBadge: "UNIT 04 • VOCABULARY",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 04: Vocabulary (State, Illnesses, Addictions & Medical Specialists)",
        description: "20 questions • Max 11 pts (Physical & Mental State, Symptoms, Phrasal Verbs, Rehabilitation & Medical Specialists, pp. 56–59).",
        vocab: [
            { en: "shattered", uk: "виснажений, знесилений" },
            { en: "off-colour / under the weather", uk: "не в дусі, трохи нездужати" },
            { en: "aching all over", uk: "усе тіло болить (ломить)" },
            { en: "blister", uk: "мозоль (пухир)" },
            { en: "splitting headache", uk: "нестерпний головний біль" },
            { en: "contagious disease", uk: "заразна хвороба" },
            { en: "go down with", uk: "злягти з (інфекцією/вірусом)" },
            { en: "come out in a rash", uk: "покритися висипом" },
            { en: "pick up (a virus)", uk: "підхопити (інфекцію)" },
            { en: "pass on to", uk: "передати (заразити) когось" },
            { en: "give someone the once-over", uk: "швидко оглянути когось" },
            { en: "cut down on", uk: "скоротити споживання" },
            { en: "partially sighted", uk: "зі слабким зором" },
            { en: "crutches", uk: "милиці" },
            { en: "be hooked on", uk: "бути залежним від чогось" },
            { en: "go cold turkey", uk: "різко кинути залежність («ламатися»)" },
            { en: "GP / surgery", uk: "сімейний лікар / кабінет лікаря" },
            { en: "anaesthetist", uk: "анестезіолог" },
            { en: "paediatrician", uk: "педіатр" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Symptoms, Procedures & Rehab)",
                questions: [
                    {
                        q: "1. Yesterday morning, I woke up feeling completely _____ the weather, with a pale face and a sore throat.",
                        options: ["below", "under", "beneath", "over"],
                        correct: 1,
                        explanation: "Ідіома: feel under the weather (почуватися трохи зле, нездужати)."
                    },
                    {
                        q: "2. My mum went to the pharmacy and bought some cough _____ and strong painkillers for my headache.",
                        options: ["mixture", "lotion", "ointment", "cream"],
                        correct: 0,
                        explanation: "Cough mixture — мікстура від кашлю."
                    },
                    {
                        q: "3. I have to cancel our plans because I've gone _____ with some sort of nasty flu bug.",
                        options: ["off", "down", "out", "over"],
                        correct: 1,
                        explanation: "Фразове дієслово go down with — злягти з інфекцією чи вірусом."
                    },
                    {
                        q: "4. I woke up with a _____ headache, came out in a weird rash, and keep throwing up.",
                        options: ["striking", "hitting", "splitting", "breaking"],
                        correct: 2,
                        explanation: "Стійке сполучення: splitting headache (нестерпний головний біль)."
                    },
                    {
                        q: "5. I think I picked the virus _____ when I visited my aunt in hospital on Monday.",
                        options: ["on", "in", "up", "out"],
                        correct: 2,
                        explanation: "Pick up a virus / cold — підхопити вірус або застуду."
                    },
                    {
                        q: "6. It might be a _____ disease, so I don't want to risk passing it on to you!",
                        options: ["catching", "fatal", "contagious", "blurred"],
                        correct: 2,
                        explanation: "Contagious disease — заразна хвороба, що передається від людини до людини."
                    },
                    {
                        q: "7. After taking an accidental overdose, he ended up in the Accident and _____ department.",
                        options: ["Urgency", "Rescue", "Emergency", "Casualty"],
                        correct: 2,
                        explanation: "Accident and Emergency (A&E) — відділення невідкладної медичної допомоги."
                    },
                    {
                        q: "8. His doctors warned him not to go _____ turkey, as sudden withdrawal can be hazardous.",
                        options: ["cold", "frozen", "raw", "cool"],
                        correct: 0,
                        explanation: "Ідіома: go cold turkey (різко припинити вживання наркотиків чи шкідливу звичку)."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. Eating undercooked meat can result in serious food _____. [POISON]",
                        options: ["poisoned", "poisoning", "poisonous", "poison"],
                        correct: 1,
                        explanation: "Food poisoning — харчове отруєння."
                    },
                    {
                        q: "10. Singers take _____ measures to protect their voices before concerts. [PREVENT]",
                        options: ["prevention", "preventive", "preventing", "prevented"],
                        correct: 1,
                        explanation: "Preventive measures — профілактичні заходи."
                    },
                    {
                        q: "11. Assistance dogs enable people with physical _____ to live independently. [ABLE]",
                        options: ["inabilities", "disabilities", "abilities", "disabled"],
                        correct: 1,
                        explanation: "Physical disabilities — фізичні обмеження / інвалідність."
                    },
                    {
                        q: "12. You should visit an _____ if you need your eyesight tested for glasses. [OPTICS]",
                        options: ["optical", "optician", "optometrist", "optics"],
                        correct: 1,
                        explanation: "Optician — окуліст / оптик, який перевіряє зір і підбирає окуляри."
                    },
                    {
                        q: "13. Make sure you finish the full _____ of antibiotics prescribed by your doctor.",
                        options: ["way", "course", "path", "line"],
                        correct: 1,
                        explanation: "Finish the course of antibiotics — пройти повний курс антибіотиків."
                    },
                    {
                        q: "14. Many teenagers are _____ on energy drinks, coffee, and sugary junk food.",
                        options: ["hooked", "caught", "tied", "fixed"],
                        correct: 0,
                        explanation: "Be hooked on sth — бути залежним від чогось."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [OVER]: Every single muscle in my body hurts after yesterday's marathon. → I am _____ after yesterday's marathon.",
                        options: ["aching all over", "aching all through", "aching all across", "aching all around"],
                        correct: 0,
                        explanation: "Ідіома: be aching all over (усе тіло болить / ломить)."
                    },
                    {
                        q: "16. Rewrite using [CUT]: You need to reduce the amount of sugar you eat if you want to stay healthy. → You need to _____ the amount of sugar you eat.",
                        options: ["cut down on", "cut off on", "cut out on", "cut away on"],
                        correct: 0,
                        explanation: "Фразове дієслово: cut down on sth (скоротити споживання чогось)."
                    },
                    {
                        q: "17. Rewrite using [ONCE]: After the minor crash, the paramedics examined me quickly and let me go home. → After the minor crash, the paramedics _____.",
                        options: ["gave me the once-over", "did me the once-over", "made me the once-over", "had me the once-over"],
                        correct: 0,
                        explanation: "Ідіома: give someone the once-over (швидко оглянути когось)."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'I've got a running nose and a terrible cough — I need a box of tissues.'",
                        options: ["runny", "flowing", "dripping", "wet"],
                        correct: 0,
                        explanation: "Нежить англійською — runny nose."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'An early night will definitely help get rid of the shades under your eyes.'",
                        options: ["bags", "circles", "shadows", "pockets"],
                        correct: 0,
                        explanation: "Мішки під очима — bags under your eyes."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'An anaesthetist is a specialist who treats children and babies.'",
                        options: ["paediatrician", "psychiatrist", "physiotherapist", "surgeon"],
                        correct: 0,
                        explanation: "Дитячий лікар — paediatrician (anaesthetist — анестезіолог)."
                    }
                ]
            }
        ]
    },
    {
        id: 5014,
        unitNum: 4,
        unitBadge: "UNIT 04 • READING & SPEAKING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 04: Reading & Speaking (Hospital Care, Sleep Science & Health Projects)",
        description: "20 questions • Max 11 pts (Hospital & Vaccinations Vocabulary, Sleep Phrasal Verbs & Discussing Options, pp. 62–65).",
        vocab: [
            { en: "life signs / blood pressure", uk: "життєві показники / кров'яний тиск" },
            { en: "slow down", uk: "збавити швидкість, сповільнитися" },
            { en: "take one's eyes off", uk: "відвести погляд від" },
            { en: "fill with tears", uk: "наповнитися сльозами" },
            { en: "stare at", uk: "пильно дивитися на" },
            { en: "queue up", uk: "стояти в черзі" },
            { en: "turn in (early)", uk: "лягати спати (раніше)" },
            { en: "burn the midnight oil", uk: "працювати / вчитися до пізньої ночі" },
            { en: "make do with", uk: "обходитися тим, що є" },
            { en: "get by on", uk: "обходитися, виживати на (малу кількість)" },
            { en: "cut back on", uk: "скоротити (витрати, сон, споживання)" },
            { en: "build resistance to", uk: "виробляти стійкість (імунітет) до" },
            { en: "fight off infections", uk: "боротися з інфекціями" },
            { en: "reduce inflammation", uk: "зменшувати запалення" },
            { en: "have a lie-in", uk: "поспати довше вранці" },
            { en: "not be too keen on", uk: "не бути в захваті від (ідеї)" },
            { en: "be on sick leave", uk: "бути на лікарняному" },
            { en: "medical records", uk: "медична картка / історія хвороби" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Ward 12 & Sleep Science)",
                questions: [
                    {
                        q: "1. Sitting beside Anna's hospital bed on Ward 12, Jack watched the monitor recording her breathing and blood _____.",
                        options: ["flow", "pressure", "pulse", "rate"],
                        correct: 1,
                        explanation: "Blood pressure — артеріальний (кров'яний) тиск."
                    },
                    {
                        q: "2. Jack had been arguing with Anna in the car and had taken his eyes _____ the road for just a second.",
                        options: ["out", "away", "off", "from"],
                        correct: 2,
                        explanation: "Take one's eyes off sth — відвести погляд від чогось."
                    },
                    {
                        q: "3. His eyes filled _____ tears as he stared at the flashing lights of the medical machine.",
                        options: ["of", "by", "from", "with"],
                        correct: 3,
                        explanation: "Fill with tears — наповнитися сльозами."
                    },
                    {
                        q: "4. In our fast-paced society, many students _____ the midnight oil studying before exams.",
                        options: ["light", "burn", "fire", "heat"],
                        correct: 1,
                        explanation: "Ідіома: burn the midnight oil (працювати або вчитися до пізньої ночі)."
                    },
                    {
                        q: "5. Many young people try to get _____ on just five hours of rest a night.",
                        options: ["by", "through", "over", "off"],
                        correct: 0,
                        explanation: "Фразове дієслово: get by on (обходитися мінімальною кількістю чогось)."
                    },
                    {
                        q: "6. Scientists warn that cutting _____ on sleep harms both physical and mental health.",
                        options: ["out", "off", "down", "back"],
                        correct: 3,
                        explanation: "Фразове дієслово: cut back on (скоротити, зменшити)."
                    },
                    {
                        q: "7. Research shows that extra sleep builds _____ to chronic diseases and strengthens immunity.",
                        options: ["defence", "protection", "resistance", "strength"],
                        correct: 2,
                        explanation: "Build resistance to sth — виробляти стійкість / імунітет до хвороб."
                    },
                    {
                        q: "8. Adequate sleep helps the immune system fight _____ bacterial and viral infections.",
                        options: ["away", "out", "off", "down"],
                        correct: 2,
                        explanation: "Fight off infections — побороти інфекції."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Speaking Phrases",
                questions: [
                    {
                        q: "9. All pupils had to queue up outside the nurse's room for their _____. [VACCINE]",
                        options: ["vaccinating", "vaccinations", "vaccinated", "vaccines"],
                        correct: 1,
                        explanation: "Vaccinations — щеплення, вакцинація."
                    },
                    {
                        q: "10. Restless nights can increase chronic _____ in the body. [INFLAME]",
                        options: ["inflamed", "inflammation", "inflammatory", "inflaming"],
                        correct: 1,
                        explanation: "Reduce / increase inflammation — зменшувати / посилювати запалення."
                    },
                    {
                        q: "11. Sleep is increasingly viewed as a luxury rather than a biological _____. [NEED]",
                        options: ["necessary", "necessity", "necessarily", "needed"],
                        correct: 1,
                        explanation: "Biological necessity — біологічна необхідність."
                    },
                    {
                        q: "12. Let's call the clinic _____ to book an urgent appointment. [RECEPTION]",
                        options: ["receptionist", "reception", "receptive", "received"],
                        correct: 0,
                        explanation: "Clinic receptionist — адміністратор у реєстратурі клініки."
                    },
                    {
                        q: "13. _____ of making a boring poster, why don't we film a short video clip?",
                        options: ["Despite", "Instead", "Rather", "Apart"],
                        correct: 1,
                        explanation: "Instead of + V-ing — замість того щоб..."
                    },
                    {
                        q: "14. I'm sorry, Dr Evans isn't available today because he is on _____ leave.",
                        options: ["ill", "sick", "medical", "health"],
                        correct: 1,
                        explanation: "Be on sick leave — бути на лікарняному."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [DOWN]: Please drive less fast because the road is icy. → Please _____ because the road is icy.",
                        options: ["slow down", "slow off", "slow back", "slow up"],
                        correct: 0,
                        explanation: "Slow down — збавити швидкість."
                    },
                    {
                        q: "16. Rewrite using [AFTER]: A kind nurse was taking care of the injured patient on Ward 12. → A kind nurse was _____ the injured patient.",
                        options: ["looking after", "looking for", "looking at", "looking into"],
                        correct: 0,
                        explanation: "Look after sb — доглядати за кимось."
                    },
                    {
                        q: "17. Rewrite using [KEEN]: I really don't like your idea very much, I'm afraid. → I'm afraid I'm _____ your idea.",
                        options: ["not too keen on", "not too keen in", "not too keen for", "not too keen at"],
                        correct: 0,
                        explanation: "Not be too keen on sth — не бути в захваті від чогось."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'I'm really tired tonight, so I think I'll turn out around nine o'clock.'",
                        options: ["in", "off", "down", "over"],
                        correct: 0,
                        explanation: "Turn in — лягати спати."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'We've got no fresh milk, so we'll have to make up with black coffee.'",
                        options: ["do", "out", "off", "by"],
                        correct: 0,
                        explanation: "Make do with sth — обходитися тим, що є в наявності."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'Don't stare to people — it's considered very impolite!'",
                        options: ["at", "on", "for", "with"],
                        correct: 0,
                        explanation: "Stare at sb — пильно дивитися / витріщатися на когось."
                    }
                ]
            }
        ]
    },
    {
        id: 5015,
        unitNum: 4,
        unitBadge: "UNIT 04 • USE OF ENGLISH",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 04: Use of English (Health Grammar, Causative & Transformations)",
        description: "20 questions • Max 11 pts (Time Clauses, Participles -ed/-ing, Causative 'Have' & Key Word Transformations, pp. 66–67).",
        vocab: [
            { en: "Bless you!", uk: "Будьте здорові! (коли хтось чхнув)" },
            { en: "plaster vs. a plaster", uk: "гіпс проти лейкопластир" },
            { en: "as soon as + Present", uk: "щойно, як тільки (+ теперішній час)" },
            { en: "in spite of / despite", uk: "незважаючи на (+ іменник / -ing)" },
            { en: "It was the first time + Past Perfect", uk: "Це було вперше, коли..." },
            { en: "tired vs. tiring", uk: "втомлений проти виснажливий" },
            { en: "in order to / so that", uk: "для того щоб" },
            { en: "provided (that)", uk: "за умови, що" },
            { en: "have something done", uk: "каузативна конструкція (мені зробили...)" },
            { en: "be short of breath", uk: "задихатися, мати задишку" },
            { en: "come down with", uk: "захворіти на (застуду, грип)" },
            { en: "make someone do something", uk: "змусити когось щось зробити (без 'to')" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Health Grammar in Context)",
                questions: [
                    {
                        q: "1. On Monday morning, I woke up sneezing and realised I was coming _____ with a bad bout of flu.",
                        options: ["out", "down", "off", "up"],
                        correct: 1,
                        explanation: "Come down with the flu — захворіти на грип."
                    },
                    {
                        q: "2. When I sneezed loudly, my mum said, '_____ you!' and told me to stay in bed.",
                        options: ["Thank", "Help", "Save", "Bless"],
                        correct: 3,
                        explanation: "Коли хтось чхає, англійською кажуть: Bless you!"
                    },
                    {
                        q: "3. However, in _____ of having a high temperature, I went to football training that afternoon.",
                        options: ["although", "despite", "spite", "case"],
                        correct: 2,
                        explanation: "Прийменниковий зворот: in spite of + V-ing."
                    },
                    {
                        q: "4. During the game, I broke my ankle! It was the first time I _____ ever been taken to hospital in an ambulance.",
                        options: ["have", "was", "had", "would"],
                        correct: 2,
                        explanation: "Після конструкції It was the first time вживається Past Perfect (had been)."
                    },
                    {
                        q: "5. After an X-ray at the hospital, I _____ my broken leg put in plaster.",
                        options: ["did", "got", "had", "made"],
                        correct: 2,
                        explanation: "Каузативна конструкція: have something done (have my leg put in plaster)."
                    },
                    {
                        q: "6. 'Plaster' is uncountable for broken bones, so the doctor put my leg in _____.",
                        options: ["a plaster", "plaster", "the plasters", "plasters"],
                        correct: 1,
                        explanation: "Гіпс — незлічуваний іменник plaster (без артикля), на відміну від a plaster (лейкопластир)."
                    },
                    {
                        q: "7. The nurse also _____ me take two bitter painkillers before I left the clinic.",
                        options: ["forced", "made", "told", "asked"],
                        correct: 1,
                        explanation: "Після дієслова make вживається інфінітив без частки to: made me take."
                    },
                    {
                        q: "8. She gave me the medicine so _____ I wouldn't feel any pain on the way home.",
                        options: ["that", "as", "to", "for"],
                        correct: 0,
                        explanation: "Підрядне речення мети: so that + підмет + модальне дієслово."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Grammar Rules",
                questions: [
                    {
                        q: "9. Performing heart surgery is an exhausting and _____ job. [TIRE]",
                        options: ["tired", "tiring", "tireless", "tiredness"],
                        correct: 1,
                        explanation: "Для опису самої роботи використовується дієприкметник на -ing: tiring (виснажлива)."
                    },
                    {
                        q: "10. You will recover quickly _____ that you follow the doctor's orders. [PROVIDE]",
                        options: ["providing", "provided", "provider", "provision"],
                        correct: 1,
                        explanation: "Сполучник умови: provided (that) — за умови, що."
                    },
                    {
                        q: "11. He _____ to take the medicine because of its unpleasant side effects. [REFUSAL]",
                        options: ["refusing", "refused", "refuse", "refusal"],
                        correct: 1,
                        explanation: "Refuse to do sth — відмовитися щось зробити (Past Simple: refused)."
                    },
                    {
                        q: "12. Good _____ between doctors and patients improves recovery. [COMMUNICATE]",
                        options: ["communicative", "communication", "communicating", "communicator"],
                        correct: 1,
                        explanation: "Іменник communication — спілкування, комунікація."
                    },
                    {
                        q: "13. Remember to text me as _____ as you are back from the dental clinic.",
                        options: ["long", "soon", "far", "well"],
                        correct: 1,
                        explanation: "У підрядному реченні часу після as soon as замість майбутнього вживається Present Simple."
                    },
                    {
                        q: "14. I ran all the way to the station and arrived completely _____ of breath.",
                        options: ["out", "short", "low", "lack"],
                        correct: 1,
                        explanation: "Стійкий вираз: be short of breath (задихатися, мати задишку)."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [HAD]: The doctor has just put my broken arm in plaster. → I _____ put in plaster.",
                        options: ["have just had my broken arm", "just had my broken arm", "have just my broken arm had", "am just having my broken arm"],
                        correct: 0,
                        explanation: "Present Perfect від каузативної форми: have just had + додаток + V3."
                    },
                    {
                        q: "16. Rewrite using [MADE]: The nurse forced me to swallow the bitter cough syrup. → The nurse _____ the bitter cough syrup.",
                        options: ["made me swallow", "made me to swallow", "made me swallowing", "made that I swallow"],
                        correct: 0,
                        explanation: "Make someone do something (без частки to)."
                    },
                    {
                        q: "17. Rewrite using [ORDER]: He went to the health centre so that he could have a blood test. → He went to the health centre _____ a blood test.",
                        options: ["in order to have", "in order for having", "in order that have", "in order having"],
                        correct: 0,
                        explanation: "Зворот мети: in order to + інфінітив."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Ring me as soon as you will be back from your medical check-up.'",
                        options: ["are", "were", "have been", "would be"],
                        correct: 0,
                        explanation: "Після as soon as для позначення майбутньої дії вживається Present Simple (are)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Despite of his painful knee injury, he played the entire football match.'",
                        options: ["In spite", "Although", "Even", "However"],
                        correct: 0,
                        explanation: "Після Despite прийменник of не ставиться; правильний варіант з of — In spite of."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'The paramedics felt very tiring after working a twelve-hour night shift.'",
                        options: ["tired", "tiresome", "tireless", "tire"],
                        correct: 0,
                        explanation: "Для опису почуттів людей вживається форма на -ed: felt very tired."
                    }
                ]
            }
        ]
    },
    {
        id: 5016,
        unitNum: 4,
        unitBadge: "UNIT 04 • WRITING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 04: Writing (Informal E-mails, Formal Complaint & Safety Vocabulary)",
        description: "20 questions • Max 11 pts (Lifestyle E-mail Phrases, Formal Letter of Complaint Structure & Safety Collocations, pp. 68–69).",
        vocab: [
            { en: "bump into", uk: "врізатися в, наштовхнутися на" },
            { en: "caring", uk: "турботливий, уважний" },
            { en: "implement changes", uk: "впроваджувати зміни" },
            { en: "carry a plan into effect", uk: "втілювати план у життя" },
            { en: "express one's concern about", uk: "висловити занепокоєння щодо" },
            { en: "safety issues", uk: "проблеми з безпекою" },
            { en: "be impressed by", uk: "бути враженим (у позитивному сенсі)" },
            { en: "get caught in", uk: "застрягти, потрапити в (механізм)" },
            { en: "bruises / cuts", uk: "синці / порізи" },
            { en: "have difficulty (in) doing", uk: "мати труднощі з (ходьбою тощо)" },
            { en: "emergency services", uk: "екстрені служби (швидка/рятувальники)" },
            { en: "be appalled that", uk: "бути обуреним / приголомшеним тим, що" },
            { en: "warning sign", uk: "попереджувальний знак" },
            { en: "fundamental aspect", uk: "фундаментальний (основний) аспект" },
            { en: "first aid training course", uk: "курс навчання першої медичної допомоги" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Formal Letter of Complaint)",
                questions: [
                    {
                        q: "1. Dear Mr Martin, I am writing to express my _____ about several safety issues at your shopping centre.",
                        options: ["worry", "concern", "fear", "care"],
                        correct: 1,
                        explanation: "Офіційне кліше листа-скарги: express my concern about..."
                    },
                    {
                        q: "2. While I was impressed _____ the modern range of shops, I witnessed a dramatic accident yesterday.",
                        options: ["by", "of", "from", "for"],
                        correct: 0,
                        explanation: "Be impressed by / with sth — бути приємно враженим чимось."
                    },
                    {
                        q: "3. An elderly lady fell heavily when her scarf got _____ in the moving escalator.",
                        options: ["held", "stuck", "caught", "trapped"],
                        correct: 2,
                        explanation: "Get caught in sth — застрягти / потрапити у рухомий механізм."
                    },
                    {
                        q: "4. She suffered painful cuts on her hands and bad _____ on her face.",
                        options: ["bruises", "blisters", "rashes", "lumps"],
                        correct: 0,
                        explanation: "Bruises — синці (від удару чи падіння)."
                    },
                    {
                        q: "5. After the fall, the elderly lady had great difficulty _____ without assistance.",
                        options: ["walk", "to walk", "walking", "walked"],
                        correct: 2,
                        explanation: "Граматична модель: have difficulty (in) + V-ing."
                    },
                    {
                        q: "6. I am _____ that the machine did not stop automatically when the accident happened.",
                        options: ["thrilled", "appalled", "relieved", "pleased"],
                        correct: 1,
                        explanation: "Офіційний вираз обурення: I am appalled that..."
                    },
                    {
                        q: "7. Furthermore, I nearly slipped on a freshly cleaned floor because there was no _____ sign.",
                        options: ["caution", "danger", "alert", "warning"],
                        correct: 3,
                        explanation: "Warning sign — попереджувальний знак (наприклад, про мокру підлогу)."
                    },
                    {
                        q: "8. Customer safety is a _____ aspect of public buildings, and I urge you to take immediate action.",
                        options: ["minor", "fundamental", "secondary", "optional"],
                        correct: 1,
                        explanation: "Fundamental aspect — основний, фундаментальний аспект."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & E-mail Phrases",
                questions: [
                    {
                        q: "9. I am writing to express my _____ about safety standards in the building. [CONCERNED]",
                        options: ["concerning", "concern", "concerned", "concerns"],
                        correct: 1,
                        explanation: "Іменник concern — занепокоєння, стурбованість."
                    },
                    {
                        q: "10. Fire prevention is a _____ aspect of public building management. [FUNDAMENT]",
                        options: ["fundamentally", "fundamental", "fundaments", "fundamentalist"],
                        correct: 1,
                        explanation: "Прикметник fundamental — основний, базовий."
                    },
                    {
                        q: "11. Staff should receive better _____ on how to respond to emergencies. [TRAIN]",
                        options: ["trainer", "training", "trainee", "trained"],
                        correct: 1,
                        explanation: "Training — навчання, підготовка персоналу."
                    },
                    {
                        q: "12. Completing a first aid course gives you the _____ to help injured people. [CONFIDENT]",
                        options: ["confidently", "confidence", "confidential", "confide"],
                        correct: 1,
                        explanation: "Confidence — впевненість у власних силах."
                    },
                    {
                        q: "13. I was cycling home from school when I bumped straight _____ a turning car.",
                        options: ["on", "at", "into", "over"],
                        correct: 2,
                        explanation: "Bump into sth — врізатися, наштовхнутися на щось."
                    },
                    {
                        q: "14. Another bystander phoned the _____ services, and an ambulance arrived within minutes.",
                        options: ["urgent", "emergency", "rescue", "medical"],
                        correct: 1,
                        explanation: "Emergency services — екстрені служби (швидка, поліція, рятувальники)."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [CONCERN]: I am writing because I am very worried about safety at your centre. → I am writing to _____ safety at your centre.",
                        options: ["express my concern about", "express my concern for", "express my concern on", "express my concern to"],
                        correct: 0,
                        explanation: "Express one's concern about sth — висловити занепокоєння щодо чогось."
                    },
                    {
                        q: "16. Rewrite using [DIFFICULTY]: The elderly lady found it very hard to walk after falling on the escalator. → The elderly lady _____ after falling on the escalator.",
                        options: ["had great difficulty walking", "had great difficulty to walk", "had great difficulty for walking", "had great difficulty walk"],
                        correct: 0,
                        explanation: "Have great difficulty + V-ing."
                    },
                    {
                        q: "17. Rewrite using [EFFECT]: Here is how I felt after putting my new fitness plan into action. → Here is how I felt after _____.",
                        options: ["carrying my new fitness plan into effect", "carrying my new fitness plan to effect", "carrying my new fitness plan in effect", "carrying my new fitness plan on effect"],
                        correct: 0,
                        explanation: "Ідіома: carry a plan into effect (втілити план у життя)."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Her scarf had got catched in the escalator, causing her to fall heavily.'",
                        options: ["caught", "catch", "catching", "catches"],
                        correct: 0,
                        explanation: "Неправильне дієслово catch — caught — caught."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'I am appalling that the escalator continued moving after the lady fell.'",
                        options: ["appalled", "appal", "appalls", "appalment"],
                        correct: 0,
                        explanation: "Для вираження власного обурення вживається форма на -ed: I am appalled that..."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'There was no warn sign on the freshly cleaned floor near the entrance.'",
                        options: ["warning", "warned", "warns", "warner"],
                        correct: 0,
                        explanation: "Стійке словосполучення: warning sign (попереджувальний знак)."
                    }
                ]
            }
        ]
    },
  // ================= UNIT 05 (SCIENCE & TECHNOLOGY) =================
    {
        id: 5017,
        unitNum: 5,
        unitBadge: "UNIT 05 • VOCABULARY",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 05: Vocabulary (Science, Gadgets, ICT & Technical Failures)",
        description: "20 questions • Max 11 pts (Areas of Science, Scientific Research, Devices & ICT Troubleshooting, pp. 72–75).",
        vocab: [
            { en: "archaeology / archaeologist", uk: "археологія / археолог" },
            { en: "oceanography / meteorologist", uk: "океанографія / метеоролог" },
            { en: "satnav", uk: "супутниковий навігатор" },
            { en: "cordless kettle", uk: "бездротовий електрочайник" },
            { en: "have an influence on", uk: "мати вплив на" },
            { en: "carry out an experiment", uk: "проводити експеримент" },
            { en: "keep a record of", uk: "вести запис / облік" },
            { en: "write up the findings", uk: "письмово оформити результати" },
            { en: "refer to the manual", uk: "звернутися до інструкції" },
            { en: "ink cartridge", uk: "чорнильний картридж" },
            { en: "dispose of old batteries", uk: "утилізувати старі батарейки" },
            { en: "plug into the socket", uk: "увімкнути в розетку" },
            { en: "key in a password", uk: "ввести пароль" },
            { en: "minimise a window", uk: "згорнути вікно" },
            { en: "bounce back", uk: "повернутися назад (про електронний лист)" },
            { en: "buffering", uk: "буферизація" },
            { en: "identity fraud", uk: "крадіжка особистих даних (шахрайство)" },
            { en: "out of order", uk: "несправний / не працює" },
            { en: "power cut", uk: "відключення електроенергії" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Research, Gadgets & Troubleshooting)",
                questions: [
                    {
                        q: "1. Major scientific inventions have had a huge _____ on modern society and everyday communication.",
                        options: ["effect", "influence", "result", "control"],
                        correct: 1,
                        explanation: "Стійке словосполучення: have an influence on sth (мати вплив на щось)."
                    },
                    {
                        q: "2. In chemistry lessons, we always follow instructions, _____ a record of what happens, and later write up our findings.",
                        options: ["keep", "hold", "do", "put"],
                        correct: 0,
                        explanation: "Keep a record of — вести запис / облік результатів."
                    },
                    {
                        q: "3. Before operating any new electrical appliance, you should _____ to the user manual.",
                        options: ["consult", "refer", "look", "check"],
                        correct: 1,
                        explanation: "Refer to the manual — звернутися до інструкції з експлуатації."
                    },
                    {
                        q: "4. Please _____ your debit card into the Chip and Pin reader and enter your PIN.",
                        options: ["plug", "insert", "attach", "key"],
                        correct: 1,
                        explanation: "Insert a card — вставити картку в термінал чи банкомат."
                    },
                    {
                        q: "5. Avoid leaving your computer screen cluttered — _____ any windows you are not currently using.",
                        options: ["shorten", "lower", "reduce", "minimise"],
                        correct: 3,
                        explanation: "Minimise a window / file — згорнути вікно на екрані."
                    },
                    {
                        q: "6. My laptop _____ just before I could save my history essay, and a virus deleted half my files.",
                        options: ["broke", "crashed", "fell", "dropped"],
                        correct: 1,
                        explanation: "Crash — раптово вийти з ладу / зависнути з втратою даних (про комп'ютер)."
                    },
                    {
                        q: "7. While I was watching catch-up TV, the video kept _____ because of a slow broadband connection.",
                        options: ["loading", "freezing", "buffering", "sticking"],
                        correct: 2,
                        explanation: "Buffering — буферизація потокового відео при повільному інтернеті."
                    },
                    {
                        q: "8. All the emails I sent to my tutor _____ back immediately due to a problem with the mail server.",
                        options: ["jumped", "bounced", "turned", "came"],
                        correct: 1,
                        explanation: "Bounce back — повернутися відправнику (про електронний лист, який не дійшов)."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. The _____ of penicillin changed modern medicine forever. [DISCOVER]",
                        options: ["discovering", "discovery", "discoverer", "discovered"],
                        correct: 1,
                        explanation: "Discovery — відкриття."
                    },
                    {
                        q: "10. An _____ studies the internal structure of human and animal bodies. [ANATOMY]",
                        options: ["anatomical", "anatomist", "anatomy", "anatomically"],
                        correct: 1,
                        explanation: "Anatomist — анатом (фахівець з анатомії)."
                    },
                    {
                        q: "11. Using _____ texting makes writing messages on a touchscreen much faster. [PREDICT]",
                        options: ["prediction", "predictive", "predicting", "predicted"],
                        correct: 1,
                        explanation: "Predictive texting — інтелектуальне введення тексту (Т9)."
                    },
                    {
                        q: "12. Please open the _____ I sent you in my previous email. [ATTACH]",
                        options: ["attaching", "attachment", "attached", "attach"],
                        correct: 1,
                        explanation: "Attachment — вкладення (файл, прикріплений до електронного листа)."
                    },
                    {
                        q: "13. Always dispose _____ old batteries in a designated recycling bin rather than regular waste.",
                        options: ["away", "of", "out", "off"],
                        correct: 1,
                        explanation: "Dispose of sth — утилізувати / позбутися чогось."
                    },
                    {
                        q: "14. The ticket machine at the station is _____ of order today, so buy your ticket on the train.",
                        options: ["off", "out", "away", "without"],
                        correct: 1,
                        explanation: "Out of order — несправний / не працює (про автомат, ліфт, прилад)."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [CARRIED]: We did several chemistry tests in the laboratory yesterday. → We _____ in the laboratory yesterday.",
                        options: ["carried out several chemistry experiments", "carried on several chemistry experiments", "carried off several chemistry experiments", "carried up several chemistry experiments"],
                        correct: 0,
                        explanation: "Carry out an experiment / test — проводити експеримент / дослід."
                    },
                    {
                        q: "16. Rewrite using [KEY]: Type your secret code to enter the online banking website. → You must _____ to enter the online banking website.",
                        options: ["key in your password", "key on your password", "key up your password", "key out your password"],
                        correct: 0,
                        explanation: "Key in a password / PIN — ввести пароль або пін-код з клавіатури."
                    },
                    {
                        q: "17. Rewrite using [DATE]: Make sure you have the newest version of your security software installed. → Make sure your security software _____.",
                        options: ["is up-to-date", "is up-to-day", "is on-to-date", "is in-to-date"],
                        correct: 0,
                        explanation: "Be up-to-date — бути оновленим, сучасним."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'My cousin is studying oceanology at university because he loves marine ecosystems.'",
                        options: ["oceanography", "oceanology", "oceanic", "oceanist"],
                        correct: 0,
                        explanation: "Назва науки англійською — oceanography (океанографія)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Every time I click at that website link, an error message pops up.'",
                        options: ["on", "to", "for", "with"],
                        correct: 0,
                        explanation: "Правильний прийменник: click on a link (натиснути на посилання)."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'We couldn't save our document because there was a sudden electricity cut.'",
                        options: ["power", "energy", "current", "voltage"],
                        correct: 0,
                        explanation: "Відключення електроенергії англійською — power cut."
                    }
                ]
            }
        ]
    },
    {
        id: 5018,
        unitNum: 5,
        unitBadge: "UNIT 05 • READING & SPEAKING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 05: Reading & Speaking (Gadgets, Sci-Fi, Genetics & Exhibitions)",
        description: "20 questions • Max 11 pts (Customer Service, Sci-Fi Reviews, Genetics Ethics & Discussing Science Exhibitions, pp. 78–81).",
        vocab: [
            { en: "frown", uk: "хмуритися, насупитися" },
            { en: "quote (an order number)", uk: "називати (номер замовлення)" },
            { en: "replacement", uk: "заміна (нового товару замість несправного)" },
            { en: "simultaneously", uk: "одночасно" },
            { en: "enclosed receipt", uk: "чек, що додається" },
            { en: "make full use of", uk: "повною мірою використовувати" },
            { en: "realistic / nightmare", uk: "реалістичний / нічний кошмар" },
            { en: "ignore", uk: "ігнорувати, не звертати уваги" },
            { en: "sharp (at 8.30 sharp)", uk: "рівно, точно (о 8:30)" },
            { en: "dress up as", uk: "вбратися, переодягнутися кимось" },
            { en: "drop off", uk: "висадити (з машини), завезти" },
            { en: "raise concerns", uk: "викликати занепокоєння" },
            { en: "restrain", uk: "стримувати, утримувати (силою)" },
            { en: "point out", uk: "вказати, зауважити" },
            { en: "inherited illnesses", uk: "спадкові захворювання" },
            { en: "controversial", uk: "суперечливий, дискусійний" },
            { en: "be of interest to", uk: "становити інтерес для" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Customer Care, Sci-Fi & Genetics)",
                questions: [
                    {
                        q: "1. Please keep the _____ receipt, as you will need it to prove the date of purchase under the guarantee.",
                        options: ["closed", "inside", "enclosed", "wrapped"],
                        correct: 2,
                        explanation: "Enclosed receipt — чек, що додається всередині упаковки або листа."
                    },
                    {
                        q: "2. The device carries a two-year guarantee, so if it develops a fault, we will send you a free _____.",
                        options: ["change", "exchange", "replacement", "return"],
                        correct: 2,
                        explanation: "Replacement — новий товар, наданий на заміну несправного."
                    },
                    {
                        q: "3. Using two monitors allows writers to view and edit different documents _____.",
                        options: ["together", "instantly", "equally", "simultaneously"],
                        correct: 3,
                        explanation: "Simultaneously — одночасно, у той самий момент."
                    },
                    {
                        q: "4. Please do not be late, as the head teacher will give an opening speech at 8.30 _____.",
                        options: ["sharp", "exact", "point", "straight"],
                        correct: 0,
                        explanation: "At 8.30 sharp — рівно о 8:30, без запізнення."
                    },
                    {
                        q: "5. Because parking near the hall is _____, parents must drop students off outside the main gate.",
                        options: ["stopped", "closed", "restricted", "banned"],
                        correct: 2,
                        explanation: "Parking is restricted — паркування обмежене."
                    },
                    {
                        q: "6. Advances in genetics help doctors identify _____ diseases and reduce human suffering.",
                        options: ["infected", "inherited", "contagious", "caught"],
                        correct: 1,
                        explanation: "Inherited diseases / illnesses — спадкові захворювання."
                    },
                    {
                        q: "7. However, many citizens have _____ concerns about the ethical limits of human cloning.",
                        options: ["lifted", "grown", "raised", "risen"],
                        correct: 2,
                        explanation: "Raise concerns — викликати занепокоєння, порушувати питання."
                    },
                    {
                        q: "8. During the debate, a leading geneticist _____ out that human cloning is strictly illegal.",
                        options: ["showed", "told", "pointed", "spoke"],
                        correct: 2,
                        explanation: "Point out — вказати, звернути увагу на важливий факт."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Speaking Phrases",
                questions: [
                    {
                        q: "9. The tablet was wrapped in bubble wrap to prevent damage during _____. [TRANSPORT]",
                        options: ["transporting", "transportation", "transporter", "transported"],
                        correct: 1,
                        explanation: "Damage during transportation — пошкодження під час транспортування."
                    },
                    {
                        q: "10. The CGI monsters in the movie were so _____ that young children cried. [REAL]",
                        options: ["reality", "realistic", "realise", "really"],
                        correct: 1,
                        explanation: "Realistic — реалістичний, правдоподібний."
                    },
                    {
                        q: "11. Human cloning remains one of the most _____ topics in modern science. [CONTROVERSY]",
                        options: ["controversially", "controversial", "controversies", "controvert"],
                        correct: 1,
                        explanation: "Controversial — суперечливий, дискусійний."
                    },
                    {
                        q: "12. She stared at the fifteen identical children in utter _____. [AMAZE]",
                        options: ["amazing", "amazement", "amazed", "amazingly"],
                        correct: 1,
                        explanation: "In utter amazement — у цілковитому подиві / здивуванні."
                    },
                    {
                        q: "13. This science exhibition would be _____ interest to me because I love robotics.",
                        options: ["in", "of", "for", "with"],
                        correct: 1,
                        explanation: "Be of interest to sb — становити інтерес для когось."
                    },
                    {
                        q: "14. Personally, I would go _____ the invention of antibiotics because it saved millions of lives.",
                        options: ["to", "for", "on", "with"],
                        correct: 1,
                        explanation: "Go for (an option) — обрати певний варіант."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [QUOTE]: Please tell us your order number when you phone our helpdesk. → Please _____ when you phone our helpdesk.",
                        options: ["quote your order number", "quote on your order number", "quote to your order number", "quote for your order number"],
                        correct: 0,
                        explanation: "Quote an order / reference number — назвати номер замовлення."
                    },
                    {
                        q: "16. Rewrite using [IGNORED]: The captain paid no attention to the engineer's advice about the planet. → The captain _____ about the planet.",
                        options: ["ignored the engineer's advice", "ignored to the engineer's advice", "ignored on the engineer's advice", "ignored of the engineer's advice"],
                        correct: 0,
                        explanation: "Ignore sth — ігнорувати щось (прямий додаток без прийменника)."
                    },
                    {
                        q: "17. Rewrite using [DRESS]: Everyone is asked to wear costumes of famous sci-fi characters at the party. → Everyone is asked to _____ famous sci-fi characters.",
                        options: ["dress up as", "dress on as", "dress in as", "dress out as"],
                        correct: 0,
                        explanation: "Dress up as — переодягнутися / вбратися кимось."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Make complete use of the user manual to set up your new tablet.'",
                        options: ["full", "whole", "total", "entire"],
                        correct: 0,
                        explanation: "Стійке словосполучення: make full use of sth (повною мірою скористатися)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'I had a terrible nightdream after watching that monster movie.'",
                        options: ["nightmare", "nightfall", "nightcap", "nightshift"],
                        correct: 0,
                        explanation: "Нічний кошмар англійською — nightmare."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'Many citizens have risen concerns about the future of human cloning.'",
                        options: ["raised", "lifted", "grown", "arisen"],
                        correct: 0,
                        explanation: "Перехідне дієслово: raise concerns (викликати занепокоєння)."
                    }
                ]
            }
        ]
    },
    {
        id: 5019,
        unitNum: 5,
        unitBadge: "UNIT 05 • USE OF ENGLISH",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 05: Use of English (Homonyms, Verb Patterns & Transformations)",
        description: "20 questions • Max 11 pts (Lexical Homonyms, Prepositions, Causative 'Have', Conditionals & Sentence Transformations, pp. 82–83).",
        vocab: [
            { en: "bring up a subject", uk: "порушити тему / питання" },
            { en: "drag an icon", uk: "перетягнути значок (мишею)" },
            { en: "recover files", uk: "відновити файли" },
            { en: "run a program / a shop", uk: "запустити програму / керувати магазином" },
            { en: "post a parcel / a comment", uk: "відправити посилку / залишити коментар" },
            { en: "keep up with", uk: "встигати за / йти в ногу з" },
            { en: "save a file / save money", uk: "зберегти файл / заощаджувати гроші" },
            { en: "telephone / marry someone", uk: "зателефонувати / одружитися з (без прийменника!)" },
            { en: "lend vs borrow", uk: "позичати комусь проти позичати в когось" },
            { en: "approve of", uk: "схвалювати щось" },
            { en: "insist on + V-ing", uk: "наполягати на чомусь" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Homonyms & Collocations)",
                questions: [
                    {
                        q: "1. Choose ONE word that fits BOTH gaps: 'We tried to ___ the new software, but it crashed.' / 'My uncle has ___ an electronics store for ten years.'",
                        options: ["installed", "run", "shut", "opened"],
                        correct: 1,
                        explanation: "Run a program (запустити програму) та run a store (керувати магазином)."
                    },
                    {
                        q: "2. Choose ONE word that fits BOTH gaps: 'Remember to ___ this file on your flash drive!' / 'It takes months to ___ enough money for a new laptop.'",
                        options: ["put", "save", "store", "keep"],
                        correct: 1,
                        explanation: "Save a file (зберегти файл) та save money (заощаджувати гроші)."
                    },
                    {
                        q: "3. Choose ONE word that fits BOTH gaps: 'Did you ___ the parcel at the post office?' / 'How many comments did you ___ on the tech blog?'",
                        options: ["send", "write", "post", "mail"],
                        correct: 2,
                        explanation: "Post a parcel (відправити посилку) та post a comment (опублікувати коментар)."
                    },
                    {
                        q: "4. Choose ONE word that fits BOTH gaps: 'Don't ___ your phone in a loose pocket.' / 'It's tough to ___ up with every new software update.'",
                        options: ["keep", "hold", "put", "stay"],
                        correct: 0,
                        explanation: "Keep your phone (тримати телефон) та keep up with (встигати за оновленнями)."
                    },
                    {
                        q: "5. Click and _____ the file icon directly into the archive folder on your desktop.",
                        options: ["pull", "drag", "draw", "push"],
                        correct: 1,
                        explanation: "Drag an icon — перетягнути значок мишею по екрану."
                    },
                    {
                        q: "6. The IT specialist managed to _____ all the accidentally deleted files from the hard drive.",
                        options: ["recover", "discover", "uncover", "cover"],
                        correct: 0,
                        explanation: "Recover files — відновити втрачені або видалені файли."
                    },
                    {
                        q: "7. Many parents don't approve _____ children spending hours on social networking sites.",
                        options: ["for", "with", "of", "on"],
                        correct: 2,
                        explanation: "Approve of sth / sb doing sth — схвалювати щось."
                    },
                    {
                        q: "8. Nobody wanted to bring _____ the subject of the failed IT project during the meeting.",
                        options: ["on", "out", "up", "over"],
                        correct: 2,
                        explanation: "Bring up a subject — порушити тему в розмові."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Grammar Structures",
                questions: [
                    {
                        q: "9. Please check the _____ of your password — both upper and lower case matter. [SPELL]",
                        options: ["spelled", "spelling", "speller", "spells"],
                        correct: 1,
                        explanation: "Spelling — правопис / правильне написання."
                    },
                    {
                        q: "10. The _____ of a new operating system takes about twenty minutes. [INSTALL]",
                        options: ["installing", "installation", "installer", "installed"],
                        correct: 1,
                        explanation: "Installation — встановлення програми чи системи."
                    },
                    {
                        q: "11. We hired an IT specialist for the _____ of our lost database files. [RECOVER]",
                        options: ["recovering", "recovery", "recovered", "recover"],
                        correct: 1,
                        explanation: "Recovery — відновлення даних."
                    },
                    {
                        q: "12. Our teacher gave a clear _____ of how to use spreadsheets. [EXPLAIN]",
                        options: ["explanatory", "explanation", "explaining", "explained"],
                        correct: 1,
                        explanation: "Explanation — пояснення."
                    },
                    {
                        q: "13. Make sure you back _____ all your photos onto an external drive before reinstalling Windows.",
                        options: ["out", "off", "up", "in"],
                        correct: 2,
                        explanation: "Back up files — зробити резервну копію файлів."
                    },
                    {
                        q: "14. We ran out _____ time and couldn't finish the final coding task.",
                        options: ["from", "of", "off", "with"],
                        correct: 1,
                        explanation: "Run out of time — вичерпати час."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [HAD]: Someone stole my smartphone while I was shopping yesterday. → I _____ while I was shopping yesterday.",
                        options: ["had my smartphone stolen", "had stolen my smartphone", "got my smartphone steal", "was having my smartphone steal"],
                        correct: 0,
                        explanation: "Каузативна конструкція для неприємного досвіду: have something done (had my smartphone stolen)."
                    },
                    {
                        q: "16. Rewrite using [INSIST]: My parents keep telling me that I must study computer science. → My parents _____ computer science.",
                        options: ["insist on my studying", "insist to study", "insist me studying", "insist for my studying"],
                        correct: 0,
                        explanation: "Insist on (someone / my) + V-ing — наполягати на чомусь."
                    },
                    {
                        q: "17. Rewrite using [SHUT]: I didn't know you needed the laptop, so I turned it off. → If I had known you needed the laptop, I _____.",
                        options: ["wouldn't have shut it down", "wouldn't shut it down", "hadn't shut it down", "didn't shut it down"],
                        correct: 0,
                        explanation: "Third Conditional (нереальна умова в минулому): If + Past Perfect, would(n't) have + V3."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'I telephoned to my father immediately to tell him that my train was delayed.'",
                        options: ["telephoned", "telephoned at", "telephoned for", "telephoned with"],
                        correct: 0,
                        explanation: "Дієслово telephone (як і phone / call) вживається без прийменника to."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Could you borrow me your external hard drive for the weekend?'",
                        options: ["lend", "loan", "rent", "owe"],
                        correct: 0,
                        explanation: "Позичити комусь — lend someone something (borrow — взяти в борг у когось)."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'Jessica married with the founder of a successful software company.'",
                        options: ["married", "married to", "married on", "married at"],
                        correct: 0,
                        explanation: "У активному стані дієслово marry вживається без прийменника: marry someone."
                    }
                ]
            }
        ]
    },
    {
        id: 5020,
        unitNum: 5,
        unitBadge: "UNIT 05 • WRITING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 05: Writing (Science Exhibitions & Essay on Driverless Cars)",
        description: "20 questions • Max 11 pts (Informal Letter Phrases, For/Against Essay Linkers & Autonomous Vehicles Vocabulary, pp. 84–85).",
        vocab: [
            { en: "deal with (a subject)", uk: "вивчати / розглядати (тему)" },
            { en: "inspiring", uk: "надихаючий, захопливий" },
            { en: "strongly recommend", uk: "наполегливо рекомендувати" },
            { en: "on display", uk: "представлений на виставці" },
            { en: "make the biggest impression on", uk: "справити найбільше враження на" },
            { en: "driverless / automatic cars", uk: "безпілотні / автоматичні автомобілі" },
            { en: "reliable", uk: "надійний" },
            { en: "prevent accidents and collisions", uk: "запобігати аваріям і зіткненням" },
            { en: "lack of control", uk: "відсутність контролю" },
            { en: "catastrophic", uk: "катастрофічний" },
            { en: "total chaos", uk: "цілковитий хаос" },
            { en: "casualties", uk: "постраждалі, жертви (аварії)" },
            { en: "hand over responsibility", uk: "передавати відповідальність" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (For & Against Essay: Driverless Cars)",
                questions: [
                    {
                        q: "1. Technology is advancing rapidly, and road transport is one sector greatly _____ by automation.",
                        options: ["effected", "affected", "influenced", "changed"],
                        correct: 1,
                        explanation: "Be affected by sth — зазнавати впливу чогось (affect — дієслово, effect — іменник)."
                    },
                    {
                        q: "2. Supporters argue that _____ cars will eliminate human error and make journeys safer.",
                        options: ["driverless", "pilotless", "unmanned", "riderless"],
                        correct: 0,
                        explanation: "Driverless cars — безпілотні автомобілі."
                    },
                    {
                        q: "3. Automated sensors can react faster than humans to prevent road accidents and _____.",
                        options: ["crashes", "hits", "collisions", "bumps"],
                        correct: 2,
                        explanation: "Prevent accidents and collisions — запобігати аваріям і зіткненням."
                    },
                    {
                        q: "4. Furthermore, fewer city parking spaces would be needed if cars could _____ off passengers and park themselves.",
                        options: ["let", "put", "leave", "drop"],
                        correct: 3,
                        explanation: "Drop off passengers — висаджувати пасажирів."
                    },
                    {
                        q: "5. On the other _____, critics worry about the ethical and practical risks of full automation.",
                        options: ["side", "hand", "part", "view"],
                        correct: 1,
                        explanation: "Вставний зворот контрасту в есе: On the other hand (з іншого боку)."
                    },
                    {
                        q: "6. Many drivers feel uneasy about the complete _____ of human control over the vehicle.",
                        options: ["loss", "miss", "lack", "shortage"],
                        correct: 2,
                        explanation: "Lack of control — відсутність контролю."
                    },
                    {
                        q: "7. If an onboard computer broke _____ at high speed on a motorway, the result would be disastrous.",
                        options: ["up", "off", "out", "down"],
                        correct: 3,
                        explanation: "Break down — зламатися, вийти з ладу (про механізм чи комп'ютер)."
                    },
                    {
                        q: "8. A software failure during rush hour could have _____ consequences and lead to total chaos.",
                        options: ["catastrophic", "tragic", "fatal", "dreadful"],
                        correct: 0,
                        explanation: "Catastrophic consequences / results — катастрофічні наслідки."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Exhibition Phrases",
                questions: [
                    {
                        q: "9. Modern electric vehicles are much quieter and more _____ than older models. [RELY]",
                        options: ["reliably", "reliable", "reliance", "relied"],
                        correct: 1,
                        explanation: "Прикметник reliable — надійний."
                    },
                    {
                        q: "10. We watched an _____ programme about astronauts preparing to live on Mars. [INSPIRE]",
                        options: ["inspired", "inspiring", "inspiration", "inspiringly"],
                        correct: 1,
                        explanation: "Inspiring — надихаючий, захопливий (про програму чи фільм)."
                    },
                    {
                        q: "11. Who should take _____ when a self-driving car causes a road accident? [RESPONSIBLE]",
                        options: ["responsibly", "responsibility", "responsible", "irresponsible"],
                        correct: 1,
                        explanation: "Take responsibility — брати на себе відповідальність."
                    },
                    {
                        q: "12. Fortunately, there were no serious _____ in yesterday's motorway collision. [CASUAL]",
                        options: ["casuals", "casualties", "casually", "casualty"],
                        correct: 1,
                        explanation: "Casualties — постраждалі або жертви внаслідок аварії."
                    },
                    {
                        q: "13. The TV documentary focused on the exact topic we are dealing _____ in physics class.",
                        options: ["on", "with", "about", "for"],
                        correct: 1,
                        explanation: "Deal with a topic / subject — розглядати або вивчати тему."
                    },
                    {
                        q: "14. A software glitch in city traffic lights would lead _____ total chaos during rush hour.",
                        options: ["at", "to", "for", "into"],
                        correct: 1,
                        explanation: "Lead to sth — призвести до чогось."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [IMPRESSION]: The robotics section impressed me more than anything else at the exhibition. → The robotics section _____ me at the exhibition.",
                        options: ["made the biggest impression on", "did the biggest impression on", "made the biggest impression to", "had the biggest impression at"],
                        correct: 0,
                        explanation: "Make the biggest impression on sb — справити найбільше враження на когось."
                    },
                    {
                        q: "16. Rewrite using [STRONGLY]: You really ought to watch that new science series on Sunday evening. → I _____ that new science series on Sunday evening.",
                        options: ["strongly recommend watching", "strongly recommend to watch", "strongly recommend watch", "strongly recommend for watching"],
                        correct: 0,
                        explanation: "Recommend + V-ing: strongly recommend watching."
                    },
                    {
                        q: "17. Rewrite using [HAND]: We shouldn't give robots the duty of protecting human safety. → We shouldn't _____ for human safety to robots.",
                        options: ["hand over responsibility", "hand out responsibility", "hand in responsibility", "hand off responsibility"],
                        correct: 0,
                        explanation: "Hand over responsibility — передати відповідальність."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'There were hundreds of rare scientific instruments in display at the museum.'",
                        options: ["on", "at", "for", "to"],
                        correct: 0,
                        explanation: "Стійкий вираз: on display (представлений на виставці)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'The interactive space zone made the biggest impression to all the students.'",
                        options: ["on", "at", "for", "with"],
                        correct: 0,
                        explanation: "Правильний прийменник: make an impression on someone."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'Despite no machine is completely perfect, automatic cars can make streets safer.'",
                        options: ["Although", "In spite", "However", "Despite of"],
                        correct: 0,
                        explanation: "Перед повноцінним підрядним реченням (підмет + присудок) вживається сполучник Although."
                    }
                ]
            }
        ]
    },
  // ================= UNIT 06 (THE NATURAL WORLD) =================
    {
        id: 5021,
        unitNum: 6,
        unitBadge: "UNIT 06 • VOCABULARY",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 06: Vocabulary (Weather, Animals, Environment & Disasters)",
        description: "20 questions • Max 11 pts (Extreme Weather, Plants, Wildlife, Environmental Threats & Natural Disasters, pp. 88–91).",
        vocab: [
            { en: "thick fog / frost", uk: "густий туман / мороз, іній" },
            { en: "torrential rain / scattered showers", uk: "злива / місцями короткочасні дощі" },
            { en: "gale-force wind / light breeze", uk: "штормовий вітер / легкий вітерець" },
            { en: "baking hot / bitterly cold", uk: "нестерпно спекотний / люто холодний" },
            { en: "overcast sky / dry spell", uk: "похмуре небо / період сухої погоди" },
            { en: "mow the lawn / trim hedges", uk: "косити газон / підстригати живопліт" },
            { en: "sow seeds / pull up weeds", uk: "сіяти насіння / висмикувати бур'яни" },
            { en: "bird of prey / mammal / amphibian", uk: "хижий птах / ссавець / земноводне" },
            { en: "fly-tipping / landfill site", uk: "незаконне викидання сміття / сміттєзвалище" },
            { en: "fossil fuels / melting ice caps", uk: "викопне паливо / танення льодовиків" },
            { en: "put something down to", uk: "пояснювати щось чимось / списувати на" },
            { en: "cut down on / run out of", uk: "скоротити споживання / вичерпати запаси" },
            { en: "face up to / get involved in", uk: "усвідомити проблему / долучитися до" },
            { en: "avalanche / landslide / blizzard", uk: "лавина / зсув ґрунту / хуртовина" },
            { en: "drought / ash cloud / satellite", uk: "посуха / хмара попелу / супутник" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Weather, Wildlife & Environment)",
                questions: [
                    {
                        q: "1. Several ancient oak trees were blown down in the _____ winds last night.",
                        options: ["torrential", "gale-force", "baking", "overcast"],
                        correct: 1,
                        explanation: "Стійке словосполучення: gale-force winds (штормовий вітер)."
                    },
                    {
                        q: "2. My father hates driving on the motorway at night when there is _____ fog.",
                        options: ["thick", "heavy", "deep", "wide"],
                        correct: 0,
                        explanation: "Густий туман англійською — thick fog (або dense fog)."
                    },
                    {
                        q: "3. Tomorrow morning we have to _____ the lawn and trim the hedges before the guests arrive.",
                        options: ["sow", "dig", "mow", "pick"],
                        correct: 2,
                        explanation: "Mow the lawn — косити газон."
                    },
                    {
                        q: "4. Eagles and owls are powerful birds of _____ with sharp claws and keen eyesight.",
                        options: ["hunt", "chase", "catch", "prey"],
                        correct: 3,
                        explanation: "Bird of prey — хижий птах."
                    },
                    {
                        q: "5. Our countryside is being ruined by illegal _____-tipping along quiet country lanes.",
                        options: ["sky", "fly", "road", "land"],
                        correct: 1,
                        explanation: "Fly-tipping — незаконне викидання сміття в невідведених місцях."
                    },
                    {
                        q: "6. Scientists put global warming _____ to rising industrial greenhouse gas emissions.",
                        options: ["down", "off", "up", "out"],
                        correct: 0,
                        explanation: "Put sth down to sth — пояснювати щось певною причиною."
                    },
                    {
                        q: "7. Humanity is using up oil and coal so rapidly that we will soon run _____ of them completely.",
                        options: ["away", "off", "out", "over"],
                        correct: 2,
                        explanation: "Run out of — вичерпати запаси чогось."
                    },
                    {
                        q: "8. Two skiers got lost on the mountain slope during a severe winter _____.",
                        options: ["drought", "heatwave", "landslide", "blizzard"],
                        correct: 3,
                        explanation: "Blizzard — сильна снігова буря, хуртовина."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. It was _____ cold outside, so we put on thick coats, hats, and gloves. [BITTER]",
                        options: ["bitter", "bitterly", "bitterness", "bittered"],
                        correct: 1,
                        explanation: "Прислівник bitterly: bitterly cold (люто холодний)."
                    },
                    {
                        q: "10. Sudden _____ rain flooded the town streets in less than twenty minutes. [TORRENT]",
                        options: ["torrentially", "torrential", "torrents", "torrented"],
                        correct: 1,
                        explanation: "Torrential rain — сильна злива."
                    },
                    {
                        q: "11. Local volunteers are actively involved in wildlife _____ along the coast. [CONSERVE]",
                        options: ["conservative", "conservation", "conserving", "conservatory"],
                        correct: 1,
                        explanation: "Wildlife conservation — охорона дикої природи."
                    },
                    {
                        q: "12. A violent volcanic _____ forced thousands of villagers to evacuate. [ERUPT]",
                        options: ["erupting", "eruption", "erupted", "eruptive"],
                        correct: 1,
                        explanation: "Volcanic eruption — виверження вулкана."
                    },
                    {
                        q: "13. If there's lightning during a storm, never shelter _____ a tall tree.",
                        options: ["below", "under", "behind", "into"],
                        correct: 1,
                        explanation: "Shelter under a tree — ховатися під деревом."
                    },
                    {
                        q: "14. Come inside by the fire and warm _____ — you look completely frozen!",
                        options: ["on", "up", "out", "over"],
                        correct: 1,
                        explanation: "Warm up — зігрітися."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [RID]: Throwing away household rubbish is harder now because dumps are full. → Getting _____ is harder now because landfill sites are full.",
                        options: ["rid of household rubbish", "rid from household rubbish", "rid out household rubbish", "rid off household rubbish"],
                        correct: 0,
                        explanation: "Get rid of sth — позбутися / утилізувати щось."
                    },
                    {
                        q: "16. Rewrite using [CUT]: We need to use much less electricity and water in our homes. → We need to _____ electricity and water in our homes.",
                        options: ["cut down on", "cut off on", "cut out of", "cut away from"],
                        correct: 0,
                        explanation: "Cut down on sth — скоротити споживання чогось."
                    },
                    {
                        q: "17. Rewrite using [SPEED]: Governments must make research into clean energy happen faster. → Governments must _____ into clean energy.",
                        options: ["speed up research", "speed on research", "speed out research", "speed over research"],
                        correct: 0,
                        explanation: "Speed up — прискорити."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'What's the climate going to be like at the weekend for our picnic?'",
                        options: ["weather", "forecast", "season", "temperature"],
                        correct: 0,
                        explanation: "Для опису погоди на конкретні дні чи вихідні вживається weather (climate — багаторічний клімат регіону)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Whales and dolphins are large sea fish that breathe air.'",
                        options: ["mammals", "reptiles", "amphibians", "species"],
                        correct: 0,
                        explanation: "Кити й дельфіни — ссавці (mammals), а не риби."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'The car was buried in the avalanche caused by days of heavy rain.'",
                        options: ["landslide", "blizzard", "drought", "ash cloud"],
                        correct: 0,
                        explanation: "Зсув землі й каміння через сильні дощі — landslide (avalanche — снігова лавина)."
                    }
                ]
            }
        ]
    },
    {
        id: 5022,
        unitNum: 6,
        unitBadge: "UNIT 06 • READING & SPEAKING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 06: Reading & Speaking (Conservation, Fracking & Preferences)",
        description: "20 questions • Max 11 pts (Climate Responsibility, Forestry, Fracking Controversies & Expressing Preferences, pp. 94–97).",
        vocab: [
            { en: "do damage to", uk: "завдавати шкоди" },
            { en: "live with the consequences", uk: "жити з наслідками" },
            { en: "do one's bit", uk: "робити свій посильний внесок" },
            { en: "make a difference", uk: "змінити ситуацію на краще" },
            { en: "be convinced", uk: "бути переконаним" },
            { en: "leave litter behind", uk: "залишати сміття після себе" },
            { en: "play an important role", uk: "відігравати важливу роль" },
            { en: "indication / occur", uk: "ознака / відбуватися, траплятися" },
            { en: "undeniable / controversial", uk: "беззаперечний / суперечливий" },
            { en: "contaminated / toxic", uk: "забруднений / токсичний" },
            { en: "converge on / go ahead with", uk: "з'їжджатися до / продовжувати (плани)" },
            { en: "prefer X to Y / prefer X rather than Y", uk: "надавати перевагу X перед Y" },
            { en: "not too keen on / absolutely detest", uk: "не дуже любити / терпіти не могти" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Environment, Forestry & Fracking)",
                questions: [
                    {
                        q: "1. There is no doubt that human activity has _____ a lot of damage to our planet's ecosystems.",
                        options: ["made", "done", "caused", "given"],
                        correct: 1,
                        explanation: "Стійке словосполучення: do damage to sth (завдавати шкоди)."
                    },
                    {
                        q: "2. If we all _____ our bit — by cycling and recycling waste — we can still make a real difference.",
                        options: ["make", "play", "take", "do"],
                        correct: 3,
                        explanation: "Do one's bit — робити свій посильний внесок у спільну справу."
                    },
                    {
                        q: "3. Tourists who leave _____ behind after picnics harm forest animals and spoil the scenery.",
                        options: ["waste", "litter", "dust", "dirt"],
                        correct: 1,
                        explanation: "Leave litter behind — залишати сміття після себе (litter — незлічуваний іменник)."
                    },
                    {
                        q: "4. Foresters play a vital _____ in spotting early indications of tree disease.",
                        options: ["job", "part", "role", "task"],
                        correct: 2,
                        explanation: "Play a vital / important role in sth — відігравати важливу роль у чомусь."
                    },
                    {
                        q: "5. Hydraulic fracturing remains a highly _____ method of extracting underground natural gas.",
                        options: ["controversial", "arguable", "debated", "disputed"],
                        correct: 0,
                        explanation: "Controversial — суперечливий, дискусійний."
                    },
                    {
                        q: "6. Local residents feared that underground water supplies had become _____ with toxic chemicals.",
                        options: ["infected", "dirty", "contaminated", "diseased"],
                        correct: 2,
                        explanation: "Contaminated — забруднений хімічними чи токсичними речовинами."
                    },
                    {
                        q: "7. Hundreds of environmental protesters converged _____ the drilling site to block construction.",
                        options: ["on", "in", "at", "for"],
                        correct: 0,
                        explanation: "Converge on a place — з'їжджатися, сходитися з різних боків в одне місце."
                    },
                    {
                        q: "8. After the full-scale protest, the energy company decided not to go _____ with its drilling plans.",
                        options: ["forward", "on", "over", "ahead"],
                        correct: 3,
                        explanation: "Go ahead with sth — приступати до здійснення / продовжувати план."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Speaking Preferences",
                questions: [
                    {
                        q: "9. That the climate is warming rapidly is an _____ scientific fact. [DENY]",
                        options: ["deniable", "undeniable", "denying", "denied"],
                        correct: 1,
                        explanation: "Undeniable — беззаперечний, незаперечний."
                    },
                    {
                        q: "10. A sudden drop in bird numbers is an early _____ of environmental trouble. [INDICATE]",
                        options: ["indicative", "indication", "indicating", "indicated"],
                        correct: 1,
                        explanation: "Indication — ознака, симптом."
                    },
                    {
                        q: "11. Bring _____ shopping bags to the supermarket instead of buying plastic ones. [USE]",
                        options: ["used", "reusable", "useless", "using"],
                        correct: 1,
                        explanation: "Reusable — багаторазового використання."
                    },
                    {
                        q: "12. People often fail to show _____ for clean air until it becomes polluted. [APPRECIATE]",
                        options: ["appreciative", "appreciation", "appreciating", "appreciated"],
                        correct: 1,
                        explanation: "Show appreciation for sth — виявляти вдячність / цінувати щось."
                    },
                    {
                        q: "13. I'm not too _____ on humid tropical weather because I hate feeling sticky.",
                        options: ["at", "in", "on", "for"],
                        correct: 2,
                        explanation: "Not too keen on sth — не дуже любити щось."
                    },
                    {
                        q: "14. I prefer visiting warm countries _____ than freezing ones during winter.",
                        options: ["instead", "more", "rather", "better"],
                        correct: 2,
                        explanation: "Prefer doing X rather than Y — надавати перевагу X перед Y."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [RATHER]: I like mountain holidays more than seaside holidays. → I'd _____ than at the seaside.",
                        options: ["rather go on holiday in the mountains", "rather going on holiday in the mountains", "rather to go on holiday in the mountains", "rather went on holiday in the mountains"],
                        correct: 0,
                        explanation: "Після конструкції I'd rather вживається інфінітив без частки to: I'd rather go..."
                    },
                    {
                        q: "16. Rewrite using [UP]: If I could decide, we would have mild spring weather all year round. → If it _____, we would have mild spring weather all year round.",
                        options: ["was up to me", "was up for me", "was up on me", "was up with me"],
                        correct: 0,
                        explanation: "If it was / were up to me — якби це залежало від мене."
                    },
                    {
                        q: "17. Rewrite using [DETEST]: I really hate it when it rains heavily and the wind blows hard. → I _____ when it's pouring down with rain.",
                        options: ["absolutely detest it", "absolutely detest to", "absolutely detest of", "absolutely detest for"],
                        correct: 0,
                        explanation: "Absolutely detest it when... — терпіти не могти, коли..."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'I prefer winter rather to summer because I love skiing in the mountains.'",
                        options: ["to", "than", "from", "over"],
                        correct: 0,
                        explanation: "З іменниками вживається конструкція prefer X to Y (prefer winter to summer)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'She is convincing that stricter environmental laws are the only way to save wildlife.'",
                        options: ["convinced", "convince", "convincingly", "conviction"],
                        correct: 0,
                        explanation: "Be convinced that... — бути переконаним у чомусь."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'People should take old furniture to a special rubbish collecting point.'",
                        options: ["collection", "collector", "collected", "collect"],
                        correct: 0,
                        explanation: "Стійкий термін: rubbish collection point (пункт збору відходів)."
                    }
                ]
            }
        ]
    },
    {
        id: 5023,
        unitNum: 6,
        unitBadge: "UNIT 06 • USE OF ENGLISH",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 06: Use of English (Mini-Dialogues, Komodo Dragon & Secretary Bird)",
        description: "20 questions • Max 11 pts (Functional Mini-Dialogues, Causative 'Have' & Word Formation on Wildlife, pp. 98–99).",
        vocab: [
            { en: "within walking distance", uk: "у пішій доступності" },
            { en: "in two minds", uk: "вагатися / не визначитися" },
            { en: "How come? / I've no clue.", uk: "Як так вийшло? / Поняття не маю." },
            { en: "I'd rather not.", uk: "Я б краще утримався." },
            { en: "What a pity! / You poor thing!", uk: "Яка шкода! / Бідолашний!" },
            { en: "Anytime!", uk: "Залюбки! / Будь-коли!" },
            { en: "inhabit / thrive", uk: "населяти / процвітати" },
            { en: "in length / in height", uk: "у довжину / у висоту" },
            { en: "resemble / derive from", uk: "бути схожим на / походити від" },
            { en: "prey on / mate for life", uk: "полювати на / створювати пару на все життя" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Mini-Dialogues & Wildlife Texts)",
                questions: [
                    {
                        q: "1. X: Would you like to go on an African safari? — Y: _____! It's my biggest dream too.",
                        options: ["Anytime", "Never", "Hardly", "Seldom"],
                        correct: 0,
                        explanation: "Anytime! — розмовна реакція згоди й ентузіазму («Залюбки!»)."
                    },
                    {
                        q: "2. X: My cat died yesterday. — Y: _____! You must be heartbroken.",
                        options: ["What a ridiculous idea", "You poor thing", "How come", "I've no clue"],
                        correct: 1,
                        explanation: "You poor thing! — висловлення щирого співчуття."
                    },
                    {
                        q: "3. X: You won two free tickets to the wildlife park! — Y: _____ come? — X: Through a school raffle!",
                        options: ["What", "Why", "How", "Where"],
                        correct: 2,
                        explanation: "How come? — розмовний синонім «Why? / Як так вийшло?»."
                    },
                    {
                        q: "4. We don't need to take a bus because the botanical garden is _____ walking distance.",
                        options: ["inside", "within", "near", "under"],
                        correct: 1,
                        explanation: "Within walking distance — у пішій доступності."
                    },
                    {
                        q: "5. The secretary bird's curved beak closely _____ that of a hawk, so people often confuse them.",
                        options: ["looks", "resembles", "matches", "copies"],
                        correct: 1,
                        explanation: "Resemble sb / sth — бути схожим на когось / щось (без прийменника)."
                    },
                    {
                        q: "6. Its unusual name _____ from the long quill pens that office clerks used to tuck behind their ears.",
                        options: ["comes", "starts", "derives", "brings"],
                        correct: 2,
                        explanation: "Derive from sth — походити від чогось."
                    },
                    {
                        q: "7. Secretary birds walk across African grasslands and _____ on snakes, rodents, and large insects.",
                        options: ["prey", "eat", "hunt", "catch"],
                        correct: 0,
                        explanation: "Prey on — полювати на здобич."
                    },
                    {
                        q: "8. Remarkably, these birds _____ for life and share all the duties of raising their chicks.",
                        options: ["pair", "marry", "couple", "mate"],
                        correct: 3,
                        explanation: "Mate for life — створювати пару на все життя (про тварин і птахів)."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. The Komodo dragon is the largest _____ lizard on Earth. [LIFE]",
                        options: ["alive", "living", "lively", "lived"],
                        correct: 1,
                        explanation: "Перед іменником (lizard) вживається прикметник living (живий, існуючий)."
                    },
                    {
                        q: "10. An adult Komodo dragon can reach three metres in _____ and weigh 135 kg. [LONG]",
                        options: ["long", "length", "lengthen", "longer"],
                        correct: 1,
                        explanation: "In length — у довжину."
                    },
                    {
                        q: "11. Snakes and other birds' eggs are two favourite _____ of the secretary bird. [DELICATE]",
                        options: ["delicately", "delicacies", "delicate", "delicacy"],
                        correct: 1,
                        explanation: "Delicacies — делікатеси, улюблені ласощі."
                    },
                    {
                        q: "12. Both male and female birds share _____ responsibilities like incubating eggs. [PARENT]",
                        options: ["parent", "parental", "parenting", "parents"],
                        correct: 1,
                        explanation: "Parental responsibilities — батьківські обов'язки."
                    },
                    {
                        q: "13. A secretary bird stands over a metre in _____, making it easy to spot in the savannah.",
                        options: ["tall", "height", "high", "size"],
                        correct: 1,
                        explanation: "In height — у висоту."
                    },
                    {
                        q: "14. X: Have you got your dog vaccinated yet? — Y: Not yet, I need to _____ it done this week.",
                        options: ["make", "have", "do", "take"],
                        correct: 1,
                        explanation: "Каузативна конструкція: have / get something done (зробити щеплення тварині у ветеринара)."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [CLUE]: I honestly have no idea whose aggressive dogs those are. → I've _____ whose aggressive dogs those are.",
                        options: ["no clue", "not clue", "any clue", "none clue"],
                        correct: 0,
                        explanation: "I've no clue — поняття не маю."
                    },
                    {
                        q: "16. Rewrite using [MINDS]: I haven't decided yet whether keeping animals in zoos is ethical. → I'm _____ about whether keeping animals in zoos is ethical.",
                        options: ["in two minds", "on two minds", "at two minds", "with two minds"],
                        correct: 0,
                        explanation: "Be in two minds about sth — вагатися, не визначитися."
                    },
                    {
                        q: "17. Rewrite using [HAVE]: A vet must vaccinate my dog again before we travel abroad. → I need to _____ again before we travel abroad.",
                        options: ["have my dog vaccinated", "have vaccinated my dog", "have my dog vaccinate", "having my dog vaccinated"],
                        correct: 0,
                        explanation: "Causative form: have + object + V3 (have my dog vaccinated)."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'X: Would you like to hold this harmless snake? — Y: I'd rather don't.'",
                        options: ["not", "no", "didn't", "wouldn't"],
                        correct: 0,
                        explanation: "Заперечна коротка відповідь з I'd rather: I'd rather not."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'X: I've got a new puppy! — Y: How is it like? — X: Cute and playful!'",
                        options: ["What", "Which", "Who", "Where"],
                        correct: 0,
                        explanation: "Запитання про зовнішність чи характер: What is it like? (Яке воно?)."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'X: I need to vaccinate my cat tomorrow. — Y: So am I! Let's go together.'",
                        options: ["do", "have", "can", "will"],
                        correct: 0,
                        explanation: "Для погодження з теперішнім часом (need) використовується допоміжне дієслово do: So do I!"
                    }
                ]
            }
        ]
    },
    {
        id: 5024,
        unitNum: 6,
        unitBadge: "UNIT 06 • WRITING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 06: Writing (Countryside Letter & Opinion Article on Green Parks)",
        description: "20 questions • Max 11 pts (Informal Letter Phrases, Environmental Protests, Green Spaces & Flood Protection, pp. 100–101).",
        vocab: [
            { en: "open countryside / peaceful", uk: "відкрита сільська місцевість / спокійний" },
            { en: "cope with the situation", uk: "впоратися із ситуацією" },
            { en: "raise money for a charity", uk: "збирати кошти на благодійність" },
            { en: "shopping facilities", uk: "торговельна інфраструктура / магазини" },
            { en: "proposed construction work", uk: "заплановане будівництво" },
            { en: "demonstration / banners", uk: "демонстрація / транспаранти" },
            { en: "vital for wildlife", uk: "життєво важливий для дикої природи" },
            { en: "buy up land / put a stop to", uk: "скуповувати землю / покласти край" },
            { en: "sign an online petition", uk: "підписати онлайн-петицію" },
            { en: "lack of flood protection", uk: "відсутність захисту від повеней" },
            { en: "excessive use of plastic bags", uk: "надмірне використання пластикових пакетів" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Opinion Article: Save Our Park!)",
                questions: [
                    {
                        q: "1. Last Saturday, hundreds of local residents joined a peaceful _____ against building a supermarket on our park.",
                        options: ["quarrel", "demonstration", "argument", "riot"],
                        correct: 1,
                        explanation: "Peaceful demonstration — мирна демонстрація / акція протесту."
                    },
                    {
                        q: "2. Protesters carried colourful _____ reading 'Save Our Park!' and listened to environmental speeches.",
                        options: ["flags", "banners", "curtains", "sheets"],
                        correct: 1,
                        explanation: "Carry banners — нести транспаранти / плакати на демонстрації."
                    },
                    {
                        q: "3. Green spaces in towns are healthy for residents and _____ for urban wildlife.",
                        options: ["vital", "alive", "mortal", "main"],
                        correct: 0,
                        explanation: "Vital for sb / sth — життєво важливий для когось / чогось."
                    },
                    {
                        q: "4. While we all appreciate good shopping _____, we do not need another superstore in a green area.",
                        options: ["facilities", "factories", "buildings", "places"],
                        correct: 0,
                        explanation: "Shopping facilities — торговельна інфраструктура / магазини."
                    },
                    {
                        q: "5. Large retail chains are buying _____ too much green land, and it is time to put a stop to it.",
                        options: ["off", "out", "in", "up"],
                        correct: 3,
                        explanation: "Buy up land — масово скуповувати землю."
                    },
                    {
                        q: "6. Please show your support for protecting local nature and _____ the online petition today!",
                        options: ["write", "mark", "sign", "subscribe"],
                        correct: 2,
                        explanation: "Sign a petition — підписати петицію."
                    },
                    {
                        q: "7. Local families are pulling together to _____ with the damage caused by the recent storm.",
                        options: ["cope", "manage", "solve", "handle"],
                        correct: 0,
                        explanation: "Cope with a situation / damage — впоратися із ситуацією / наслідками."
                    },
                    {
                        q: "8. Local inhabitants blamed the council for the _____ of proper flood protection along the river.",
                        options: ["short", "miss", "lack", "loss"],
                        correct: 2,
                        explanation: "Lack of sth — відсутність або нестача чогось."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. Protesters strongly opposed the _____ construction of a motorway through the valley. [PROPOSE]",
                        options: ["proposing", "proposed", "proposal", "propose"],
                        correct: 1,
                        explanation: "Proposed construction — заплановане будівництво."
                    },
                    {
                        q: "10. The _____ use of single-use plastic bags harms marine ecosystems. [EXCEED]",
                        options: ["exceeding", "excessive", "excess", "excessively"],
                        correct: 1,
                        explanation: "Excessive use — надмірне використання."
                    },
                    {
                        q: "11. Residents demanded stronger flood _____ before the autumn rainy season. [PROTECT]",
                        options: ["protective", "protection", "protecting", "protected"],
                        correct: 1,
                        explanation: "Flood protection — захист від повеней."
                    },
                    {
                        q: "12. The council promised to take immediate _____ to reduce city traffic congestion. [MEASURE]",
                        options: ["measuring", "measures", "measured", "measure"],
                        correct: 1,
                        explanation: "Take measures — вжити заходів."
                    },
                    {
                        q: "13. Tom's cottage is surrounded by lovely _____ countryside far from city noise.",
                        options: ["wide", "open", "free", "clear"],
                        correct: 1,
                        explanation: "Open countryside — відкрита сільська місцевість."
                    },
                    {
                        q: "15. Citizens must stand together and put a _____ to unnecessary deforestation in our town.",
                        options: ["halt", "break", "stop", "finish"],
                        correct: 2,
                        explanation: "Put a stop to sth — покласти край чомусь."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [STOP]: We must immediately end the destruction of our town's green parks. → We must immediately _____ the destruction of our town's green parks.",
                        options: ["put a stop to", "put a stop on", "put a stop for", "put a stop at"],
                        correct: 0,
                        explanation: "Put a stop to sth — покласти край чомусь."
                    },
                    {
                        q: "16. Rewrite using [BUYING]: Large supermarkets are purchasing too much land in our neighbourhood. → Large supermarkets are _____ too much land in our neighbourhood.",
                        options: ["buying up", "buying out", "buying off", "buying in"],
                        correct: 0,
                        explanation: "Buy up — скуповувати."
                    },
                    {
                        q: "17. Rewrite using [LACK]: People said the council was responsible because there were no flood barriers. → People blamed the council for the _____ flood protection.",
                        options: ["lack of", "lack in", "lack on", "lack for"],
                        correct: 0,
                        explanation: "Lack of sth — відсутність чогось."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Over five thousand residents have subscribed the online petition so far.'",
                        options: ["signed", "written", "marked", "joined"],
                        correct: 0,
                        explanation: "Підписати петицію англійською — sign a petition (subscribe — підписатися на розсилку чи журнал)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Our school organised a charity concert to rise money for a local wildlife shelter.'",
                        options: ["raise", "lift", "grow", "arise"],
                        correct: 0,
                        explanation: "Збирати кошти — raise money (перехідне дієслово)."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'Green parks are vital of children's health and urban wildlife.'",
                        options: ["for", "at", "in", "with"],
                        correct: 0,
                        explanation: "Правильний прийменник: vital for sb / sth."
                    }
                ]
            }
        ]
    },
  // ================= UNIT 07 (STATE & SOCIETY) =================
    {
        id: 5025,
        unitNum: 7,
        unitBadge: "UNIT 07 • VOCABULARY",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 07: Vocabulary (Politics, Conflicts, Crime & Economy)",
        description: "20 questions • Max 11 pts (State Structures, Elections, Conflicts, Justice System & Personal Finance, pp. 104–107).",
        vocab: [
            { en: "general election / polling station", uk: "загальні вибори / виборча дільниця" },
            { en: "coalition / majority / opposition", uk: "коаліція / більшість / опозиція" },
            { en: "pass a law / carry out reforms", uk: "ухвалити закон / проводити реформи" },
            { en: "honour a promise / leak information", uk: "дотриматися обіцянки / злити інформацію" },
            { en: "eligible to vote / constituency", uk: "який має право голосувати / виборчий округ" },
            { en: "civil war / uprising / sign a treaty", uk: "громадянська війна / повстання / підписати договір" },
            { en: "withdraw troops", uk: "виводити війська" },
            { en: "burglary / robbery / fraud / arson", uk: "крадіжка зі зломом / пограбування / шахрайство / підпал" },
            { en: "accuse of / suspect of / charge with", uk: "звинувачувати у / підозрювати у / висунути звинувачення" },
            { en: "sentence to / alibi / eyewitness", uk: "засудити до / алібі / очевидець" },
            { en: "live below the breadline", uk: "жити за межею бідності" },
            { en: "go bankrupt / get into debt / pay off", uk: "збанкрутувати / влізти в борги / виплатити" },
            { en: "fall behind with / go without luxuries", uk: "відставати з виплатами / обходитися без розкошів" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Politics, Conflicts & Economy)",
                questions: [
                    {
                        q: "1. Every adult citizen who is _____ to vote can go to their local polling station on election day.",
                        options: ["legal", "right", "eligible", "allowed"],
                        correct: 2,
                        explanation: "Eligible to vote — який має законне право голосувати."
                    },
                    {
                        q: "2. Because no single party won a clear majority, they had to form a _____ with a smaller party.",
                        options: ["cabinet", "coalition", "constituency", "treaty"],
                        correct: 1,
                        explanation: "Form a coalition — сформувати урядову коаліцію."
                    },
                    {
                        q: "3. Voters always hope that the newly elected government will _____ the promises made in its manifesto.",
                        options: ["hold", "honour", "make", "carry"],
                        correct: 1,
                        explanation: "Honour a promise — дотриматися обіцянки."
                    },
                    {
                        q: "4. During the bank _____, two armed men stole over a million pounds before escaping.",
                        options: ["burglary", "theft", "robbery", "shoplifting"],
                        correct: 2,
                        explanation: "Robbery — пограбування із застосуванням сили або погроз."
                    },
                    {
                        q: "5. Although both suspects claimed they had a solid _____, an eyewitness recognised them in court.",
                        options: ["treaty", "alibi", "sanction", "verdict"],
                        correct: 1,
                        explanation: "Alibi — алібі (доказ перебування в іншому місці під час злочину)."
                    },
                    {
                        q: "6. Due to the severe economic _____, many families are struggling to pay their monthly bills.",
                        options: ["outlook", "recession", "prosperity", "currency"],
                        correct: 1,
                        explanation: "Economic recession — економічна рецесія, спад."
                    },
                    {
                        q: "7. Many households had to take _____ a bank loan just to cover basic expenses.",
                        options: ["off", "over", "out", "up"],
                        correct: 2,
                        explanation: "Take out a loan — взяти кредит / позику в банку."
                    },
                    {
                        q: "8. When people fall _____ with their mortgage payments, they risk losing their homes.",
                        options: ["back", "behind", "down", "off"],
                        correct: 1,
                        explanation: "Fall behind with payments — відставати від графіка виплат."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Dependent Prepositions",
                questions: [
                    {
                        q: "9. One of the WHO's main priorities is fighting _____ diseases worldwide. [COMMUNICATE]",
                        options: ["communicating", "communicable", "communication", "communicative"],
                        correct: 1,
                        explanation: "Communicable diseases — інфекційні (заразні) хвороби."
                    },
                    {
                        q: "10. Store detectives are hired by supermarkets to reduce _____. [SHOPLIFT]",
                        options: ["shoplifter", "shoplifting", "shoplifted", "shoplift"],
                        correct: 1,
                        explanation: "Shoplifting — крадіжка товарів у магазині."
                    },
                    {
                        q: "11. Should the government provide more shelters to tackle _____? [HOMELESS]",
                        options: ["homelessly", "homelessness", "home", "homeless"],
                        correct: 1,
                        explanation: "Homelessness — бездомність."
                    },
                    {
                        q: "12. There is still unfair _____ against older workers in some industries. [DISCRIMINATE]",
                        options: ["discriminating", "discrimination", "discriminatory", "discriminate"],
                        correct: 1,
                        explanation: "Discrimination — дискримінація."
                    },
                    {
                        q: "13. The prosecutor decided to charge the company director _____ tax fraud.",
                        options: ["of", "for", "with", "by"],
                        correct: 2,
                        explanation: "Charge sb with sth — висунути офіційне звинувачення у чомусь."
                    },
                    {
                        q: "14. Many low-income families today are struggling and living below the _____.",
                        options: ["poverty", "breadline", "budget", "limit"],
                        correct: 1,
                        explanation: "Live below the breadline — жити за межею бідності."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [ACCUSED]: The police said that Mark had stolen the sports car. → The police _____ the sports car.",
                        options: ["accused Mark of stealing", "accused Mark for stealing", "accused Mark with stealing", "accused Mark to steal"],
                        correct: 0,
                        explanation: "Accuse sb of doing sth — звинуватити когось у вчиненні чогось."
                    },
                    {
                        q: "16. Rewrite using [BANNED]: Because of his dangerous driving, he is not allowed to drive for a year. → He was _____ for a year.",
                        options: ["banned from driving", "banned of driving", "banned for driving", "banned to drive"],
                        correct: 0,
                        explanation: "Ban sb from doing sth — заборонити комусь робити щось."
                    },
                    {
                        q: "17. Rewrite using [DEBT]: They couldn't pay their bills on time, so they owed the bank a lot of money. → They _____ because they couldn't pay their bills.",
                        options: ["got into debt", "went to debt", "fell on debt", "came in debt"],
                        correct: 0,
                        explanation: "Get into debt — влізти в борги."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'The Prime Minister made a press conference after the election results.'",
                        options: ["gave", "did", "said", "spoke"],
                        correct: 0,
                        explanation: "Стійке словосполучення: give a press conference (дати пресконференцію)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'The murderer was sentenced for life imprisonment by the judge.'",
                        options: ["to", "with", "at", "into"],
                        correct: 0,
                        explanation: "Sentence sb to (life imprisonment) — засудити до покарання."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'It is important to get financial advice and pay over your debts quickly.'",
                        options: ["off", "out", "up", "away"],
                        correct: 0,
                        explanation: "Pay off debts — повністю виплатити борги."
                    }
                ]
            }
        ]
    },
    {
        id: 5026,
        unitNum: 7,
        unitBadge: "UNIT 07 • READING & SPEAKING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 07: Reading & Speaking (Homelessness, Crime Prevention & Social Issues)",
        description: "20 questions • Max 11 pts (Narrative Phrasal Verbs, Crime Deterrents & Speaking About Social Issues, pp. 110–113).",
        vocab: [
            { en: "pavement / pile / tin", uk: "тротуар / купа, стос / бляшанка" },
            { en: "greedy / tiny / briefly", uk: "жадібний / крихітний / коротко, на мить" },
            { en: "race out / push past", uk: "вибігти щодуху / проштовхнутися повз" },
            { en: "be eager to do sth", uk: "дуже хотіти, прагнути щось зробити" },
            { en: "be a real pain / put up with", uk: "бути справжньою морокою / терпіти" },
            { en: "would-be thief / deterrent", uk: "потенційний злодій / стримувальний фактор" },
            { en: "at an alarming rate", uk: "загрозливими темпами" },
            { en: "tap into a fear", uk: "використовувати / грати на страху" },
            { en: "dissuade sb from doing sth", uk: "відмовити, утримати когось від чогось" },
            { en: "get across a message / in the long term", uk: "донести думку / у довгостроковій перспективі" },
            { en: "be passionate about / on a regular basis", uk: "захоплюватися чимось / регулярно" },
            { en: "as far as I'm concerned", uk: "наскільки я можу судити, на мою думку" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Social Stories & Crime Psychology)",
                questions: [
                    {
                        q: "1. Nobody noticed the elderly homeless man sitting on the _____ beside a small pile of old books.",
                        options: ["floor", "platform", "pavement", "lane"],
                        correct: 2,
                        explanation: "Pavement (BrE) — тротуар."
                    },
                    {
                        q: "2. When a young girl dropped a coin into his tin, the man looked up and smiled _____ before closing his eyes.",
                        options: ["eagerly", "briefly", "loudly", "sharply"],
                        correct: 1,
                        explanation: "Briefly — коротко, на мить."
                    },
                    {
                        q: "3. Over the last few years, bicycle theft has risen at an alarming _____ despite better locking devices.",
                        options: ["level", "rate", "speed", "pace"],
                        correct: 1,
                        explanation: "At an alarming rate — загрозливими темпами."
                    },
                    {
                        q: "4. Posters of staring eyes _____ into a basic human fear of being watched.",
                        options: ["tap", "hit", "knock", "break"],
                        correct: 0,
                        explanation: "Tap into (a fear / need) — використовувати, апелювати до глибокого почуття."
                    },
                    {
                        q: "5. The posters act as a powerful _____ against theft in that specific area.",
                        options: ["criminal", "deterrent", "penalty", "verdict"],
                        correct: 1,
                        explanation: "Deterrent — стримувальний фактор, засіб залякування злочинців."
                    },
                    {
                        q: "6. However, critics argue that signs do not _____ across the moral message that stealing is wrong.",
                        options: ["bring", "take", "put", "get"],
                        correct: 3,
                        explanation: "Get across a message — донести думку або повідомлення."
                    },
                    {
                        q: "7. The widening _____ between the rich and the poor causes many social tensions.",
                        options: ["hole", "space", "gap", "break"],
                        correct: 2,
                        explanation: "The gap between the rich and the poor — прірва / розрив між багатими та бідними."
                    },
                    {
                        q: "8. As far as I'm _____, youth unemployment and homelessness need urgent government action.",
                        options: ["worried", "concerned", "interested", "involved"],
                        correct: 1,
                        explanation: "As far as I'm concerned — наскільки я можу судити, на мою думку."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. The sudden _____ of the teenager shocked the entire neighbourhood. [DISAPPEAR]",
                        options: ["disappearing", "disappearance", "disappeared", "disappear"],
                        correct: 1,
                        explanation: "Disappearance — зникнення."
                    },
                    {
                        q: "10. Seeing the eyes on the poster, thieves _____ feel they are being watched. [CONSCIOUS]",
                        options: ["consciously", "subconsciously", "consciousness", "subconscious"],
                        correct: 1,
                        explanation: "Subconsciously — підсвідомо."
                    },
                    {
                        q: "11. Despite improved _____ devices, expensive bikes are still stolen from racks. [LOCK]",
                        options: ["locked", "locking", "locker", "locks"],
                        correct: 1,
                        explanation: "Locking devices — запірні пристрої, велосипедні замки."
                    },
                    {
                        q: "12. We need to find effective solutions to serious _____ issues like poverty. [SOCIETY]",
                        options: ["sociable", "social", "socially", "society"],
                        correct: 1,
                        explanation: "Social issues — соціальні проблеми."
                    },
                    {
                        q: "13. I'm really passionate _____ protecting the environment and helping my community.",
                        options: ["for", "with", "about", "on"],
                        correct: 2,
                        explanation: "Be passionate about sth — захоплюватися чимось, пристрасно любити."
                    },
                    {
                        q: "14. We watch international news programmes on a _____ basis to stay informed.",
                        options: ["usual", "regular", "normal", "daily"],
                        correct: 1,
                        explanation: "On a regular basis — регулярно, на постійній основі."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [PUT]: I can no longer tolerate his rude behaviour during our meetings. → I can no longer _____ his rude behaviour during our meetings.",
                        options: ["put up with", "put up to", "put on with", "put out with"],
                        correct: 0,
                        explanation: "Put up with sth — терпіти, миритися з чимось."
                    },
                    {
                        q: "16. Rewrite using [EAGER]: She really wanted to meet her French pen friend at the airport. → She _____ her French pen friend at the airport.",
                        options: ["was eager to meet", "was eager for meeting", "was eager at meeting", "was eager of meeting"],
                        correct: 0,
                        explanation: "Be eager to do sth — дуже хотіти, прагнути щось зробити."
                    },
                    {
                        q: "17. Rewrite using [DISSUADED]: The poster discouraged potential thieves from stealing bikes near the station. → The poster _____ bikes near the station.",
                        options: ["dissuaded would-be thieves from stealing", "dissuaded would-be thieves to steal", "dissuaded would-be thieves of stealing", "dissuaded would-be thieves for stealing"],
                        correct: 0,
                        explanation: "Dissuade sb from doing sth — відмовити, утримати когось від чогось."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Advertisements often tap on our fear of missing out.'",
                        options: ["into", "at", "for", "with"],
                        correct: 0,
                        explanation: "Правильний прийменник: tap into (використовувати, грати на чомусь)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'The new policy will save money in the far term.'",
                        options: ["long", "wide", "deep", "high"],
                        correct: 0,
                        explanation: "Стійкий вираз: in the long term (у довгостроковій перспективі)."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'My younger brother can be a true pain when he borrows my things without asking.'",
                        options: ["real", "right", "exact", "actual"],
                        correct: 0,
                        explanation: "Ідіома: be a real pain (дуже дратувати, бути морокою)."
                    }
                ]
            }
        ]
    },
    {
        id: 5027,
        unitNum: 7,
        unitBadge: "UNIT 07 • USE OF ENGLISH",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 07: Use of English (Charities, Peace Movements & Human Rights Heroes)",
        description: "20 questions • Max 11 pts (Humanitarian Aid, Phrasal Verb 'Set', Prepositions & Linking Words, pp. 114–115).",
        vocab: [
            { en: "set up an organisation", uk: "заснувати, створити організацію" },
            { en: "suffer from curable diseases", uk: "страждати від виліковних хвороб" },
            { en: "provide sb with sth", uk: "забезпечувати когось чимось" },
            { en: "private donors / aid convoy", uk: "приватні благодійники / гуманітарний конвой" },
            { en: "widely recognised / stand for", uk: "широко відомий / означати, розшифровуватися" },
            { en: "nuclear disarmament", uk: "ядерне роззброєння" },
            { en: "soar / evoke emotions", uk: "стрімко зростати / викликати емоції" },
            { en: "be expelled from / behind bars", uk: "бути виключеним з / за ґратами" },
            { en: "worth doing", uk: "вартий того, щоб зробити" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Humanitarian Aid & Peace Symbols)",
                questions: [
                    {
                        q: "1. Doctors Without Borders was set _____ in 1971 by doctors and journalists in Paris.",
                        options: ["on", "up", "off", "in"],
                        correct: 1,
                        explanation: "Set up — заснувати, створити організацію чи компанію."
                    },
                    {
                        q: "2. People in war-torn regions often suffer terribly _____ curable diseases due to lack of medicine.",
                        options: ["of", "with", "from", "by"],
                        correct: 2,
                        explanation: "Suffer from a disease — страждати від хвороби."
                    },
                    {
                        q: "3. Today, thousands of volunteers provide victims of natural disasters _____ emergency medical care.",
                        options: ["with", "for", "to", "of"],
                        correct: 0,
                        explanation: "Provide sb with sth — забезпечувати когось чимось."
                    },
                    {
                        q: "4. Although it receives some grants, the foundation relies mainly on private _____.",
                        options: ["sellers", "donors", "jurors", "figures"],
                        correct: 1,
                        explanation: "Private donors — приватні благодійники / жертводавці."
                    },
                    {
                        q: "5. The peace emblem is one of the most _____ recognised symbols across the entire globe.",
                        options: ["closely", "precisely", "widely", "apparently"],
                        correct: 2,
                        explanation: "Widely recognised — широко відомий, загальновизнаний."
                    },
                    {
                        q: "6. In the original peace sign, the semaphore letters N and D _____ for 'nuclear disarmament'.",
                        options: ["mean", "stand", "show", "sign"],
                        correct: 1,
                        explanation: "Stand for — означати, розшифровуватися як (про літери чи символи)."
                    },
                    {
                        q: "7. Nelson Mandela was _____ from university for taking part in a student protest.",
                        options: ["expelled", "banned", "charged", "accused"],
                        correct: 0,
                        explanation: "Be expelled from university / school — бути виключеним із навчального закладу."
                    },
                    {
                        q: "8. Her lifelong dedication and humanitarian work are truly worth _____.",
                        options: ["follow", "to follow", "followed", "following"],
                        correct: 3,
                        explanation: "Be worth + V-ing — бути вартим того, щоб зробити щось."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Linking Words",
                questions: [
                    {
                        q: "9. Her lifelong _____ to helping refugees inspired thousands of young volunteers. [COMMIT]",
                        options: ["committed", "commitment", "committing", "commit"],
                        correct: 1,
                        explanation: "Commitment to sth — відданість справі."
                    },
                    {
                        q: "10. The peace symbol was designed for a march against nuclear _____. [ARM]",
                        options: ["arming", "disarmament", "armed", "armament"],
                        correct: 1,
                        explanation: "Nuclear disarmament — ядерне роззброєння."
                    },
                    {
                        q: "11. He won the Nobel Peace Prize and became a _____ elected president. [DEMOCRACY]",
                        options: ["democratic", "democratically", "democrat", "democracy"],
                        correct: 1,
                        explanation: "Democratically elected — демократично обраний."
                    },
                    {
                        q: "12. Doctors Without Borders sends _____ aid to regions hit by earthquakes. [HUMAN]",
                        options: ["humanly", "humanitarian", "humanity", "humanist"],
                        correct: 1,
                        explanation: "Humanitarian aid — гуманітарна допомога."
                    },
                    {
                        q: "13. The organisation runs special programmes in _____ to help disadvantaged children.",
                        options: ["way", "order", "aim", "purpose"],
                        correct: 1,
                        explanation: "In order to + infinitive — для того щоб..."
                    },
                    {
                        q: "14. _____ the charity receives some corporate funding, most donations come from individuals.",
                        options: ["Despite", "Although", "However", "In spite"],
                        correct: 1,
                        explanation: "Although + підмет і присудок — хоча..."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [SET]: A group of doctors established the medical charity in 1971. → The medical charity _____ by a group of doctors in 1971.",
                        options: ["was set up", "was set off", "was set out", "was set on"],
                        correct: 0,
                        explanation: "Set up — заснувати (у пасивному стані: was set up)."
                    },
                    {
                        q: "16. Rewrite using [PROVIDES]: The organisation supplies poor communities with clean drinking water. → The organisation _____ clean drinking water.",
                        options: ["provides poor communities with", "provides poor communities for", "provides clean water in", "provides to poor communities"],
                        correct: 0,
                        explanation: "Provide sb with sth — забезпечувати когось чимось."
                    },
                    {
                        q: "17. Rewrite using [BARS]: He spent almost three decades in prison for fighting against inequality. → He spent almost three decades _____ for fighting against inequality.",
                        options: ["behind bars", "under bars", "inside bars", "between bars"],
                        correct: 0,
                        explanation: "Behind bars — за ґратами, у в'язниці."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'MSF has won the Nobel Peace Prize in 1999 for its humanitarian work.'",
                        options: ["won", "was winning", "wins", "had won"],
                        correct: 0,
                        explanation: "Із точним зазначенням часу в минулому (in 1999) вживається Past Simple (won)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Millions of people still suffer of curable diseases around the world.'",
                        options: ["from", "with", "by", "for"],
                        correct: 0,
                        explanation: "Правильний прийменник: suffer from a disease."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'The charity was set off in 1971 to help victims of war and famine.'",
                        options: ["up", "out", "in", "by"],
                        correct: 0,
                        explanation: "Set up — заснувати (set off — вирушити в дорогу)."
                    }
                ]
            }
        ]
    },
    {
        id: 5028,
        unitNum: 7,
        unitBadge: "UNIT 07 • WRITING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 07: Writing (Expressing Opinions, Forum Entries & Formal Letters)",
        description: "20 questions • Max 11 pts (Formal vs. Informal Register, Workplace Equality, Forum Posts & Letters to Officials, pp. 116–117).",
        vocab: [
            { en: "be in favour of / be against", uk: "підтримувати (бути «за») / бути проти" },
            { en: "appalled", uk: "обуреним, приголомшений (офіц.)" },
            { en: "contribute / benefit from", uk: "робити внесок / отримати перевагу, вигоду" },
            { en: "discriminate against", uk: "дискримінувати когось" },
            { en: "workforce / beneficial", uk: "робоча сила, персонал / корисний, вигідний" },
            { en: "introduce a fee / take a vote on", uk: "запровадити плату / провести голосування щодо" },
            { en: "promotion prospects", uk: "перспективи кар'єрного зростання" },
            { en: "childcare responsibilities", uk: "обов'язки по догляду за дітьми" },
            { en: "eliminate a bus line / crucial factor", uk: "скасувати автобусний маршрут / вирішальний фактор" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Formal Letter on Workplace Equality)",
                questions: [
                    {
                        q: "1. When I heard about your company's unequal pay policy on the news, I was truly _____.",
                        options: ["eager", "appalled", "greedy", "pale"],
                        correct: 1,
                        explanation: "Appalled — офіційний відповідник до 'really angry' (обурений, приголомшений)."
                    },
                    {
                        q: "2. It is wrong to claim that women _____ less to a modern business than men do.",
                        options: ["contribute", "benefit", "eliminate", "introduce"],
                        correct: 0,
                        explanation: "Contribute to sth — робити важливий внесок у щось."
                    },
                    {
                        q: "3. Both men and women must be offered equal pay and the same promotion _____.",
                        options: ["terms", "prospects", "verdicts", "rates"],
                        correct: 1,
                        explanation: "Promotion prospects — перспективи кар'єрного зростання."
                    },
                    {
                        q: "4. If all staff are treated fairly, your company will _____ from a highly motivated team.",
                        options: ["suffer", "benefit", "depend", "result"],
                        correct: 1,
                        explanation: "Benefit from sth — отримати вигоду / перевагу від чогось."
                    },
                    {
                        q: "5. Fair treatment leads to a committed and highly skilled _____.",
                        options: ["electorate", "cabinet", "workforce", "jury"],
                        correct: 2,
                        explanation: "Workforce — працівники, персонал, робоча сила (офіц.)."
                    },
                    {
                        q: "6. If you continue to _____ against female employees, you will lose talented people.",
                        options: ["accuse", "suspect", "discriminate", "dissuade"],
                        correct: 2,
                        explanation: "Discriminate against sb — дискримінувати, несправедливо ставитися до когось."
                    },
                    {
                        q: "7. Gender discrimination is never _____ for any business in the long run.",
                        options: ["beneficial", "nasty", "tiny", "guilty"],
                        correct: 0,
                        explanation: "Beneficial — корисний, вигідний (офіц. відповідник до 'good')."
                    },
                    {
                        q: "8. Equality at work is a _____ factor behind long-term business success.",
                        options: ["brief", "crucial", "formal", "local"],
                        correct: 1,
                        explanation: "Crucial factor — вирішальний фактор."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. Gender _____ in the workplace is illegal in most countries. [DISCRIMINATE]",
                        options: ["discriminating", "discrimination", "discriminatory", "discriminate"],
                        correct: 1,
                        explanation: "Discrimination — дискримінація."
                    },
                    {
                        q: "10. The proposed _____ of the bus route caused protests across the town. [ELIMINATE]",
                        options: ["eliminating", "elimination", "eliminated", "eliminate"],
                        correct: 1,
                        explanation: "Elimination — скасування, ліквідація."
                    },
                    {
                        q: "11. Local residents are concerned about the _____ crime rate in the district. [RISE]",
                        options: ["risen", "rising", "rise", "rose"],
                        correct: 1,
                        explanation: "Rising crime rate — зростання рівня злочинності."
                    },
                    {
                        q: "12. Thank you for your time and _____ of this urgent matter. [CONSIDER]",
                        options: ["considerable", "consideration", "considering", "considerate"],
                        correct: 1,
                        explanation: "Thank you for your consideration — стандартна формула ввічливості в офіційному листі."
                    },
                    {
                        q: "13. The university council is planning to _____ a fee for borrowing library books.",
                        options: ["make", "introduce", "put", "open"],
                        correct: 1,
                        explanation: "Introduce a fee — запровадити плату / збір."
                    },
                    {
                        q: "14. After a long discussion, the students took a _____ on how to organise the protest.",
                        options: ["choice", "vote", "poll", "decision"],
                        correct: 1,
                        explanation: "Take a vote on sth — провести голосування щодо чогось."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [APPALLED]: I was really angry when I heard about the unfair pay policy. → I _____ when I heard about the unfair pay policy.",
                        options: ["was appalled", "was appalling", "had appalled", "got appalling"],
                        correct: 0,
                        explanation: "Be appalled — бути обуреним (офіційний стиль)."
                    },
                    {
                        q: "16. Rewrite using [FAVOUR]: I support the plan to allow student representatives at the meeting. → I _____ the plan to allow student representatives at the meeting.",
                        options: ["am in favour of", "am in favour for", "am on favour of", "am with favour to"],
                        correct: 0,
                        explanation: "Be in favour of sth — підтримувати щось (бути «за»)."
                    },
                    {
                        q: "17. Rewrite using [CRUCIAL]: Equality at work is a very important factor behind a company's success. → Equality at work is a _____ a company's success.",
                        options: ["crucial factor behind", "crucial factor of", "crucial factor for", "crucial factor at"],
                        correct: 0,
                        explanation: "A crucial factor behind sth — вирішальний фактор, що стоїть за успіхом."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'I am strongly in favour for introducing free public transport for students.'",
                        options: ["of", "to", "with", "at"],
                        correct: 0,
                        explanation: "Правильний прийменник: in favour of."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Companies can benefit of hiring people with diverse skills and backgrounds.'",
                        options: ["from", "by", "with", "for"],
                        correct: 0,
                        explanation: "Правильний прийменник: benefit from sth."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'In conclude, I would like to urge the mayor to reconsider this decision.'",
                        options: ["conclusion", "concluding", "conclusive", "concluded"],
                        correct: 0,
                        explanation: "Підсумковий зворот у листі чи есе: In conclusion (або To conclude)."
                    }
                ]
            }
        ]
    },
    // ================= REVIEW 02 (UNITS 05–07 CONSOLIDATION) =================
    {
        id: 5029,
        unitNum: 8,
        unitBadge: "REVIEW 02 • UNITS 05–07",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Review 02: Consolidation (Rainforests, Disasters & Grammar)",
        description: "20 questions • Max 11 pts (Amazonia Rainforest, Confusable Collocations, Typhoons, First Impressions & Transformations, pp. 120–123).",
        vocab: [
            { en: "indigenous people / medicinal properties", uk: "корінне населення / лікувальні властивості" },
            { en: "have a cooling effect on / absorb heat", uk: "мати охолоджувальний вплив / поглинати тепло" },
            { en: "deforestation / make way for / fertile land", uk: "вирубка лісів / звільнити місце / родюча земля" },
            { en: "be better off doing sth / in the light of", uk: "краще зробити щось / у світлі, з огляду на" },
            { en: "tell the difference / get over an illness", uk: "розрізнити / одужати від хвороби" },
            { en: "see no point in doing sth / object to", uk: "не бачити сенсу / заперечувати проти" },
            { en: "up-and-coming / carefree / self-centred", uk: "перспективний / безтурботний / егоцентричний" },
            { en: "talk sb into doing sth / without hesitation", uk: "вмовити когось / без вагань" },
            { en: "beyond recognition / nearest and dearest", uk: "до невпізнання / найрідніші та найближчі" },
            { en: "dress a wound / dawn on sb", uk: "перев'язати рану / осяяти, дійти до свідомості" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Amazonia & Typhoon Narrative)",
                questions: [
                    {
                        q: "1. The Amazon rainforest has a cooling _____ on the global climate because it absorbs heat from the sun.",
                        options: ["result", "affect", "effect", "change"],
                        correct: 2,
                        explanation: "Have a cooling effect on sth — мати охолоджувальний вплив на щось (effect — іменник)."
                    },
                    {
                        q: "2. Massive deforestation is carried out to make _____ for farmland, even though the soil is not fertile for long.",
                        options: ["road", "place", "room", "way"],
                        correct: 3,
                        explanation: "Make way for sth — звільнити місце для чогось."
                    },
                    {
                        q: "3. People would be much better _____ exploring and protecting the rainforest than cutting it down.",
                        options: ["out", "up", "off", "over"],
                        correct: 2,
                        explanation: "Be better off doing sth — отримати більше користі / краще зробити щось."
                    },
                    {
                        q: "4. Until a destructive typhoon struck, the narrator had been a _____ young writer who cared only about himself.",
                        options: ["stunned", "carefree", "humid", "unethical"],
                        correct: 1,
                        explanation: "Carefree — безтурботний."
                    },
                    {
                        q: "5. A doctor friend had talked him _____ visiting the Philippines, and he had agreed without hesitation.",
                        options: ["into", "over", "out", "on"],
                        correct: 0,
                        explanation: "Talk sb into doing sth — вмовити когось щось зробити."
                    },
                    {
                        q: "6. When the storm passed, the coastal town was damaged beyond _____.",
                        options: ["belief", "recognition", "repair", "doubt"],
                        correct: 1,
                        explanation: "Damaged beyond recognition — зруйнований / змінений до невпізнання."
                    },
                    {
                        q: "7. My friend took his shirt off and used it to _____ an injured girl's leg.",
                        options: ["dress", "wear", "put", "cover"],
                        correct: 0,
                        explanation: "Dress a wound / leg — перев'язати рану / ногу."
                    },
                    {
                        q: "8. Watching the rescue efforts, it finally _____ on the narrator how self-centred he had been.",
                        options: ["hit", "fell", "came", "dawned"],
                        correct: 3,
                        explanation: "Dawn on sb — осяяти, раптом дійти до свідомості."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Confusable Collocations",
                questions: [
                    {
                        q: "9. Many rainforest plants are studied for their unique _____ properties. [MEDICINE]",
                        options: ["medical", "medicinal", "medically", "medication"],
                        correct: 1,
                        explanation: "Medicinal properties — лікувальні (цілющі) властивості рослин."
                    },
                    {
                        q: "10. The typhoon had _____ effects on the coastal villages. [DISASTER]",
                        options: ["disaster", "disastrous", "disastrously", "disasters"],
                        correct: 1,
                        explanation: "Disastrous — катастрофічний, руйнівний."
                    },
                    {
                        q: "11. Employing someone solely on the basis of their looks is completely _____. [ETHICS]",
                        options: ["ethical", "unethical", "ethically", "ethic"],
                        correct: 1,
                        explanation: "Unethical — неетичний."
                    },
                    {
                        q: "12. Without any _____, the doctor ran forward to help the injured child. [HESITATE]",
                        options: ["hesitating", "hesitation", "hesitant", "hesitated"],
                        correct: 1,
                        explanation: "Without hesitation — без вагань."
                    },
                    {
                        q: "13. It's almost impossible to _____ the difference between these two identical twins.",
                        options: ["say", "tell", "speak", "talk"],
                        correct: 1,
                        explanation: "Tell the difference — розрізнити, побачити різницю."
                    },
                    {
                        q: "14. It took my grandmother several weeks to get _____ the flu last autumn.",
                        options: ["out", "over", "off", "away"],
                        correct: 1,
                        explanation: "Get over an illness — одужати від хвороби."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [TIME]: I really should buy a new laptop because this one keeps freezing. → It's _____ a new laptop because this one keeps freezing.",
                        options: ["high time I bought", "high time I buy", "high time to buying", "high time I have bought"],
                        correct: 0,
                        explanation: "Після виразу It's (high) time для теперішнього/майбутнього вживається Past Simple: It's high time I bought."
                    },
                    {
                        q: "16. Rewrite using [FANCY]: I don't want to go out in this torrential rain tonight. → I _____ in this torrential rain tonight.",
                        options: ["don't fancy going out", "don't fancy to go out", "don't fancy go out", "am not fancy going out"],
                        correct: 0,
                        explanation: "Not fancy + V-ing — не мати бажання робити щось."
                    },
                    {
                        q: "17. Rewrite using [POINT]: Lying is useless because everyone will discover what happened. → There is _____ because everyone will discover what happened.",
                        options: ["no point in lying", "no point to lie", "not point for lying", "no point of lie"],
                        correct: 0,
                        explanation: "There is no point (in) + V-ing — немає сенсу робити щось."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'How do you call this traditional musical instrument in English?'",
                        options: ["What", "Which", "Who", "Where"],
                        correct: 0,
                        explanation: "Запитання про назву предмета англійською: What do you call...?"
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'If I hadn't climbed that tree, I wouldn't fall down and hurt my arm.'",
                        options: ["wouldn't have fallen", "didn't fall", "hadn't fallen", "won't fall"],
                        correct: 0,
                        explanation: "Third Conditional (нереальний наслідок у минулому): wouldn't have + V3."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'We always make our best during school competitions to get high marks.'",
                        options: ["do", "take", "give", "try"],
                        correct: 0,
                        explanation: "Стійке словосполучення: do one's best (робити все можливе)."
                    }
                ]
            }
        ]
    },
  // ================= REVIEW 01 (UNITS 01–03 CONSOLIDATION) =================
    {
        id: 5030,
        unitNum: 9,
        unitBadge: "REVIEW 01 • UNITS 01–03",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Review 01: Consolidation (Cooking, Family Reunions & Everyday English)",
        description: "20 questions • Max 11 pts (Culinary Skills, Idioms, Family Reunions, Shopping & Everyday Interactions, pp. 52–55).",
        vocab: [
            { en: "tiresome / culinary skills", uk: "виснажливий, нудний / кулінарні навички" },
            { en: "under the wing of / tricks of the trade", uk: "під крилом / секрети майстерності" },
            { en: "sign up / get down to work", uk: "записатися / взятися до роботи" },
            { en: "slip one's mind / burn to a crisp", uk: "вилетіти з голови / згоріти на вугілля" },
            { en: "be starving / come to / pricey", uk: "бути страшенно голодним / становити (про суму) / дорогий" },
            { en: "flesh and blood / by sheer accident", uk: "рідна кров / чисто випадково" },
            { en: "do a double take / lost for words", uk: "здивовано глянути вдруге / втратити дар мови" },
            { en: "collect one's thoughts / over the moon", uk: "зібратися з думками / на сьомому небі від щастя" },
            { en: "catch a glimpse of / like two peas in a pod", uk: "мигцем побачити / схожі як дві краплі води" },
            { en: "home furnishings / affordable prices", uk: "предмети інтер'єру / доступні ціни" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Cooking Workshop & Family Reunion)",
                questions: [
                    {
                        q: "1. Weekend cookery workshops give you a great chance to work under the _____ of experienced chefs.",
                        options: ["arm", "hand", "wing", "roof"],
                        correct: 2,
                        explanation: "Ідіома: under the wing of sb (під крилом / під керівництвом когось)."
                    },
                    {
                        q: "2. Professional chefs will share several clever culinary tricks of the _____ with students.",
                        options: ["business", "trade", "craft", "skill"],
                        correct: 1,
                        explanation: "Tricks of the trade — секрети майстерності / професії."
                    },
                    {
                        q: "3. Unfortunately, the fact that the roast chicken was still in the oven completely _____ my mind.",
                        options: ["left", "dropped", "passed", "slipped"],
                        correct: 3,
                        explanation: "Slip one's mind — вилетіти з голови, забутися."
                    },
                    {
                        q: "4. I forgot to set a timer, so our Sunday dinner burnt to a _____!",
                        options: ["chip", "toast", "crisp", "crust"],
                        correct: 2,
                        explanation: "Burn to a crisp — згоріти дотла / на вугілля."
                    },
                    {
                        q: "5. One evening, while watching TV, Natasha suddenly caught a _____ of a naval officer who looked like her brother.",
                        options: ["look", "glance", "glimpse", "sight"],
                        correct: 2,
                        explanation: "Catch a glimpse of sb / sth — мигцем побачити когось / щось."
                    },
                    {
                        q: "6. She did a _____ take when she saw a stranger's face that looked identical to hers.",
                        options: ["double", "second", "twin", "twice"],
                        correct: 0,
                        explanation: "Do a double take — здивовано глянути вдруге, не вірячи очам."
                    },
                    {
                        q: "7. When the separated twins finally met, both were completely _____ for words in total disbelief.",
                        options: ["missing", "empty", "lost", "short"],
                        correct: 2,
                        explanation: "Lost for words — втратити дар мови від подиву."
                    },
                    {
                        q: "8. It turned out the siblings shared identical hobbies and were like two _____ in a pod.",
                        options: ["beans", "peas", "seeds", "nuts"],
                        correct: 1,
                        explanation: "Like two peas in a pod — схожі як дві краплі води."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Everyday Expressions",
                questions: [
                    {
                        q: "9. Anyone with good _____ skills at a young age is already a winner. [CUISINE]",
                        options: ["cuisine", "culinary", "cooker", "cookingly"],
                        correct: 1,
                        explanation: "Culinary skills — кулінарні навички."
                    },
                    {
                        q: "10. That new Italian restaurant in the city centre is a bit too _____ for students. [PRICE]",
                        options: ["priceless", "pricey", "pricing", "priced"],
                        correct: 1,
                        explanation: "Pricey (розм.) — дорогий, недешевий."
                    },
                    {
                        q: "11. Small boutiques at Camden Market offer designer outfits at surprisingly _____ prices. [AFFORD]",
                        options: ["affording", "affordable", "afforded", "affordably"],
                        correct: 1,
                        explanation: "Affordable prices — доступні ціни."
                    },
                    {
                        q: "12. This _____ popular street market attracts over 150,000 visitors every week. [EXCEPTION]",
                        options: ["exceptional", "exceptionally", "exception", "excepted"],
                        correct: 1,
                        explanation: "Exceptionally popular — надзвичайно популярний."
                    },
                    {
                        q: "13. How much did our shopping _____ to at the supermarket checkout?",
                        options: ["make", "come", "get", "add"],
                        correct: 1,
                        explanation: "Come to (an amount) — становити (про загальну суму рахунку)."
                    },
                    {
                        q: "14. If you are _____ for great live music and street food, you will love this festival.",
                        options: ["on", "in", "at", "up"],
                        correct: 1,
                        explanation: "Be in for sth — очікувати на щось приємне чи цікаве."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [DOWN]: Let's stop wasting time and start preparing the ingredients seriously. → Let's stop wasting time and _____ preparing the ingredients.",
                        options: ["get down to", "get up to", "get out of", "get over with"],
                        correct: 0,
                        explanation: "Get down to work / doing sth — серйозно взятися до роботи."
                    },
                    {
                        q: "16. Rewrite using [STARVING]: I am extremely hungry because I skipped lunch today. → I _____ because I skipped lunch today.",
                        options: ["am starving", "am starved", "have starving", "get starve"],
                        correct: 0,
                        explanation: "Be starving — бути страшенно голодним."
                    },
                    {
                        q: "17. Rewrite using [MOON]: She was delighted when she discovered that her brother worked in the navy too. → She was _____ when she discovered her brother worked in the navy.",
                        options: ["over the moon", "under the moon", "on the moon", "above the moon"],
                        correct: 0,
                        explanation: "Be over the moon — бути на сьомому небі від щастя."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Somewhere out there was my own flesh and bone trying to find me.'",
                        options: ["blood", "skin", "heart", "soul"],
                        correct: 0,
                        explanation: "Стійка ідіома: one's own flesh and blood (рідна кров, кровні родичі)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Let's catch a sandwich on our way to the cinema so we aren't late.'",
                        options: ["grab", "take", "hold", "pick"],
                        correct: 0,
                        explanation: "Grab a sandwich / bite to eat — швидко перекусити."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'She studies every evening and is first in her class in biology.'",
                        options: ["top", "best", "high", "head"],
                        correct: 0,
                        explanation: "Be top in one's class — бути найкращим учнем у класі."
                    }
                ]
            }
        ]
    },
  // ================= UNIT 08 (UKRAINE & FOOD) =================
    {
        id: 5031,
        unitNum: 10,
        unitBadge: "UNIT 08 • VOCABULARY",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 08: Vocabulary (Food, Cooking Methods & Eating Out)",
        description: "20 questions • Max 11 pts (Ukrainian Cuisine, Recipe Verbs, Cooking Methods, Food Adjectives & Eating Verbs, pp. 124–127).",
        vocab: [
            { en: "roll out / scoop / pinch / drain", uk: "розкачати / набрати ложкою / защипнути / відцідити" },
            { en: "simmer / steam / braise / shallow-fry", uk: "тушкувати / готувати на пару / тушкувати під кришкою / смажити на сковороді" },
            { en: "chewy / crunchy / crumbly / filling", uk: "жорсткий / хрусткий / розсипчастий / ситний" },
            { en: "savoury / garlicky / greasy", uk: "солоний, пікантний / часниковий / жирний" },
            { en: "produce / ingredients / delights", uk: "сільгосппродукти / інгредієнти / смаколики" },
            { en: "fancy a bite / once in a while", uk: "перекусити / час від часу, зрідка" },
            { en: "salad dressing / generous portions", uk: "заправка для салату / великі порції" },
            { en: "chef's speciality / ask for the bill", uk: "фірмова страва шеф-кухаря / попросити рахунок" },
            { en: "bolt down / gulp down / wolf down", uk: "проковтнути поспіхом, жадібно з'їсти" },
            { en: "pick at / savour / sip / slurp / nibble", uk: "колупатися в їжі / смакувати / пити маленькими ковтками / сьорбати / відкушувати потроху" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Cooking & Eating Out)",
                questions: [
                    {
                        q: "1. Olia Hercules believes dishes taste best when cooked with fresh local and seasonal _____.",
                        options: ["recipes", "delights", "courses", "produce"],
                        correct: 3,
                        explanation: "Fresh local produce — свіжі місцеві сільгосппродукти (овочі, фрукти)."
                    },
                    {
                        q: "2. When making varenyky, roll out the _____, scoop a teaspoon of filling, and pinch the edges.",
                        options: ["crust", "pastry", "crumb", "loaf"],
                        correct: 1,
                        explanation: "Roll out pastry — розкачати тісто."
                    },
                    {
                        q: "3. Once the dumplings float to the top of the boiling water, lift them out and _____ them well.",
                        options: ["steam", "drain", "braise", "poach"],
                        correct: 1,
                        explanation: "Drain — злити воду, відцідити."
                    },
                    {
                        q: "4. Home-cooked meals are wonderful, but _____ in a while it is great to eat out at a restaurant.",
                        options: ["one", "once", "first", "only"],
                        correct: 1,
                        explanation: "Once in a while — час від часу, зрідка."
                    },
                    {
                        q: "5. For a starter, I ordered green salad with a fresh lemon and olive oil _____.",
                        options: ["filling", "dressing", "topping", "gravy"],
                        correct: 1,
                        explanation: "Salad dressing — заправка для салату."
                    },
                    {
                        q: "6. For the main course, I chose the chef's _____, Chicken Kiev.",
                        options: ["chain", "speciality", "starter", "portion"],
                        correct: 1,
                        explanation: "Chef's speciality — фірмова страва шеф-кухаря."
                    },
                    {
                        q: "7. The portions were huge, so I took my time to _____ every mouthful instead of rushing.",
                        options: ["slurp", "gulp", "savour", "binge"],
                        correct: 2,
                        explanation: "Savour — смакувати, повільно насолоджуватися їжею."
                    },
                    {
                        q: "8. When we finished dessert, we called the waiter, asked for the _____, and left a generous tip.",
                        options: ["tip", "receipt", "bill", "menu"],
                        correct: 2,
                        explanation: "Ask for the bill — попросити рахунок у ресторані."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. These garlic pampushki are delicious, though a bit too _____ for my taste. [GARLIC]",
                        options: ["garlic", "garlicky", "garlicked", "garlics"],
                        correct: 1,
                        explanation: "Garlicky — часниковий (з сильним смаком чи запахом часнику)."
                    },
                    {
                        q: "10. This shortbread biscuit has a lovely _____ texture that melts in your mouth. [CRUMB]",
                        options: ["crumbing", "crumbly", "crumbed", "crumbs"],
                        correct: 1,
                        explanation: "Crumbly — розсипчастий."
                    },
                    {
                        q: "11. Fresh apples and raw carrots are wonderfully _____ when you bite them. [CRUNCH]",
                        options: ["crunching", "crunchy", "crunched", "crunch"],
                        correct: 1,
                        explanation: "Crunchy — хрусткий."
                    },
                    {
                        q: "12. It takes your stomach several hours to properly _____ a heavy meal. [DIGESTION]",
                        options: ["digestive", "digest", "digested", "digesting"],
                        correct: 1,
                        explanation: "Digest — перетравлювати їжу."
                    },
                    {
                        q: "13. She was feeling nervous before the exam and only picked _____ her breakfast.",
                        options: ["on", "at", "up", "in"],
                        correct: 1,
                        explanation: "Pick at food — колупатися в їжі без апетиту."
                    },
                    {
                        q: "14. Whenever I watch a film at home, I like to _____ on nuts, fruit, or popcorn.",
                        options: ["sip", "slurp", "snack", "gulp"],
                        correct: 2,
                        explanation: "Snack on sth — перекушувати чимось."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [SIMMER]: Cook the soup gently at just below boiling point for twenty minutes. → Let the soup _____ for twenty minutes.",
                        options: ["simmer gently", "steam gently", "roast gently", "poach gently"],
                        correct: 0,
                        explanation: "Simmer — варити/тушкувати на повільному вогні трохи нижче точки кипіння."
                    },
                    {
                        q: "16. Rewrite using [FANCY]: Do you want to go out and get something quick to eat? → Do you _____ to eat?",
                        options: ["fancy a bite", "fancy a chew", "fancy a gulp", "fancy a sip"],
                        correct: 0,
                        explanation: "Fancy a bite (to eat) — хотіти перекусити."
                    },
                    {
                        q: "17. Rewrite using [BOLTED]: He ate his dinner very quickly because his train was leaving soon. → He _____ because his train was leaving soon.",
                        options: ["bolted down his dinner", "picked at his dinner", "sipped down his dinner", "nibbled his dinner"],
                        correct: 0,
                        explanation: "Bolt down — проковтнути їжу поспіхом."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'When varenyky are ready, they swim on the top of the water.'",
                        options: ["float", "dive", "sink", "sail"],
                        correct: 0,
                        explanation: "Float on the top — спливати на поверхню води."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'I never eat dessert because I prefer salty food over sweet cakes.'",
                        options: ["savoury", "spicy", "greasy", "chewy"],
                        correct: 0,
                        explanation: "Savoury food — несолодка (солона/пікантна) їжа, антонім до sweet."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'We finished our dessert and asked the waiter about the bill.'",
                        options: ["for", "to", "of", "on"],
                        correct: 0,
                        explanation: "Ask for the bill — попросити рахунок."
                    }
                ]
            }
        ]
    },
    {
        id: 5032,
        unitNum: 10,
        unitBadge: "UNIT 08 • READING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 08: Reading (Travelling Around Ukraine & Seven Wonders)",
        description: "20 questions • Max 11 pts (Geographical Features, Landmarks, Descriptive Adjectives, Khortytsya, Askania Nova & Dnistrovsky Canyon, pp. 130–131).",
        vocab: [
            { en: "coastal / lowland / mountainous / flat", uk: "прибережний / низинний / гірський / рівнинний" },
            { en: "canyon / gorge / nature reserve", uk: "каньйон / ущелина / природний заповідник" },
            { en: "mouth-watering / breathtaking / bustling", uk: "апетитний / захопливий / жвавий, гамірний" },
            { en: "welcoming / hospitable / inconsiderate", uk: "привітний / гостинний / нетактовний" },
            { en: "book in advance / exhausted", uk: "бронювати заздалегідь / виснажений" },
            { en: "hardly in dispute / incorporate", uk: "беззаперечний / включати до свого складу" },
            { en: "archaeological site / artefact / on display", uk: "місце розкопок / артефакт / на виставці" },
            { en: "untouched / within the confines of", uk: "незайманий / у межах території" },
            { en: "abundance of / boast / rapids / appeal to", uk: "велика кількість / пишатися / пороги / приваблювати" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Ukrainian Landmarks & Natural Wonders)",
                questions: [
                    {
                        q: "1. Kamianets-Podilskyi is famous for its medieval _____ standing high above a deep rocky canyon.",
                        options: ["waterfall", "fortress", "plain", "stream"],
                        correct: 1,
                        explanation: "Medieval fortress — середньовічна фортеця."
                    },
                    {
                        q: "2. The view from the old castle bridge is truly _____, leaving every visitor amazed.",
                        options: ["unfriendly", "breathtaking", "greedy", "dull"],
                        correct: 1,
                        explanation: "Breathtaking — захопливий (такий, що перехоплює подих)."
                    },
                    {
                        q: "3. Down in the _____ market square, local people were warm, welcoming, and hospitable.",
                        options: ["dull", "bustling", "steep", "bitter"],
                        correct: 1,
                        explanation: "Bustling — жвавий, гамірний, наповнений життям."
                    },
                    {
                        q: "4. Visitors shouldn't leave the old town without trying the _____ traditional pastries sold at stalls.",
                        options: ["mouth-watering", "fun-loving", "mountainous", "flat"],
                        correct: 0,
                        explanation: "Mouth-watering — апетитний (аж слинка тече)."
                    },
                    {
                        q: "5. Askania Nova is a largely _____ area of natural steppe established in 1898.",
                        options: ["untouched", "crowded", "exhausted", "artificial"],
                        correct: 0,
                        explanation: "Untouched — незайманий, незіпсований людиною."
                    },
                    {
                        q: "6. Within the _____ of the reserve, there is a small town and several villages.",
                        options: ["treaties", "outlets", "confines", "chains"],
                        correct: 2,
                        explanation: "Within the confines of sth — у межах території чогось."
                    },
                    {
                        q: "7. Dnistrovsky Canyon has an _____ of wildlife, and nearby villages boast ancient castles.",
                        options: ["abundance", "absence", "shortage", "lack"],
                        correct: 0,
                        explanation: "An abundance of sth — велика кількість, ряснота чогось."
                    },
                    {
                        q: "8. For adventurous visitors, the river's _____ provide ideal conditions for white-water rafting.",
                        options: ["plains", "steppes", "rapids", "artefacts"],
                        correct: 2,
                        explanation: "Rapids — річкові пороги."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. Ukrainian people are well known for being warm and _____ to guests. [HOSPITALITY]",
                        options: ["hospital", "hospitable", "hospitably", "inhospitable"],
                        correct: 1,
                        explanation: "Hospitable — гостинний."
                    },
                    {
                        q: "10. After climbing three hundred steep steps, the hikers felt completely _____. [EXHAUST]",
                        options: ["exhausting", "exhausted", "exhaustion", "exhaust"],
                        correct: 1,
                        explanation: "Exhausted — виснажений, знесилений (про людей)."
                    },
                    {
                        q: "11. Khortytsya is an important _____ site with finds from many historical eras. [ARCHAEOLOGY]",
                        options: ["archaeologist", "archaeological", "archaeologically", "archaeology"],
                        correct: 1,
                        explanation: "Archaeological site — місце археологічних розкопок."
                    },
                    {
                        q: "12. Zaporizhian Sich is a modern _____ of a historic Cossack fortress. [CONSTRUCT]",
                        options: ["constructive", "reconstruction", "constructed", "constructor"],
                        correct: 1,
                        explanation: "Reconstruction — реконструкція, відбудова."
                    },
                    {
                        q: "13. Khortytsya's status as one of the seven wonders of Ukraine is hardly _____ dispute.",
                        options: ["on", "in", "at", "under"],
                        correct: 1,
                        explanation: "Hardly in dispute — майже не підлягає сумніву, беззаперечний."
                    },
                    {
                        q: "14. A huge collection of locally-found Cossack artefacts is currently _____ display in the museum.",
                        options: ["in", "on", "at", "for"],
                        correct: 1,
                        explanation: "On display — на виставці, в експозиції."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [ADVANCE]: You ought to reserve your entrance tickets a few days before your visit. → You should _____ a few days before your visit.",
                        options: ["book your tickets in advance", "book your tickets on advance", "book your tickets at advance", "book your tickets for advance"],
                        correct: 0,
                        explanation: "Book in advance — бронювати заздалегідь."
                    },
                    {
                        q: "16. Rewrite using [INCORPORATES]: The nature reserve includes several smaller islands located nearby. → The nature reserve _____ islands.",
                        options: ["incorporates several smaller nearby", "incorporates with several nearby", "incorporates into nearby", "incorporates of smaller"],
                        correct: 0,
                        explanation: "Incorporate sth — включати до свого складу."
                    },
                    {
                        q: "17. Rewrite using [ATTENTION]: The campaign made people notice Ukraine's amazing cultural sites. → The campaign _____ Ukraine's amazing cultural sites.",
                        options: ["drew attention to", "paid attention at", "took attention on", "brought attention for"],
                        correct: 0,
                        explanation: "Draw attention to sth — привернути увагу до чогось."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'The view from the top of the hill is completely exhausted!'",
                        options: ["breathtaking", "inconsiderate", "hospitable", "coastal"],
                        correct: 0,
                        explanation: "Краєвид не може бути 'exhausted' (виснаженим) — він breathtaking / stunning."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'The campaign drew attention at historical buildings across Ukraine.'",
                        options: ["to", "on", "for", "with"],
                        correct: 0,
                        explanation: "Правильний прийменник: draw attention to sth."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'The canyon offers an abundant of wild plants, birds, and animals.'",
                        options: ["abundance", "abundantly", "abound", "abounded"],
                        correct: 0,
                        explanation: "Після артикля 'an' потрібен іменник: an abundance of."
                    }
                ]
            }
        ]
    },
    {
        id: 5033,
        unitNum: 10,
        unitBadge: "UNIT 08 • USE OF ENGLISH",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 08: Use of English (Synonyms & Ukrainian Food Culture)",
        description: "20 questions • Max 11 pts (Synonym Pairs, Holubtsi, Puzata Hata & Street Food Collocations, pp. 132–133).",
        vocab: [
            { en: "landmark = sight / untouched = unspoilt", uk: "визначна пам'ятка / незайманий, незіпсований" },
            { en: "confines = boundaries / settlement = inhabitation", uk: "межі / поселення, заселення" },
            { en: "abundance = wealth / eager = keen", uk: "ряснота, багатство / охочий, завзятий" },
            { en: "joint first place / shortlist", uk: "спільне перше місце / короткий список фіналістів" },
            { en: "stuffed cabbage leaves / versatile", uk: "голубці / універсальний, багатогранний" },
            { en: "outlet / branch / interior", uk: "торгова точка / філія / інтер'єр" },
            { en: "pride oneself on sth", uk: "пишатися чимось" },
            { en: "have a sweet tooth", uk: "бути ласуном (любити солодке)" },
            { en: "there's no shortage of / within walking distance", uk: "немає нестачі в чомусь / у пішій доступності" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Ukrainian Food Chains & Street Snacks)",
                questions: [
                    {
                        q: "1. Since 2003, Puzata Hata has grown into a popular restaurant chain with _____ in many Ukrainian cities.",
                        options: ["outlets", "confines", "plains", "staples"],
                        correct: 0,
                        explanation: "Outlets — торгові точки, ресторани мережі."
                    },
                    {
                        q: "2. They _____ themselves on serving traditional dishes with the speed of fast food.",
                        options: ["boast", "pride", "appeal", "stage"],
                        correct: 1,
                        explanation: "Pride oneself on (doing) sth — пишатися чимось."
                    },
                    {
                        q: "3. It is ideal for busy people who need to _____ something down quickly during their lunch break.",
                        options: ["sip", "nibble", "wolf", "pick"],
                        correct: 2,
                        explanation: "Wolf down — швидко з'їсти, проковтнути."
                    },
                    {
                        q: "4. Each _____ also features a cosy interior for guests who prefer to sit and relax.",
                        options: ["branch", "shortlist", "landmark", "produce"],
                        correct: 0,
                        explanation: "Branch — філія, відділення мережі ресторанів."
                    },
                    {
                        q: "5. The menu includes _____ cabbage rolls (holubtsi), dumplings, and fresh salads.",
                        options: ["baked", "stuffed", "steamed", "grated"],
                        correct: 1,
                        explanation: "Stuffed cabbage leaves / rolls — фаршироване листя капусти (голубці)."
                    },
                    {
                        q: "6. For anyone with a sweet _____, the cheesecake and fruit pancakes are unmissable.",
                        options: ["mouth", "taste", "tooth", "bite"],
                        correct: 2,
                        explanation: "Have a sweet tooth — бути ласуном, любити солодке."
                    },
                    {
                        q: "7. Sofiyivsky Park and Kyiv Pechersk Lavra shared _____ first place in the 2007 vote.",
                        options: ["common", "joint", "double", "shared"],
                        correct: 1,
                        explanation: "Joint first place — спільне перше місце."
                    },
                    {
                        q: "8. In Ukraine, there is no _____ of cheap, tasty street food like perepichka or chebureki.",
                        options: ["shortage", "dispute", "abundance", "wealth"],
                        correct: 0,
                        explanation: "There's no shortage of sth — немає нестачі в чомусь (вдосталь)."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. Archaeological finds show clear evidence of human _____ in the river valley. [INHABIT]",
                        options: ["inhabitant", "inhabitation", "inhabited", "inhabit"],
                        correct: 1,
                        explanation: "Inhabitation — заселення, проживання людей (= settlement)."
                    },
                    {
                        q: "10. Potatoes are an extremely _____ ingredient that can be boiled, baked, or fried. [VERSATILITY]",
                        options: ["versatilely", "versatile", "versatility", "versed"],
                        correct: 1,
                        explanation: "Versatile — універсальний, багатогранний."
                    },
                    {
                        q: "11. The _____ of the new restaurant is decorated in a traditional folk style. [INTERNAL]",
                        options: ["internally", "interior", "internal", "intern"],
                        correct: 1,
                        explanation: "Interior — інтер'єр, внутрішнє оформлення."
                    },
                    {
                        q: "12. This main dish is usually _____ by a filling side dish like mashed potatoes. [COMPANY]",
                        options: ["accompanying", "accompanied", "company", "companion"],
                        correct: 1,
                        explanation: "Be accompanied by sth — супроводжуватися чимось, подаватися з гарніром."
                    },
                    {
                        q: "13. The museum is _____ short walking distance of the central train station.",
                        options: ["at", "within", "on", "by"],
                        correct: 1,
                        explanation: "Within (short) walking distance of — у пішій доступності від."
                    },
                    {
                        q: "14. From thousands of suggestions, a shortlist _____ 21 sites was finally chosen.",
                        options: ["from", "of", "with", "for"],
                        correct: 1,
                        explanation: "A shortlist of (21 sites) — короткий список фіналістів."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [PRIDES]: The restaurant is very proud of its fresh, home-made dishes. → The restaurant _____ its fresh, home-made dishes.",
                        options: ["prides itself on", "prides itself for", "prides itself in", "prides itself with"],
                        correct: 0,
                        explanation: "Pride oneself on sth — пишатися чимось."
                    },
                    {
                        q: "16. Rewrite using [DISTANCE]: You can easily walk from our hotel to St Sophia Cathedral. → St Sophia Cathedral is _____ from our hotel.",
                        options: ["within short walking distance", "in short walking distance", "on short walking distance", "by short walking distance"],
                        correct: 0,
                        explanation: "Within (short) walking distance — у пішій доступності."
                    },
                    {
                        q: "17. Rewrite using [TOOTH]: My sister really loves eating cakes, chocolate, and desserts. → My sister _____ and loves eating cakes and desserts.",
                        options: ["has a sweet tooth", "has a sweet mouth", "has sweet teeth", "has a sweet taste"],
                        correct: 0,
                        explanation: "Have a sweet tooth — бути ласуном."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'The restaurant prides itself for serving authentic Ukrainian recipes.'",
                        options: ["on", "in", "at", "by"],
                        correct: 0,
                        explanation: "Правильний прийменник: pride oneself on sth."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'There is no shortage from delicious street food in Kyiv.'",
                        options: ["of", "in", "with", "for"],
                        correct: 0,
                        explanation: "Правильний прийменник: no shortage of sth."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'The entire area is unspoiled and protected by environmental laws.'",
                        options: ["unspoilt", "unspoiling", "spoilt", "unspoil"],
                        correct: 0,
                        explanation: "У британській англійській (BrE) вживається форма unspoilt."
                    }
                ]
            }
        ]
    },
    {
        id: 5034,
        unitNum: 10,
        unitBadge: "UNIT 08 • WRITING",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 08: Writing (An Opinion Essay: What Makes My Country Special)",
        description: "20 questions • Max 11 pts (Opinion Essay Structure, Describing National Dishes & Tourist Attractions, p. 134).",
        vocab: [
            { en: "enter an essay-writing competition", uk: "взяти участь у конкурсі есе" },
            { en: "boast a wide range of", uk: "пишатися широким розмаїттям чогось" },
            { en: "in an appropriate style", uk: "у відповідному стилі" },
            { en: "as far as cuisine is concerned", uk: "що стосується національної кухні" },
            { en: "first and foremost / furthermore", uk: "насамперед / крім того, до того ж" },
            { en: "all things considered / on the whole", uk: "зважаючи на все / загалом" },
            { en: "it is basically a...", uk: "по суті, це..." },
            { en: "home-made vs. bought", uk: "домашнього приготування чи куплений" },
            { en: "the main attraction is... / on foot", uk: "головною принадою є... / пішки" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Opinion Essay Model)",
                questions: [
                    {
                        q: "1. Ukraine is a truly special country that _____ a wide range of cultural traditions and stunning landscapes.",
                        options: ["boasts", "drains", "pinches", "gulps"],
                        correct: 0,
                        explanation: "Boast a wide range of sth — пишатися широким розмаїттям чогось."
                    },
                    {
                        q: "2. First and _____, Ukrainian cuisine is unforgettable for every visitor.",
                        options: ["mostly", "foremost", "firstly", "ahead"],
                        correct: 1,
                        explanation: "First and foremost — насамперед, у першу чергу."
                    },
                    {
                        q: "3. One traditional _____ of food is borsch, served hot with garlic pampushki.",
                        options: ["sort", "kind", "course", "produce"],
                        correct: 1,
                        explanation: "A traditional kind of food — традиційний вид їжі / страва."
                    },
                    {
                        q: "4. Borsch is _____ a rich beetroot and vegetable soup cooked with meat or beans.",
                        options: ["basically", "heavily", "freshly", "greedily"],
                        correct: 0,
                        explanation: "It is basically a... — по суті, це... (пояснення суті страви для іноземців)."
                    },
                    {
                        q: "5. Although you can buy varenyky in shops, they always taste better when they are _____.",
                        options: ["home-made", "world-famous", "fun-loving", "well-off"],
                        correct: 0,
                        explanation: "Home-made — домашнього приготування."
                    },
                    {
                        q: "6. Furthermore, my country is famous _____ its ancient cathedrals and scenic mountains.",
                        options: ["with", "of", "for", "about"],
                        correct: 2,
                        explanation: "Be famous for sth — славитися чимось."
                    },
                    {
                        q: "7. Because St Sophia Cathedral is in the city centre, you can get there easily _____ foot.",
                        options: ["by", "on", "with", "in"],
                        correct: 1,
                        explanation: "On foot — пішки."
                    },
                    {
                        q: "8. The main _____ of the cathedral is its thousand-year-old mosaics and frescoes.",
                        options: ["attraction", "invitation", "direction", "connection"],
                        correct: 0,
                        explanation: "The main attraction — головна принада / визначне місце."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. An international magazine is organising an essay-writing _____. [COMPETE]",
                        options: ["competitor", "competition", "competitive", "compete"],
                        correct: 1,
                        explanation: "Essay-writing competition — конкурс есе."
                    },
                    {
                        q: "10. Make sure your essay is written in a formal or semi-formal, _____ style. [APPROPRIACY]",
                        options: ["appropriately", "appropriate", "appropriacy", "inappropriate"],
                        correct: 1,
                        explanation: "In an appropriate style — у відповідному стилі."
                    },
                    {
                        q: "11. The main _____ of the Carpathian Mountains is their unspoilt nature. [ATTRACT]",
                        options: ["attractive", "attraction", "attractively", "attract"],
                        correct: 1,
                        explanation: "Attraction — принада, туристична пам'ятка."
                    },
                    {
                        q: "12. Our region is well known for its stunning _____ beauty and clean lakes. [NATURE]",
                        options: ["naturally", "natural", "nature", "naturalist"],
                        correct: 1,
                        explanation: "Natural beauty — природна краса."
                    },
                    {
                        q: "13. You should write your opinion essay in _____ least 150 words.",
                        options: ["for", "at", "in", "by"],
                        correct: 1,
                        explanation: "At least — щонайменше."
                    },
                    {
                        q: "14. All things _____, visiting my country is a memorable experience for any traveller.",
                        options: ["thought", "considered", "decided", "believed"],
                        correct: 1,
                        explanation: "All things considered — зважаючи на все (вступна фраза для висновку)."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [BOASTS]: Ukraine has many different cities, sights, and activities to offer tourists. → Ukraine _____ cities, sights, and activities.",
                        options: ["boasts a wide range of", "boasts a wide range from", "boasts with a range of", "boasts on a wide range"],
                        correct: 0,
                        explanation: "Boast a wide range of sth — пишатися широким розмаїттям чогось."
                    },
                    {
                        q: "16. Rewrite using [FOOT]: You can walk to the famous cathedral very easily from the metro station. → You can get to the famous cathedral _____ from the metro station.",
                        options: ["easily on foot", "easily by foot", "easily with foot", "easily in foot"],
                        correct: 0,
                        explanation: "On foot — пішки."
                    },
                    {
                        q: "17. Rewrite using [CONSIDERED]: Taking everything into account, my country has something special for everyone. → All _____, my country has something special for everyone.",
                        options: ["things considered", "facts considered", "ways considered", "points considered"],
                        correct: 0,
                        explanation: "All things considered — підсумовуючи все вищесказане."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'I decided to enter in the international essay-writing competition.'",
                        options: ["enter", "enter to", "enter at", "enter for"],
                        correct: 0,
                        explanation: "Дієслово enter (a competition) вживається без прийменника."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Lviv is famous with its historic architecture and cosy coffee houses.'",
                        options: ["for", "of", "by", "about"],
                        correct: 0,
                        explanation: "Правильний прийменник: famous for sth."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'Ukraine boasts a wide range from natural wonders and cultural sights.'",
                        options: ["of", "in", "with", "at"],
                        correct: 0,
                        explanation: "Стійка конструкція: a wide range of sth."
                    }
                ]
            }
        ]
    },
    {
        id: 5035,
        unitNum: 10,
        unitBadge: "UNIT 08 • FINAL TEST",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Unit 08: Final Consolidation (Food, Science & Ukraine)",
        description: "20 questions • Max 11 pts (All Unit 08 Sections: Cooking, Science & Space Challenge, Landmarks & Essay Expressions, pp. 124–134).",
        vocab: [
            { en: "take up a challenge / bear in mind", uk: "прийняти виклик / мати на увазі" },
            { en: "take into account / get round an issue", uk: "враховувати / обійти, вирішити проблему" },
            { en: "run on renewable fuels / carry out research", uk: "працювати на відновлюваному паливі / проводити дослідження" },
            { en: "come up with / look into", uk: "придумати / дослідити" },
            { en: "bolt down / savour / pride oneself on", uk: "проковтнути поспіхом / смакувати / пишатися чимось" },
            { en: "unspoilt / abundance of / boast", uk: "незіпсований / велика кількість / пишатися" },
            { en: "hardly in dispute / within walking distance", uk: "беззаперечний / у пішій доступності" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Cloze (Ukraine, Cuisine & Science)",
                questions: [
                    {
                        q: "1. Ukraine _____ a rich culinary heritage and breathtaking natural landmarks.",
                        options: ["boasts", "drains", "pinches", "incorporates"],
                        correct: 0,
                        explanation: "Boast — пишатися, володіти чимось визначним."
                    },
                    {
                        q: "2. Traditional restaurants _____ themselves on serving home-made dishes prepared with local ingredients.",
                        options: ["boast", "pride", "appeal", "bear"],
                        correct: 1,
                        explanation: "Pride oneself on sth — пишатися чимось."
                    },
                    {
                        q: "3. Whether you want to _____ something down quickly or enjoy a three-course meal, there are many options.",
                        options: ["sip", "nibble", "bolt", "pick"],
                        correct: 2,
                        explanation: "Bolt down — швидко проковтнути їжу."
                    },
                    {
                        q: "4. Visitors can explore _____ nature reserves like Askania Nova or go rafting in Dnistrovsky Canyon.",
                        options: ["exhausted", "unspoilt", "chewy", "inconsiderate"],
                        correct: 1,
                        explanation: "Unspoilt — незіпсований, незайманий природою чи людиною."
                    },
                    {
                        q: "5. Rafting down the river rapids strongly _____ to adventurous travellers.",
                        options: ["draws", "appeals", "stages", "runs"],
                        correct: 1,
                        explanation: "Appeal to sb — приваблювати когось."
                    },
                    {
                        q: "6. Engineering teams took _____ the NASA challenge to design habitats for Mars.",
                        options: ["in", "up", "over", "out"],
                        correct: 1,
                        explanation: "Take up a challenge — прийняти виклик."
                    },
                    {
                        q: "7. Scientists had to find clever ways to get _____ the problem of zero gravity in space.",
                        options: ["across", "round", "through", "away"],
                        correct: 1,
                        explanation: "Get round an issue / problem — обійти, вирішити складну проблему."
                    },
                    {
                        q: "8. Researchers are looking _____ new methods of growing fresh food on long space missions.",
                        options: ["for", "into", "after", "up"],
                        correct: 1,
                        explanation: "Look into sth — досліджувати, вивчати питання."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Open Cloze",
                questions: [
                    {
                        q: "9. Khortytsya is an important _____ site with finds from many periods. [ARCHAEOLOGY]",
                        options: ["archaeologist", "archaeological", "archaeology", "archaeologically"],
                        correct: 1,
                        explanation: "Archaeological site — археологічна пам'ятка."
                    },
                    {
                        q: "10. Potatoes are an extremely _____ ingredient used in dozens of Ukrainian dishes. [VERSATILITY]",
                        options: ["versatility", "versatile", "versatilely", "versed"],
                        correct: 1,
                        explanation: "Versatile — універсальний."
                    },
                    {
                        q: "11. Scientists are carrying out _____ research into renewable space fuels. [SCIENCE]",
                        options: ["scientist", "scientific", "scientifically", "science"],
                        correct: 1,
                        explanation: "Scientific research — наукові дослідження."
                    },
                    {
                        q: "12. Ukrainian people are famous for being warm and _____ to guests. [HOSPITALITY]",
                        options: ["hospital", "hospitable", "hospitably", "hospitality"],
                        correct: 1,
                        explanation: "Hospitable — гостинний."
                    },
                    {
                        q: "13. Please bear _____ mind that the history museum is closed on Mondays.",
                        options: ["on", "in", "at", "to"],
                        correct: 1,
                        explanation: "Bear in mind — мати на увазі, пам'ятати."
                    },
                    {
                        q: "14. Future spacecraft and aircraft will run _____ renewable fuels instead of petrol.",
                        options: ["with", "on", "by", "from"],
                        correct: 1,
                        explanation: "Run on (a fuel / energy) — працювати на певному виді палива чи енергії."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [ACCOUNT]: We must consider the weather conditions before climbing the mountain. → We must _____ before climbing the mountain.",
                        options: ["take the weather conditions into account", "take the weather conditions on account", "take the weather conditions in account", "take the weather conditions to account"],
                        correct: 0,
                        explanation: "Take sth into account — враховувати щось."
                    },
                    {
                        q: "16. Rewrite using [COME]: How did the engineering team think of such a clever solution? → How did the engineering team _____ such a clever solution?",
                        options: ["come up with", "come out with", "come down to", "come across with"],
                        correct: 0,
                        explanation: "Come up with (an idea / solution) — придумати ідею чи рішення."
                    },
                    {
                        q: "17. Rewrite using [DISPUTE]: Nobody can seriously argue against Khortytsya being a national wonder. → Khortytsya's status as a national wonder is _____.",
                        options: ["hardly in dispute", "hardly on dispute", "hardly at dispute", "hardly with dispute"],
                        correct: 0,
                        explanation: "Hardly in dispute — беззаперечний."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Future vehicles will run with renewable energy instead of fossil fuels.'",
                        options: ["on", "by", "in", "at"],
                        correct: 0,
                        explanation: "Run on renewable energy — працювати на відновлюваній енергії."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Don't forget to bear on mind that tickets must be booked early.'",
                        options: ["in", "at", "to", "with"],
                        correct: 0,
                        explanation: "Правильний прийменник: bear in mind."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'My brother has a sweet mouth and loves eating chocolate doughnuts.'",
                        options: ["tooth", "taste", "tongue", "bite"],
                        correct: 0,
                        explanation: "Ідіома: have a sweet tooth (бути ласуном)."
                    }
                ]
            }
        ]
    },
  // ================= GRAMMAR MODULES 01–05 (PP. 140–147) =================
    {
        id: 5036,
        unitNum: 11,
        unitBadge: "GRAMMAR 01 • PP. 140–141",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Grammar 01: Adjectives & Adverbs",
        description: "20 questions • Max 11 pts (Degrees of Comparison, Flat Adverbs, Modifiers, So/Such, Too/Enough & Exclamations, pp. 140–141).",
        vocab: [
            { en: "adj. + noun / verb + adv. (-ly)", uk: "прикметники описують іменники; прислівники — дієслова" },
            { en: "hard / fast / late / early", uk: "прислівники без -ly (harder, faster, later, earlier)" },
            { en: "much / a lot / far vs. a bit / slightly", uk: "підсилення вищого ступеня порівняння" },
            { en: "as + base adj./adv. + as", uk: "порівняння однакових якостей (без -er/more)" },
            { en: "so + adj./adv. | such + (a/an) + adj. + noun", uk: "so — перед прикметником/прислівником; such — перед іменником" },
            { en: "too + adj./adv. | adj./adv. + enough", uk: "too стоїть перед словом; enough — після прикметника/прислівника" },
            { en: "What + (a/an) + adj. + noun! | How + adj./adv.!", uk: "окличні речення: What перед іменником, How перед прикметником/прислівником" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Grammar & Context",
                questions: [
                    {
                        q: "1. That was _____ difficult test that I only got three questions right.",
                        options: ["so", "such a", "too", "how"],
                        correct: 1,
                        explanation: "Перед злічуваним іменником в однині з прикметником (difficult test) вживаємо such a."
                    },
                    {
                        q: "2. She speaks English very _____ because she lived in London for five years.",
                        options: ["good", "well", "better", "best"],
                        correct: 1,
                        explanation: "Для опису дії дієслова (speaks) потрібен прислівник well (не прикметник good)."
                    },
                    {
                        q: "3. Today's weather is _____ colder than yesterday — put on your winter coat!",
                        options: ["far", "very", "such", "so"],
                        correct: 0,
                        explanation: "Вищий ступінь порівняння (colder) підсилюється словами far, much або a lot (не very)."
                    },
                    {
                        q: "4. I didn't realise _____ expensive it is to rent a flat in the city centre.",
                        options: ["what", "such", "how", "so"],
                        correct: 2,
                        explanation: "Перед прикметником без іменника (expensive) вживаємо how."
                    },
                    {
                        q: "5. My new laptop isn't _____ heavy as my old one, so it's easier to carry.",
                        options: ["so", "as", "more", "than"],
                        correct: 1,
                        explanation: "Конструкція порівняння: not as + базова форма прикметника + as."
                    },
                    {
                        q: "6. He didn't run _____ to catch the last train home.",
                        options: ["enough fast", "too fast", "fast enough", "so fast"],
                        correct: 2,
                        explanation: "Слово enough стоїть ПІСЛЯ прикметника або прислівника (fast enough)."
                    },
                    {
                        q: "7. The snow arrived much _____ than the weather forecasts had predicted.",
                        options: ["early", "earlier", "earliest", "more early"],
                        correct: 1,
                        explanation: "Flat adverb early утворює вищий ступінь за допомогою суфікса -er: earlier."
                    },
                    {
                        q: "8. Yesterday, a car crashed into a wall because the driver was _____ using his mobile phone!",
                        options: ["illegal", "illegally", "more illegal", "illegality"],
                        correct: 1,
                        explanation: "Для характеристики дії (was using) потрібен прислівник illegally."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Grammar Cloze",
                questions: [
                    {
                        q: "9. Fortunately, nobody was _____ injured in the car accident. [SERIOUS]",
                        options: ["serious", "seriously", "seriousness", "more serious"],
                        correct: 1,
                        explanation: "Прислівник seriously описує дієприкметник injured."
                    },
                    {
                        q: "10. This is the _____ storyline the writers have ever created. [CLEVER]",
                        options: ["cleverer", "cleverest", "most cleverest", "cleverly"],
                        correct: 1,
                        explanation: "Двоскладовий прикметник clever утворює найвищий ступінь через -est: the cleverest."
                    },
                    {
                        q: "11. In England, schools usually start _____ later than in Ukraine. [SLIGHT]",
                        options: ["slight", "slightly", "slightest", "slightness"],
                        correct: 1,
                        explanation: "Незначну різницю у вищому ступені передає прислівник slightly (трохи)."
                    },
                    {
                        q: "12. That was the _____ meal I have ever eaten in a restaurant! [BAD]",
                        options: ["worse", "worst", "baddest", "most bad"],
                        correct: 1,
                        explanation: "Виняток: bad — worse — the worst."
                    },
                    {
                        q: "13. We had _____ little time left before boarding that we had to run to Gate 14.",
                        options: ["such", "such a", "so", "too"],
                        correct: 2,
                        explanation: "Зі словами little / much / many / few вживається so (so little time)."
                    },
                    {
                        q: "14. She works much _____ than anyone else in the office, often staying until 8 pm.",
                        options: ["hard", "hardly", "harder", "more hard"],
                        correct: 2,
                        explanation: "Hardly означає «ледве»; прислівник «наполегливо» у вищому ступені — harder."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [AS]: My old phone was much more expensive than this one. → This phone wasn't _____ my old one.",
                        options: ["as expensive as", "so more expensive as", "as more expensive than", "expensive as"],
                        correct: 0,
                        explanation: "Заперечне порівняння: wasn't as expensive as."
                    },
                    {
                        q: "16. Rewrite using [SUCH]: The test was so difficult that almost nobody passed it. → It was _____ that almost nobody passed it.",
                        options: ["such a difficult test", "such difficult test", "so a difficult test", "such difficult a test"],
                        correct: 0,
                        explanation: "Such + a + прикметник + злічуваний іменник в однині: such a difficult test."
                    },
                    {
                        q: "17. Rewrite using [ENOUGH]: He is too young to watch that horror film at the cinema. → He isn't _____ that horror film at the cinema.",
                        options: ["old enough to watch", "enough old to watch", "old enough watching", "too old to watch"],
                        correct: 0,
                        explanation: "Трансформація too + прикметник → not + антонім + enough + to V1."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'It was so an annoying delay that we missed our connecting flight.'",
                        options: ["such", "how", "too", "very"],
                        correct: 0,
                        explanation: "Перед артиклем та іменником (an annoying delay) ставимо such, а не so."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'My suitcase is much more heavier than yours because of all the books.'",
                        options: ["heavier", "most heavier", "heavy", "more heavy"],
                        correct: 0,
                        explanation: "Подвійний вищий ступінь (more heavier) є помилкою; правильно — heavier."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'How a wonderful surprise to see you here in London!'",
                        options: ["What", "Such", "So", "Which"],
                        correct: 0,
                        explanation: "В окличних реченнях перед артиклем та іменником (a wonderful surprise) вживається What."
                    }
                ]
            }
        ]
    },
    {
        id: 5037,
        unitNum: 11,
        unitBadge: "GRAMMAR 02 • PP. 142–143",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Grammar 02: Pronouns & Determiners",
        description: "20 questions • Max 11 pts (Possessive, Reflexive vs. Each Other, Indefinite Pronouns & Both/Neither/None/Each/Every, pp. 142–143).",
        vocab: [
            { en: "my/your/her + noun | mine/yours/hers (no noun)", uk: "присвійні прикметники vs. абсолютні присвійні займенники" },
            { en: "myself, herself, themselves vs. each other", uk: "зворотна дія (на себе) vs. взаємна дія (один одному)" },
            { en: "some- / any- / no- / every- + singular verb", uk: "everyone/nobody/everything узгоджуються з дієсловом в однині" },
            { en: "no- (only ONE negative in a clause)", uk: "I saw nobody (НЕ didn't see nobody)" },
            { en: "each of + plural noun | every + singular noun", uk: "each виділяє кожного окремо; every узагальнює" },
            { en: "another (+ sg.) | other (+ pl.) | the other (2nd of 2)", uk: "ще один / інші / другий із двох" },
            { en: "both/neither/either (of 2) | all/none (of 3+)", uk: "кількісні визначники для двох vs. для трьох і більше" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Grammar & Context",
                questions: [
                    {
                        q: "1. I found this mobile phone in the classroom — is it _____?",
                        options: ["your", "yours", "you", "yourself"],
                        correct: 1,
                        explanation: "Без іменника після нього вживається абсолютний присвійний займенник yours."
                    },
                    {
                        q: "2. My best friend and I always help _____ with difficult homework.",
                        options: ["ourselves", "each other", "themselves", "us"],
                        correct: 1,
                        explanation: "Взаємна дія між двома людьми передається через each other (один одному)."
                    },
                    {
                        q: "3. _____ of the students in our class had to give a three-minute presentation.",
                        options: ["Every", "Each", "All", "Both"],
                        correct: 1,
                        explanation: "Перед прийменником of (of the students) вживається Each, а не Every."
                    },
                    {
                        q: "4. Everything _____ perfectly organised for our arrival at the hotel.",
                        options: ["was", "were", "are", "have been"],
                        correct: 0,
                        explanation: "Займенник Everything завжди вимагає дієслова в однині: was."
                    },
                    {
                        q: "5. I've got two brothers: one lives in Kyiv, and _____ lives in Lviv.",
                        options: ["another", "other", "the other", "others"],
                        correct: 2,
                        explanation: "Другий із двох конкретних об'єктів позначається як the other."
                    },
                    {
                        q: "6. _____ my mum nor my dad enjoys spicy food.",
                        options: ["Either", "Neither", "Both", "None"],
                        correct: 1,
                        explanation: "Парний сполучник заперечення: neither ... nor (ні ... ні)."
                    },
                    {
                        q: "7. Last weekend I went to a football match with my friend and we enjoyed _____ enormously!",
                        options: ["us", "ourselves", "each other", "our"],
                        correct: 1,
                        explanation: "Стійкий зворотний вираз: enjoy oneself (добре провести час)."
                    },
                    {
                        q: "8. The players behaved _____ very well — they didn't argue with the referee.",
                        options: ["them", "themselves", "theirs", "each other"],
                        correct: 1,
                        explanation: "Behave oneself — поводитися чемно / належним чином."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Grammar Cloze",
                questions: [
                    {
                        q: "9. That blue backpack belongs to Anna — it's definitely _____. [SHE]",
                        options: ["her", "hers", "herself", "she"],
                        correct: 1,
                        explanation: "Самостійний присвійний займенник без іменника: hers."
                    },
                    {
                        q: "10. No one helped him fix the bicycle; he repaired it all by _____. [HE]",
                        options: ["him", "his", "himself", "he"],
                        correct: 2,
                        explanation: "All by himself — абсолютно самостійно, без сторонньої допомоги."
                    },
                    {
                        q: "11. Have you spoken to _____ about the change in the timetable? [ANY]",
                        options: ["someone", "anyone", "no one", "everyone"],
                        correct: 1,
                        explanation: "У питальному реченні зазвичай вживається anyone / anybody."
                    },
                    {
                        q: "12. _____ in the room went completely silent when the headteacher entered. [EVERY]",
                        options: ["Anyone", "Someone", "Everyone", "No one"],
                        correct: 2,
                        explanation: "Everyone / Everybody — усі присутні."
                    },
                    {
                        q: "13. We've visited London three times, so next summer we're going to _____ city.",
                        options: ["other", "another", "others", "the others"],
                        correct: 1,
                        explanation: "Перед злічуваним іменником в однині (city) у значенні «інше/ще одне» ставимо another."
                    },
                    {
                        q: "14. I have three cousins, and _____ of them lives in Ukraine — they all live abroad.",
                        options: ["neither", "none", "either", "both"],
                        correct: 1,
                        explanation: "Для трьох і більше осіб (three cousins) у запереченні використовується none (не neither)."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [HERSELF]: Nobody helped Sarah design her website; she created it alone. → Sarah created her website _____.",
                        options: ["all by herself", "by her own", "with herself", "to herself"],
                        correct: 0,
                        explanation: "Синонім до alone — (all) by herself."
                    },
                    {
                        q: "16. Rewrite using [NEITHER]: Both Tom and Alex failed to pass the driving test. → _____ passed the driving test.",
                        options: ["Neither Tom nor Alex", "Neither Tom or Alex", "None of Tom and Alex", "Neither of Tom and Alex"],
                        correct: 0,
                        explanation: "Neither Tom nor Alex — ні Том, ні Алекс."
                    },
                    {
                        q: "17. Rewrite using [NOBODY]: I didn't see anybody I knew at the conference yesterday. → I _____ I knew at the conference yesterday.",
                        options: ["saw nobody", "didn't see nobody", "saw not nobody", "haven't seen nobody"],
                        correct: 0,
                        explanation: "В англійському реченні можливе лише одне заперечення: saw nobody."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Everyone in our class were excited about the upcoming school trip.'",
                        options: ["was", "are", "have been", "be"],
                        correct: 0,
                        explanation: "Everyone узгоджується з дієсловом в однині: was."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Dan and Steven looked at themselves in surprise when they heard the news.'",
                        options: ["each other", "them", "their", "yourselves"],
                        correct: 0,
                        explanation: "Вони подивилися один на одного (взаємна дія): each other."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'Every of the guests brought some snacks and drinks to the party.'",
                        options: ["Each", "All", "Both", "Every one"],
                        correct: 0,
                        explanation: "Перед of the + noun у множині вживається Each (Each of the guests)."
                    }
                ]
            }
        ]
    },
    {
        id: 5038,
        unitNum: 11,
        unitBadge: "GRAMMAR 03 • P. 144",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Grammar 03: Prepositional Phrases",
        description: "20 questions • Max 11 pts (Dependent Verb Prepositions, Arrive In vs. At, and Time Prepositions At/In/On/During, p. 144).",
        vocab: [
            { en: "agree with / cope with / belong to / invite sb to", uk: "погоджуватися з / впоратися з / належати / запросити на" },
            { en: "apologise to sb for / ask sb for / prepare for / thank sb for", uk: "вибачитися перед... за / попросити про / готуватися до / подякувати за" },
            { en: "suffer from / hear from / choose from / consist of", uk: "страждати на / отримати звістку від / обирати з / складатися з" },
            { en: "depend on / work on / laugh at / warn sb against", uk: "залежати від / працювати над / сміятися з / застерегти від" },
            { en: "arrive in + city/country | arrive at + building/station/event", uk: "arrive in (місто/країна) vs. arrive at (конкретне місце/подія)" },
            { en: "at 5.30 / at night / at the weekend / at present", uk: "at — точний час, ніч, вихідні, теперішній момент" },
            { en: "in the morning / in March / in summer / in 2024", uk: "in — частини дня (крім night), місяці, пори року, роки" },
            { en: "on Sunday / on Friday morning / on 1st June", uk: "on — дні тижня та конкретні календарні дати" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Grammar & Context",
                questions: [
                    {
                        q: "1. I haven't heard _____ my cousin in Canada since last Christmas.",
                        options: ["of", "from", "about", "by"],
                        correct: 1,
                        explanation: "Hear from sb — отримати лист, дзвінок чи звістку від когось."
                    },
                    {
                        q: "2. The final price of the holiday will depend _____ the type of hotel you choose.",
                        options: ["from", "of", "on", "at"],
                        correct: 2,
                        explanation: "Depend on sth — залежати від чогось."
                    },
                    {
                        q: "3. Our flight arrived _____ Paris two hours late because of heavy fog.",
                        options: ["in", "at", "to", "on"],
                        correct: 0,
                        explanation: "З містами та країнами (Paris) вживаємо arrive in."
                    },
                    {
                        q: "4. Nobody is allowed to use their mobile phones _____ the performance.",
                        options: ["on", "at", "during", "in"],
                        correct: 2,
                        explanation: "During + іменник-подія (the performance) — під час вистави."
                    },
                    {
                        q: "5. My brother suffers _____ severe headaches whenever he studies too late.",
                        options: ["with", "from", "of", "by"],
                        correct: 1,
                        explanation: "Suffer from (an illness/headaches) — страждати від хвороби."
                    },
                    {
                        q: "6. We are going to visit our grandparents _____ Sunday morning.",
                        options: ["in", "at", "on", "during"],
                        correct: 2,
                        explanation: "Якщо є назва дня тижня (Sunday morning), завжди вживається прийменник on."
                    },
                    {
                        q: "7. The teacher warned the students _____ leaving their revision until the last minute.",
                        options: ["against", "for", "with", "to"],
                        correct: 0,
                        explanation: "Warn sb against doing sth — застерегти когось від чогось."
                    },
                    {
                        q: "8. We left London at 7.30 am and arrived _____ the small mountain village just after midday.",
                        options: ["at", "in", "to", "on"],
                        correct: 0,
                        explanation: "Для невеликих населених пунктів, станцій чи будівель вживається arrive at."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Grammar Cloze",
                questions: [
                    {
                        q: "9. She sent a polite letter of _____ for missing the important meeting. [APOLOGISE]",
                        options: ["apologetic", "apology", "apologising", "apologise"],
                        correct: 1,
                        explanation: "Letter of apology — лист із вибаченням."
                    },
                    {
                        q: "10. Good _____ is essential before you take a major language exam. [PREPARE]",
                        options: ["preparatory", "preparation", "prepared", "prepare"],
                        correct: 1,
                        explanation: "Preparation — підготовка."
                    },
                    {
                        q: "11. There is a wide _____ of traditional dishes on the restaurant menu. [CHOOSE]",
                        options: ["chosen", "choice", "choosing", "choose"],
                        correct: 1,
                        explanation: "A wide choice of — широкий вибір."
                    },
                    {
                        q: "12. Do you have any _____ with my proposal for the class project? [AGREE]",
                        options: ["agreeable", "agreement", "agreeing", "agreed"],
                        correct: 1,
                        explanation: "Agreement with sth — згода з чимось."
                    },
                    {
                        q: "13. The new science museum consists _____ five interactive exhibition halls.",
                        options: ["from", "of", "with", "in"],
                        correct: 1,
                        explanation: "Consist of — складатися з."
                    },
                    {
                        q: "14. I'm really busy _____ present, so could I call you back in twenty minutes?",
                        options: ["in", "at", "on", "for"],
                        correct: 1,
                        explanation: "Стійкий вираз часу: at present (зараз, у цей момент)."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [APOLOGISED]: 'I'm really sorry I arrived late for the lesson,' said Mark to the teacher. → Mark _____ late for the lesson.",
                        options: ["apologised to the teacher for arriving", "apologised the teacher for arriving", "apologised to the teacher to arrive", "apologised for the teacher arriving"],
                        correct: 0,
                        explanation: "Apologise to sb for doing sth — вибачитися перед кимось за щось."
                    },
                    {
                        q: "16. Rewrite using [BELONGS]: That red sports car is owned by my uncle. → That red sports car _____.",
                        options: ["belongs to my uncle", "belongs my uncle", "belongs for my uncle", "belongs with my uncle"],
                        correct: 0,
                        explanation: "Belong to sb — належати комусь."
                    },
                    {
                        q: "17. Rewrite using [CONSISTS]: There are twelve chapters in this history textbook. → This history textbook _____ twelve chapters.",
                        options: ["consists of", "consists from", "consists with", "consists in"],
                        correct: 0,
                        explanation: "Consist of — складатися з."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'I completely agree to you that we need more time to finish the project.'",
                        options: ["with", "at", "for", "on"],
                        correct: 0,
                        explanation: "Agree with sb — погоджуватися з людиною."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Stop laughing on your little brother — it's not very kind!'",
                        options: ["at", "to", "with", "for"],
                        correct: 0,
                        explanation: "Laugh at sb — сміятися з когось."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'School starts again in 1st September after the summer holidays.'",
                        options: ["on", "at", "by", "during"],
                        correct: 0,
                        explanation: "Перед точними датами (1st September) вживається прийменник on."
                    }
                ]
            }
        ]
    },
    {
        id: 5039,
        unitNum: 11,
        unitBadge: "GRAMMAR 04 • P. 145",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Grammar 04: Phrasal Verbs",
        description: "20 questions • Max 11 pts (Separable vs. Inseparable Phrasal Verbs, Pronoun Word Order & Core Meanings, p. 145).",
        vocab: [
            { en: "look up the word / look the word up | look it up", uk: "роздільні фразові дієслова: займенник (it/them) стоїть ПОСЕРЕДИНІ!" },
            { en: "look after / come across / take after", uk: "нероздільні дієслова: додаток завжди після прийменника" },
            { en: "put up with / fall out with / run out of / look forward to", uk: "трислівні фразові дієслова ніколи не розділяються" },
            { en: "stand in for / get over / come down with", uk: "заміняти когось / одужати / захворіти на" },
            { en: "come up with / make up / make out", uk: "придумати ідею / вигадати історію / розгледіти" },
            { en: "put off / give up / take up / go in for", uk: "відкладати / кинути звичку / почати хобі / брати участь" },
            { en: "turn up / turn down / call off", uk: "з'явитися / відхилити / скасувати" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Grammar & Context",
                questions: [
                    {
                        q: "1. I didn't know the meaning of the word, so I _____ in the dictionary.",
                        options: ["looked up it", "looked it up", "looked up", "it looked up"],
                        correct: 1,
                        explanation: "Якщо додаток до роздільного фразового дієслова — займенник (it), він обов'язково ставиться посередині: looked it up."
                    },
                    {
                        q: "2. I can't _____ Jack's constant rudeness any longer!",
                        options: ["put up with", "get away with", "catch up with", "come up with"],
                        correct: 0,
                        explanation: "Put up with sth — терпіти, миритися з чимось."
                    },
                    {
                        q: "3. Our school bus _____ down on the motorway, so we arrived late.",
                        options: ["turned", "came", "broke", "put"],
                        correct: 2,
                        explanation: "Break down — зламатися (про транспорт чи техніку)."
                    },
                    {
                        q: "4. Who do you think you take _____ more — your mother or your father?",
                        options: ["after", "over", "up", "in"],
                        correct: 0,
                        explanation: "Take after sb — бути схожим на когось із батьків чи родичів."
                    },
                    {
                        q: "5. Carl turned _____ at the party even though nobody had invited him.",
                        options: ["down", "up", "off", "out"],
                        correct: 1,
                        explanation: "Turn up — з'явитися, прийти."
                    },
                    {
                        q: "6. First, I came _____ with a bad cold and missed a week of school.",
                        options: ["over", "down", "across", "up"],
                        correct: 1,
                        explanation: "Come down with (a cold / flu) — захворіти на щось."
                    },
                    {
                        q: "7. Because I had been putting _____ my revision, I nearly ran out of time before the test!",
                        options: ["down", "up", "out", "off"],
                        correct: 3,
                        explanation: "Put off — відкладати на потім."
                    },
                    {
                        q: "8. She decided to _____ in for the national swimming competition this summer.",
                        options: ["take", "go", "stand", "give"],
                        correct: 1,
                        explanation: "Go in for (a competition / sport) — брати участь у змаганнях."
                    }
                ]
            },
            {
                title: "Part 2. Word Order & Grammar Cloze",
                questions: [
                    {
                        q: "9. Remember to put _____ before you leave the house — it's freezing outside! [IT / ON]",
                        options: ["on it", "it on", "it up", "up it"],
                        correct: 1,
                        explanation: "Займенник it ставиться між дієсловом put і часткою on: put it on."
                    },
                    {
                        q: "10. He was offered a great job in Berlin, but he turned _____. [DOWN / IT]",
                        options: ["down it", "it down", "off it", "it off"],
                        correct: 1,
                        explanation: "Turn it down — відхилити пропозицію (займенник it посередині)."
                    },
                    {
                        q: "11. We are really looking _____ on holiday next week! [GO / FORWARD]",
                        options: ["forward to go", "forward to going", "forward going", "to go forward"],
                        correct: 1,
                        explanation: "Після прийменника to у фразі look forward to вживається герундій (-ing): to going."
                    },
                    {
                        q: "12. I can't make _____ in this thick fog — is that a house ahead? [OUT / ANYTHING]",
                        options: ["anything out", "out it", "anything up", "up anything"],
                        correct: 0,
                        explanation: "Make anything out — розгледіти, розібрати щось."
                    },
                    {
                        q: "13. When Mrs Turner was in hospital, Mrs Brown stood _____ for her all week.",
                        options: ["up", "in", "out", "by"],
                        correct: 1,
                        explanation: "Stand in for sb — тимчасово заміняти когось на роботі."
                    },
                    {
                        q: "14. I came _____ some old family photographs while I was tidying the attic.",
                        options: ["over", "across", "up", "into"],
                        correct: 1,
                        explanation: "Come across sth — випадково натрапити на щось."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [PUT]: Never delay doing your homework until the last minute! → Never _____ until the last minute!",
                        options: ["put off your homework", "put out your homework", "put down your homework", "put up your homework"],
                        correct: 0,
                        explanation: "Put off — відкладати виконання справи."
                    },
                    {
                        q: "16. Rewrite using [FELL]: My brother and I had an argument and stopped speaking last week. → I _____ my brother last week.",
                        options: ["fell out with", "fell down with", "fell off with", "fell over with"],
                        correct: 0,
                        explanation: "Fall out with sb — посваритися з кимось."
                    },
                    {
                        q: "17. Rewrite using [GAVE]: He stopped eating fast food when he started training. → He _____ when he started training.",
                        options: ["gave up fast food", "gave out fast food", "gave off fast food", "gave in fast food"],
                        correct: 0,
                        explanation: "Give up sth — кинути звичку, відмовитися від чогось."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'If you don't know this phrasal verb, look up it in a good dictionary.'",
                        options: ["look it up", "look up them", "it look up", "looking up it"],
                        correct: 0,
                        explanation: "Займенник it обов'язково стоїть перед часткою up: look it up."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'We've run out from sugar, so I can't bake a cake this afternoon.'",
                        options: ["of", "with", "off", "by"],
                        correct: 0,
                        explanation: "Трислівне дієслово: run out of sth (вичерпати запас чогось)."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'I can't put up at that loud noise coming from the street any longer!'",
                        options: ["with", "to", "for", "on"],
                        correct: 0,
                        explanation: "Правильна комбінація часток: put up with sth."
                    }
                ]
            }
        ]
    },
    {
        id: 5040,
        unitNum: 11,
        unitBadge: "GRAMMAR 05 • PP. 146–147",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Grammar 05: Modal Verbs",
        description: "20 questions • Max 11 pts (Obligation, Prohibition, Didn't Need to vs. Needn't Have V3, Past Deduction & Advice, pp. 146–147).",
        vocab: [
            { en: "must + V1 (present) | had to + V1 (past)", uk: "у минулому часі замість must вживається had to" },
            { en: "mustn't (заборонено) ≠ don't have to / needn't (не обов'язково)", uk: "сувора заборона проти відсутності необхідності" },
            { en: "didn't need to + V1 vs. needn't have + V3", uk: "не було потреби (і не робив) vs. зробив даремно" },
            { en: "must + V1 / must have + V3 (99% certainty)", uk: "логічна впевненість у теперішньому або минулому" },
            { en: "can't + V1 / can't have + V3 (99% impossibility)", uk: "упевненість, що це неможливо (не mustn't!)" },
            { en: "may / might / could + V1 or have + V3 (50%)", uk: "припущення, ймовірність дії" },
            { en: "had better (not) + V1 | should / ought to have + V3", uk: "попередження на майбутнє | критика минулої дії" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Grammar & Context",
                questions: [
                    {
                        q: "1. That _____ be the new exchange student — he isn't arriving until next Monday!",
                        options: ["mustn't", "can't", "needn't", "shouldn't"],
                        correct: 1,
                        explanation: "Для вираження логічної неможливості вживається can't (не mustn't)."
                    },
                    {
                        q: "2. You _____ use your mobile phone during the final examination; it's strictly forbidden.",
                        options: ["mustn't", "don't have to", "needn't", "couldn't"],
                        correct: 0,
                        explanation: "Сувора заборона передається модальним дієсловом mustn't."
                    },
                    {
                        q: "3. I _____ wear a uniform at my previous school, so I wore my own clothes every day.",
                        options: ["mustn't", "didn't have to", "shouldn't", "needn't have"],
                        correct: 1,
                        explanation: "Відсутність обов'язку в минулому: didn't have to + V1."
                    },
                    {
                        q: "4. You _____ bought so much bread — we already had three loaves in the kitchen!",
                        options: ["didn't need to", "needn't have", "mustn't have", "couldn't have"],
                        correct: 1,
                        explanation: "Дія вже відбулася, хоча була марною: needn't have + V3 (needn't have bought)."
                    },
                    {
                        q: "5. Look at all those dark clouds! It _____ rain heavily very soon.",
                        options: ["might", "can", "ought", "mustn't"],
                        correct: 0,
                        explanation: "Для припущення про конкретну майбутню подію вживається may / might / could."
                    },
                    {
                        q: "6. You'd _____ hurry up, or we'll miss the beginning of the concert.",
                        options: ["rather", "better", "ought", "should"],
                        correct: 1,
                        explanation: "Конструкція настійної поради: had better ('d better) + V1."
                    },
                    {
                        q: "7. _____ I help you carry those heavy suitcases up the stairs?",
                        options: ["Will", "Shall", "Would", "Must"],
                        correct: 1,
                        explanation: "У питальних реченнях-пропозиціях з займенниками I / we вживається Shall."
                    },
                    {
                        q: "8. Sorry I didn't write earlier — I _____ have replied last week, but I was busy with my essay.",
                        options: ["must", "should", "can't", "needn't"],
                        correct: 1,
                        explanation: "Should have + V3 виражає докір / жаль, що не зробив правильну річ у минулому."
                    }
                ]
            },
            {
                title: "Part 2. Grammatical Form Formation & Cloze",
                questions: [
                    {
                        q: "9. We _____ all our notes before the exam yesterday. [HAVE / REVISE]",
                        options: ["must revise", "had to revise", "must have revised", "have to revise"],
                        correct: 1,
                        explanation: "У минулому часі (yesterday) необхідність передається через had to + V1."
                    },
                    {
                        q: "10. You _____ that expensive jacket — I could have lent you mine! [NEED / BUY]",
                        options: ["didn't need to buy", "needn't have bought", "mustn't have bought", "couldn't buy"],
                        correct: 1,
                        explanation: "Куртка вже куплена даремно → needn't have + V3."
                    },
                    {
                        q: "11. You _____ to your parents like that — it was very rude! [SHOULD / SPEAK]",
                        options: ["shouldn't speak", "shouldn't have spoken", "mustn't have spoken", "needn't have spoken"],
                        correct: 1,
                        explanation: "Критика минулого вчинку: shouldn't have + V3."
                    },
                    {
                        q: "12. They _____ at the party, though I didn't see them in the crowd. [MIGHT / BE]",
                        options: ["might be", "might have been", "must be", "can't have been"],
                        correct: 1,
                        explanation: "Припущення про подію в минулому (50%): might have + V3."
                    },
                    {
                        q: "13. They _____ be at home because all the lights are off and their car isn't in the driveway.",
                        options: ["mustn't", "can't", "needn't", "shouldn't"],
                        correct: 1,
                        explanation: "Логічний висновок про неможливість у теперішньому: can't be."
                    },
                    {
                        q: "14. They are all wearing thick winter coats, scarves, and gloves, so it _____ be freezing outside.",
                        options: ["can", "must", "need", "ought"],
                        correct: 1,
                        explanation: "Логічна впевненість (99%) на основі доказів: must be."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [HAVE]: It isn't necessary for you to bring anything to the barbecue. → You _____ anything to the barbecue.",
                        options: ["don't have to bring", "mustn't bring", "haven't to bring", "didn't have to bring"],
                        correct: 0,
                        explanation: "Відсутність необхідності в теперішньому часі: don't have to bring."
                    },
                    {
                        q: "16. Rewrite using [HAVE]: I'm sure he has already arrived at the airport by now. → He _____ at the airport by now.",
                        options: ["must have arrived", "can't have arrived", "should have arrived", "had to arrive"],
                        correct: 0,
                        explanation: "Впевнене припущення про завершену дію (I'm sure): must have arrived."
                    },
                    {
                        q: "17. Rewrite using [NEEDN'T]: We bought extra food, although it turned out to be completely unnecessary. → We _____ extra food.",
                        options: ["needn't have bought", "didn't need to buy", "needn't buy", "mustn't have bought"],
                        correct: 0,
                        explanation: "Дію виконали даремно → needn't have bought."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'It mustn't be John at the door — he's currently on holiday in Spain!'",
                        options: ["can't", "needn't", "shouldn't", "won't"],
                        correct: 0,
                        explanation: "Заперечна дедукція виражається через can't, а не mustn't."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'You'd better to call your mum right now to tell her you'll be late.'",
                        options: ["call", "calling", "called", "have called"],
                        correct: 0,
                        explanation: "Після had better ('d better) вживається інфінітив без частки to."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'I didn't need to rush, so I hurried to the station for nothing!'",
                        options: ["needn't have rushed", "mustn't have rushed", "couldn't have rushed", "shouldn't rush"],
                        correct: 0,
                        explanation: "Оскільки людина все ж поспішала даремно ('for nothing'), потрібно needn't have rushed."
                    }
                ]
            }
        ]
    },
  // ================= GRAMMAR MODULES 06–11 & MOCK EXAM (PP. 148–157) =================
    {
        id: 5041,
        unitNum: 11,
        unitBadge: "GRAMMAR 06 • PP. 148–149",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Grammar 06: Relative & Adverbial Clauses",
        description: "20 questions • Max 11 pts (Defining vs. Non-Defining Clauses, Relative Pronouns & Clauses of Reason, Result, Purpose, Concession & Time, pp. 148–149).",
        vocab: [
            { en: "Defining (NO commas) vs. Non-Defining (WITH commas)", uk: "уточнювальні (без ком) vs. описові (з комами)" },
            { en: ", who / , which / , whose (NO 'that' after commas!)", uk: "після коми займенник 'that' та пропуск займенника заборонені" },
            { en: "whose + noun | where (place) | when (time)", uk: "чий (приналежність) | де (місце) | коли (час)" },
            { en: "so that + clause | in order to / so as (not) to + V1", uk: "підрядні речення мети (щоб)" },
            { en: "although / even though / whereas + clause", uk: "сполучники протиставлення + підмет і присудок" },
            { en: "in spite of / despite + noun / -ing", uk: "прийменники поступки + іменник або герундій (не речення!)" },
            { en: "when / as soon as / until + Present Simple (for future)", uk: "у підрядних часу для майбутнього вживаємо Present Simple" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Grammar & Context",
                questions: [
                    {
                        q: "1. The woman _____ dog barked at us in the park apologised immediately.",
                        options: ["who", "whose", "which", "whom"],
                        correct: 1,
                        explanation: "Для вираження приналежності перед іменником (dog) вживається whose."
                    },
                    {
                        q: "2. My new laptop, _____ cost me a fortune, keeps freezing every ten minutes!",
                        options: ["that", "which", "what", "where"],
                        correct: 1,
                        explanation: "У Non-Defining реченні (після коми) для предметів дозволено лише which (that заборонено)."
                    },
                    {
                        q: "3. I set my alarm for 6 am _____ I wouldn't miss the early train to London.",
                        options: ["so that", "in order to", "because", "despite"],
                        correct: 0,
                        explanation: "Перед повним підрядним реченням мети (I wouldn't miss) вживаємо so that."
                    },
                    {
                        q: "4. _____ her lack of formal experience, Elena was offered the management position.",
                        options: ["Although", "In spite of", "However", "Whereas"],
                        correct: 1,
                        explanation: "Перед іменниковою фразою (her lack of experience) вживаємо прийменник In spite of."
                    },
                    {
                        q: "5. 1969 was the historic year _____ the first astronauts walked on the Moon.",
                        options: ["which", "where", "when", "whose"],
                        correct: 2,
                        explanation: "Для позначення часу (the historic year) вживається відносний прислівник when."
                    },
                    {
                        q: "6. The English often eat a cooked breakfast, _____ the French prefer a light croissant.",
                        options: ["whereas", "despite", "so", "in order to"],
                        correct: 0,
                        explanation: "Для прямого зіставлення двох фактів вживається сполучник whereas (тоді як)."
                    },
                    {
                        q: "7. Could you please call me _____ you arrive at the station tomorrow?",
                        options: ["while", "until", "as soon as", "during"],
                        correct: 2,
                        explanation: "As soon as (як тільки) + Present Simple для позначення майбутньої дії."
                    },
                    {
                        q: "8. The stall owner, _____ has probably been working since dawn, looks cheerful.",
                        options: ["that", "who", "which", "whose"],
                        correct: 1,
                        explanation: "У Non-Defining реченні (з комами) для людей вживається тільки who."
                    }
                ]
            },
            {
                title: "Part 2. Word Formation & Grammar Cloze",
                questions: [
                    {
                        q: "9. _____ the heavy rain, the outdoor festival went ahead as planned. [SPITE]",
                        options: ["Despite of", "In spite of", "Although", "In spite"],
                        correct: 1,
                        explanation: "Стійкий прийменник поступки: In spite of + іменник."
                    },
                    {
                        q: "10. She whispered quietly _____ wake the sleeping baby. [SO]",
                        options: ["so as to not", "so as not to", "so that not", "in order to not"],
                        correct: 1,
                        explanation: "Заперечна форма інфінітива мети: so as not to + V1."
                    },
                    {
                        q: "11. _____ he studied very hard, he didn't pass the driving test. [THOUGH]",
                        options: ["Despite", "Even though", "In spite of", "Whereas"],
                        correct: 1,
                        explanation: "Перед підметом і присудком (he studied) вживаємо Even though / Although."
                    },
                    {
                        q: "12. _____ buying the new trainers, I put them on straight away and walked out of the shop.",
                        options: ["While", "After", "Until", "Whereas"],
                        correct: 1,
                        explanation: "After + V-ing позначає дію, що відбулася перед головною дією."
                    },
                    {
                        q: "13. I wanted to go to the rock concert on Friday; _____, all the tickets had already sold out.",
                        options: ["although", "however", "despite", "whereas"],
                        correct: 1,
                        explanation: "Вставне слово контрасту між двома частинами речення, виділене комою: however."
                    },
                    {
                        q: "14. Thomas Edison, _____ inventions changed the modern world, was largely self-educated.",
                        options: ["who", "whose", "which", "whom"],
                        correct: 1,
                        explanation: "Whose + іменник (inventions) — чиї винаходи."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [SPITE]: Although the weather was terrible, we decided to go hiking. → We decided to go hiking _____ terrible weather.",
                        options: ["in spite of the", "in spite the", "despite of the", "in spite of a"],
                        correct: 0,
                        explanation: "Although + речення → in spite of + the + іменник."
                    },
                    {
                        q: "16. Rewrite using [ORDER]: I left home early because I wanted to avoid the rush-hour traffic. → I left home early _____ the rush-hour traffic.",
                        options: ["in order to avoid", "in order avoiding", "for order to avoid", "in order that avoid"],
                        correct: 0,
                        explanation: "Конструкція мети: in order to + V1."
                    },
                    {
                        q: "17. Rewrite using [WHOSE]: That is the boy; his father is a famous orchestra conductor. → That is the boy _____ a famous orchestra conductor.",
                        options: ["whose father is", "who his father is", "which father is", "whom father is"],
                        correct: 0,
                        explanation: "Замінюємо his на відносний займенник whose: whose father is."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'My new printer, that cost me quite a lot of money, keeps breaking down.'",
                        options: ["which", "what", "who", "whose"],
                        correct: 0,
                        explanation: "Після коми у Non-Defining реченні вживаємо which замість that."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'Despite it was a difficult language, she decided to learn Mandarin Chinese.'",
                        options: ["Although", "In spite of", "However", "Because of"],
                        correct: 0,
                        explanation: "Після Despite не може йти підмет і присудок (it was) — потрібен сполучник Although."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'I'll send you the photos as soon as I will get back home tonight.'",
                        options: ["get", "got", "am getting", "would get"],
                        correct: 0,
                        explanation: "Після сполучників часу (as soon as) майбутній час замінюється на Present Simple (get)."
                    }
                ]
            }
        ]
    },
    {
        id: 5042,
        unitNum: 11,
        unitBadge: "GRAMMAR 07 • PP. 150–151",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Grammar 07: Reported Speech",
        description: "20 questions • Max 11 pts (Backshift of Tenses, Say vs. Tell, Time/Place Shifts, Reported Questions & Commands, pp. 150–151).",
        vocab: [
            { en: "Pres. Simple → Past Simple | Pres. Perf. → Past Perf.", uk: "узгодження часів на крок назад у минуле" },
            { en: "Past Simple → Past Perfect (had + V3)", uk: "минулий час переходить у передминулий" },
            { en: "will → would | can → could | may → might | must → had to", uk: "зміна модальних дієслів у непрямій мові" },
            { en: "say (that) + clause | tell + OBJECT (me/him) + clause", uk: "після tell обов'язково вказуємо адресата (без 'to')" },
            { en: "now → then | yesterday → the day before | tomorrow → the next day", uk: "зміна обставин часу та місця (here → there)" },
            { en: "asked (sb) + if/whether/wh-word + SUBJECT + VERB", uk: "прямий порядок слів у непрямих питаннях (без do/does/did)" },
            { en: "told / asked + OBJECT + (not) to + V1", uk: "накази та прохання передаються через інфінітив з to" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Grammar & Context",
                questions: [
                    {
                        q: "1. Dave _____ Debbie that he would meet her for lunch in the school cafeteria.",
                        options: ["said", "told", "asked", "spoke"],
                        correct: 1,
                        explanation: "Перед прямим додатком-адресатом (Debbie) вживається дієслово told."
                    },
                    {
                        q: "2. The police officer told the witnesses _____ the building until he returned.",
                        options: ["don't leave", "not leave", "not to leave", "to not leaving"],
                        correct: 2,
                        explanation: "Заперечний наказ у непрямій мові: told + object + not to + V1."
                    },
                    {
                        q: "3. She asked me where _____ that warm woollen scarf the week before.",
                        options: ["I had bought", "had I bought", "did I buy", "I have bought"],
                        correct: 0,
                        explanation: "У непрямому питанні зберігається прямий порядок слів (підмет I перед присудком had bought)."
                    },
                    {
                        q: "4. Mark said that he _____ going to vote in the student council elections the following month.",
                        options: ["isn't", "wasn't", "hadn't", "wouldn't"],
                        correct: 1,
                        explanation: "Узгодження часів: am/is going to → was going to."
                    },
                    {
                        q: "5. Jenny told Kim that she _____ go to the dentist's that afternoon.",
                        options: ["must", "has to", "had to", "will have to"],
                        correct: 2,
                        explanation: "У непрямій мові must / have to змінюється на had to."
                    },
                    {
                        q: "6. The interviewer asked the footballer _____ he enjoyed playing in the USA.",
                        options: ["whether", "that", "what", "which"],
                        correct: 0,
                        explanation: "Загальне питання (Yes/No) приєднується за допомогою if або whether."
                    },
                    {
                        q: "7. Cathy explained that she _____ when Jane had phoned her the previous evening.",
                        options: ["wasn't working", "hadn't been working", "didn't work", "isn't working"],
                        correct: 1,
                        explanation: "Past Continuous переходить у Past Perfect Continuous: hadn't been working."
                    },
                    {
                        q: "8. He said he would finish the online research for our project _____.",
                        options: ["tonight", "that night", "last night", "tomorrow"],
                        correct: 1,
                        explanation: "При переведенні в непряму мову tonight змінюється на that night."
                    }
                ]
            },
            {
                title: "Part 2. Grammatical Form Formation & Cloze",
                questions: [
                    {
                        q: "9. 'I don't really enjoy visiting modern art exhibitions,' Sarah said. → Sarah said she _____ modern art exhibitions. [LIKE]",
                        options: ["doesn't really like", "didn't really like", "hadn't really liked", "wouldn't really like"],
                        correct: 1,
                        explanation: "Present Simple (don't like) зсувається в Past Simple (didn't like)."
                    },
                    {
                        q: "10. 'We've been thinking about improving the centre,' he said. → He said they _____ about improving the centre. [THINK]",
                        options: ["were thinking", "had been thinking", "have been thinking", "thought"],
                        correct: 1,
                        explanation: "Present Perfect Continuous переходить у Past Perfect Continuous: had been thinking."
                    },
                    {
                        q: "11. 'Will you wait for me outside the library?' Tom asked me. → Tom asked me if I _____ for him outside the library. [WAIT]",
                        options: ["will wait", "would wait", "waited", "had waited"],
                        correct: 1,
                        explanation: "У непрямому питанні will змінюється на would."
                    },
                    {
                        q: "12. 'Where did you leave your keys?' Mum asked me. → Mum asked me where I _____ my keys. [LEAVE]",
                        options: ["left", "had left", "have left", "did leave"],
                        correct: 1,
                        explanation: "Past Simple (did leave) зсувається в Past Perfect (had left), без інверсії."
                    },
                    {
                        q: "13. Alison said she had visited Frank in hospital the _____ afternoon.",
                        options: ["yesterday", "previous", "before", "last"],
                        correct: 1,
                        explanation: "Yesterday afternoon → the previous afternoon / the afternoon before."
                    },
                    {
                        q: "14. The suspect strongly denied _____ anywhere near the museum on the night of the robbery.",
                        options: ["to be", "being", "be", "that he is"],
                        correct: 1,
                        explanation: "Дієслово повідомлення deny вимагає після себе герундія (-ing): denied being."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [THE]: 'I'm going to buy a new plasma TV tomorrow,' said David. → David said he was going to buy a new TV _____.",
                        options: ["the next day", "the day before", "the previous day", "the day after tomorrow"],
                        correct: 0,
                        explanation: "Tomorrow у непрямій мові змінюється на the next day / the following day."
                    },
                    {
                        q: "16. Rewrite using [WHETHER]: 'Have you booked our concert tickets yet?' Laura asked me. → Laura asked me _____ our concert tickets yet.",
                        options: ["whether I had booked", "whether had I booked", "whether I have booked", "whether did I book"],
                        correct: 0,
                        explanation: "Загальне питання + Present Perfect → whether + підмет + Past Perfect."
                    },
                    {
                        q: "17. Rewrite using [ASKED]: 'Please help me carry these boxes,' Mrs Smith said to us. → Mrs Smith _____ carry those boxes.",
                        options: ["asked us to", "asked to us", "asked us for", "asked that we"],
                        correct: 0,
                        explanation: "Ввічливе прохання: asked + object + to + V1."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'He told to me that he had really enjoyed the theatre performance.'",
                        options: ["told me", "said me", "told for me", "spoke me"],
                        correct: 0,
                        explanation: "Після дієслова tell прийменник to не вживається (told me або said to me)."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'She asked me where was I going after the last lesson on Friday.'",
                        options: ["I was going", "did I go", "was going I", "am I going"],
                        correct: 0,
                        explanation: "У непрямому питанні заборонена інверсія: правильно — where I was going."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'They said they had arrived in London two days ago.'",
                        options: ["before", "since", "later", "previous"],
                        correct: 0,
                        explanation: "У непрямій мові ago змінюється на before (two days before)."
                    }
                ]
            }
        ]
    },
    {
        id: 5043,
        unitNum: 11,
        unitBadge: "GRAMMAR 08 • PP. 152–153",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Grammar 08: Conditional Sentences",
        description: "20 questions • Max 11 pts (Zero, 1st, 2nd, 3rd & Mixed Conditionals, Unless, Provided That & As Long As, pp. 152–153).",
        vocab: [
            { en: "Zero: If + Present Simple, Present Simple", uk: "загальні факти та регулярні закономірності" },
            { en: "1st: If / Unless / As long as + Pres. Simple, will + V1", uk: "реальна умова в майбутньому (без will після if/unless!)" },
            { en: "2nd: If + Past Simple (were), would / could + V1", uk: "нереальна умова в теперішньому або майбутньому" },
            { en: "3rd: If + Past Perfect (had + V3), would have + V3", uk: "нереальна умова та жаль у минулому" },
            { en: "Mixed A (Past → Now): If + had V3, would + V1", uk: "дія в минулому вплинула на теперішній результат" },
            { en: "Mixed B (General → Past): If + Past Simple, would have + V3", uk: "постійна риса вплинула на подію в минулому" },
            { en: "unless = if ... not", uk: "якщо не (після unless вживаємо стверджувальне дієслово)" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Grammar & Context",
                questions: [
                    {
                        q: "1. I'll definitely go to university in September _____ I fail all my final exams.",
                        options: ["unless", "provided that", "as long as", "in case"],
                        correct: 0,
                        explanation: "Unless означає «якщо не» (if I don't fail)."
                    },
                    {
                        q: "2. If I _____ you, I would consult a specialist doctor about those headaches immediately.",
                        options: ["am", "were", "had been", "would be"],
                        correct: 1,
                        explanation: "У 2nd Conditional для поради вживається стійка форма If I were you."
                    },
                    {
                        q: "3. We wouldn't be completely lost right now if you _____ the route online before we left!",
                        options: ["checked", "would check", "had checked", "have checked"],
                        correct: 2,
                        explanation: "Mixed Conditional (Past → Present): умова в минулому потребує Past Perfect (had checked)."
                    },
                    {
                        q: "4. Jasper _____ the regional tennis tournament last month if Gary hadn't entered it.",
                        options: ["would win", "won", "would have won", "had won"],
                        correct: 2,
                        explanation: "3rd Conditional (минулий результат): would have + V3 (would have won)."
                    },
                    {
                        q: "5. If he _____ a more experienced driver, he wouldn't have crashed into the wall yesterday.",
                        options: ["were", "had been", "would be", "is"],
                        correct: 0,
                        explanation: "Mixed Conditional (General trait → Past): постійна якість передається через Past Simple (were)."
                    },
                    {
                        q: "6. I usually feel much more energetic if I _____ jogging early in the morning.",
                        options: ["will go", "go", "went", "had gone"],
                        correct: 1,
                        explanation: "Zero Conditional (регулярна звичка): Present Simple в обох частинах."
                    },
                    {
                        q: "7. I'll lend you my biology notes _____ you promise to give them back before Friday.",
                        options: ["unless", "as long as", "in case", "even though"],
                        correct: 1,
                        explanation: "As long as = за умови, що (1st Conditional)."
                    },
                    {
                        q: "8. If more students _____ for yesterday's career talk, we wouldn't have had to cancel it.",
                        options: ["signed up", "had signed up", "would sign up", "sign up"],
                        correct: 1,
                        explanation: "3rd Conditional (умова в минулому): had signed up."
                    }
                ]
            },
            {
                title: "Part 2. Grammatical Structure & Verb Formation",
                questions: [
                    {
                        q: "9. My little brother wouldn't behave so badly if our parents _____ here now. [BE]",
                        options: ["are", "were", "had been", "would be"],
                        correct: 1,
                        explanation: "2nd Conditional (нереальна ситуація зараз): were."
                    },
                    {
                        q: "10. I wouldn't have this terrible sore throat today if I _____ cold water yesterday. [NOT / DRINK]",
                        options: ["didn't drink", "hadn't drunk", "wouldn't drink", "haven't drunk"],
                        correct: 1,
                        explanation: "Mixed Conditional (вчорашня дія → сьогоднішній стан): hadn't drunk."
                    },
                    {
                        q: "11. She _____ the job last year if she'd known how early she had to get up. [NOT / TAKE]",
                        options: ["wouldn't take", "wouldn't have taken", "didn't take", "hadn't taken"],
                        correct: 1,
                        explanation: "3rd Conditional: wouldn't have taken."
                    },
                    {
                        q: "12. If I _____ not allergic to seafood, I would have ordered the grilled salmon yesterday.",
                        options: ["am", "were", "had been", "would be"],
                        correct: 1,
                        explanation: "Постійна алергія (теперішній факт) вплинула на вчорашній вибір → Mixed Type B (were)."
                    },
                    {
                        q: "13. We'll come to the picnic provided _____ I finish all my history revision first.",
                        options: ["if", "that", "unless", "so"],
                        correct: 1,
                        explanation: "Стійкий умовний сполучник: provided that (за умови, що)."
                    },
                    {
                        q: "14. If I had passed my driving test last week, I would _____ driving to college today!",
                        options: ["have", "be", "had", "been"],
                        correct: 1,
                        explanation: "Mixed Conditional (Past → Now Continuous): would be driving."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [KNOWN]: I didn't watch the documentary because I didn't know it was on TV. → If I _____ on TV, I would have watched it.",
                        options: ["had known the documentary was", "knew the documentary was", "have known the documentary was", "would know the documentary was"],
                        correct: 0,
                        explanation: "3rd Conditional: If + Past Perfect (had known)."
                    },
                    {
                        q: "16. Rewrite using [UNLESS]: Jack must improve his behaviour at school, or they will expel him. → They will expel Jack _____ his behaviour at school.",
                        options: ["unless he improves", "unless he doesn't improve", "unless he will improve", "unless he improved"],
                        correct: 0,
                        explanation: "Unless уже містить заперечення, тому дієслово стоїть у стверджувальному Present Simple (improves)."
                    },
                    {
                        q: "17. Rewrite using [BE]: You didn't take aspirin two days ago, so you are ill in bed now. → If you had taken aspirin two days ago, you _____ in bed now.",
                        options: ["wouldn't be ill", "wouldn't have been ill", "won't be ill", "weren't ill"],
                        correct: 0,
                        explanation: "Mixed Conditional (результат зараз): wouldn't be ill."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'If I will have enough free time next weekend, I'll help you paint your room.'",
                        options: ["have", "had", "am having", "would have"],
                        correct: 0,
                        explanation: "У підрядному реченні умови (після if) вживаємо Present Simple (have), а не will."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'We wouldn't miss the flight yesterday if we had left for the airport earlier.'",
                        options: ["wouldn't have missed", "didn't miss", "hadn't missed", "won't miss"],
                        correct: 0,
                        explanation: "3rd Conditional (дія стосується yesterday): wouldn't have missed."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'Unless you don't hurry up, the museum will be closed by the time we arrive.'",
                        options: ["hurry", "will hurry", "hurried", "are hurried"],
                        correct: 0,
                        explanation: "Подвійне заперечення після unless є помилкою; правильно — Unless you hurry up."
                    }
                ]
            }
        ]
    },
    {
        id: 5044,
        unitNum: 11,
        unitBadge: "GRAMMAR 09 • PP. 154–155",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Grammar 09: Passive & Causative",
        description: "20 questions • Max 11 pts (Passive Voice Across All Tenses, Modals in Passive, By vs. With & Causative 'Have Something Done', pp. 154–155).",
        vocab: [
            { en: "am/is/are + V3 | am/is/are + being + V3", uk: "Present Simple Passive vs. Present Continuous Passive (з being!)" },
            { en: "was/were + V3 | was/were + being + V3", uk: "Past Simple Passive vs. Past Continuous Passive" },
            { en: "have/has + been + V3 | had + been + V3", uk: "Present Perfect Passive та Past Perfect Passive" },
            { en: "will + be + V3 | modal (must/can/should) + be + V3", uk: "майбутній час та модальні дієслова в пасиві" },
            { en: "by + agent (person/force) | with + instrument/material", uk: "виконавець дії (by) vs. знаряддя/інструмент (with)" },
            { en: "have / get + OBJECT + V3 (Causative)", uk: "послугу виконує фахівець для нас (не ми самі!)" },
            { en: "I'm having my car repaired / I had my hair cut", uk: "дієслово have змінюється за часами, V3 стоїть після об'єкта" }
        ],
        sections: [
            {
                title: "Part 1. Multiple Choice Grammar & Context",
                questions: [
                    {
                        q: "1. Please use the side entrance because the main hall _____ at the moment.",
                        options: ["is redecorated", "is being redecorated", "has redecorated", "was redecorating"],
                        correct: 1,
                        explanation: "Дія відбувається прямо зараз (at the moment) у пасиві → Present Continuous Passive: is being redecorated."
                    },
                    {
                        q: "2. Two teenagers _____ by the police yesterday for vandalising the bus stop.",
                        options: ["were arrested", "arrested", "have been arrested", "were arresting"],
                        correct: 0,
                        explanation: "Завершена дія в минулому (yesterday) у пасиві: were arrested."
                    },
                    {
                        q: "3. All mobile phones _____ switched off before students enter the examination room.",
                        options: ["must be", "must", "must been", "must being"],
                        correct: 0,
                        explanation: "Модальне дієслово в пасиві: must + be + V3."
                    },
                    {
                        q: "4. My mum is going to _____ new curtains made by a local tailor next week.",
                        options: ["make", "have", "be", "do"],
                        correct: 1,
                        explanation: "Каузативна конструкція (замовити пошиття у кравця): have + object + V3."
                    },
                    {
                        q: "5. By the end of this week, all the final exam papers _____ by the examiners.",
                        options: ["will mark", "will be marking", "will have been marked", "have been marked"],
                        correct: 2,
                        explanation: "Future Perfect Passive (результат до певного моменту в майбутньому): will have been marked."
                    },
                    {
                        q: "6. Every month I have my hair _____ at the hairdresser's in the town centre.",
                        options: ["style", "styled", "styling", "to style"],
                        correct: 1,
                        explanation: "У конструкції have something done після додатка (my hair) завжди ставимо V3: styled."
                    },
                    {
                        q: "7. Who was this famous adventure novel written _____?",
                        options: ["with", "from", "by", "of"],
                        correct: 2,
                        explanation: "Автор / виконавець дії вводиться прийменником by."
                    },
                    {
                        q: "8. Yesterday, the railway tracks _____ throughout the night so that normal services could resume today.",
                        options: ["were repairing", "repaired", "were being repaired", "are repaired"],
                        correct: 2,
                        explanation: "Тривала пасивна дія в минулому (throughout the night): Past Continuous Passive (were being repaired)."
                    }
                ]
            },
            {
                title: "Part 2. Grammatical Structure & Verb Formation",
                questions: [
                    {
                        q: "9. This award-winning film _____ by an Italian director in 2005. [DIRECT]",
                        options: ["directed", "was directed", "has been directed", "was directing"],
                        correct: 1,
                        explanation: "Past Simple Passive (in 2005): was directed."
                    },
                    {
                        q: "10. I _____ by a dentist last week, and everything was fine. [HAVE / MY TEETH / CHECK]",
                        options: ["checked my teeth", "had my teeth checked", "had checked my teeth", "was checked my teeth"],
                        correct: 1,
                        explanation: "Послуга у фахівця в минулому: had my teeth checked."
                    },
                    {
                        q: "11. My brother needs _____ soon because the screen is cracked. [HAVE / HIS LAPTOP / REPAIR]",
                        options: ["to repair his laptop", "to have his laptop repaired", "having repaired his laptop", "to have repaired his laptop"],
                        correct: 1,
                        explanation: "Need + to have + object + V3: to have his laptop repaired."
                    },
                    {
                        q: "12. The politician _____ when she suddenly felt unwell. [INTERVIEW]",
                        options: ["interviewed", "was being interviewed", "was interviewing", "had interviewed"],
                        correct: 1,
                        explanation: "Тривала дія в пасиві, перервана іншою подією: was being interviewed."
                    },
                    {
                        q: "13. Have you ever _____ your eyes tested by an optician?",
                        options: ["have", "had", "been", "got to"],
                        correct: 1,
                        explanation: "Present Perfect у каузативній формі: Have you ever had your eyes tested?"
                    },
                    {
                        q: "14. The stolen painting has finally _____ discovered in an abandoned warehouse.",
                        options: ["be", "been", "being", "was"],
                        correct: 1,
                        explanation: "Present Perfect Passive: has + been + V3."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction",
                questions: [
                    {
                        q: "15. Rewrite using [HAVING]: A local garage is repairing my father's car at the moment. → My father _____ at a local garage at the moment.",
                        options: ["is having his car repaired", "is having repaired his car", "has his car repairing", "is being repaired his car"],
                        correct: 0,
                        explanation: "Present Continuous Causative: is having his car repaired."
                    },
                    {
                        q: "16. Rewrite using [ALLOWED]: They don't allow anyone to eat food inside the computer lab. → Nobody _____ food inside the computer lab.",
                        options: ["is allowed to eat", "is allowed eating", "allows to eat", "is allowing to eat"],
                        correct: 0,
                        explanation: "Пасивна конструкція: Nobody is allowed to eat."
                    },
                    {
                        q: "17. Rewrite using [HAD]: A professional photographer took our family portrait last weekend. → We _____ by a professional photographer last weekend.",
                        options: ["had our family portrait taken", "had taken our family portrait", "were taken our family portrait", "got our family portrait took"],
                        correct: 0,
                        explanation: "Past Simple Causative: had our family portrait taken."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'The new bridge is building across the river at the moment.'",
                        options: ["is being built", "is built", "has built", "was building"],
                        correct: 0,
                        explanation: "Міст будується кимось зараз → Present Continuous Passive: is being built."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'I had cut my hair at the new salon near the central square yesterday.'",
                        options: ["had my hair cut", "cut my hair had", "was cut my hair", "had cutting my hair"],
                        correct: 0,
                        explanation: "Правильний порядок слів у Causative: had + об'єкт (my hair) + V3 (cut)."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'The letter was written by a red pen on expensive paper.'",
                        options: ["with", "from", "of", "at"],
                        correct: 0,
                        explanation: "Знаряддя або інструмент, яким виконано дію (a red pen), вводиться прийменником with."
                    }
                ]
            }
        ]
    },
    {
        id: 5045,
        unitNum: 11,
        unitBadge: "GRAMMAR 10–11 • MOCK EXAM",
        isStandard20: true,
        maxGrade: 11,
        title: "Get 200(2) — Grammar 10–11 & Mock Exam: Subjunctive, Inversion, Wishes & Final Review",
        description: "20 questions • Max 11 pts (Subjunctive Mood, Negative Inversion, Cleft Sentences, Wishes/Regrets, It's High Time & Comprehensive B2 Grammar Review, pp. 140–157).",
        vocab: [
            { en: "suggest / insist / essential + (that) + S + V1 (bare inf.)", uk: "Subjunctive: дієслово без -s та без to (that he arrive / stay)" },
            { en: "Never / Rarely / Hardly + Aux + S + V (Inversion)", uk: "інверсія (питальний порядок слів) після заперечних прислівників" },
            { en: "No sooner had + S + V3 + than... | Not until... did + S + V1", uk: "щойно... як... | лише коли..." },
            { en: "What + S + V + is/was... (Cleft sentences)", uk: "емфатичні конструкції для логічного виділення" },
            { en: "wish / if only + Past Simple (now) | + Past Perfect (past)", uk: "жаль про теперішнє (Past Simple) або про минуле (had + V3)" },
            { en: "wish + sb/sth + would + V1 (annoyance / external change)", uk: "роздратування або бажання, щоб інша особа/погода змінилася" },
            { en: "It's (high) time + S + Past Simple | I'd rather + S + Past Simple", uk: "давно пора щось зробити | я б волів, щоб ти зробив..." }
        ],
        sections: [
            {
                title: "Part 1. Subjunctive, Inversion, Clefts & Wishes",
                questions: [
                    {
                        q: "1. The committee insisted that every member _____ the confidential report before Friday's vote.",
                        options: ["reads", "read", "to read", "reading"],
                        correct: 1,
                        explanation: "Після дієслів вимоги/пропозиції (insist, suggest, recommend) вживається Subjunctive — голий інфінітив без закінчення -s (read)."
                    },
                    {
                        q: "2. No sooner _____ the front door than the telephone started ringing in the hallway.",
                        options: ["I had unlocked", "did I unlock", "had I unlocked", "I unlocked"],
                        correct: 2,
                        explanation: "Після No sooner на початку речення обов'язкова інверсія з Past Perfect: had I unlocked ... than."
                    },
                    {
                        q: "3. It's high time the local authorities _____ something about the traffic congestion in the city centre.",
                        options: ["do", "will do", "have done", "did"],
                        correct: 3,
                        explanation: "Після виразу It's (high) time вживається форма Past Simple (did) для позначення дії, яку давно пора виконати."
                    },
                    {
                        q: "4. Hardly _____ reached the base camp when a fierce blizzard struck.",
                        options: ["we had", "had we", "did we", "we have"],
                        correct: 1,
                        explanation: "Негативна інверсія: Hardly had + підмет + V3 ... when."
                    },
                    {
                        q: "5. _____ impressed local residents most was how bright the renovated reading hall looks now.",
                        options: ["That", "It", "What", "Which"],
                        correct: 2,
                        explanation: "Емфатичне речення (What-cleft): What impressed residents most was..."
                    },
                    {
                        q: "6. We realised we had packed enough warm clothing, yet we wished we _____ extra batteries.",
                        options: ["brought", "would bring", "had brought", "bring"],
                        correct: 2,
                        explanation: "Жаль про минулу ситуацію передається конструкцією wish + Past Perfect (had brought)."
                    },
                    {
                        q: "7. I wish my neighbours _____ stop playing loud video games after midnight!",
                        options: ["will", "would", "had", "did"],
                        correct: 1,
                        explanation: "Для вираження роздратування поведінкою інших людей вживається wish + would + V1."
                    },
                    {
                        q: "8. I'd _____ you didn't mention the surprise party to Leo until Friday evening.",
                        options: ["better", "rather", "prefer", "wish"],
                        correct: 1,
                        explanation: "Конструкція ввічливого побажання іншій особі: would ('d) rather + підмет + Past Simple."
                    }
                ]
            },
            {
                title: "Part 2. Cumulative B2 Grammar Formation (Modules 01–11)",
                questions: [
                    {
                        q: "9. Rarely _____ such a breathtaking view over the valley at sunrise. [I / SEE]",
                        options: ["I have seen", "have I seen", "I saw", "did I saw"],
                        correct: 1,
                        explanation: "Після прислівника Rarely на початку речення потрібна інверсія: have I seen."
                    },
                    {
                        q: "10. The doctor recommended that he _____ sugar from his diet completely. [ELIMINATE]",
                        options: ["eliminates", "eliminate", "to eliminate", "eliminating"],
                        correct: 1,
                        explanation: "Subjunctive після recommend that: базова форма дієслова без -s (eliminate)."
                    },
                    {
                        q: "11. I wish Jack _____ me his new phone number before he moved away. [GIVE]",
                        options: ["gave", "would give", "had given", "gives"],
                        correct: 2,
                        explanation: "Жаль про минулу подію (before he moved away): Past Perfect (had given)."
                    },
                    {
                        q: "12. It's high time we _____ packing — the airport shuttle arrives in forty minutes! [START]",
                        options: ["start", "started", "will start", "have started"],
                        correct: 1,
                        explanation: "It's high time + підмет + Past Simple (started)."
                    },
                    {
                        q: "13. _____ you were offered a scholarship to study in Canada, would you accept it?",
                        options: ["Unless", "Suppose", "Provided", "In case"],
                        correct: 1,
                        explanation: "Suppose / Supposing (припустімо, що) вводить гіпотетичну умову 2nd Conditional."
                    },
                    {
                        q: "14. Both of my cousins live in Lviv, but _____ of them has ever visited Odesa.",
                        options: ["none", "neither", "either", "both"],
                        correct: 1,
                        explanation: "Для двох осіб (Both of my cousins) у запереченні вживаємо neither (+ дієслово в однині has)."
                    }
                ]
            },
            {
                title: "Part 3. Key Word Transformations & Error Correction (B2 Exam Traps)",
                questions: [
                    {
                        q: "15. Rewrite using [SOONER]: I had just fallen asleep when my phone buzzed with a message. → No _____ asleep than my phone buzzed.",
                        options: ["sooner had I fallen", "sooner I had fallen", "sooner did I fall", "sooner I fell"],
                        correct: 0,
                        explanation: "Інверсія з No sooner: No sooner had I fallen ... than."
                    },
                    {
                        q: "16. Rewrite using [WISH]: I regret not applying for that summer internship in Warsaw. → I _____ for that summer internship in Warsaw.",
                        options: ["wish I had applied", "wish I applied", "wish I would apply", "wish I have applied"],
                        correct: 0,
                        explanation: "Regret + -ing (жаль про минуле) → wish + Past Perfect (wish I had applied)."
                    },
                    {
                        q: "17. Rewrite using [RATHER]: I'd prefer you not to tell anyone about our travel plans yet. → I _____ tell anyone about our travel plans yet.",
                        options: ["would rather you didn't", "would rather you don't", "would rather you hadn't", "would rather not you"],
                        correct: 0,
                        explanation: "Would rather + інший підмет (you) + Past Simple (didn't tell)."
                    },
                    {
                        q: "18. Find the correct replacement for the underlined mistake: 'Not until the concert ended I realised that I had left my coat in the cloakroom.'",
                        options: ["did I realise", "I had realised", "realised I", "was I realising"],
                        correct: 0,
                        explanation: "Після Not until на початку речення в головній частині потрібна інверсія: did I realise."
                    },
                    {
                        q: "19. Find the correct replacement for the underlined mistake: 'I wish I would have enough money to travel around Scandinavia this summer.'",
                        options: ["had", "have", "had had", "will have"],
                        correct: 0,
                        explanation: "Зі статовим дієсловом have для бажання щодо теперішнього вживаємо Past Simple (had), а не would have."
                    },
                    {
                        q: "20. Find the correct replacement for the underlined mistake: 'It is essential that every applicant submits their portfolio before the deadline.'",
                        options: ["submit", "submitted", "to submit", "submitting"],
                        correct: 0,
                        explanation: "Після конструкції It is essential that вживається Subjunctive (submit без закінчення -s)."
                    }
                ]
            }
        ]
    }
];
