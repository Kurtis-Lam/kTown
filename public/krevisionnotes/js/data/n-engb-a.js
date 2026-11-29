(function () {
  const T = (head, rows) => "<div class='table-wrap'><table><tr>" + head.map((h) => "<th>" + h + "</th>").join("") + "</tr>" + rows.map((r) => "<tr>" + r.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</table></div>";
  const L = (a) => "<ul>" + a.map((x) => "<li>" + x + "</li>").join("") + "</ul>";
  const theme = (o) => ({
    id: o.id,
    summary: o.summary,
    keypoints: o.kp,
    concepts: [
      { h: "Sub-topics and what they cover", b: T(["Sub-topic", "Typical focus"], o.sub) },
      ...o.vocab.map((v) => ({ h: "Vocabulary: " + v[0], b: T(["Word / phrase", "Meaning and use"], v[1]) })),
      { h: "Phrase bank for this theme", b: T(["Function", "Useful phrases"], o.phr) },
      { h: "Ideas bank: arguments and counter-arguments", b: L(o.ideas) },
      { h: "Literary links (HL)", b: L(o.lit), hl: true },
    ],
    methods: ["Choose 2–3 ideas from the sub-topics before you write; match each to the text type, audience and purpose.", "Weave 6–8 topic words and 3–4 linking phrases into your own sentences; never list them."],
    traps: ["Dropping memorised vocabulary into sentences where it does not fit the meaning.", "Sweeping claims (everyone, always, nobody) with no example."],
    tips: ["Examiners reward precise, relevant vocabulary more than rare vocabulary: one exact word beats three vague ones.", "Give every main idea a concrete example: a place, a person, a statistic, a short scene."],
    terms: o.terms,
    examples: [],
  });
  const FR = ["<strong>Giving a view</strong>", "From my perspective, … · It is hard to deny that … · I firmly believe that … · What strikes me most is …"];
  IB.setNotes("engb", {
    pages: [
      theme({
        id: "engb-1",
        summary: "Who are we and what shapes us? Lifestyles, health, beliefs, subcultures and language as parts of identity.",
        kp: [
          "Theme 1 asks: <strong>who are we, and what shapes us?</strong> — family, culture, beliefs, language, health and peer groups.",
          "Five recommended sub-topics: <strong>lifestyles; health and well-being; beliefs and values; subcultures; language and identity</strong>.",
          "Identity is both <strong>personal</strong> (self-image, values) and <strong>collective</strong> (family, community, nation, subculture).",
          "Typical Paper 1 tasks: a blog or diary about a personal change, an article on peer pressure, a speech on mental health, an informal email, an opinion piece on preserving a language.",
          "High-scoring pieces give <strong>specific examples</strong> (a habit, a custom, a place) rather than vague statements about 'society'.",
          "Contrast and change structure paragraphs naturally: before/after, tradition vs modernity, online self vs real self.",
          "In the oral, be ready to link any image to identity: appearance, belonging, culture, role models, stereotypes.",
        ],
        sub: [["Lifestyles", "Daily habits, work–life balance, consumerism, urban vs rural life"], ["Health and well-being", "Physical and mental health, stress, diet, stigma, self-esteem"], ["Beliefs and values", "Religion, ethics, tolerance, traditions, personal principles"], ["Subcultures", "Youth culture, fandoms, belonging, rebellion, stereotypes"], ["Language and identity", "Mother tongue, dialect, bilingualism, language loss, code-switching"]],
        vocab: [
          ["lifestyles and health", [["sedentary", "involving a lot of sitting: <em>a sedentary lifestyle</em>"], ["work–life balance", "sharing time fairly between job and private life"], ["hectic", "extremely busy: <em>a hectic schedule</em>"], ["burnout", "exhaustion caused by long-term stress"], ["resilience", "the ability to recover from difficulty"], ["coping mechanism", "a way of handling stress"], ["stigma", "social disapproval: <em>the stigma surrounding mental illness</em>"], ["self-esteem", "confidence in your own worth"]]],
          ["beliefs, groups and language", [["moral compass", "inner sense of right and wrong"], ["conviction", "a firm belief"], ["tolerance / prejudice", "accepting differences / unfair judgement"], ["conform to", "behave as others expect: <em>conform to social norms</em>"], ["peer pressure", "influence from people of your age"], ["counterculture", "a lifestyle that opposes the mainstream"], ["sense of belonging", "feeling accepted by a group"], ["code-switching", "changing between languages or styles in conversation"], ["assimilation", "adopting the dominant culture"], ["heritage language", "the language of your family’s origin"]]],
        ],
        phr: [["Describing influence", "plays a pivotal role in shaping … · leaves a lasting imprint on … · is largely moulded by …"], ["Contrasting", "While some see … as …, others regard it as … · On the one hand … on the other hand …"], FR, ["Cause and effect", "This in turn leads to … · As a result, … · contributes to a sense of …"], ["Giving examples", "A case in point is … · Take, for instance, … · This is clearly illustrated by …"]],
        ideas: ["Social media: curated self-images and comparison can harm self-esteem, yet online communities give isolated teenagers a place to belong.", "Peer pressure vs individuality: conforming feels safe, but originality builds confidence.", "Bilingualism: cognitive and career benefits, but heritage languages fade across generations without use at home.", "Well-being: school pressure and stigma discourage help-seeking; open conversations and school counsellors help."],
        lit: ["Coming-of-age and migration narratives: how a character’s sense of self changes with setting and choices.", "Narrative voice and point of view as expressions of identity; names, dialect and silence as identity markers."],
        terms: [["Identity", "The qualities, beliefs and affiliations that make a person or group distinct."], ["Subculture", "A group within a culture with its own values, style and norms."], ["Stereotype", "A fixed, oversimplified idea about a type of person."], ["Well-being", "A state of physical, mental and social health."]],
      }),
      theme({
        id: "engb-2",
        summary: "Leisure, travel, life stories, rites of passage, customs and migration: experiences that change people.",
        kp: [
          "Theme 2 is about <strong>experiences</strong>: what we do, where we go, and how events change us.",
          "Sub-topics: <strong>leisure activities; holidays and travel; life stories; rites of passage; customs and traditions; migration</strong>.",
          "Narrative tasks (diary, blog, story-like article) need <strong>time markers</strong>, sensory detail and a clear turning point.",
          "Reflective writing links the event to a lesson: 'what I thought before → what happened → what I understand now'.",
          "Descriptive language: use <strong>precise verbs and sensory adjectives</strong> rather than 'nice', 'good' or 'very'.",
          "Migration and traditions invite comparison of cultures; stay balanced and avoid stereotypes.",
          "Use a variety of tenses (past simple, past perfect, present perfect, conditionals) to show control.",
        ],
        sub: [["Leisure activities", "Hobbies, sport, entertainment, screen time"], ["Holidays and travel", "Tourism, itineraries, culture shock, sustainable travel"], ["Life stories", "Memories, milestones, role models, turning points"], ["Rites of passage", "Coming of age, graduations, ceremonies"], ["Customs and traditions", "Festivals, food, family rituals, change over time"], ["Migration", "Reasons to move, integration, refugees, diaspora"]],
        vocab: [
          ["travel and leisure", [["itinerary", "a planned route or schedule of a trip"], ["off the beaten track", "away from usual tourist places"], ["eco-tourism", "travel that protects nature and local people"], ["culture shock", "disorientation in an unfamiliar culture"], ["homesick", "sad because you miss home"], ["pastime", "an activity done for enjoyment"], ["thrill-seeker", "someone who loves excitement and risk"]]],
          ["life events and migration", [["milestone", "an important stage in life"], ["rite of passage", "a ceremony or event marking a life change"], ["coming of age", "the move from childhood to adulthood"], ["ritual", "a set of actions performed regularly"], ["heritage", "traditions and values passed down"], ["settle in", "become comfortable in a new place"], ["refugee / asylum seeker", "a person fleeing danger / seeking protection abroad"], ["integrate", "become part of a community while keeping identity"], ["diaspora", "people living outside their homeland"]]],
        ],
        phr: [["Narrating", "Looking back, … · Little did I know that … · Never before had I … · It was a turning point when …"], ["Describing a place", "Nestled between … · The air was thick with the scent of … · bustling streets · breathtaking views"], ["Reflecting", "That experience taught me that … · In hindsight, … · It made me realise …"], ["Comparing cultures", "In contrast to … · Whereas … · Customs differ widely, but …"], ["Recommending", "I would highly recommend … · It is well worth visiting … · Do not miss …"]],
        ideas: ["Travel broadens the mind, yet mass tourism damages local environments and communities.", "Traditions give continuity, but some must adapt to stay meaningful to young people.", "Screen-based leisure is convenient; outdoor and shared activities build stronger relationships.", "Migration brings opportunity and diversity, but newcomers may face discrimination and loneliness."],
        lit: ["Journeys and quests in literature as symbols of personal growth.", "Memory and nostalgia in life-writing; how structure (flashback) shapes the reader’s understanding of an experience."],
        terms: [["Rite of passage", "A ritual or event marking a change of status, such as adulthood."], ["Tradition", "A custom or belief handed down through generations."], ["Migration", "Movement of people from one place to live in another."], ["Culture shock", "Confusion felt when meeting an unfamiliar way of life."]],
      }),
      theme({
        id: "engb-3",
        summary: "Entertainment, art, media, technology and science: how human creativity changes societies.",
        kp: [
          "Theme 3 explores <strong>human ingenuity</strong>: how people invent, create and communicate.",
          "Sub-topics: <strong>entertainment; artistic expression; communication and media; technology; scientific innovation</strong>.",
          "Argument tasks love the <strong>double-edged sword</strong> structure: benefits, risks, then a judgement.",
          "Use <strong>specific examples</strong> (a device, an app, a discovery) and avoid vague 'technology is bad/good'.",
          "Media literacy ideas: misinformation, privacy, algorithms, advertising, influence on teenagers.",
          "Evaluate: 'On balance', 'to a large extent', 'it depends on how …' show critical thinking.",
          "Keep technical vocabulary accurate and explain jargon for non-specialist readers.",
        ],
        sub: [["Entertainment", "Film, music, games, streaming, celebrity culture"], ["Artistic expression", "Art, literature, performance, censorship, creativity"], ["Communication and media", "Social media, news, advertising, misinformation"], ["Technology", "AI, automation, privacy, digital divide"], ["Scientific innovation", "Medicine, genetics, space, ethics"]],
        vocab: [
          ["technology and media", [["cutting-edge / state-of-the-art", "using the newest technology"], ["breakthrough", "an important discovery or advance"], ["automation", "using machines to replace human work"], ["digital divide", "gap between people with and without technology access"], ["cyber-security", "protection of data and systems online"], ["misinformation", "false information spread, often unintentionally"], ["algorithm", "rules a computer follows to sort or recommend content"], ["influencer", "a person who shapes opinions through social media"], ["streaming", "watching or listening online without downloading"]]],
          ["science and arts", [["innovation", "a new idea, method or device"], ["clinical trial", "a test of a medicine on volunteers"], ["genetic engineering", "changing the genes of an organism"], ["ethical concerns", "worries about right and wrong"], ["virtual reality", "computer-created environment you can experience"], ["self-expression", "showing personal feelings and ideas"], ["censorship", "banning or controlling content"], ["masterpiece", "an outstanding work of art"], ["disrupt", "change an industry in a major way"]]],
        ],
        phr: [["Opening a balanced view", "Technology is a double-edged sword: … · There is no doubt that … yet … · Few would deny that …"], ["Benefits", "has revolutionised the way we … · makes it possible to … · opens up new opportunities for …"], ["Risks", "raises serious ethical concerns · poses a threat to privacy · fuels addiction to …"], ["Evaluating", "On balance, the benefits outweigh … · To a large extent, … · It ultimately depends on how …"], ["Giving examples", "Consider … · A striking example is … · This is evident in …"]],
        ideas: ["AI and automation increase productivity and may remove dangerous jobs, but could cause unemployment; retraining is essential.", "Social media connects people and spreads news quickly, but also spreads misinformation and harms concentration.", "Art and games can build empathy and creativity; critics worry about violent content and screen time.", "Gene editing could cure disease, but raises questions about fairness and 'designer' choices."],
        lit: ["Dystopian and science-fiction texts as warnings about technology and control.", "Art as protest or witness: how form (poetry, satire) shapes the message."],
        terms: [["Innovation", "The introduction of a new idea, method or product."], ["Digital divide", "Inequality in access to digital technology."], ["Misinformation", "False or inaccurate information."], ["Ethics", "Moral principles about right and wrong."]],
      }),
      theme({
        id: "engb-4",
        summary: "Social engagement, education, work, law and order, relationships and community.",
        kp: [
          "Theme 4 looks at <strong>how societies are organised</strong>: school, work, law, community and relationships.",
          "Sub-topics: <strong>social engagement; education; the working world; law and order; social relationships; community</strong>.",
          "Persuasive tasks often propose <strong>solutions</strong>: use 'problem → cause → solution → benefit'.",
          "Formal register suits reports, proposals and letters to authorities; use passives and nominalisation.",
          "Statistics and expert opinion add credibility, but invent only plausible, general figures and keep them modest.",
          "Show awareness of different stakeholders: students, teachers, employers, residents, government.",
          "Counter-arguments strengthen essays: 'Admittedly … nevertheless …'.",
        ],
        sub: [["Social engagement", "Volunteering, activism, civic duty"], ["Education", "Exams, curriculum, vocational training, online learning"], ["The working world", "Careers, unemployment, gig economy, remote working"], ["Law and order", "Crime, punishment, rehabilitation, policing"], ["Social relationships", "Family, friendship, generation gap, ageing"], ["Community", "Neighbourhoods, cohesion, public spaces"]],
        vocab: [
          ["education and work", [["curriculum", "subjects taught in a school"], ["vocational training", "learning practical job skills"], ["tuition fees", "money paid for teaching"], ["gig economy", "short-term, flexible jobs"], ["remote working", "working away from the office"], ["unemployment rate", "percentage of people without a job"], ["career prospects", "chances of professional success"], ["workload", "amount of work to be done"]]],
          ["society and law", [["civic duty", "responsibility as a citizen"], ["volunteering", "working without pay to help others"], ["legislation", "laws made by a government"], ["deterrent", "something that discourages crime"], ["rehabilitation", "helping offenders return to society"], ["generation gap", "differences between older and younger people"], ["ageing population", "a rising share of older people"], ["community cohesion", "unity among neighbours and groups"], ["marginalised", "pushed to the edge of society"]]],
        ],
        phr: [["Stating a problem", "A growing concern is … · It is increasingly difficult for … to … · … remains a pressing issue"], ["Proposing solutions", "One viable solution would be to … · Authorities should consider … · I would strongly urge … to …"], ["Conceding a point", "Admittedly, … · It is true that …; nevertheless, … · Critics may argue that …, but …"], ["Formal requests", "I would be grateful if you could … · I am writing to express concern about …"], ["Quantity and trend", "a sharp rise in … · a significant proportion of … · has declined steadily"]],
        ideas: ["Exams measure memory, not creativity; project-based assessment and continuous feedback may be fairer.", "Remote working offers flexibility and saves commuting time but can isolate employees.", "Harsher penalties may deter crime, yet rehabilitation lowers re-offending in the long run.", "Volunteering builds skills and community spirit; schools could make service a requirement."],
        lit: ["Social class, authority and rebellion in novels and plays; how institutions are portrayed through setting and dialogue.", "Family and generations in literature as sources of conflict and support."],
        terms: [["Civic duty", "A citizen’s responsibility to contribute to society."], ["Legislation", "Laws passed by a legislative body."], ["Rehabilitation", "Helping someone return to a normal life after crime or illness."], ["Cohesion", "The state of sticking together as a unified group."]],
      }),
      theme({
        id: "engb-5",
        summary: "Environment, cities, human rights, peace, equality and globalisation: global issues and responsibilities.",
        kp: [
          "Theme 5 is about <strong>shared responsibility</strong>: environment, urban life, rights, peace, equality and globalisation.",
          "Sub-topics: <strong>climate change; urbanisation; human rights; peace and conflict; equality; globalisation</strong>.",
          "Tasks often ask you to persuade a <strong>specific audience</strong> (residents, government, readers) to act.",
          "Link local examples to global causes: a polluted river → industrial waste → consumer demand.",
          "Combine <strong>urgency</strong> (emotive language, statistics) with <strong>practical solutions</strong>.",
          "Balanced evaluation: who pays, who benefits, what trade-offs exist (economy vs environment).",
          "Use modals and conditionals for proposals: 'If governments invested …, emissions could fall …'.",
        ],
        sub: [["Climate change", "Causes, effects, renewable energy, individual action"], ["Urbanisation", "Population growth, housing, transport, pollution"], ["Human rights", "Freedom, justice, discrimination, refugees"], ["Peace and conflict", "War, diplomacy, humanitarian aid"], ["Equality", "Gender, income, access to education and health"], ["Globalisation", "Trade, multinationals, culture, jobs"]],
        vocab: [
          ["environment and cities", [["carbon footprint", "total greenhouse gases caused by a person or group"], ["renewable energy", "energy from sources that do not run out"], ["deforestation", "clearing of forests"], ["biodiversity", "variety of living things"], ["sustainable", "able to continue without harming the future"], ["urban sprawl", "uncontrolled spread of a city"], ["overcrowding", "too many people in a space"], ["gentrification", "wealthier people moving in, raising prices"], ["public transport", "buses, trains and other shared transport"]]],
          ["rights, peace and global economy", [["human rights", "basic freedoms every person is entitled to"], ["discrimination", "unfair treatment because of a characteristic"], ["humanitarian aid", "help for people in crisis"], ["ceasefire", "an agreement to stop fighting"], ["inequality", "unfair difference in wealth or opportunity"], ["gender pay gap", "difference in average earnings of men and women"], ["multinational", "a company operating in many countries"], ["outsourcing", "hiring another company or country to do work"], ["fair trade", "trade that pays producers fairly"]]],
        ],
        phr: [["Urgency", "We cannot afford to ignore … · The time to act is now · Immediate action is vital"], ["Causes", "is largely driven by … · stems from … · can be traced back to …"], ["Effects", "has devastating consequences for … · puts millions at risk · threatens the livelihoods of …"], ["Solutions", "Governments must invest in … · Individuals can make a difference by … · A combination of … and … is needed"], ["Conditionals", "If nothing is done, … · Were governments to …, … · Unless we change, …"]],
        ideas: ["Climate action: governments and industry bear most responsibility, yet individual choices (transport, diet) add up.", "Cities offer jobs and services, but need affordable housing, green space and efficient public transport.", "Equality in education benefits everyone: it raises incomes and reduces conflict.", "Globalisation lowers prices and spreads ideas, but can destroy local industries and cultures."],
        lit: ["Texts that give voice to the marginalised or to victims of conflict; the role of witness testimony and symbolism.", "Nature and environment in literature as setting and as theme."],
        terms: [["Sustainability", "Meeting present needs without harming future generations."], ["Urbanisation", "The growth of towns and cities as people move in."], ["Human rights", "Fundamental rights and freedoms of all people."], ["Globalisation", "Increasing connection of economies and cultures worldwide."]],
      }),
    ],
  });
})();
(function () {
  const T = (head, rows) => "<div class='table-wrap'><table><tr>" + head.map((h) => "<th>" + h + "</th>").join("") + "</tr>" + rows.map((r) => "<tr>" + r.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</table></div>";
  IB.setNotes("engb", {
    pages: [
      {
        id: "engb-6",
        summary: "Conventions, structures and phrase banks for personal and professional text types in Paper 1.",
        keypoints: [
          "<strong>Text type, audience, purpose</strong> decide register, structure and tone; marks for conceptual understanding depend on them.",
          "Personal texts (blog, diary, personal letter or email) use <strong>informal, first-person</strong> language, feelings and anecdotes.",
          "Professional texts (formal letter or email, report, proposal, application) use <strong>formal register</strong>, headings and clear structure.",
          "Formal letter: <strong>Dear Sir or Madam … Yours faithfully</strong>; named person: <strong>Dear Ms Lee … Yours sincerely</strong>.",
          "Report: <strong>introduction/purpose → findings → conclusion → recommendations</strong>, with headings and objective tone.",
          "Proposal: <strong>problem → proposal → benefits → costs/timeline → call to action</strong>.",
          "Keep one register throughout: do not mix contractions and slang with formal vocabulary.",
          "Stay within the word range (SL 250–400, HL 450–600); extra length does not earn extra marks.",
        ],
        concepts: [
          { h: "Personal texts: features at a glance", b: T(["Type", "Purpose and tone", "Structure and signature language"], [["Blog post", "Share experience/opinion; chatty, engaging", "Catchy title; direct address (you); rhetorical questions; short paragraphs; closing question or invitation to comment"], ["Diary entry", "Private reflection; honest, emotional", "Date; first-person; past and present feelings; incomplete sentences allowed; reflections on the day"], ["Personal letter / email", "Keep in touch; warm, relaxed", "Greeting; reason for writing; news; questions to the reader; informal sign-off (Best wishes, Take care)"]]) },
          { h: "Professional texts: features at a glance", b: T(["Type", "Purpose and tone", "Structure and signature language"], [["Formal letter / email", "Request, complain, apply; polite, formal", "Subject line; I am writing to …; details and reasons; I would be grateful if …; Yours faithfully/sincerely"], ["Report", "Inform and recommend; objective", "Title; headings (Introduction, Findings, Conclusion, Recommendations); passive and impersonal phrases"], ["Proposal", "Persuade a decision-maker; formal and practical", "Clear aim; problem; plan; benefits; cost and timeline; polite call to action"]]) },
          { h: "Register switch: informal → formal", b: T(["Informal", "Formal"], [["get / buy", "obtain / purchase"], ["a lot of / loads", "a considerable number of / a great deal of"], ["kids", "children"], ["But / So", "However / Therefore"], ["I think", "In my opinion / It is my view that"], ["ask for", "request"], ["look into", "investigate"], ["I’m writing to tell you", "I am writing to inform you"]]) },
          { h: "Openers and closers", b: T(["Situation", "Opening", "Closing"], [["Complaint", "I am writing to express my dissatisfaction with …", "I look forward to a prompt resolution of this matter."], ["Application", "I wish to apply for the position of …", "I would welcome the opportunity to discuss my application."], ["Friend", "Thanks for your message — it was great to hear from you!", "Write back soon, and give my love to everyone."], ["Blog", "Have you ever wondered what it feels like to …?", "What do you think? Share your story in the comments."]]) },
        ],
        methods: ["Underline text type, audience, purpose in the task; write them on your plan.", "Draft the opening and closing lines first so the register is fixed from the start."],
        traps: ["Mixing registers (slang in a report; stiff phrases in a blog).", "Missing conventions: no greeting/sign-off, no headings in a report, no date in a diary."],
        tips: ["A clear 'I am writing to …' purpose statement in the first sentence earns easy marks for message.", "Use 2–3 linking devices per paragraph; vary them (however, moreover, consequently, in addition)."],
        terms: [["Register", "The level of formality of language for a situation."], ["Convention", "An expected feature of a text type."], ["Salutation", "The greeting at the start of a letter."]],
        examples: [],
      },
      {
        id: "engb-7",
        summary: "Conventions and persuasive devices for articles, news reports, interviews, speeches, reviews and brochures.",
        keypoints: [
          "Mass-media texts are written for a <strong>public audience</strong> and often aim to inform, persuade or entertain at once.",
          "<strong>Article:</strong> eye-catching headline, opening hook, subheadings, clear paragraphs, a strong conclusion.",
          "<strong>News report:</strong> headline, lead paragraph answering who, what, when, where, why; reported speech and quotations; objective tone.",
          "<strong>Interview:</strong> question–answer format with introduction; natural spoken language; varied questions.",
          "<strong>Speech:</strong> greeting, hook, signposted points, repetition and triples, direct address, memorable close.",
          "<strong>Review:</strong> description, evaluation with reasons, recommendation, rating.",
          "<strong>Persuasion — AFOREST:</strong> Alliteration, Facts, Opinion, Rhetorical questions, Emotive language, Statistics, Triples.",
          "Match the text to the audience: formal for adult readers, lively for teenagers; keep the register consistent.",
        ],
        concepts: [
          { h: "Text types: conventions and phrases", b: T(["Type", "Key features", "Useful phrases"], [["Article", "Headline, hook, subheadings, balanced argument, conclusion", "It is no secret that … · Few topics divide opinion as much as … · The evidence is overwhelming"], ["News report", "Headline, lead, 5Ws, quotes, past tense, third person", "According to …, · Officials confirmed that … · was reported to have …"], ["Interview", "Introduction, Q&A, natural spoken style", "Tell me about … · What made you decide to … · How did that feel?"], ["Speech", "Greeting, hook, signposts, triples, call to action", "Ladies and gentlemen, … · Let me begin by … · Together, we can …"], ["Review", "Overview, evaluation, recommendation, rating", "A must-see for … · falls short of … · I would give it four stars"], ["Brochure / leaflet", "Headings, bullet points, persuasive description, contact details", "Discover … · Do not miss … · For more information, contact …"]]) },
          { h: "AFOREST persuasive devices", b: T(["Device", "What it does", "Example"], [["Alliteration", "Makes phrases memorable", "a sea of silent suffering"], ["Facts", "Add credibility", "More than half of the world’s population now lives in cities."], ["Opinion", "Adds a clear stance", "In my view, this policy is long overdue."], ["Rhetorical question", "Engages the reader", "How much longer can we ignore the problem?"], ["Emotive language", "Triggers feelings", "heartbreaking, shocking, devastating"], ["Statistics", "Support claims with numbers", "A 40% rise in just five years"], ["Triples", "Create rhythm and emphasis", "safe, fair and sustainable"]]) },
          { h: "Headlines and openings that work", b: "<ul><li><strong>Question:</strong> Is homework really helping?</li><li><strong>Alliteration:</strong> Plastic problem: pollution peaks</li><li><strong>Contrast or surprise:</strong> Small town, big dreams</li><li><strong>Direct address:</strong> You can change the climate</li><li><strong>Hook openings:</strong> a startling fact, a short anecdote, a bold claim, or a vivid image.</li></ul>" },
        ],
        methods: ["Plan with a headline, a hook, 3 main points and a closing call to action or recommendation.", "For speeches, write for the ear: short sentences, repetition, direct address."],
        traps: ["Forgetting the headline or format of the text type.", "Using AFOREST devices as a checklist, one per sentence, with no real message."],
        tips: ["Quotations (invented but plausible) make reports and articles feel authentic; attribute them (said Dr Lee, a local teacher).", "End with an effect: a call to action, a memorable image or a link back to the opening."],
        terms: [["Hook", "An opening that grabs attention."], ["Rhetorical question", "A question asked for effect, not for an answer."], ["Emotive language", "Words chosen to arouse feelings."], ["Lead paragraph", "The first paragraph of a news report summarising the key facts."]],
        examples: [],
      },
    ],
  });
})();
