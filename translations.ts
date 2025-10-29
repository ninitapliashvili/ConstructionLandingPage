const translations = {
    en: {
        header: {
            nav: {
                howItWorks: "How It Works",
                whyUs: "Why Us",
                testimonials: "Testimonials",
                faq: "FAQ"
            },
            cta: "Get My Materials Plan"
        },
        hero: {
            title: "End Renovation Guesswork. Build with Confidence.",
            subtitle: "Get Your Expert-Made Materials Plan in 1-3 Days.",
            description: "Tired of overspending and endless store runs? We deliver a precise materials list for your Georgian renovation. Eliminate costly mistakes and budget with 100% confidence.",
            ctaPrimary: "Get My Materials Plan for 0.01 GEL",
            ctaSecondary: "See The 3-Step Process"
        },
        problem: {
            title: "Your Dream Reno is a Budget Nightmare Waiting to Happen.",
            description: "One wrong estimate, one forgotten item, and your budget is blown. The stress of conflicting advice and endless trips to the store turns your exciting project into a costly headache.",
            painPoints: [
                { id: 1, icon: 'banknotes', title: 'Budget Bleed from Over-Purchases', description: "That 'just in case' material ends up in the trash, along with your money. Too little? Your project stalls for yet another store run." },
                { id: 2, icon: 'chat', title: 'Analysis Paralysis from Bad Advice', description: "Contractors upsell. YouTube is a rabbit hole. Store clerks push what's in stock. Who can you actually trust?" },
                { id: 3, icon: 'calculator', title: "The 'Death by a Thousand Cuts' Budget", description: "It's not the big items that sink you. It's the hundreds of small, forgotten parts that turn your budget into a fantasy." }
            ]
        },
        howItWorks: {
            preTitle: "Our Simple Process",
            title: "Get a Perfect Materials Plan in 3 Simple Steps.",
            description: "Stop the guesswork. We've simplified the entire material planning process to save you time, money, and stress.",
            steps: [
                { title: "1. Secure Your Spot", description: "One simple, fixed payment of 0.01 GEL. No hidden fees. No upsells. Ever." },
                { title: "2. Upload Your Project", description: "Send us your plans, drawings, or even just room dimensions through our easy online form." },
                { title: "3. Receive Your Plan", description: "In just 1-3 business days, your expert-prepared materials plan lands in your inbox. Ready for any supplier." }
            ],
            whatYouGet: {
                title: "What You Get:",
                list: [
                    "A Complete, Itemized Materials List",
                    "Precise Quantities—No More Guesswork",
                    "Up-to-Date Georgian Cost Estimates",
                    "A Sortable, Editable Excel File",
                    "A 100% Unbiased, Supplier-Agnostic Plan"
                ]
            }
        },
        differentiation: {
            title: "Why a 0.01 GEL Plan Beats a 'Free' Estimate",
            description: "\"Free\" estimates from suppliers aren't free. They cost you in biased advice, inflated quantities, and vendor lock-in. We work only for you.",
            ourPlan: "The RenovaBOM Plan",
            theirEstimate: "The 'Free' Estimate Trap",
            advantages: [
                "One Fixed Fee: 0.01 GEL. That's it.",
                "Prepared by Human Experts",
                "100% Unbiased Recommendations",
                "Support in KA, EN, RU",
                "Your Data in a Usable Excel File"
            ],
            disadvantages: [
                "Inflated Costs & Upsells",
                "Flawed Automated Guesses",
                "Biased Lists to Maximize Their Profit",
                "Communication Frustrations",
                "Useless, Locked PDF Files"
            ]
        },
        testimonials: {
            title: "Trusted by Homeowners & Developers in Georgia",
            description: "See how we've helped people like you eliminate stress and save thousands on their projects.",
            list: [
                { id: 1, quote: "The RenovaBOM list was a lifesaver. We saved at least two store trips and stayed right on budget. Invaluable!", author: "Anna T.", location: "Tbilisi, Georgia" },
                { id: 2, quote: "As a small developer, time is money. RenovaBOM's fast, accurate list was a game-changer for our duplex project.", author: "David M.", location: "Batumi, Georgia" },
                { id: 3, quote: "I was scared of getting overcharged. The cost estimates gave me the confidence to negotiate prices with suppliers. I knew *exactly* what I needed.", author: "Elena S.", location: "Kutaisi, Georgia" }
            ]
        },
        faq: {
            title: "Still Have Questions?",
            description: "We get it. Here are the answers to the most common questions we receive.",
            questions: [
                { id: 1, question: "What do I need to submit?", answer: "You'll need to provide your project plans, drawings, or a detailed description of the rooms and work to be done. The more detail you provide, the more accurate your Bill of Materials will be." },
                { id: 2, question: "What's included in the Excel BOM?", answer: "The BOM is a comprehensive spreadsheet listing all required materials, their specifications, accurate quantities, and estimated unit and total cost ranges based on current prices from major suppliers in Georgia." },
                { id: 3, question: "How long does it take?", answer: "After you complete the online payment and submit your project details, you will receive your completed BOM via email within 1-3 business days." },
                { id: 4, question: "Do you sell the materials?", answer: "No, we are an independent service. We do not sell materials. This ensures our list is completely unbiased. You can take our Excel file to any supplier of your choice." },
                { id: 5, question: "Who is preparing my BOM?", answer: "Your BOM is manually prepared by our in-house team of construction planners and estimators with years of experience in the Georgian market. We are not an automated calculator." }
            ]
        },
        finalCta: {
            title: "Your Stress-Free Renovation Starts Now.",
            description: "For just 0.01 GEL, you get clarity, confidence, and control over your budget. Stop guessing and start building the right way. It's the best investment you'll make in your project.",
            cta: "Pay & Start My BOM"
        },
        bomForm: {
            title: "Tell Us About Your Project",
            description: "Please fill out the form below with as much detail as possible. This will help us create the most accurate materials list for you.",
            sections: {
                contact: "Contact Information",
                property: "Property Details",
                project: "Project Scope"
            },
            fields: {
                firstName: "First Name",
                lastName: "Last Name",
                email: "Email Address",
                phone: "Phone Number",
                totalArea: "Total Area (m²)",
                numBedrooms: "Number of Bedrooms",
                numBathrooms: "Number of Bathrooms",
                ceilingHeight: "Ceiling Height (m)",
                propertyType: "Property Type",
                propertyTypes: ["Studio", "1-Bedroom", "2-Bedroom", "3+ Bedroom", "Private House"],
                currentCondition: "Current Condition",
                conditions: ["New Build (White Frame)", "Needs Cosmetic Renovation", "Needs Full Gut Renovation"],
                additionalInfo: "Additional Information or Plans",
                additionalInfoPlaceholder: "Describe your project, link to plans, or list specific wishes..."
            },
            submit: "Submit My Project",
            success: "Thank you! Your order has been received. Our team will get back to you within 1-3 business days."
        },
        footer: {
            rights: "All Rights Reserved.",
            terms: "Terms of Service",
            privacy: "Privacy Policy"
        }
    },
    ka: {
        header: {
            nav: {
                howItWorks: "როგორ მუშაობს",
                whyUs: "რატომ ჩვენ",
                testimonials: "რეკომენდაციები",
                faq: "კითხვები"
            },
            cta: "მასალების დათვლა"
        },
        hero: {
            title: "დაასრულე ვარაუდი რემონტში. ააშენე თავდაჯერებულად.",
            subtitle: "მიიღე ექსპერტის მიერ შედგენილი მასალების გეგმა 1-3 დღეში.",
            description: "დაიღალეთ ზედმეტი ხარჯებით და გაუთავებელი სირბილით? ჩვენ მოგაწვდით ზუსტ მასალების ჩამონათვალს თქვენი რემონტისთვის. აღმოფხვერით ძვირადღირებული შეცდომები და დაგეგმეთ ბიუჯეტი 100%-იანი სიზუსტით.",
            ctaPrimary: "შეუკვეთე გეგმა 0.01 ლარად",
            ctaSecondary: "ნახე 3-ნაბიჯიანი პროცესი"
        },
        problem: {
            title: "შენი საოცნებო რემონტი ბიუჯეტურ კოშმარს ჰგავს.",
            description: "ერთი არასწორი გათვლა, ერთი დავიწყებული ნივთი და თქვენი ბიუჯეტი განადგურებულია. ურთიერთგამომრიცხავი რჩევების სტრესი და მაღაზიებში გაუთავებელი სიარული თქვენს საინტერესო პროექტს ძვირადღირებულ თავის ტკივილად აქცევს.",
            painPoints: [
                { id: 1, icon: 'banknotes', title: 'ბიუჯეტის ფლანგვა ზედმეტი მასალით', description: "'ყოველ შემთხვევისთვის' ნაყიდი მასალა ნაგავში ხვდება, თქვენს ფულთან ერთად. ცოტაა? პროექტი ჩერდება მორიგი ვიზიტისთვის მაღაზიაში." },
                { id: 2, icon: 'chat', title: 'ანალიზის პარალიჩი ცუდი რჩევებისგან', description: "ხელოსნები გიძვირებენ. YouTube უსასრულოა. კონსულტანტები გთავაზობენ იმას, რაც საწყობში აქვთ. ვის ენდობით რეალურად?" },
                { id: 3, icon: 'calculator', title: "ათასი წვრილმანით განადგურებული ბიუჯეტი", description: "დიდი შენაძენები არ არის პრობლემა. ასობით პატარა, დავიწყებული დეტალი აქცევს თქვენს ბიუჯეტს ფანტაზიად." }
            ]
        },
        howItWorks: {
            preTitle: "ჩვენი მარტივი პროცესი",
            title: "მიიღე იდეალური მასალების გეგმა 3 მარტივ ნაბიჯში.",
            description: "შეწყვიტე ვარაუდი. ჩვენ გავამარტივეთ მასალების დაგეგმვის მთელი პროცესი, რათა დაგიზოგოთ დრო, ფული და სტრესი.",
            steps: [
                { title: "1. დაჯავშნე შენი ადგილი", description: "ერთი მარტივი, ფიქსირებული გადასახადი 0.01 ლარი. არავითარი ფარული ხარჯები. არავითარი დამატებითი გადასახადი. არასდროს." },
                { title: "2. ატვირთე შენი პროექტი", description: "გამოგვიგზავნეთ თქვენი გეგმები, ნახაზები ან თუნდაც ოთახის ზომები ჩვენი მარტივი ონლაინ ფორმის საშუალებით." },
                { title: "3. მიიღე შენი გეგმა", description: "სულ რაღაც 1-3 სამუშაო დღეში, თქვენი ექსპერტის მიერ მომზადებული მასალების გეგმა თქვენს მეილზეა. მზად არის ნებისმიერი მომწოდებლისთვის." }
            ],
            whatYouGet: {
                title: "რას მიიღებთ:",
                list: [
                    "სრული, დეტალური მასალების სია",
                    "ზუსტი რაოდენობები - აღარანაირი ვარაუდი",
                    "განახლებული ფასების ანალიზი საქართველოში",
                    "სორტირებადი, რედაქტირებადი Excel ფაილი",
                    "100% მიუკერძოებელი, მომწოდებლისგან დამოუკიდებელი გეგმა"
                ]
            }
        },
        differentiation: {
            title: "რატომ სჯობს 0.01 ლარიანი გეგმა 'უფასო' ხარჯთაღრიცხვას",
            description: "მომწოდებლების 'უფასო' ხარჯთაღრიცხვა არ არის უფასო. ის გიჯდებათ მიკერძოებულ რჩევებში, გაბერილ რაოდენობებსა და მომწოდებელზე მიჯაჭვულობაში. ჩვენ მხოლოდ თქვენთვის ვმუშაობთ.",
            ourPlan: "RenovaBOM-ის გეგმა",
            theirEstimate: "'უფასო' ხარჯთაღრიცხვის მახე",
            advantages: [
                "ერთი ფიქსირებული ფასი: 0.01 ლარი. სულ ესაა.",
                "შედგენილია ექსპერტების მიერ",
                "100% მიუკერძოებელი რეკომენდაციები",
                "მხარდაჭერა ქართულ, ინგლისურ, რუსულ ენებზე",
                "თქვენი მონაცემები გამოსაყენებელ Excel ფაილში"
            ],
            disadvantages: [
                "გაბერილი ხარჯები და ზედმეტი გაყიდვები",
                "მცდარი ავტომატური გამოთვლები",
                "მიკერძოებული სიები მათი მოგების გასაზრდელად",
                "კომუნიკაციის სირთულეები",
                "უსარგებლო, დაბლოკილი PDF ფაილები"
            ]
        },
        testimonials: {
            title: "გვენდობიან ბინის მფლობელები და დეველოპერები საქართველოში",
            description: "ნახეთ, როგორ დავეხმარეთ თქვენნაირ ადამიანებს სტრესის აღმოფხვრასა და ათასობით ლარის დაზოგვაში.",
            list: [
                { id: 1, quote: "RenovaBOM-ის სია ნამდვილი ხსნა იყო. მინიმუმ ორი ზედმეტი ვიზიტი დავზოგეთ მაღაზიაში და ბიუჯეტში ჩავეტიეთ. ფასდაუდებელია!", author: "ანა ტ.", location: "თბილისი, საქართველო" },
                { id: 2, quote: "როგორც პატარა დეველოპერისთვის, დრო ფულია. RenovaBOM-ის სწრაფი, ზუსტი სია იყო გარდამტეხი ჩვენი დუპლექსის პროექტისთვის.", author: "დავით მ.", location: "ბათუმი, საქართველო" },
                { id: 3, quote: "მეშინოდა, რომ ზედმეტს გადამახდევინებდნენ. ფასების ანალიზმა მომცა თავდაჯერებულობა მომწოდებლებთან ფასებზე მოსალაპარაკებლად. ზუსტად ვიცოდი რა მჭირდებოდა.", author: "ელენე ს.", location: "ქუთაისი, საქართველო" }
            ]
        },
        faq: {
            title: "კიდევ გაქვთ კითხვები?",
            description: "გვესმის. აქ არის პასუხები ყველაზე გავრცელებულ კითხვებზე, რომლებსაც ვიღებთ.",
            questions: [
                { id: 1, question: "რა უნდა წარმოვადგინო?", answer: "თქვენ უნდა მოგვაწოდოთ პროექტის გეგმები, ნახაზები ან ოთახებისა და სამუშაოების დეტალური აღწერა. რაც უფრო მეტ დეტალს მოგვაწვდით, მით უფრო ზუსტი იქნება თქვენი მასალების სია." },
                { id: 2, question: "რა შედის Excel-ის ფაილში?", answer: "BOM არის სრული ცხრილი, რომელშიც ჩამოთვლილია ყველა საჭირო მასალა, მათი სპეციფიკაციები, ზუსტი რაოდენობები და საქართველოს ბაზარზე არსებული ფასების მიხედვით შეფასებული ერთეულისა და მთლიანი ღირებულების დიაპაზონები." },
                { id: 3, question: "რამდენი დრო სჭირდება?", answer: "გადახდისა და პროექტის დეტალების წარდგენის შემდეგ, დასრულებულ BOM-ს ელექტრონული ფოსტით მიიღებთ 1-3 სამუშაო დღეში." },
                { id: 4, question: "თქვენ ყიდით მასალებს?", answer: "არა, ჩვენ დამოუკიდებელი სერვისი ვართ. ჩვენ არ ვყიდით მასალებს. ეს უზრუნველყოფს, რომ ჩვენი სია სრულიად მიუკერძოებელია. შეგიძლიათ ჩვენი Excel ფაილი ნებისმიერ მომწოდებელთან მიიტანოთ." },
                { id: 5, question: "ვინ ამზადებს ჩემს BOM-ს?", answer: "თქვენს BOM-ს ხელით ამზადებს ჩვენი შიდა გუნდი, რომელიც დაკომპლექტებულია სამშენებლო დამგეგმავებითა და შემფასებლებით, რომლებსაც აქვთ ქართულ ბაზარზე მუშაობის მრავალწლიანი გამოცდილება. ჩვენ არ ვართ ავტომატური კალკულატორი." }
            ]
        },
        finalCta: {
            title: "თქვენი სტრესისგან თავისუფალი რემონტი ახლა იწყება.",
            description: "სულ რაღაც 0.01 ლარად, თქვენ იღებთ სიცხადეს, თავდაჯერებულობას და კონტროლს თქვენს ბიუჯეტზე. შეწყვიტეთ ვარაუდი და დაიწყეთ სწორად შენება. ეს საუკეთესო ინვესტიციაა, რომელსაც თქვენს პროექტში განახორციელებთ.",
            cta: "გადახდა და დაწყება"
        },
        bomForm: {
            title: "მოგვიყევით თქვენი პროექტის შესახებ",
            description: "გთხოვთ, შეავსოთ ქვემოთ მოცემული ფორმა რაც შეიძლება მეტი დეტალით. ეს დაგვეხმარება შევქმნათ ყველაზე ზუსტი მასალების სია თქვენთვის.",
            sections: {
                contact: "საკონტაქტო ინფორმაცია",
                property: "ბინის დეტალები",
                project: "პროექტის აღწერა"
            },
            fields: {
                firstName: "სახელი",
                lastName: "გვარი",
                email: "ელ. ფოსტა",
                phone: "ტელეფონის ნომერი",
                totalArea: "საერთო ფართი (მ²)",
                numBedrooms: "საძინებლების რაოდენობა",
                numBathrooms: "სველი წერტილების რაოდენობა",
                ceilingHeight: "ჭერის სიმაღლე (მ)",
                propertyType: "ბინის ტიპი",
                propertyTypes: ["სტუდიო", "1-საძინებლიანი", "2-საძინებლიანი", "3+ საძინებლიანი", "კერძო სახლი"],
                currentCondition: "მიმდინარე მდგომარეობა",
                conditions: ["ახალი აშენებული (თეთრი კარკასი)", "საჭიროებს კოსმეტიკურ რემონტს", "საჭიროებს სრულ რემონტს"],
                additionalInfo: "დამატებითი ინფორმაცია ან გეგმები",
                additionalInfoPlaceholder: "აღწერეთ თქვენი პროექტი, ჩასვით გეგმების ლინკი, ან ჩამოთვალეთ კონკრეტული სურვილები..."
            },
            submit: "პროექტის გაგზავნა",
            success: "გმადლობთ! თქვენი შეკვეთა მიღებულია. ჩვენი გუნდი დაგიკავშირდებათ 1-3 სამუშაო დღეში."
        },
        footer: {
            rights: "ყველა უფლება დაცულია.",
            terms: "მომსახურების პირობები",
            privacy: "კონფიდენციალურობის პოლიტიკა"
        }
    },
    ru: {
        header: {
            nav: {
                howItWorks: "Как это работает",
                whyUs: "Почему мы",
                testimonials: "Отзывы",
                faq: "Вопросы"
            },
            cta: "Получить мой план"
        },
        hero: {
            title: "Хватит гадать. Стройте с уверенностью.",
            subtitle: "Получите ваш экспертный план материалов за 1-3 дня.",
            description: "Устали от перерасходов и бесконечных поездок в магазин? Мы предоставляем точный список материалов для вашего ремонта. Исключите дорогостоящие ошибки и планируйте бюджет со 100% уверенностью.",
            ctaPrimary: "Получить план за 0.01 лари",
            ctaSecondary: "Посмотреть 3-этапный процесс"
        },
        problem: {
            title: "Ремонт вашей мечты — это бюджетный кошмар.",
            description: "Одна неверная оценка, один забытый элемент, и ваш бюджет превышен. Стресс от противоречивых советов и бесконечных поездок в магазин превращает ваш захватывающий проект в дорогостоящую головную боль.",
            painPoints: [
                { id: 1, icon: 'banknotes', title: 'Перерасход бюджета из-за лишних покупок', description: "Материал 'на всякий случай' оказывается в мусоре вместе с вашими деньгами. Слишком мало? Ваш проект останавливается для очередной поездки в магазин." },
                { id: 2, icon: 'chat', title: 'Паралич анализа из-за плохих советов', description: "Подрядчики завышают цены. YouTube — это кроличья нора. Продавцы в магазинах продвигают то, что есть в наличии. Кому вы действительно можете доверять?" },
                { id: 3, icon: 'calculator', title: "Бюджет 'смерть от тысячи порезов'", description: "Не крупные покупки топят вас. А сотни мелких, забытых деталей, которые превращают ваш бюджет в фантазию." }
            ]
        },
        howItWorks: {
            preTitle: "Наш простой процесс",
            title: "Получите идеальный план материалов за 3 простых шага.",
            description: "Прекратите гадать. Мы упростили весь процесс планирования материалов, чтобы сэкономить ваше время, деньги и нервы.",
            steps: [
                { title: "1. Обеспечьте свое место", description: "Один простой, фиксированный платеж в 0.01 лари. Никаких скрытых комиссий. Никаких допродаж. Никогда." },
                { title: "2. Загрузите свой проект", description: "Отправьте нам свои планы, чертежи или даже просто размеры комнат через нашу удобную онлайн-форму." },
                { title: "3. Получите свой план", description: "Всего через 1-3 рабочих дня ваш экспертно подготовленный план материалов поступит на вашу электронную почту. Готов для любого поставщика." }
            ],
            whatYouGet: {
                title: "Что вы получаете:",
                list: [
                    "Полный, детализированный список материалов",
                    "Точные количества — больше никаких догадок",
                    "Актуальные оценки стоимости в Грузии",
                    "Сортируемый, редактируемый файл Excel",
                    "100% объективный, независимый от поставщиков план"
                ]
            }
        },
        differentiation: {
            title: "Почему план за 0.01 лари лучше 'бесплатной' сметы",
            description: "'Бесплатные' сметы от поставщиков не бесплатны. Они обходятся вам в предвзятых советах, завышенных количествах и привязке к поставщику. Мы работаем только на вас.",
            ourPlan: "План RenovaBOM",
            theirEstimate: "Ловушка 'бесплатной' сметы",
            advantages: [
                "Одна фиксированная плата: 0.01 лари. И всё.",
                "Подготовлено экспертами-людьми",
                "100% объективные рекомендации",
                "Поддержка на KA, EN, RU",
                "Ваши данные в удобном файле Excel"
            ],
            disadvantages: [
                "Завышенные расходы и допродажи",
                "Ошибочные автоматические расчеты",
                "Предвзятые списки для максимизации их прибыли",
                "Трудности в общении",
                "Бесполезные, заблокированные PDF-файлы"
            ]
        },
        testimonials: {
            title: "Нам доверяют владельцы жилья и застройщики в Грузии",
            description: "Узнайте, как мы помогли людям, таким как вы, избавиться от стресса и сэкономить тысячи на своих проектах.",
            list: [
                { id: 1, quote: "Список от RenovaBOM стал спасением. Мы сэкономили как минимум две поездки в магазин и уложились в бюджет. Бесценно!", author: "Анна Т.", location: "Тбилиси, Грузия" },
                { id: 2, quote: "Как для небольшого застройщика, время — деньги. Быстрый и точный список от RenovaBOM изменил правила игры для нашего проекта дуплекса.", author: "Давид М.", location: "Батуми, Грузия" },
                { id: 3, quote: "Я боялась, что с меня возьмут лишнего. Оценки стоимости дали мне уверенность для переговоров о ценах с поставщиками. Я точно знала, что мне нужно.", author: "Елена С.", location: "Кутаиси, Грузия" }
            ]
        },
        faq: {
            title: "Остались вопросы?",
            description: "Мы понимаем. Вот ответы на самые распространенные вопросы, которые мы получаем.",
            questions: [
                { id: 1, question: "Что мне нужно предоставить?", answer: "Вам нужно будет предоставить планы вашего проекта, чертежи или подробное описание комнат и предстоящих работ. Чем больше деталей вы предоставите, тем точнее будет ваш список материалов." },
                { id: 2, question: "Что входит в Excel BOM?", answer: "BOM — это исчерпывающая таблица со списком всех необходимых материалов, их спецификаций, точных количеств и оценочных диапазонов стоимости за единицу и общей стоимости на основе текущих цен от основных поставщиков в Грузии." },
                { id: 3, question: "Сколько времени это займет?", answer: "После того как вы совершите онлайн-оплату и предоставите детали вашего проекта, вы получите готовый BOM по электронной почте в течение 1-3 рабочих дней." },
                { id: 4, question: "Вы продаете материалы?", answer: "Нет, мы — независимый сервис. Мы не продаем материалы. Это гарантирует, что наш список полностью объективен. Вы можете отнести наш файл Excel любому поставщику по вашему выбору." },
                { id: 5, question: "Кто готовит мой BOM?", answer: "Ваш BOM вручную готовит наша внутренняя команда планировщиков и сметчиков с многолетним опытом работы на грузинском рынке. Мы не автоматический калькулятор." }
            ]
        },
        finalCta: {
            title: "Ваш ремонт без стресса начинается сейчас.",
            description: "Всего за 0.01 лари вы получаете ясность, уверенность и контроль над своим бюджетом. Перестаньте гадать и начните строить правильно. Это лучшая инвестиция, которую вы сделаете в свой проект.",
            cta: "Оплатить и начать"
        },
        bomForm: {
            title: "Расскажите нам о вашем проекте",
            description: "Пожалуйста, заполните форму ниже как можно подробнее. Это поможет нам создать для вас наиболее точный список материалов.",
            sections: {
                contact: "Контактная информация",
                property: "Детали объекта",
                project: "Объем проекта"
            },
            fields: {
                firstName: "Имя",
                lastName: "Фамилия",
                email: "Электронная почта",
                phone: "Номер телефона",
                totalArea: "Общая площадь (м²)",
                numBedrooms: "Количество спален",
                numBathrooms: "Количество ванных комнат",
                ceilingHeight: "Высота потолков (м)",
                propertyType: "Тип недвижимости",
                propertyTypes: ["Студия", "1-комнатная", "2-комнатная", "3+ комнатная", "Частный дом"],
                currentCondition: "Текущее состояние",
                conditions: ["Новостройка (Белый каркас)", "Требуется косметический ремонт", "Требуется капитальный ремонт"],
                additionalInfo: "Дополнительная информация или планы",
                additionalInfoPlaceholder: "Опишите ваш проект, дайте ссылку на планы или перечислите особые пожелания..."
            },
            submit: "Отправить мой проект",
            success: "Спасибо! Ваш заказ получен. Наша команда свяжется с вами в течение 1-3 рабочих дней."
        },
        footer: {
            rights: "Все права защищены.",
            terms: "Условия обслуживания",
            privacy: "Политика конфиденциальности"
        }
    }
};

export default translations;
