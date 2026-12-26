// Traducciones EN de los artículos que publica la automatización (blog-bot).
// La automatización añade aquí UNA entrada por artículo nuevo, con la clave = slug ES,
// en el mismo commit que el artículo en español. Formato: igual que en-4.ts.
import type { BlogPostTranslation } from "@/lib/blog-translations";

export const enAuto: Record<string, BlogPostTranslation> = {
  "cuanto-dura-sesion-grabacion-aprovecharla": {
    title: "How Long Does a Recording Session Last, and How to Get the Most Out of It",
    description:
      "How long a studio recording session lasts, how to split the hours and what to do so you leave with weeks of content without dragging it out.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["recording session", "Madrid studio", "planning", "brand content", "production", "content direction"],
    keyword: "how long is a recording session",
    excerpt:
      "A well-planned 3-hour session beats a 6-hour one with no script. How the time is split and what decides how many pieces you leave with.",
    seoTitle: "How Long Is a Recording Session and How to Use It Well",
    metaDescription:
      "How long a studio recording session lasts: 2 to 4 hours depending on the goal. How to split the time and leave with content for several weeks.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "The question we get most before a booking is how long a session lasts. The short answer: 2 to 4 hours for most personal brands and small teams. Going beyond that rarely adds content and almost always drains energy in front of the camera.",
      },
      {
        type: "paragraph",
        text: "What changes the result isn't the clock, it's what you do inside it. At A0Studios, at Ronda de Atocha 16 in central Madrid, our team directs sessions with a sales mindset: we know which pieces work organically and in ads, and that decides how the hours are split.",
      },
      {
        type: "image",
        src: "/blog/cuanto-dura-sesion-grabacion-aprovecharla/hero.webp",
        alt: "Photo studio set with camera and lights ready for a recording session",
        width: 1920,
        height: 1080,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why session length matters less than it seems" },
      {
        type: "paragraph",
        text: "A session isn't an hourly rental where every minute counts the same. There's setup time, light and sound tests, actual recording and shot changes. Effective recording is usually about 60% of the total.",
      },
      {
        type: "paragraph",
        text: "In front of a camera, most people perform well for about 90 minutes. After that, speech slows down, filler words creep in and takes sound less and less like how you really talk. That's why we prefer two blocks with a break over a marathon.",
      },
      {
        type: "paragraph",
        text: "Our reference: a 3-hour session yields 12 to 15 vertical clips of 30 to 60 seconds, or 2 long videos plus 6 to 8 short ones. If you're also shooting for ads, add 3 different openings per idea.",
      },
      { type: "heading", level: 2, text: "How to run a session well" },
      { type: "heading", level: 3, text: "First half hour: setup and tests" },
      {
        type: "paragraph",
        text: "Light, framing, microphone and a test take. With a Sony A7 and two microphones, it's locked in within 20 to 30 minutes. If you arrive with your outfit decided and the script on your phone, not one minute more is lost.",
      },
      { type: "heading", level: 3, text: "Two recording blocks with a break" },
      {
        type: "paragraph",
        text: "The first block, 60 to 75 minutes, is for what matters most: the main piece or the ads. That's when your energy is highest. After a 10-minute break, the second block goes to organic clips, answers to questions and supporting footage.",
      },
      { type: "heading", level: 3, text: "Last fifteen minutes: review before you leave" },
      {
        type: "paragraph",
        text: "Before packing up, we review the footage and redo doubtful takes. Repeating a sentence today is far cheaper than booking another session for a clip with no sound. We also note which pieces go to editing first in DaVinci Resolve or CapCut.",
      },
      {
        type: "image",
        src: "/blog/cuanto-dura-sesion-grabacion-aprovecharla/mid.webp",
        alt: "Group of people around a camera during a recording",
        width: 1200,
        height: 800,
      },
      { type: "heading", level: 2, text: "When a longer session makes sense" },
      {
        type: "paragraph",
        text: "There are cases where 4 hours or a full day pays off: several spokespeople, outfit changes, product shooting or a quarterly content plan recorded in one visit. But then the schedule is different: fixed breaks, block order and someone watching the clock for you.",
      },
      { type: "heading", level: 2, text: "Common mistakes that stretch a session" },
      {
        type: "list",
        items: [
          "Arriving without knowing what to record and deciding in front of the camera.",
          "Memorizing the script word for word instead of mastering 3 ideas per piece.",
          "Recording everything back to back with no break until performance drops.",
          "Changing outfit or set for every clip without need.",
          "Not separating priorities (ads, main piece) from extras.",
          "Leaving without reviewing the takes and finding an audio fault while editing.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How long does a standard recording session last?",
        answer:
          "Between 2 and 4 hours including setup. With 3 hours you record 12 to 15 short clips, or a few long videos with supporting pieces.",
      },
      {
        type: "faq",
        question: "Is a half-day session worth it?",
        answer:
          "If you have several spokespeople or a three-month content plan, yes. For a single person, 3 well-planned hours and a break halfway are usually enough.",
      },
      {
        type: "faq",
        question: "How much content comes out of a 3-hour session?",
        answer:
          "About 12 to 15 vertical clips of 30 to 60 seconds, or 2 long videos and 6 to 8 short ones. It depends on the script and how many openings you record per idea to test in ads.",
      },
      {
        type: "faq",
        question: "What should I prepare so we don't lose time?",
        answer:
          "The goal of each piece, 3 key ideas per video, your outfit decided and a list ordered by priority. With that, setup and tests stay at half an hour.",
      },
      {
        type: "paragraph",
        text: "If you're not sure how many hours you need, write to us in /#contacto with your goal and the pieces you want, and we'll propose length, blocks and structure before you book a session at A0Studios.",
      },
    ],
  },
  "empezar-grabar-contenido-linkedin-primera-vez": {
    title: "How to Start Recording LinkedIn Content If You've Never Been on Camera",
    description:
      "A guide to recording your first LinkedIn videos with no camera experience: what to say, how to prepare and how much to record in the first session.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["LinkedIn content", "first recording", "Madrid studio", "personal brand", "founders", "content direction"],
    keyword: "record linkedin videos first time",
    excerpt:
      "You don't need to be comfortable on camera to start on LinkedIn. You need one idea per video, a short script and someone to direct the first session.",
    seoTitle: "Record LinkedIn Videos If You've Never Been on Camera",
    metaDescription:
      "How to record LinkedIn videos if you've never been on camera: what to say, how to prepare the first session and how many videos you get in 2 hours.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "Most founders and executives who want to start on LinkedIn share the same block: they've never been on camera and think it shows from the first second. It shows less than you think. What does show is not having anything clear to say.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16 in central Madrid, our team directs many first sessions. We make ads and know which videos move an audience to act, so the session is prepared with a sales mindset, not just aesthetics.",
      },
      {
        type: "image",
        src: "/blog/empezar-grabar-contenido-linkedin-primera-vez/hero.webp",
        alt: "Professional speaking to camera in front of a laptop in an office",
        width: 1920,
        height: 1080,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why starting with video on LinkedIn pays off" },
      {
        type: "paragraph",
        text: "On LinkedIn you compete with text and stock images. A 40-second video of you talking about your industry builds trust before the first meeting: whoever contacts you already knows how you think and how you sound.",
      },
      {
        type: "paragraph",
        text: "You don't need to post five times a week. Two or three videos a week for two months gives you a base. The first month is mostly for loosening up, not for measuring results.",
      },
      {
        type: "paragraph",
        text: "And video pays twice. What you record for organic can later be tested as an ad aimed at decision makers, which is where LinkedIn tends to perform best for B2B.",
      },
      { type: "heading", level: 2, text: "How to do your first recording well" },
      { type: "heading", level: 3, text: "One idea per video, not one topic" },
      {
        type: "paragraph",
        text: "\"Talk about leadership\" isn't an idea. \"Why I stopped holding Monday meetings\" is. Write down 6 concrete ideas before the session, each with a point of view of your own, and each fits in 30 to 60 seconds.",
      },
      { type: "heading", level: 3, text: "A three-sentence script, not three pages" },
      {
        type: "paragraph",
        text: "If you read a full text, you sound like you're reading. Note a hook, the body in two points and a close. With that you speak in your own words and can redo a take if needed. A teleprompter helps, but only if the text is written to be spoken.",
      },
      { type: "heading", level: 3, text: "Record more takes than you think" },
      {
        type: "paragraph",
        text: "The first take is almost never the good one, and that's normal. By the third you've forgotten about the camera. That's why in a 2-hour session we record 8 to 10 videos, of which 6 or 7 get published. A Sony A7 with a lavalier microphone is enough for LinkedIn.",
      },
      {
        type: "image",
        src: "/blog/empezar-grabar-contenido-linkedin-primera-vez/mid.webp",
        alt: "Camera recording a video on a tripod",
        width: 1200,
        height: 800,
      },
      { type: "heading", level: 2, text: "Common mistakes in the first recording" },
      {
        type: "list",
        items: [
          "Memorizing the speech and going blank mid-sentence.",
          "Opening with long introductions instead of going straight to the idea.",
          "Recording handheld on a phone, with no tripod or microphone, and echoey audio.",
          "Choosing generic company topics instead of an opinion of your own.",
          "Cutting every silence and pause until you sound like a robot.",
          "Waiting until you feel comfortable to start: ease comes from recording, not before.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "Do I need previous experience to record video for LinkedIn?",
        answer:
          "No. You need one concrete idea per video and some direction in the first takes. Most people who have never recorded perform well from the third take.",
      },
      {
        type: "faq",
        question: "How long should a LinkedIn video be?",
        answer:
          "To start, between 30 and 60 seconds. It's short enough to hold one idea and long enough to show your judgment. Longer videos can wait until you feel comfortable.",
      },
      {
        type: "faq",
        question: "How many videos come out of a first session?",
        answer:
          "In 2 hours you record about 8 to 10 short videos and publish 6 to 7. That's content for two or three weeks at 2 or 3 posts a week.",
      },
      {
        type: "faq",
        question: "Can I record on my phone, or is a studio better?",
        answer:
          "You can start on a phone if you take care of light and audio. In a studio you gain control over both and someone to direct you, which matters most when you've never been on camera.",
      },
      {
        type: "paragraph",
        text: "If you want to record your first batch of LinkedIn videos with someone directing the session, write to us in /#contacto with your industry and the ideas you have, and we'll prepare the structure with you before you book at A0Studios.",
      },
    ],
  },
  "calcular-retorno-sesion-contenido-recurrente": {
    title: "How to Calculate the Return on a Recurring Content Session",
    description:
      "A method to measure the return on a monthly recording session: cost per piece, which metrics to track and when a recurring session pays off.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["content ROI", "recurring session", "Madrid studio", "brand content", "video metrics", "content direction"],
    keyword: "return on recurring content session",
    excerpt:
      "A monthly recording session is justified with numbers, not feelings. How to calculate cost per piece and what to measure to know if it pays off.",
    seoTitle: "Return on a Recurring Content Session: How to Measure It",
    metaDescription:
      "Return on a recurring content session: how to calculate cost per piece, which metrics to track and when a monthly recording pays off.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "Many people book a recording session every month and after three months can't say whether it paid off. It's not because it doesn't work. It's because nobody decided beforehand which number they would look at.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16 in central Madrid, our team directs recurring sessions for brands and founders. We make ads and know what can be measured and what is noise, so the session is planned with the return calculation from day one.",
      },
      {
        type: "image",
        src: "/blog/calcular-retorno-sesion-contenido-recurrente/hero.webp",
        alt: "Person looking at a laptop with results charts while working",
        width: 1920,
        height: 1280,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why measure the return on a recurring session" },
      {
        type: "paragraph",
        text: "A one-off session can be judged by whether you liked the result. A recurring session is a monthly investment, and a monthly investment gets reviewed with numbers. If you don't, content becomes the first line cut when the budget tightens.",
      },
      {
        type: "paragraph",
        text: "One important nuance: the return of a session isn't visible in the session, it's visible in the pieces that come out of it over the following weeks. That's why you measure in 60 or 90-day windows, not per video.",
      },
      {
        type: "paragraph",
        text: "And it helps to separate two uses. What you publish organically builds trust and demand. What you run as ads is measured by acquisition cost. One session can feed both, but they are judged with different metrics.",
      },
      { type: "heading", level: 2, text: "How to calculate it properly" },
      { type: "heading", level: 3, text: "First, cost per piece" },
      {
        type: "paragraph",
        text: "Add up the total monthly cost: session, editing and your preparation time. Divide it by the pieces published. If a 3-hour session and its editing cost €1,200 and yield 15 clips, each piece costs €80. If only 5 get published, it rises to €240. A session's performance is decided by how many useful pieces it yields, not by how many hours it lasts.",
      },
      { type: "heading", level: 3, text: "Then, one concrete goal per channel" },
      {
        type: "paragraph",
        text: "Pick a single outcome per channel per quarter. On LinkedIn it could be meetings requested by direct message. On Instagram, quote requests. In ads, cost per lead. Looking at views alone tells you little: a video with many views and zero enquiries hasn't delivered a return.",
      },
      { type: "heading", level: 3, text: "Finally, compare against your real alternative" },
      {
        type: "paragraph",
        text: "The useful question isn't whether content makes money, but how much it would cost to get the same another way. If each ad lead costs you €25 and the session's organic content brings 20 enquiries a month, you already have a reference for its value. Also note the enquiries that mention a specific video: it's the most reliable data you'll have.",
      },
      {
        type: "image",
        src: "/blog/calcular-retorno-sesion-contenido-recurrente/mid.webp",
        alt: "Camera on a tripod set up for a studio recording session",
        width: 1920,
        height: 1282,
      },
      { type: "heading", level: 2, text: "Common mistakes when measuring return" },
      {
        type: "list",
        items: [
          "Judging the session after two weeks, when most pieces haven't been published yet.",
          "Counting only followers or views instead of enquiries, meetings or sales.",
          "Not tagging where each contact comes from: without a source field in your CRM there's no way to attribute.",
          "Recording with no plan and publishing only 4 of 15 clips, which sends cost per piece through the roof.",
          "Changing format every month and leaving no time for any of them to be comparable.",
          "Forgetting the value of reuse: an organic clip that works can be tested as an ad.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How long should I wait to see the return?",
        answer:
          "Between 60 and 90 days. In the first month you publish, learn which formats work and adjust. From the second month there's enough data to compare pieces and decide what to repeat.",
      },
      {
        type: "faq",
        question: "Which metric is best for measuring a content session?",
        answer:
          "The one closest to a sale: enquiries received, meetings requested or cost per lead if you run ads. Views and likes help compare pieces with each other, not justify the investment.",
      },
      {
        type: "faq",
        question: "Does a monthly session pay off more than a quarterly one?",
        answer:
          "It depends on your posting pace. If you post 3 times a week, a monthly 3-hour session with 12 to 15 clips gives you just enough material. With a slower pace, a longer quarterly session lowers the cost per piece.",
      },
      {
        type: "faq",
        question: "Can I measure return if I only post organically?",
        answer:
          "Yes, though less precisely. Ask on every first call how they found you and note the video they mention. With three months of those answers you already have a reasonable estimate.",
      },
      {
        type: "paragraph",
        text: "If you want to set up a recurring session with a measurable goal from the start, write to us in /#contacto with your industry, your posting pace and your current cost per lead, and we'll work it out with you before you book at A0Studios.",
      },
    ],
  },
  "estudio-podcast-madrid-expats-founders": {
    title: "Podcast Studio in Madrid for Expats and Founders: How to Record Without the Hassle",
    description:
      "A guide to recording a podcast in Madrid as an expat or international founder: what a studio includes, how to book, which language to record in and what to bring.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["podcast studio", "Madrid", "expats", "founders", "English podcast", "content direction"],
    keyword: "podcast studio madrid expats",
    excerpt:
      "If you live in Madrid without speaking Spanish every day, or you're visiting, recording a podcast in a studio is easier than it looks. What it includes, how to book and what to bring.",
    seoTitle: "Podcast Studio in Madrid for Expats and Founders",
    metaDescription:
      "Podcast studio in Madrid for expats and founders: what a session includes, which language to record in and how to book in the centre, near Atocha.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "A podcast studio in Madrid for expats and international founders is booked like any other: you pick a date, arrive with your ideas and leave with the episode recorded. The only things that change are the language of the conversation and the logistics, and neither is a problem if you prepare ahead.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, central Madrid, we record podcasts in Spanish, in English and mixing both. Our team makes ads and knows which formats move an audience to act, so a session isn't just about recording well: it's planned so the episode also brings you clients.",
      },
      {
        type: "image",
        src: "/blog/estudio-podcast-madrid-expats-founders/hero.webp",
        alt: "Condenser microphone in a podcast studio",
        width: 1920,
        height: 1280,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why record your podcast in a studio and not at home" },
      {
        type: "paragraph",
        text: "Many founders who arrive in Madrid start by recording in the living room or a coworking space. The problem is audio: echo, street noise and a connection that drops. In a studio with acoustic treatment, two microphones and one camera per person, the sound is clean from minute one and doesn't need fixing in editing.",
      },
      {
        type: "paragraph",
        text: "A studio also gives you something you don't have at home: someone directing. A podcast comes out better when an outside person watches the pace, cuts filler words and flags when an answer runs long. That matters even more if you're speaking in a language that isn't your first.",
      },
      {
        type: "paragraph",
        text: "And if you record with video, the same episode becomes 8 to 10 vertical clips for LinkedIn and Instagram. For a founder who wants to get known in a new market, that is the real value of the session.",
      },
      { type: "heading", level: 2, text: "How to organise a session if you don't live in Madrid or don't speak Spanish daily" },
      { type: "heading", level: 3, text: "Language: record in the one you feel most comfortable in" },
      {
        type: "paragraph",
        text: "You choose the language. If your audience is international, record in English. If you want to reach the Spanish market, record in Spanish or alternate both and add subtitles. What matters is that you and your guest understand each other without effort, because it shows in the result.",
      },
      { type: "heading", level: 3, text: "Booking and scheduling" },
      {
        type: "paragraph",
        text: "A single-episode podcast session lasts 2 to 3 hours including setup and tests. If you're only passing through, lock in a date and time before you land and record several episodes in the same visit. With 3 well-planned hours you get two episodes of about 30 minutes and short pieces for social media.",
      },
      { type: "heading", level: 3, text: "Getting here and finding the studio" },
      {
        type: "paragraph",
        text: "We're at Ronda de Atocha 16, on the 7th floor, a few minutes' walk from Atocha station. If you're visiting or bringing guests who don't know the city, it's an easy spot to find from the AVE high-speed train, the Cercanías commuter line and the metro.",
      },
      {
        type: "image",
        src: "/blog/estudio-podcast-madrid-expats-founders/mid.webp",
        alt: "Two people recording a podcast with microphones in a studio",
        width: 1920,
        height: 1267,
      },
      { type: "heading", level: 2, text: "What to bring to the session" },
      {
        type: "list",
        items: [
          "Three to five topics or questions per episode, not a word-for-word script.",
          "A list with each guest's name and company, written the way you want it to appear.",
          "The language of each episode decided in advance.",
          "Plain clothes, no fine stripes or large logos, that look good on camera.",
          "A USB drive or disk to take the files with you, although they can also be sent by link.",
          "Water and a realistic plan: no more than two episodes per 3-hour session.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "Can I record my podcast in English in a Madrid studio?",
        answer:
          "Yes. The studio doesn't dictate the language. You can record in English, in Spanish or mix both. If you want to reach both audiences, the video can be subtitled in the second language.",
      },
      {
        type: "faq",
        question: "How long does a podcast studio session last?",
        answer:
          "Between 2 and 3 hours including setup and sound tests. In that time you record one or two episodes of about 30 minutes, depending on how prepared you arrive.",
      },
      {
        type: "faq",
        question: "Can I record several episodes in one visit?",
        answer:
          "Yes, and it's the most practical option if you're passing through Madrid. The usual plan is two episodes in 3 hours, with a break between them, plus short clips from each.",
      },
      {
        type: "faq",
        question: "What equipment is used to record the podcast?",
        answer:
          "Usually two microphones, one camera per person such as a Sony A7, and post-production in DaVinci Resolve or CapCut. With that the episode comes out in both audio and video.",
      },
      {
        type: "paragraph",
        text: "If you're in Madrid or about to be and want to record your podcast with someone directing the session, write to us in /#contacto with the language, the number of guests and your dates, and we'll propose length and structure before you book at A0Studios.",
      },
    ],
  },
  "donde-grabar-contenido-meta-ads-madrid": {
    title: "Where to Record Content for Meta Ads in Madrid",
    description:
      "What to look for in a Madrid studio to record Meta Ads content: formats, hooks, light, sound and direction with a sales mindset, not just an aesthetic one.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["Meta Ads", "Madrid studio", "ads", "ad content", "UGC", "content direction"],
    keyword: "record meta ads content madrid",
    excerpt:
      "A Meta ad is won in the first 3 seconds and in what you record to test. What the place you record in needs, and who directs you.",
    seoTitle: "Where to Record Content for Meta Ads in Madrid",
    metaDescription:
      "Where to record Meta Ads content in Madrid: what to ask a studio, which pieces to record for testing and why who directs matters more than the space.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are looking for where to record Meta Ads content in Madrid, you probably think of renting a space with good light. That is the least important part. An ad doesn't work because it looks nice; it works because it holds attention for the first 3 seconds and tells the viewer what to do next.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16 in central Madrid, we record ads and organic content in the same penthouse. What makes the difference isn't the place: it's that our team directs the session with a sales mindset, because we work with Meta and TikTok Ads and know which pieces get tested and which stay on the hard drive.",
      },
      {
        type: "image",
        src: "/blog/donde-grabar-contenido-meta-ads-madrid/hero.webp",
        alt: "Studio set with camera and lights ready to record ads",
        width: 1920,
        height: 1080,
        priority: true,
      },
      { type: "heading", level: 2, text: "What content for Meta Ads needs" },
      {
        type: "paragraph",
        text: "Meta splits delivery across the pieces you give it. The more different variants you test, the faster you learn which one holds up. That is why an ad session doesn't aim for one perfect video: it aims for 10 or 15 short clips with different hooks, angles and calls to action.",
      },
      {
        type: "paragraph",
        text: "The most common formats are vertical 9:16 for Reels and Stories, square or 4:5 for the feed, and pieces of 15 to 45 seconds. Everything is recorded assuming the sound may be off, so every important sentence also has to work as a subtitle.",
      },
      {
        type: "paragraph",
        text: "Audio does matter a lot. A clean voice, with a lavalier or an off-frame shotgun mic, raises an ad's credibility more than any camera change. In a studio with acoustic treatment you skip that problem.",
      },
      { type: "heading", level: 2, text: "How to choose where to record" },
      { type: "heading", level: 3, text: "A place that allows several backgrounds and looks in one morning" },
      {
        type: "paragraph",
        text: "To test ads you need to change shot, outfit and background without losing half an hour each time. Ask how many real sets there are and whether you can move the gear. With 2 or 3 different backgrounds, the variants stop looking like the same video on repeat.",
      },
      { type: "heading", level: 3, text: "Gear that doesn't force you to bring your own" },
      {
        type: "paragraph",
        text: "A Sony A7-type camera, two or three lights with intensity control, a teleprompter and 2 microphones cover almost any personal brand or product ad. If the studio only rents you the empty room, you end up paying separately for everything that makes the video look professional.",
      },
      { type: "heading", level: 3, text: "Someone who directs, not just someone who presses record" },
      {
        type: "paragraph",
        text: "This is the part almost nobody asks about and the one that weighs the most. A technician records what you ask for. A director tells you the opening is slow, the benefit arrives late or that shot makes no sense without sound. That difference shows up in your cost per result, not in the aesthetics.",
      },
      {
        type: "image",
        src: "/blog/donde-grabar-contenido-meta-ads-madrid/mid.webp",
        alt: "Phone on a wooden table with a social media app open",
        width: 1200,
        height: 800,
      },
      { type: "heading", level: 2, text: "Common mistakes when recording for Meta Ads" },
      {
        type: "list",
        items: [
          "Recording a single \"well made\" video instead of several hooks to test.",
          "Leaving the main message for second 10, when the viewer has already scrolled on.",
          "Ignoring muted playback: without subtitles or clear gestures, the piece makes no sense.",
          "Renting only the space and finding out later that nobody knows what converts.",
          "Recording horizontally out of habit and cropping to vertical later with the face cut off.",
          "Not recording organic versions of the same ideas too, which come almost free in the same session.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How many clips should I record to test ads on Meta?",
        answer:
          "Between 10 and 15 short clips are usually enough for a first batch: 3 or 4 ideas with 3 different hooks each. A 2 to 3 hour session covers it well.",
      },
      {
        type: "faq",
        question: "Do I need a studio or is a phone enough?",
        answer:
          "A phone works for UGC-style content. For brand or founder ads, a studio gives you controlled light, clean audio and repeatability between sessions, which matters when you want to scale what works.",
      },
      {
        type: "faq",
        question: "Can I use the same session for organic and ads?",
        answer:
          "Yes, and it is the most efficient option. The same ideas are recorded with a natural tone for organic and with a sharper hook and call to action for ads.",
      },
      {
        type: "faq",
        question: "Do you include editing and subtitles?",
        answer:
          "It depends on the service. You can book recording only, recording plus editing, or full production with script and strategy. Editing is done in DaVinci Resolve or CapCut, with subtitles designed for watching without sound.",
      },
      {
        type: "paragraph",
        text: "If you are going to invest in Meta Ads and want to record with someone who knows what gets tested and what gets dropped, write to us in /#contacto with your product and your goal, and we'll propose pieces, length and structure before you book a session at A0Studios.",
      },
    ],
  },
  "grabacion-contenido-abogados-despachos-madrid": {
    title: "Recording Video Content for Lawyers and Law Firms in Madrid",
    description:
      "How to record video content for lawyers and law firms in Madrid: which formats work, how to explain the law without jargon and how to organise the session.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["lawyers", "law firms", "Madrid studio", "personal brand", "professional video", "content direction"],
    keyword: "video content for lawyers madrid",
    excerpt:
      "A lawyer doesn't need to look like an influencer; clients need to understand their problem and trust the person. What to record, how and where in Madrid.",
    seoTitle: "Video Content for Lawyers and Law Firms in Madrid",
    metaDescription:
      "Video content for lawyers and law firms in Madrid: formats that build trust, how to explain without jargon and how to get 12 pieces from one session.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "Video content for lawyers and law firms in Madrid works when each clip answers one concrete question from a potential client in under 90 seconds. No dancing or chasing trends: you need to explain a real problem clearly and show that you know the subject.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16 in central Madrid, we record professionals who sell trust, not entertainment. Our team directs the session with a sales mindset: which question attracts a client, which sentence makes them book a consultation and what gets cut because it only sounds like a textbook.",
      },
      {
        type: "image",
        src: "/blog/grabacion-contenido-abogados-despachos-madrid/hero.webp",
        alt: "Lawyer in a suit working at an office desk while a colleague assists",
        width: 1920,
        height: 1280,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why video matters for legal services" },
      {
        type: "paragraph",
        text: "Hiring a lawyer is a trust decision made with little information. People looking for a firm compare websites, check profiles and, if they see someone explaining a case calmly, that person starts ahead. A 60-second video shows tone, confidence and approachability, which text cannot.",
      },
      {
        type: "paragraph",
        text: "Short video is also reusable: the same clip works on LinkedIn, on the Google profile, on each practice-area page and in ads aimed at people who have the problem right now. One well-planned session covers months of presence.",
      },
      { type: "heading", level: 2, text: "How to record legal content without boring people" },
      { type: "heading", level: 3, text: "One question, one answer, one next step" },
      {
        type: "paragraph",
        text: "Each piece opens with the doubt as a client would phrase it (\"can I be fired while on sick leave?\"), answers in 3 or 4 sentences and ends with what to do now. If you need more than 90 seconds, make it two videos.",
      },
      { type: "heading", level: 3, text: "Plain language, firm-level rigour" },
      {
        type: "paragraph",
        text: "You can be precise without reciting articles. Cite the rule only when it adds credibility and explain the rest the way you would in a first meeting. A teleprompter with key points, not a closed script, avoids the reading tone.",
      },
      { type: "heading", level: 3, text: "Sober image, clean sound" },
      {
        type: "paragraph",
        text: "A neutral or real-office background, soft light on the face and a discreet lavalier are enough. With a Sony A7-type camera, 2 microphones and 2 or 3 different backgrounds, one lawyer can look like they have several settings in a single morning.",
      },
      {
        type: "image",
        src: "/blog/grabacion-contenido-abogados-despachos-madrid/mid.webp",
        alt: "Several people gathered around a laptop at a work table",
        width: 1200,
        height: 800,
      },
      { type: "heading", level: 2, text: "Common mistakes when recording for a law firm" },
      {
        type: "list",
        items: [
          "Opening with the firm's introduction instead of the client's problem.",
          "Reciting the law without translating it into a practical consequence.",
          "Promising results: advertising rules for lawyers limit it and it hurts credibility.",
          "Recording one long corporate video instead of several short pieces per practice area.",
          "Neglecting audio: an echoey room makes the lawyer sound less reliable.",
          "Not closing with a clear action towards /#contacto, the Google profile or a phone call.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How many videos can a lawyer record in one session?",
        answer:
          "In 2 or 3 hours it is realistic to leave with 10 or 12 clips of 45 to 90 seconds if the script is ready. The best approach is to group them by practice area and prepare the questions beforehand.",
      },
      {
        type: "faq",
        question: "Do partners need to appear on camera?",
        answer:
          "Not always, but it helps: clients hire people. One partner per area can record, and the rest of the team can appear in pieces about how a case is handled.",
      },
      {
        type: "faq",
        question: "Can I record without breaching professional ethics rules?",
        answer:
          "Yes, if the content is informative, promises no results and shows no identifiable client cases. Review each script against the rules of your bar association.",
      },
      {
        type: "faq",
        question: "Do you include editing and subtitles?",
        answer:
          "You can book recording only, recording plus editing, or full production. We edit in DaVinci Resolve or CapCut with subtitles, because a large share of views happen without sound.",
      },
      {
        type: "paragraph",
        text: "If you run a firm in Madrid and want to record pieces that explain your practice areas well, write to us in /#contacto with your specialty and the type of client you want, and we'll propose formats, length and structure before you book a session at A0Studios.",
      },
    ],
  },
  "plato-grabacion-madrid-estudio-rodaje": {
    title: "Film Set and Studio Rental in Madrid: How to Choose",
    description:
      "Renting a film set in Madrid: how a soundstage, a filming studio and a penthouse studio differ, what it costs and what to check before you book.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["film set", "filming studio", "Madrid studio", "hourly rental", "record ads", "content direction"],
    keyword: "film set rental madrid",
    excerpt:
      "Soundstage, filming studio or a penthouse with natural light: what you actually need to record ads, VSLs or organic content in Madrid without overpaying.",
    seoTitle: "Film Set and Studio Rental in Madrid: How to Choose",
    metaDescription:
      "Film set rental in Madrid: soundstage vs filming studio vs penthouse studio, what to check before booking and when each option makes sense.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "A film set in Madrid is a space fitted with lighting, sound and backdrops so you can shoot without relying on a location. For ads, VSLs or brand content you rarely need a full soundstage: a small, well-equipped filming studio rented by the hour is enough.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, on Ronda de Atocha 16 in central Madrid, we record in a penthouse studio with natural light and controlled backdrops. Our team directs the session with a sales mindset: choosing where to shoot matters, but knowing which shot makes someone buy matters more.",
      },
      {
        type: "image",
        src: "/blog/plato-grabacion-madrid-estudio-rodaje/hero.webp",
        alt: "Film set with lights and lighting equipment ready for a shoot",
        width: 1920,
        height: 1280,
        priority: true,
      },
      { type: "heading", level: 2, text: "Soundstage, filming studio and penthouse studio: what changes" },
      {
        type: "paragraph",
        text: "A classic soundstage is a large warehouse with a cyclorama, a lighting grid and a lot of technical gear. It suits series, big-budget advertising or complex sets. It is usually rented by the full day and often requires hiring crew separately.",
      },
      {
        type: "paragraph",
        text: "A small filming studio, from 30 to 80 square metres, covers about 90% of what brands and creators ask for: interviews, ads with one or two people, product shots, video podcasts. A penthouse studio adds natural light and a more polished look without building a set.",
      },
      {
        type: "paragraph",
        text: "If your piece is one person talking to camera, a product on a table or a conversation between two people, paying for a large soundstage means paying for square metres that never appear in frame.",
      },
      { type: "heading", level: 2, text: "How to choose a film set or filming studio in Madrid" },
      { type: "heading", level: 3, text: "Define the shot before you look for a venue" },
      {
        type: "paragraph",
        text: "Decide whether you shoot close-ups, medium shots or a wide shot with movement. A close-up on a neutral backdrop fits any studio. A wide shot with two people walking needs real depth. The shot sets the size you need, not the other way round.",
      },
      { type: "heading", level: 3, text: "Check light, sound and backdrops, not just photos" },
      {
        type: "paragraph",
        text: "Ask which lights the rental includes, whether the room echoes, how many backdrops you can swap and whether there is enough power. With a Sony A7, 2 microphones and 3 different backdrops you get several looks in one morning. A beautiful studio with bad sound costs you more in editing.",
      },
      { type: "heading", level: 3, text: "Compare the hourly price with what is really included" },
      {
        type: "paragraph",
        text: "A cheap rental that excludes lighting, an operator or loading access ends up expensive. Ask about the minimum duration, whether setup counts as billable time and whether you can arrive early. For a 3-hour session, plan one extra hour for setup.",
      },
      {
        type: "image",
        src: "/blog/plato-grabacion-madrid-estudio-rodaje/mid.webp",
        alt: "Camera operator filming a person in an indoor studio",
        width: 1200,
        height: 800,
      },
      { type: "heading", level: 2, text: "Common mistakes when renting a film set" },
      {
        type: "list",
        items: [
          "Booking a huge soundstage to record one person talking to camera.",
          "Assuming lights, backdrops and an operator are included without asking.",
          "Not counting setup and teardown time inside the hours you pay for.",
          "Choosing from the photo of the space without hearing how the room sounds.",
          "Arriving without a script or shot list and paying for hours of improvising.",
          "Thinking only about the space and forgetting who directs the session with a sales mindset.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How much does it cost to rent a film set in Madrid?",
        answer:
          "It depends on size and what is included. A small studio by the hour is far cheaper than a warehouse soundstage by the full day. Always ask for a quote with lighting, operator and setup itemised.",
      },
      {
        type: "faq",
        question: "Do I need a cyclorama to record ads?",
        answer:
          "Not always. For ads with one or two people and a product, a neutral backdrop or a simple set is enough. A cyclorama pays off if you shoot full-body or use a green screen.",
      },
      {
        type: "faq",
        question: "Can I rent just the space, without equipment?",
        answer:
          "It depends on the studio. At A0Studios you can book recording only, recording plus editing, or full production, depending on what you already have covered.",
      },
      {
        type: "faq",
        question: "How long should a session be?",
        answer:
          "For 8 to 12 short clips, a 3-hour session plus one hour of setup is usually enough if you arrive with a script and shot list ready.",
      },
      {
        type: "paragraph",
        text: "If you are looking for a film set or filming studio in Madrid and want someone to direct the session, write to us at /#contacto with the type of piece, the number of people and your dates, and we will propose the format, duration and shot plan before you book at A0Studios.",
      },
    ],
  },
  "que-llevar-sesion-grabacion-atico-madrid": {
    title: "What to Bring to a Recording Session in a Madrid Penthouse Studio",
    description:
      "What to bring to a recording session in Madrid: clothes, script, ID, water and your own gear. A practical checklist for a penthouse studio shoot.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["what to bring", "Madrid penthouse", "Madrid studio", "recording session", "session prep", "brand content"],
    keyword: "what to bring to a recording session",
    excerpt:
      "Clothes, script, ID, water and a plan B: what to bring to a recording session in a Madrid penthouse studio, including if you are visiting from abroad.",
    seoTitle: "What to Bring to a Recording Session in Madrid",
    metaDescription:
      "What to bring to a recording session in a Madrid penthouse studio: clothes, script, your own gear and arrival logistics. A checklist to save hours.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "For a recording session in a Madrid penthouse studio, bring three essentials: your script or idea list on your phone, 2 or 3 solid-colour outfits and photo ID to enter the building. Add water and you have solved 90% of what makes sessions lose time.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team sees a 3-hour session lose 40 minutes every week because something basic was missing. We direct sessions with a sales mindset, and part of that is making sure you arrive with no loose ends, especially if you are visiting from another country.",
      },
      {
        type: "image",
        src: "/blog/que-llevar-sesion-grabacion-atico-madrid/hero.webp",
        alt: "Camera operator on a shoot, an example of a studio recording session",
        width: 1920,
        height: 1280,
        priority: true,
      },
      { type: "heading", level: 2, text: "What to bring to a recording session: the essentials" },
      {
        type: "paragraph",
        text: "Think in three blocks: what appears on camera, what you say and what keeps you sharp for three hours. If those are covered, the studio handles the rest: camera, light, microphones and backdrops.",
      },
      {
        type: "paragraph",
        text: "What you do not need to bring: a tripod, lights or a microphone. At A0Studios we shoot with a Sony A7, two microphones, natural light and studio lights. Only bring your own gear if it is part of the piece, such as a product or a laptop with a demo.",
      },
      {
        type: "paragraph",
        text: "If it is your first time on camera, tell us beforehand. We adjust the pace, start with the easiest material and leave the hardest lines for the end.",
      },
      { type: "heading", level: 2, text: "How to prepare before you come up to the penthouse" },
      { type: "heading", level: 3, text: "Clothes and look: what works on camera" },
      {
        type: "paragraph",
        text: "Bring 2 or 3 solid-colour options in mid tones. Avoid thin stripes, small checks and pure white, which clip or create moire. If you are shooting ads and organic content on the same day, changing your shirt gives the feel of two different days without a second session.",
      },
      { type: "heading", level: 3, text: "Script, ideas and references" },
      {
        type: "paragraph",
        text: "Bring the script on your phone or printed, plus a list of 8 to 12 ideas in priority order. You do not need to memorise it: we record in short blocks of 30 to 60 seconds. If you have ads you like, save 3 links so we can see what you want to replicate.",
      },
      { type: "heading", level: 3, text: "Logistics: arrival, access and breaks" },
      {
        type: "paragraph",
        text: "We are at Ronda de Atocha 16, a few minutes on foot from Atocha station, on the 7th floor. Arrive 10 minutes early with photo ID and water. Plan a 10-minute break halfway and a light meal beforehand: recording hungry shows in your voice.",
      },
      {
        type: "image",
        src: "/blog/que-llevar-sesion-grabacion-atico-madrid/mid.webp",
        alt: "Two people being interviewed in a studio with lights and microphones set up",
        width: 1200,
        height: 800,
      },
      { type: "heading", level: 2, text: "Common mistakes when arriving at a shoot" },
      {
        type: "list",
        items: [
          "Arriving without a script and deciding what to say on camera while the clock runs.",
          "Bringing loud patterns, big logos or pure white clothing.",
          "Showing up with no time to spare and starting the session stressed.",
          "Forgetting the product, laptop or materials that appear on screen.",
          "Not drinking water or eating beforehand, then a dry throat an hour in.",
          "Assuming the studio solves everything and not asking what to record to actually sell.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "Do I need to bring my own camera or microphone?",
        answer:
          "No. At A0Studios we provide the camera, lights, microphones and backdrops. Only bring gear if it is part of what is being filmed, like a product or an on-screen demo.",
      },
      {
        type: "faq",
        question: "What should I wear to record in a studio?",
        answer:
          "Solid colours in mid tones: blue, green, grey, burgundy. Avoid thin stripes, small checks and pure white. Bring 2 or 3 options and choose on the day.",
      },
      {
        type: "faq",
        question: "Can I bring people with me to the session?",
        answer:
          "Yes, but keep it small. One or two people who help with the script or the product add value. A large group tends to distract and makes the session longer.",
      },
      {
        type: "faq",
        question: "Should I arrive before my booked time?",
        answer:
          "Arrive about 10 minutes early to come up to the penthouse, drop your things and change. That way the booked hour is for recording, not for access.",
      },
      {
        type: "paragraph",
        text: "If you have a session in Madrid and want to know what to bring for your type of piece, write to us at /#contacto with the format, the number of people and the date, and we will send you a specific list before your session at A0Studios.",
      },
    ],
  },
  "estudio-grabar-reels-tiktok-madrid": {
    title: "Studio to Record Reels and TikToks in Madrid: 15 Clips in One Morning",
    description:
      "A studio to record reels and TikToks in Madrid: what you need, how long a session lasts and how to shoot 15 vertical clips in 3 hours with ad-minded direction.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["reels studio Madrid", "record TikToks", "vertical video", "organic content", "recording session", "Madrid studio"],
    keyword: "studio for reels and tiktoks",
    excerpt:
      "A Madrid studio for reels and TikToks gives you light, sound and direction to shoot 12 to 15 vertical clips in a single 3-hour session.",
    seoTitle: "Studio to Record Reels and TikToks in Madrid",
    metaDescription:
      "Studio to record reels and TikToks in Madrid: 12-15 vertical clips in 3 hours, with light, sound and direction built to sell. A practical guide.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "A studio to record reels and TikToks in Madrid is worth it if you want 12 to 15 vertical clips from a single 3-hour session, with controlled light and sound and someone directing you. Filming at home works for one clip, not for a month of content.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team shoots reels and TikToks on a Sony A7 in vertical, with two microphones, natural light and studio lights. We direct sessions with a sales mindset: every clip has a hook in the first 2 seconds and a reason to exist, not just a good image.",
      },
      {
        type: "image",
        src: "/blog/estudio-grabar-reels-tiktok-madrid/hero.webp",
        alt: "Cinema camera with monitor and softbox on an interview set, an example of a studio for recording vertical video",
        width: 1920,
        height: 1080,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why record reels and TikToks in a studio instead of at home" },
      {
        type: "paragraph",
        text: "A phone at home gives an acceptable image, but the camera is not the problem: it is changing light, room echo and filming alone with nobody telling you that hook does not hook. A bad clip costs the same to edit as a good one.",
      },
      {
        type: "paragraph",
        text: "In a studio you solve in one morning what takes three weeks of attempts at home. We set up a fixed backdrop, light and sound, and record in blocks of 30 to 60 seconds. Change your shirt and it looks like a different shooting day.",
      },
      {
        type: "paragraph",
        text: "Also, an organic reel and a TikTok share about 80% of the footage. One session can cover Instagram, TikTok and YouTube Shorts, with 3 or 4 clips reserved in an ad format for Meta and TikTok Ads.",
      },
      { type: "heading", level: 2, text: "How to run a reels and TikTok session properly" },
      { type: "heading", level: 3, text: "Plan 12 to 15 clips, not one" },
      {
        type: "paragraph",
        text: "Before you come up to the penthouse we define a list of 12 to 15 ideas in three groups: authority clips (you explain something), proof clips (you show a result) and sales clips (you call to action). In 3 hours that is about 12 minutes per clip, retakes included.",
      },
      { type: "heading", level: 3, text: "Shoot vertical from the start" },
      {
        type: "paragraph",
        text: "The camera is set to 9:16 from the first shot, not cropped afterwards. We watch the margins: captions and app buttons cover the bottom and the right edge, so the face and key text stay in the centre.",
      },
      { type: "heading", level: 3, text: "The hook, the pace and the ending" },
      {
        type: "paragraph",
        text: "The first 2 seconds decide whether someone keeps watching. We write the hook before recording and shoot it 3 times in different tones. Then short sentences, a cut every 3 to 5 seconds and an ending with a single action: comment, save or message.",
      },
      {
        type: "image",
        src: "/blog/estudio-grabar-reels-tiktok-madrid/mid.webp",
        alt: "Camera with a ring light, typical gear for shooting vertical clips for reels and TikToks",
        width: 1200,
        height: 800,
      },
      { type: "heading", level: 2, text: "Common mistakes when recording reels and TikToks in a studio" },
      {
        type: "list",
        items: [
          "Recording a single clip per session and paying for a studio hour on something that would have worked at home.",
          "Arriving without a script and deciding the hook on camera while the clock runs.",
          "Shooting horizontal and cropping to vertical later, losing quality and framing.",
          "Copying another account's format without adapting it to your offer or your customer.",
          "Not thinking about ads: an organic clip that works can be reused as a paid creative.",
          "Editing without captions, when a large share of reels are watched on mute.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How many reels and TikToks can I record in one session?",
        answer:
          "Between 12 and 15 clips of 20 to 45 seconds in a 3-hour session, if you arrive with a script and idea list. Unprepared, the number drops to 6 or 8.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own camera or microphone?",
        answer:
          "No. At A0Studios we provide the camera, lights, microphones and backdrops. Only bring what appears on screen, like a product, a laptop or your outfits.",
      },
      {
        type: "faq",
        question: "Can the same clips work for Instagram, TikTok and YouTube Shorts?",
        answer:
          "Yes, the vertical 9:16 format is the same. Text, captions and sometimes duration change, but the footage is reused in full.",
      },
      {
        type: "faq",
        question: "Can I use these clips as Meta or TikTok ads?",
        answer:
          "Yes, and it is best planned in advance. We record 3 or 4 clips with an ad structure (problem, proof, call to action) so they also work as paid creatives.",
      },
      {
        type: "paragraph",
        text: "If you are looking for a studio to record reels and TikToks in Madrid and want someone to direct the session with a sales mindset, write to us at /#contacto with your sector, the number of clips you need and your dates, and we will propose the format and shot plan before you book at A0Studios.",
      },
    ],
  },
  "grabar-contenido-asesorias-consultoras-madrid": {
    title: "Recording Content for Accounting and Consulting Firms in Madrid: Which Videos Bring Clients",
    description:
      "How to record content for an accounting, tax or consulting firm in Madrid: which videos attract clients, how long the session takes and how to get a month of pieces.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["content for advisory firms", "Madrid consultancies", "B2B video", "professional services", "recording session", "Madrid studio"],
    keyword: "content for consulting firms",
    excerpt:
      "An advisory or consulting firm doesn't sell something you can see: it sells trust. Which videos build it and how to record them in a single session in Madrid.",
    seoTitle: "Recording Content for Accounting and Consulting Firms",
    metaDescription:
      "Recording content for accounting and consulting firms in Madrid: which videos bring clients, how long the session takes and how to get a month of pieces.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "The video content that works best for an accounting or consulting firm in Madrid is short clips where a partner explains one concrete client problem: a tax deadline, a common mistake, a decision. A 3-hour session yields 10 to 12 pieces, enough for a month.",
      },
      {
        type: "paragraph",
        text: "These businesses sell trust before service, and trust is built by seeing and hearing the person who will handle your numbers. At A0Studios, at Ronda de Atocha 16, our team directs the session with a sales mindset: every piece has a goal, not just a good-looking frame.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-asesorias-consultoras-madrid/hero.webp",
        alt: "Professional speaking to camera in an office, example of a video for an advisory or consulting firm",
        width: 1920,
        height: 1080,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why video works for advisory and consulting firms" },
      {
        type: "paragraph",
        text: "Anyone looking for a tax advisor or consultancy compares several, and almost all of them say the same on their website: experience, proximity, professionalism. A two-minute video explaining how a regulatory change affects a freelancer shows judgement better than any paragraph.",
      },
      {
        type: "paragraph",
        text: "B2B content also has long cycles. A LinkedIn clip watched today can turn into a call three months from now, when the client finally needs to change advisor. That is why it pays to record pieces that don't expire in a week.",
      },
      {
        type: "paragraph",
        text: "The third reason is the team. If the client already knows the face of the partner and of the person who will serve them every month, the first meeting starts with trust. It is the same principle we describe in our guide to video for sales meetings: arrive with half the convincing already done.",
      },
      { type: "heading", level: 2, text: "How to record content for an advisory or consulting firm" },
      { type: "heading", level: 3, text: "Authority pieces: one question, one answer" },
      {
        type: "paragraph",
        text: "This is the base format: 45 to 90 seconds answering a real client question. We pull the questions from the emails and calls of the past week, not from what sounds interesting. Six of these pieces give you material for a month on LinkedIn and Instagram.",
      },
      { type: "heading", level: 3, text: "Team pieces: who you are and how you work" },
      {
        type: "paragraph",
        text: "A 60 to 90 second video per partner or manager, explaining who they help and what the first month of work looks like. You record it once and use it on the website, in proposals and in the email signature. With 3 or 4 people that is about one hour of shooting.",
      },
      { type: "heading", level: 3, text: "Sales pieces: for ads and for the sales team" },
      {
        type: "paragraph",
        text: "We reserve 2 or 3 clips with an ad structure: problem, proof and call to action, built for Meta Ads or LinkedIn Ads aimed at small businesses and freelancers in Madrid. This is where direction from someone who makes ads sets us apart from simply renting a space.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-asesorias-consultoras-madrid/mid.webp",
        alt: "Sony camera on a tripod, gear for recording corporate videos for professional services",
        width: 1200,
        height: 800,
      },
      { type: "heading", level: 2, text: "Common mistakes when recording content for professional services" },
      {
        type: "list",
        items: [
          "Using technical jargon your client doesn't use: if you wouldn't say it on a call, don't say it on camera.",
          "Recording generic tip videos that any competitor can repeat without changing a word.",
          "Stretching each piece to 4 or 5 minutes, when most viewers drop off before the first minute.",
          "Including regulatory deadlines or figures that expire and leave the video outdated within weeks.",
          "Always featuring the same partner instead of the team that actually serves the client.",
          "Recording without thinking about ads and missing the chance to reuse the best piece as a paid creative.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How many videos can an advisory firm record in one session?",
        answer:
          "Between 10 and 12 pieces of 45 to 90 seconds in 3 hours, if you arrive with the client questions prepared. With team videos included, the session stretches to 4 hours.",
      },
      {
        type: "faq",
        question: "Do I need a script for each video?",
        answer:
          "A short outline of 4 or 5 ideas per piece works better than a read-out text. We prepare it with you before the session and use a teleprompter only for the sales pieces.",
      },
      {
        type: "faq",
        question: "What do I do about regulatory information that keeps changing?",
        answer:
          "Record pieces about criteria and common mistakes, which last for years, and keep figures and deadlines for short posts. That way the video doesn't go stale after two months.",
      },
      {
        type: "faq",
        question: "Can I use these videos to win clients with ads?",
        answer:
          "Yes. We record 2 or 3 clips with an ad structure for Meta or LinkedIn Ads, targeted at small businesses and freelancers in Madrid, alongside the organic pieces from the same session.",
      },
      {
        type: "paragraph",
        text: "If you run an advisory or consulting firm in Madrid and want to record a month of content in one morning, write to us at /#contacto with your sector, how many partners will be on camera and your dates, and A0Studios will propose the piece plan before you book.",
      },
    ],
  },
  "estudio-contenido-madrid-cerca-atocha-como-llegar-reservar": {
    title: "Content Studio in Madrid Near Atocha: How to Get There and How to Book",
    description:
      "Content studio in Madrid near Atocha station: how to reach Ronda de Atocha 16 (7th floor), how to book a recording session and what to expect on the day.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["Madrid studio Atocha", "how to get there", "book a studio", "Madrid penthouse", "content studio", "recording session"],
    keyword: "content studio near atocha",
    excerpt:
      "A0Studios is at Ronda de Atocha 16, 7th floor, a few minutes' walk from Atocha station. How to get there, how to book and what happens between your first message and the shoot.",
    seoTitle: "Content Studio in Madrid Near Atocha Station",
    metaDescription:
      "Content studio in Madrid near Atocha: how to reach Ronda de Atocha 16, 7th floor, and how to book your recording session step by step.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "A0Studios is a content studio in central Madrid, at Ronda de Atocha 16, 7th floor, a few minutes' walk from Atocha station. You can arrive by train, metro or on foot, and you book by writing to us at /#contacto with the type of piece, the number of people and your dates.",
      },
      {
        type: "paragraph",
        text: "If you are coming from another city or another country, Atocha puts high-speed trains, commuter rail and metro in a single place. Our team directs every session with a sales mindset, so the only things you need to sort out beforehand are how to get here and what you want to record.",
      },
      {
        type: "image",
        src: "/blog/estudio-contenido-madrid-cerca-atocha-como-llegar-reservar/hero.webp",
        alt: "Aerial view of the Madrid skyline at dusk, with tall buildings and an orange sky",
        width: 1920,
        height: 1275,
        priority: true,
      },
      { type: "heading", level: 2, text: "Where the studio is and how to reach it from Atocha" },
      {
        type: "paragraph",
        text: "The studio is in a penthouse at Ronda de Atocha 16, on the 7th floor. It is a central, well-connected area, a few minutes' walk from Atocha station, where the high-speed and commuter trains arrive.",
      },
      {
        type: "paragraph",
        text: "If your team is bringing product, clothing or boxes, tell us in advance: we will explain how to enter and how much time to allow for carrying the material up. If everything fits in a backpack, nothing special is needed.",
      },
      {
        type: "paragraph",
        text: "Arrive 10 minutes before your booked time and bring photo ID for building access, so the paid hour is spent recording. For more on what to pack, read our guide to what to bring to a recording session in a Madrid penthouse, at /en/blog/what-to-bring-recording-session-madrid.",
      },
      { type: "heading", level: 2, text: "How to book a recording session at A0Studios" },
      { type: "heading", level: 3, text: "Step 1: tell us what you want to record" },
      {
        type: "paragraph",
        text: "Write to us at /#contacto with three details: what you are recording (ads, a VSL, reels, a podcast, a corporate video), how many people will be on camera and when you need it. That is enough for us to tell you whether it fits a 2 to 4 hour session.",
      },
      { type: "heading", level: 3, text: "Step 2: we choose the service and the date" },
      {
        type: "paragraph",
        text: "We work with three formats: Recording Only, Recording + Editing and Full Production. If you are unsure which one you need, we cover it in a short call and recommend the one that fits your goal, not the biggest one.",
      },
      { type: "heading", level: 3, text: "Step 3: we prepare the session with you" },
      {
        type: "paragraph",
        text: "Before shoot day we review the script or idea list, references and anything that appears on screen. We shoot with a Sony A7, two microphones and natural light plus lamps, and the studio provides all the equipment. You bring plain clothing and something to say.",
      },
      {
        type: "image",
        src: "/blog/estudio-contenido-madrid-cerca-atocha-como-llegar-reservar/mid.webp",
        alt: "Cinema camera on a film set with lights, ready for a studio recording session",
        width: 1920,
        height: 1080,
      },
      { type: "heading", level: 2, text: "When a central studio like this makes sense" },
      {
        type: "paragraph",
        text: "A studio near Atocha pays off if your team travels in from several cities, if you arrive by train on the day of the shoot or if you record with guests who do not know Madrid. It removes transport friction and leaves more energy for the camera.",
      },
      {
        type: "paragraph",
        text: "It also fits if you are looking for somewhere to record ads or organic content with someone who directs with a sales eye, not only an aesthetic one. That is the A0Studios difference: technical direction from people who make ads and know what converts.",
      },
      { type: "heading", level: 2, text: "Common mistakes when booking a studio in Madrid" },
      {
        type: "list",
        items: [
          "Booking without knowing which pieces you will record and deciding on the clock.",
          "Underestimating the trip from the station and starting the session in a rush.",
          "Not mentioning that you are bringing product, boxes or more than 3 people.",
          "Booking one hour when you need 3 to get a batch of clips.",
          "Choosing on price alone and not asking who directs the session.",
          "Leaving editing for later without deciding whether the studio handles it.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "Where exactly is A0Studios?",
        answer:
          "At Ronda de Atocha 16, 7th floor, in central Madrid, a few minutes' walk from Atocha station. We send access instructions when your booking is confirmed.",
      },
      {
        type: "faq",
        question: "How long does a recording session last?",
        answer:
          "Between 2 and 4 hours for most personal brands and small teams. In 3 hours you can record 12 to 15 vertical clips if you arrive with your ideas prepared.",
      },
      {
        type: "faq",
        question: "How do I book a session?",
        answer:
          "Write to us at /#contacto with the type of piece, the number of people and your dates. We reply with a proposed service and schedule before anything is confirmed.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. The studio provides cameras, lighting, microphones and backdrops. Bring your own gear only if it is part of what you are recording, such as a product or a demo.",
      },
      {
        type: "paragraph",
        text: "If you are looking for a content studio near Atocha, write to us at /#contacto with what you want to record, how many of you are coming and when, and A0Studios will propose a schedule and format before you book.",
      },
    ],
  },
  "grabar-contenido-inmobiliarias-madrid": {
    title: "Video Content for Real Estate Agencies in Madrid: What Works and How to Record It in a Studio",
    description:
      "How to record video content for real estate agencies in Madrid: which pieces work, how to film your sales team in a studio and how to get a month of video in one morning.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["Madrid real estate", "property video", "recording studio", "content for agents", "seller leads", "reels"],
    keyword: "real estate video content madrid",
    excerpt:
      "Property tours are filmed at the property. The content that wins seller leads and builds trust is filmed in a studio. Which pieces work and how to get them in a single morning.",
    seoTitle: "Real Estate Video Content in Madrid: Studio Guide",
    metaDescription:
      "Real estate video content in Madrid: which pieces win seller leads and how to film your sales team in a studio in a single morning.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "The best way to record video content for a real estate agency in Madrid is to split it into two jobs: property tours are filmed on site, while authority content (advice, market updates, answers to seller questions) is filmed in a studio with good audio and direction. That builds trust, not just views.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team films agents and office directors in 2 to 3 hour sessions. We direct with a sales mindset: every piece has to bring in owners who want to sell or buyers who get in touch, not just likes.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-inmobiliarias-madrid/hero.webp",
        alt: "Modern living room with a television, armchair and abstract framed art, an example of a home interior",
        width: 1920,
        height: 1016,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why most real estate content fails" },
      {
        type: "paragraph",
        text: "Almost every agency posts the same thing: the property, the price and a tour with background music. It helps the buyer of that one flat, but it builds no brand and wins no sellers. An owner who wants to sell decides who to call by who earned their trust before they needed anyone.",
      },
      {
        type: "paragraph",
        text: "That is where the agent's face comes in. A 45-second video explaining how a sale price is set in a specific neighbourhood, or which mistakes make a flat sit on the market for months, builds authority. It is easier to film sitting in front of a camera with a decent microphone than in an echoing living room.",
      },
      {
        type: "paragraph",
        text: "There is a practical problem too: filming in empty flats sounds bad. Unfurnished rooms bounce sound and the light changes within half an hour. In a studio you control both and can record 12 to 15 clips with the same look, which keeps your profile consistent.",
      },
      { type: "heading", level: 2, text: "How to record real estate content in a studio" },
      { type: "heading", level: 3, text: "Pieces that win seller leads" },
      {
        type: "paragraph",
        text: "Think of the questions you get on the first call: how much is my flat worth, how long will it take to sell, which documents do I need, is it worth renovating first. Each one is a 30 to 60 second clip. Eight questions give you two months of posts.",
      },
      { type: "heading", level: 3, text: "Pieces for buyers and investors" },
      {
        type: "paragraph",
        text: "For buyers, area videos work: what is paid per square metre in each neighbourhood, what mortgage you can get, or what changes if you buy to let. They can be filmed standing against a clean backdrop and finished with property footage as b-roll.",
      },
      { type: "heading", level: 3, text: "Team and brand pieces" },
      {
        type: "paragraph",
        text: "If your agency has 4 or 5 agents, film each one in the same session: an introduction, a specialty and a story about how they work. It is brand content they later reuse on LinkedIn, on your website and in lead-generation ads. One morning of filming covers the whole team.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-inmobiliarias-madrid/mid.webp",
        alt: "Bright living room with a large window, a reference for a home space with natural light",
        width: 1920,
        height: 1200,
      },
      { type: "heading", level: 2, text: "Common mistakes when filming for a real estate agency" },
      {
        type: "list",
        items: [
          "Filming only property tours and nothing that explains why you are the right agency to sell with.",
          "Talking about yourself instead of answering the question the owner is asking.",
          "Filming in the empty flat, with echo and changing light, instead of somewhere controlled.",
          "Making videos longer than 90 seconds for a lead-generation reel.",
          "Not planning a batch: posting one loose video a week instead of a block of 12 to 15 pieces.",
          "Not deciding beforehand which lead ad will come out of the footage and with what call to action.",
        ],
      },
      {
        type: "paragraph",
        text: "A studio beats filming in your office if more than two agents are on camera, if you want to use the footage in paid ads or if your office audio is poor. For a quick reel of one property, shoot it yourself on a phone. For everything else, direction makes the difference.",
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "Which videos work best for a real estate agency?",
        answer:
          "Those that answer specific owner and buyer questions in 30 to 60 seconds: how much a flat is worth, how long it takes to sell or which documents are needed. Tours sell that property, they do not win other sellers.",
      },
      {
        type: "faq",
        question: "How long is a session for a real estate agency?",
        answer:
          "Between 2 and 3 hours for one agent or an office director. In that time you record 12 to 15 vertical clips. If the whole team is filmed, a full morning is usually booked.",
      },
      {
        type: "faq",
        question: "Can the footage be used in paid ads?",
        answer:
          "Yes. When we direct a session with lead generation in mind, we record several different openings for each piece so they can be tested on Meta Ads. It is one of the reasons to film with direction and not just a camera.",
      },
      {
        type: "faq",
        question: "Do we also need to film at the properties?",
        answer:
          "It depends on the goal. For a specific property, yes, with natural light and a good lavalier microphone. For authority and seller leads, a studio with controlled audio and backdrop is better.",
      },
      {
        type: "paragraph",
        text: "If you run a real estate agency in Madrid and want to record a block of lead-generation content in one morning, write to us at /#contacto with your team size and the questions owners ask you most, and A0Studios will propose a content plan before you book.",
      },
    ],
  },
  "grabar-contenido-startups-saas-madrid": {
    title: "Filming Content for Startups and SaaS in Madrid: What to Record and How to Do It in a Studio",
    description:
      "How to film content for startups and SaaS in Madrid: demos, founder videos and lead-generation ads, and how to get a month of pieces in one session.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["Madrid startups", "SaaS", "product video", "recording studio", "founder content", "Meta Ads"],
    keyword: "startup video studio madrid",
    excerpt:
      "A startup does not need a 3-minute corporate video. It needs short pieces that explain the product and book demos. What to film and how to get it done in one morning.",
    seoTitle: "Filming Content for Startups and SaaS in Madrid",
    metaDescription:
      "Filming content for startups and SaaS in Madrid: which pieces book demos and how to film your founder and team in a studio in a single morning.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "To film content for a startup or SaaS in Madrid, the approach that works best is a batch of 12 to 15 vertical pieces of 30 to 60 seconds, with the founder explaining the problem the product solves, plus a separately recorded demo. All of it fits in a 3-hour session.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team films founders and product teams. We direct with an advertiser's mindset: every piece is planned for organic and for demo-booking ads on Meta Ads, not just to look good.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-startups-saas-madrid/hero.webp",
        alt: "Team gathered around laptops, an example of a startup team at work",
        width: 1920,
        height: 1281,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why startup videos usually fall flat" },
      {
        type: "paragraph",
        text: "Most startups publish one long intro video nobody watches to the end, or screen captures over music. A software buyer decides by looking at who is behind the product and whether they understand the problem within the first 5 seconds.",
      },
      {
        type: "paragraph",
        text: "The founder is usually the best content asset a company has, and almost never appears on camera. A 40-second video explaining why the product exists builds more trust than any feature page.",
      },
      {
        type: "paragraph",
        text: "Audio also matters. A coworking space or a living room sounds bad, and for paid ads that hurts: echo lowers retention in the first seconds. In a studio you control sound, light and background, and film everything with the same look.",
      },
      { type: "heading", level: 2, text: "How to film SaaS content in a studio" },
      { type: "heading", level: 3, text: "Founder pieces" },
      {
        type: "paragraph",
        text: "Four or five clips: the problem you solve, who it is for, what makes the product different and a customer story told without invented names. Each one runs 30 to 45 seconds with a hook in the first sentence. They are the base for the founder's LinkedIn and for ads.",
      },
      { type: "heading", level: 3, text: "Product and demo pieces" },
      {
        type: "paragraph",
        text: "The demo is recorded on screen and combined with an intro clip filmed in the studio, then assembled in DaVinci Resolve. What works best is a 60 to 90 second walkthrough of a single use case, not the whole product.",
      },
      { type: "heading", level: 3, text: "Hiring and team pieces" },
      {
        type: "paragraph",
        text: "If you are hiring, also film 2 or 3 team members explaining how they work. It is employer branding you can reuse on your careers page and on LinkedIn. In one morning you leave with product, brand and recruiting content.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-startups-saas-madrid/mid.webp",
        alt: "Man presenting to a group in front of a screen, an example of a product presentation",
        width: 1920,
        height: 1280,
      },
      { type: "heading", level: 2, text: "Common mistakes when filming for a startup" },
      {
        type: "list",
        items: [
          "Recording one long intro video instead of a batch of short pieces.",
          "Explaining features before explaining the customer's problem.",
          "Recording the demo with no script and a screen full of notifications.",
          "Having the founder read text with no teleprompter or rehearsal.",
          "Not deciding beforehand which demo-booking ad will come out of the footage.",
          "Filming in a coworking space, with background noise and changing light.",
        ],
      },
      {
        type: "paragraph",
        text: "A studio pays off if a founder films regularly, if you will use the pieces in ads or if you need visual consistency across your catalogue. For a quick product update, shoot it yourself on a phone with a lavalier microphone.",
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "Which videos does a software startup need?",
        answer:
          "A 30 to 45 second founder introduction, a 60 to 90 second demo of a single use case and 8 to 10 clips answering common customer questions. That covers both organic and ads.",
      },
      {
        type: "faq",
        question: "How long is a session for a startup?",
        answer:
          "Between 2 and 3 hours for the founder and a couple of team members. In that time you record 12 to 15 vertical clips. The on-screen demo is recorded separately and edited in afterwards.",
      },
      {
        type: "faq",
        question: "Can the footage be used in paid ads?",
        answer:
          "Yes. We record several different openings for each piece to test on Meta Ads with a clear goal, such as booking a demo. That is the difference between filming with direction and filming with just a camera.",
      },
      {
        type: "faq",
        question: "Do we need a script?",
        answer:
          "You need an outline, not a word-for-word script. We prepare the questions and hooks before the session and the founder answers in their own words, which sounds more natural and converts better.",
      },
      {
        type: "paragraph",
        text: "If you run a startup or SaaS in Madrid and want to film a month of content in one morning, write to us at /#contacto with your product and ideal customer, and A0Studios will propose a content plan before you book.",
      },
    ],
  },
  "alquiler-estudio-grabacion-madrid-por-horas-visitantes": {
    title: "Rent a Recording Studio in Madrid by the Hour: Guide for Visitors",
    description:
      "Renting a recording studio in Madrid by the hour: reference prices, how many hours to book and how to make the most of your session when visiting the city.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["rent studio Madrid", "hourly studio", "visitors", "recording session", "content studio", "Atocha"],
    keyword: "rent recording studio madrid",
    excerpt:
      "How much it costs to rent a studio by the hour in Madrid, how many hours to book and how to leave with finished footage if you are only in town for a few days.",
    seoTitle: "Rent a Recording Studio in Madrid by the Hour",
    metaDescription:
      "Rent a recording studio in Madrid by the hour: reference prices, how many hours to book and how to get the most from your session as a visitor.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "Renting a recording studio in Madrid by the hour typically costs between €80 and €150 an hour depending on equipment and whether an operator is included. At A0Studios, at Ronda de Atocha 16 (7th floor), we work in blocks of 2 to 4 hours, which is what almost any visitor needs to leave with usable footage.",
      },
      {
        type: "paragraph",
        text: "If you are visiting Madrid, the goal is not to waste the trip: arrive with the plan settled, record with direction and fly home with clips ready to publish. Our team directs the session with a sales mindset, so you are not just paying for a room, you are paying for every hour to produce pieces that work for organic or paid.",
      },
      {
        type: "image",
        src: "/blog/alquiler-estudio-grabacion-madrid-por-horas-visitantes/hero.webp",
        alt: "Recording studio with lights, camera and table set up for an hourly session",
        width: 1920,
        height: 1440,
        priority: true,
      },
      { type: "heading", level: 2, text: "How hourly studio rental works in Madrid" },
      {
        type: "paragraph",
        text: "Hourly rental is a block booking: you pick a date and a slot, and during that time you get the studio, lighting, sound and the equipment already set up. The usual minimum is 2 hours, because setup, microphone tests and lighting adjustments take 20 to 30 minutes before anything is recorded.",
      },
      {
        type: "paragraph",
        text: "For a visitor, a 3-hour block is the sweet spot: enough for 12 to 15 vertical clips, or 2 or 3 longer pieces with variants. If you are only in town for a few days, one focused session beats two loose mornings.",
      },
      { type: "heading", level: 2, text: "How to get the most out of every hour" },
      { type: "heading", level: 3, text: "Arrive with the outline locked" },
      {
        type: "paragraph",
        text: "You do not need a word-for-word script. You need to know what you want to say, to whom and with what call to action. If you send us the outline two days ahead, we prepare questions and hooks and the first hour is already real recording.",
      },
      { type: "heading", level: 3, text: "Batch record, do not go piece by piece" },
      {
        type: "paragraph",
        text: "Changing framing or outfit costs time. We group everything that shares a setup: all the to-camera clips first, then interviews, then supporting shots last. With a Sony A7 and two microphones the flow is very fast.",
      },
      { type: "heading", level: 3, text: "Plan for editing from the start" },
      {
        type: "paragraph",
        text: "If you are flying home, decide beforehand whether you take the raw footage or want us to edit. Our Recording + Editing service is delivered from DaVinci Resolve and CapCut depending on the format, and you can receive it remotely without coming back to Madrid.",
      },
      {
        type: "image",
        src: "/blog/alquiler-estudio-grabacion-madrid-por-horas-visitantes/mid.webp",
        alt: "Person filming content with a tripod and microphone during a studio session",
        width: 1920,
        height: 1280,
      },
      { type: "heading", level: 2, text: "Common mistakes when renting a studio by the hour" },
      {
        type: "list",
        items: [
          "Booking a single hour and finding that setup eats a third of it.",
          "Showing up without knowing which pieces you need or where they will be published.",
          "Not checking whether the rate includes an operator, lighting and sound or just the room.",
          "Scheduling the session on the day of your flight, with no margin for delays.",
          "Recording without alternative openings to test on Meta Ads.",
          "Forgetting spare clothes and wearing patterns that cause moiré on camera.",
        ],
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How much does it cost to rent a recording studio by the hour in Madrid?",
        answer: "It depends on equipment and whether an operator and direction are included. As a market reference, between €80 and €150 an hour. At A0Studios we quote per session by service: Recording Only, Recording + Editing or Full Production.",
      },
      {
        type: "faq",
        question: "How many hours do I need to book?",
        answer: "Between 2 and 4 hours for most cases. In 3 hours you record around 12 to 15 vertical clips or 2 or 3 long pieces. Less than 2 hours rarely pays off because of setup time.",
      },
      {
        type: "faq",
        question: "Can I book if I am only in Madrid for a few days?",
        answer: "Yes. Send us your dates and we will propose a slot. The studio is next to Atocha, so it is easy to reach from the high-speed train or the airport.",
      },
      {
        type: "faq",
        question: "Can I receive the edited video outside Spain?",
        answer: "Yes. With Recording + Editing we deliver the cut by download link, with one round of changes, so you do not have to come back to Madrid.",
      },
      {
        type: "paragraph",
        text: "If you will be in Madrid and want to record in a studio directed by someone who makes ads and knows how to sell, write to us at /#contacto with your dates and what you need, and A0Studios will propose the right block of hours.",
      },
    ],
  },
  "grabar-contenido-ecommerce-marcas-dtc-madrid": {
    title: "Filming Content for Ecommerce and DTC Brands in Madrid: Ads and Organic in One Studio Session",
    description:
      "How to film content for ecommerce and DTC brands in Madrid: product ads, unboxing and founder videos, and how to get a month of pieces in one session.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["Madrid ecommerce", "DTC brands", "product ads", "recording studio", "Meta Ads", "organic content"],
    keyword: "ecommerce video studio madrid",
    excerpt:
      "An online store lives on ads that convert and content that builds trust. What to film, how many pieces one session gives you and how to plan it for Meta Ads and organic.",
    seoTitle: "Filming Content for Ecommerce and DTC Brands in Madrid",
    metaDescription:
      "Filming content for ecommerce and DTC brands in Madrid: which pieces work in ads and organic, and how to get a month of videos from one studio session.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "To film content for an ecommerce or DTC brand in Madrid, the approach that works best is a batch of 15 to 20 vertical pieces of 15 to 45 seconds: product in hand, unboxing, a usage test and the founder explaining why the brand exists. It all fits in a 3 to 4 hour session.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we film product and people on the same day. Our team directs with an advertiser's mindset: every piece is planned with several openings to test on Meta Ads and TikTok Ads, plus a clean version for organic, not just to make the product look nice.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-ecommerce-marcas-dtc-madrid/hero.webp",
        alt: "Cardboard box on a white table, an example of an ecommerce product ready to be filmed",
        width: 1920,
        height: 1280,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why ecommerce content usually falls short" },
      {
        type: "paragraph",
        text: "Many online stores only have catalogue photos and one product video with music. That does little for ads: the buyer needs to see the product in use, hear a real person explain it and understand within the first 3 seconds why it matters to them.",
      },
      {
        type: "paragraph",
        text: "The other problem is volume. An ad account needs to rotate creatives every few weeks because they fatigue. If you film one piece a month, you have nothing to test. With one session per quarter and good planning you have material to rotate for weeks.",
      },
      {
        type: "paragraph",
        text: "Sound matters more than it seems, too. An unboxing filmed in an echoing kitchen sounds cheap. In a studio you control light, background and audio, and every piece shares the same brand look.",
      },
      { type: "heading", level: 2, text: "How to film ecommerce content in a studio" },
      { type: "heading", level: 3, text: "Product in hand and unboxing" },
      {
        type: "paragraph",
        text: "Between 6 and 8 short clips: the product in hand, opening the package, the detail of the material, the size compared with an everyday object. With a Sony A7 on a tripod and an overhead angle for hands, you get two angles per piece without moving anything.",
      },
      { type: "heading", level: 3, text: "Usage test and to-camera review" },
      {
        type: "paragraph",
        text: "One person uses the product and tells what happens, in their own words, without reading. We record 4 or 5 versions with different openings: a question, an objection, a result. These are the ones you later test in ads to see which holds attention best.",
      },
      { type: "heading", level: 3, text: "The founder and the brand story" },
      {
        type: "paragraph",
        text: "A 40-second clip of the founder explaining why they started the brand builds trust and works both on the product page and in retargeting ads. It is the piece almost no store films and the one that sets you apart most.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-ecommerce-marcas-dtc-madrid/mid.webp",
        alt: "Woman in a white t-shirt holding a microphone, an example of recording a to-camera review",
        width: 1920,
        height: 1280,
      },
      { type: "heading", level: 2, text: "Common mistakes when filming for an online store" },
      {
        type: "list",
        items: [
          "Recording one long brand video instead of a batch of short pieces to rotate in ads.",
          "Showing the product without showing it in use or in someone's hands.",
          "Letting someone read a script with no teleprompter, in a radio-ad voice.",
          "Not recording alternative openings so you can test on Meta Ads.",
          "Filming the product with reflections and fingerprints that cannot be removed in editing.",
          "Not deciding beforehand which piece goes on the product page, which in ads and which in organic.",
        ],
      },
      {
        type: "paragraph",
        text: "A studio pays off if you run campaigns regularly, if you have several products or if you want visual consistency across the store. For a single product and a quick test, you can start with a phone and window light.",
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "Which videos does an ecommerce need to advertise?",
        answer:
          "Between 8 and 10 clips of the product in use, 4 or 5 to-camera reviews with different openings and one founder piece. That gives you material to test several creatives on Meta Ads and TikTok Ads.",
      },
      {
        type: "faq",
        question: "How long is a session for a DTC brand?",
        answer:
          "Between 3 and 4 hours for a small range. In that time you record 15 to 20 vertical clips. If you have many products, it is better to split it into two sessions by product family.",
      },
      {
        type: "faq",
        question: "Can physical products be filmed in the studio?",
        answer:
          "Yes. You bring the product and samples, and we set up background, light and angles. If the product is large or fragile, tell us beforehand so we can prepare the space and access to the 7th floor.",
      },
      {
        type: "faq",
        question: "Do you handle editing for ads?",
        answer:
          "With Recording + Editing we cut the pieces in DaVinci Resolve and CapCut, with subtitles and the formats each platform needs. With Full Production we add the script and opening variants.",
      },
      {
        type: "paragraph",
        text: "If you run an ecommerce or DTC brand in Madrid and want to film a month of ads and content in one morning, write to us at /#contacto with your product and ideal customer, and A0Studios will propose a content plan before you book.",
      },
    ],
  },
  "grabar-contenido-agencias-marketing-madrid": {
    title: "Recording Studio for Marketing Agencies in Madrid: Film Your Clients' Ads Without Building a Set",
    description:
      "Recording studio for marketing agencies in Madrid: how to film ads and content for several clients in a penthouse studio with technical direction, without building your own set.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["Madrid marketing agencies", "recording studio", "client ads", "Meta Ads", "video production", "organic content"],
    keyword: "studio for marketing agencies madrid",
    excerpt:
      "If your agency sells video to clients but has no set, renting a directed studio is cheaper than building one. How to plan the session and what to ask for.",
    seoTitle: "Recording Studio for Marketing Agencies in Madrid",
    metaDescription:
      "Recording studio for marketing agencies in Madrid: film ads and content for several clients in one session, with technical direction and no need to build a set.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "A marketing agency in Madrid that sells video to its clients does not need its own set: it is cheaper to book a studio in blocks of 3 or 4 hours and film the pieces for 2 or 3 clients in that time. What it does need is someone directing the session with an advertiser's mindset.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we work with agencies that bring the brief and the clients. Our team directs the shoot thinking about which piece will run as an ad and which hook holds best on Meta Ads and TikTok Ads, so the agency delivers material it can test, not just material that looks good.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-agencias-marketing-madrid/hero.webp",
        alt: "Man standing in front of a team seated with laptops around a table, a marketing agency meeting",
        width: 1920,
        height: 1280,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why an agency should not build its own set" },
      {
        type: "paragraph",
        text: "Your own set needs rent, lighting, backdrops, audio, a decent camera and someone to maintain it. With two or three sessions a month, the investment pays back poorly and the space sits idle the rest of the time. An hourly studio turns that fixed cost into a per-project cost you can pass on to the client.",
      },
      {
        type: "paragraph",
        text: "The second problem is judgement. An agency usually has a good strategist and a good editor, but not always someone who can direct a client who has never been in front of a camera. That is where sessions get lost: stiff takes, weak openings and three weeks of editing to fix it.",
      },
      {
        type: "paragraph",
        text: "Then there is team time. Every hour your community manager spends rigging lights is an hour not spent on client accounts. In a studio you arrive, film and leave.",
      },
      { type: "heading", level: 2, text: "How to plan an agency session in a studio" },
      { type: "heading", level: 3, text: "Group several clients in the same block" },
      {
        type: "paragraph",
        text: "A 4-hour block fits two clients with 8 to 10 clips each if the brief is closed. Changing backdrop and outfit takes about 20 minutes. It helps to order clients from simplest to most complex so you do not start the day with the hardest one.",
      },
      { type: "heading", level: 3, text: "Arrive with the brief and the openings decided" },
      {
        type: "paragraph",
        text: "For each piece, bring the script and at least three different openings: a question, an objection and a result. Recording all three costs a couple of extra minutes and gives you something to test in the ad account. With a teleprompter, the client reads without looking like they are reading.",
      },
      { type: "heading", level: 3, text: "Decide who edits before you film" },
      {
        type: "paragraph",
        text: "If your team edits, we hand over the footage with clean audio and a slate for each piece so you do not waste time sorting files. If you prefer to outsource it, with Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and each platform's formats.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-agencias-marketing-madrid/mid.webp",
        alt: "Camera mounted on a tripod in front of a white backdrop in a recording studio",
        width: 1920,
        height: 1282,
      },
      { type: "heading", level: 2, text: "Common mistakes when an agency films in a studio" },
      {
        type: "list",
        items: [
          "Booking the studio without a closed script or client brief.",
          "Bringing the client unprepared: without knowing what they will say, they record slowly and stiffly.",
          "Recording only one opening per piece and having nothing to test in ads.",
          "Fitting four clients into a 3-hour block and running out of time for all of them.",
          "Not agreeing with the studio on the delivery format and file names.",
          "Going only for aesthetics and forgetting which platform and goal each piece is for.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you film for clients at least once a month or if you want to offer video as a service without investing in equipment. If a client only needs one piece a year, a phone and good light may be enough.",
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "Can I film several of my agency's clients in one session?",
        answer:
          "Yes. A 4-hour block fits two clients if the brief is closed. We book time in blocks and arrange the order to minimise backdrop changes.",
      },
      {
        type: "faq",
        question: "Do you put your name on the material we deliver?",
        answer:
          "No. The material is handed over for the agency to use as its own. We agree beforehand how to present it to the client so everything is clear.",
      },
      {
        type: "faq",
        question: "What equipment and delivery format do you offer?",
        answer:
          "We film with Sony A7 cameras, lavalier microphones and a teleprompter. We deliver files named per piece, vertical or horizontal as you ask, with clean audio.",
      },
      {
        type: "faq",
        question: "How much does a session cost for an agency?",
        answer:
          "It depends on the block of hours and whether it includes editing or full production. Write to us with the number of clients and pieces and we will propose a fixed quote before you book.",
      },
      {
        type: "paragraph",
        text: "If your agency needs to film ads and content for clients in Madrid without building a set, write to us at /#contacto with the number of clients and pieces, and A0Studios will propose the block of hours and the session plan.",
      },
    ],
  },
  "grabar-podcast-ingles-madrid-estudio-logistica": {
    title: "Record an English Podcast in Madrid: Studio, Equipment and Logistics for International Guests",
    description:
      "How to record an English-language podcast in Madrid: studio, equipment, session length and logistics for founders, expats and international guests.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["English podcast Madrid", "podcast studio", "expats", "founders", "video recording", "LinkedIn content"],
    keyword: "record english podcast madrid",
    excerpt:
      "What equipment, time and logistics you need to record an English-language podcast in a Madrid studio, with international guests and clips ready for social.",
    seoTitle: "Record an English Podcast in Madrid: Studio and Logistics",
    metaDescription:
      "Record an English podcast in Madrid: equipment, session length and logistics for international guests in a studio with technical direction.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "To record an English-language podcast in Madrid you need a studio with controlled acoustics, at least 2 studio microphones, one camera per person if you want video, and a 2 to 3 hour block for a 40-minute episode. The rest is logistics: arriving on time, having a question script and agreeing the delivery format before you start.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we record English-language podcasts with founders, expats and international teams. Our team directs the session thinking about which clips will work on LinkedIn, Instagram and YouTube, not just whether the audio sounds good.",
      },
      {
        type: "image",
        src: "/blog/grabar-podcast-ingles-madrid-estudio-logistica/hero.webp",
        alt: "Studio condenser microphone for recording a podcast",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "What an English-language podcast recorded in Madrid needs",
      },
      {
        type: "paragraph",
        text: "Language does not change the equipment, but it does change the logistics. If the guest lives abroad or has just landed, you need to coordinate times, building access and what gets recorded in each block. A 40-minute episode needs about 2 hours of session between setup, sound check and recording.",
      },
      {
        type: "paragraph",
        text: "With two people at the table, the usual setup is 2 dynamic or condenser microphones on boom arms, closed headphones for each person, and one camera per person plus a wide shot. That setup gives you one full episode and 8 to 10 vertical clips.",
      },
      {
        type: "paragraph",
        text: "The second point is the working language. If the host or the guest are not native speakers, it helps to record with a closed question script and leave room to repeat sentences without pressure. Stopping an answer and redoing it in the studio is normal.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise a session with international guests",
      },
      {
        type: "heading",
        level: 3,
        text: "Lock in times and arrival in advance",
      },
      {
        type: "paragraph",
        text: "Ask guests to arrive 10 minutes early with ID or a passport for building access. A 3-hour session that starts 30 minutes late loses a whole clip. If they travel from another city, we recommend booking in the morning to avoid afternoon traffic in the centre. For more on arriving and booking, read /en/blog/content-studio-madrid-near-atocha-how-to-book.",
      },
      {
        type: "heading",
        level: 3,
        text: "Prepare a question script and three possible openings",
      },
      {
        type: "paragraph",
        text: "Bring 10 or 12 ordered questions, plus three ways to open the episode: a question, a bold statement and an anecdote. Recording all three takes a couple of minutes and gives you options for the clip that goes to ads or LinkedIn.",
      },
      {
        type: "heading",
        level: 3,
        text: "Decide the delivery format before recording",
      },
      {
        type: "paragraph",
        text: "Define whether you want audio only, horizontal video for YouTube or both, and whether you need English subtitles. With Recording + Editing we cut in DaVinci Resolve and CapCut, with subtitles and formats per platform. With Recording Only we hand over the footage with clean audio and a slate per episode. For multi-camera setups, see /en/blog/multicamera-podcast-recording-madrid.",
      },
      {
        type: "image",
        src: "/blog/grabar-podcast-ingles-madrid-estudio-logistica/mid.webp",
        alt: "Host and guest wearing headphones talking during a podcast recording",
        width: 1920,
        height: 1204,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording an English podcast in Madrid",
      },
      {
        type: "list",
        items: [
          "Arriving without a question script and improvising the first 15 minutes.",
          "Recording with echo because the room has no acoustic treatment.",
          "Not testing each microphone before starting the episode.",
          "Not agreeing the subtitle language or delivery format in advance.",
          "Booking only 1 hour and having no room to redo takes.",
          "Thinking only about audio and forgetting that vertical clips are what gives the most reach.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you will publish at least one episode a month or want to use the podcast as a content engine for LinkedIn and Meta Ads. For a one-off episode, recording remotely with good microphones may be enough.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long does a session to record an English podcast take?",
        answer:
          "Between 2 and 3 hours for a 40-minute episode, counting setup, sound check and retakes. If you want two episodes back to back, we recommend a 4-hour block.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide microphones, Sony A7 cameras, a teleprompter and lighting. You only need to bring your question script and your guest.",
      },
      {
        type: "faq",
        question: "Can you direct the session in English?",
        answer:
          "Yes. The session can be directed and run in English, and the delivery can include English subtitles if you ask beforehand.",
      },
      {
        type: "faq",
        question: "Where is the studio and how do I get there?",
        answer:
          "We are at Ronda de Atocha 16, 7th floor, in central Madrid, a few minutes from Atocha station. We send access directions when you confirm the booking.",
      },
      {
        type: "paragraph",
        text: "If you want to record an English-language podcast in Madrid, write to us at /#contacto with the number of guests and the format you want, and A0Studios will propose the block of hours and the session plan.",
      },
    ],
  },
  "grabar-contenido-coaches-mentores-madrid": {
    title: "Recording Content for Coaches and Mentors in Madrid: How to Prepare the Session",
    description:
      "How to record content as a coach or mentor in a Madrid studio: which pieces to shoot in one session, how to structure them and which mistakes to avoid to sell more.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["coaches", "mentors", "Madrid studio", "personal brand", "organic content", "ads"],
    keyword: "coach video content madrid",
    excerpt:
      "A coach sells trust before method. What to record in a single Madrid session to leave with organic content, a sales video and pieces for ads.",
    seoTitle: "Video Content for Coaches and Mentors in Madrid",
    metaDescription:
      "Video content for coaches and mentors in Madrid: which pieces to record in a 3-hour session, how to structure them and which mistakes to avoid to sell more.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a coach or mentor and want to record content in Madrid, what works best is a 3-hour session with three clear pieces: a 2 to 3 minute introduction video, 8 to 12 short clips for social media and 2 or 3 different openings for ads. That covers organic and paid without rebuilding the set.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with professionals who sell their judgement. We direct the session with an ads and sales mindset: what matters is not a pretty shot, but that whoever watches understands within 10 seconds who you are for and what changes with you.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-coaches-mentores-madrid/hero.webp",
        alt: "Person holding a camera in front of a ring light to record video",
        width: 1920,
        height: 1079,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why a coach needs video before a website",
      },
      {
        type: "paragraph",
        text: "A coach or mentor doesn't sell something you can touch. They sell trust in a person. That's why video weighs more than any text: in two minutes people see how you speak, how you listen and whether your way of explaining fits them.",
      },
      {
        type: "paragraph",
        text: "Video is also reusable. One session gives you pieces for Instagram, LinkedIn and YouTube, plus a sales page or a discovery call. Whoever lands on that call has already seen you speak several times, and the conversation starts much further along.",
      },
      {
        type: "paragraph",
        text: "The usual mistake is recording at home with window light and phone audio. That can do for a casual post, but when you sell programs worth hundreds or thousands of euros, sound and image quality are part of the trust.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the introduction video",
      },
      {
        type: "paragraph",
        text: "It's the most important piece and the hardest, so it goes first, when your energy is highest. Structure: who you help, what problem they have, what method you use and what the next step is. Use a teleprompter so you don't lose the thread, and repeat until it sounds like conversation, not reading.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record short clips with one idea each",
      },
      {
        type: "paragraph",
        text: "After the introduction video, record 8 to 12 clips of 30 to 60 seconds. Each one with a single idea: a mistake you see repeated, a question you always get, a belief you want to challenge. With a vertical Sony A7 and a lavalier microphone, you can shoot one clip every 5 minutes if the script is clear.",
      },
      {
        type: "heading",
        level: 3,
        text: "Leave a block for ads",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in Meta Ads or TikTok Ads, record the same idea with three different openings: a question, a strong statement and a concrete example. It takes 10 extra minutes and gives you material to test which hook works. To see how to split the hours, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-coaches-mentores-madrid/mid.webp",
        alt: "Man with a laptop and phone in an online training session",
        width: 1200,
        height: 799,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording content as a coach or mentor",
      },
      {
        type: "list",
        items: [
          "Talking about your method without saying who it's for or what problem it solves.",
          "Recording one long video instead of short pieces you can publish over weeks.",
          "Reading the script straight through instead of speaking from key ideas.",
          "Promising results with no concrete examples or clear limits.",
          "Changing outfit, background and light between pieces, so the feed looks like several different people.",
          "Forgetting the ad footage and having to book a second day.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you offer a mid-to-high ticket program or mentoring and need people to trust you before they reach your call. If you don't have a defined offer yet, sort out the message first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a recording session for a coach?",
        answer:
          "Between 2 and 3 hours for an introduction piece, 8 to 12 short clips and the openings for ads. If you also want a course or masterclass, it's better to book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I record if I have never been on camera?",
        answer:
          "Yes. We start with the short video and build up. With a teleprompter and a script of key ideas, nerves fade quickly, and the first takes can be repeated without pressure.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and the ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and formats per platform. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you are a coach or mentor and want to record in Madrid, write to us at /#contacto with your offer and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-asesores-financieros-fintech-madrid": {
    title: "Recording Content for Financial Advisors and Fintech in Madrid: How to Prepare the Session",
    description:
      "How to record content as a financial advisor or fintech in a Madrid studio: which pieces to shoot, how to explain money without jargon and what to watch in ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["financial advisors", "fintech", "Madrid studio", "organic content", "ads", "personal brand"],
    keyword: "financial advisor video madrid",
    excerpt:
      "In finance, trust sells before the product does. What to record in a single Madrid session to leave with an introduction video, educational clips and openings for ads.",
    seoTitle: "Video Content for Financial Advisors and Fintech in Madrid",
    metaDescription:
      "Video content for financial advisors and fintech in Madrid: which pieces to record in a 3-hour session, how to explain money clearly and what to avoid.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a financial advisor or work at a fintech and want to record content in Madrid, what works best is a 3-hour session with three pieces: a 2 to 3 minute introduction video, 8 to 12 educational clips of 30 to 60 seconds and 2 or 3 different openings for ads. One morning gives you material for weeks of organic posting and for paid tests.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with professionals who sell judgement, and money is the extreme case: nobody hands their savings to someone they have never seen speak. We direct the session with an ads and sales mindset. We are not after a pretty shot, we are after whoever watches understanding within 10 seconds who you help and why they can trust you.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-asesores-financieros-fintech-madrid/hero.webp",
        alt: "Person sitting in front of a bookshelf during a shoot with a Sony FS7 cinema camera",
        width: 1920,
        height: 1080,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video weighs more in finance than in other sectors",
      },
      {
        type: "paragraph",
        text: "A financial advisor, an independent manager or a fintech sells something the client cannot try before deciding. The only thing they can judge is the person or the brand. That's why two minutes of video with good image and good sound do more for trust than a whole page of text listing your credentials.",
      },
      {
        type: "paragraph",
        text: "Also, almost everyone in finance explains badly. Jargon, acronyms and long sentences are everywhere. If you can explain a question about savings, mortgages or investing in 45 seconds without jargon, you already stand out from most of your competition in Madrid.",
      },
      {
        type: "paragraph",
        text: "And there is a limit worth setting from the script stage: this content is educational, not a promise of returns. At a fintech or a regulated firm, the sensible move is to have whoever handles compliance review the texts before the session. Fixing a script is cheaper than re-recording.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the introduction video",
      },
      {
        type: "paragraph",
        text: "It goes first, when your energy is highest. Structure: who you help, what problem that person has with their money, how you work and what the next step is. Use a teleprompter so you don't lose the thread, and repeat until it sounds like conversation. If it's your first time on camera, 5 or 6 takes are normal.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record educational clips with a single idea",
      },
      {
        type: "paragraph",
        text: "Between 8 and 12 clips, each answering a real client question: what to do with idle savings, how to read a payslip, what happens with a fund's fees. With a vertical Sony A7 and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. Better to skip figures you can't back up: explain the reasoning, don't promise results.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for ads",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in Meta Ads or TikTok Ads to win clients, record the same idea with three openings: a question, an uncomfortable statement and a generic example with nobody's real data. It's 10 extra minutes and gives you material to test which hook works. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-asesores-financieros-fintech-madrid/mid.webp",
        alt: "Person gesturing during a meeting with a laptop on the table",
        width: 1200,
        height: 800,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording financial content",
      },
      {
        type: "list",
        items: [
          "Using jargon and acronyms the client doesn't understand instead of everyday examples.",
          "Promising returns or results, which can also get you into trouble with regulation.",
          "Reading the script straight through in a press-release tone instead of speaking from key ideas.",
          "Recording one long video instead of short pieces you can publish over weeks.",
          "Changing outfit, background and light between pieces, so the profile looks like several different people.",
          "Leaving the compliance review until after recording and having to redo takes.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your service has a mid-to-high ticket or a long client relationship, and if your acquisition depends on someone trusting you before the first call. If you aren't yet clear on who you serve, define the client first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a recording session for a financial advisor?",
        answer:
          "Between 2 and 3 hours for an introduction video, 8 to 12 educational clips and the openings for ads. If you also want a masterclass or a course, it's better to book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I record if I work at a regulated firm?",
        answer:
          "Yes, but the script should first go past whoever handles your company's compliance. We record what you bring approved and help it sound clear and natural.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and the ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and formats per platform. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you are a financial advisor or fintech and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-arquitectos-interioristas-madrid": {
    title: "Recording Content for Architects and Interior Designers in Madrid: How to Prepare the Session",
    description:
      "How to record content as an architect or interior designer in a Madrid studio: which pieces to shoot, how to explain your method and how to prepare ad openings.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["architects", "interior design", "Madrid studio", "organic content", "ads", "personal brand"],
    keyword: "architect video content madrid",
    excerpt:
      "An architecture or interior design firm sells judgement before drawings. What to record in a single Madrid session to leave with an introduction video, method clips and openings for ads.",
    seoTitle: "Video Content for Architects and Interior Designers in Madrid",
    metaDescription:
      "Video content for architects and interior designers in Madrid: which pieces to record in a 3-hour session, how to explain your method and what to avoid.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are an architect or interior designer and want to record content in Madrid, what works best is a 3-hour session with three pieces: a 2 to 3 minute introduction video, 8 to 10 clips of 30 to 60 seconds about your method and 2 or 3 different openings for ads. One morning gives you material for weeks of organic posting and for paid tests.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with professionals who sell judgement. A client about to renovate a home or open a premises does not compare square metres, they compare who they trust. We direct the session with an ads and sales mindset: we are not after a pretty shot, we are after whoever watches understanding within 10 seconds what you do, for whom and how you work.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-arquitectos-interioristas-madrid/hero.webp",
        alt: "Group of people sitting around a table working on a project",
        width: 1920,
        height: 1281,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well in architecture and interior design",
      },
      {
        type: "paragraph",
        text: "Your portfolio shows the result, but not how you work. And the client of a renovation or interior design project fears the same things: delays, cost overruns and having a taste imposed on them that is not theirs. Two minutes of video explaining what the process looks like, how long it usually takes and how you decide with the client answer that fear better than any photo gallery.",
      },
      {
        type: "paragraph",
        text: "Also, almost the whole sector shows images without a voice. If you appear explaining why a layout works or why a material ages better, you stand out from most Madrid firms with very little effort.",
      },
      {
        type: "paragraph",
        text: "A practical note: the studio is ideal for the part where you talk to camera. Footage of finished work is shot at the project itself, then mixed in editing with what we record here.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the introduction video",
      },
      {
        type: "paragraph",
        text: "It goes first, when your energy is highest. Structure: who you help, what problem that person has with their space, what your process looks like in three steps and what the next step is. Use a teleprompter so you don't lose the thread, and repeat until it sounds like conversation. If it's your first time on camera, 5 or 6 takes are normal.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record method clips with a single idea",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips, each answering a real client question: how much it costs to renovate a flat in Madrid, which permit is needed, what gets decided before works start. With a vertical Sony A7 and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. If you can't give an exact figure, give a range and explain what it depends on.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for ads",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in Meta Ads to win projects, record the same idea with three openings: a question, an uncomfortable statement and a generic example with no client's data. It's 10 extra minutes and gives you material to test which hook works. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-arquitectos-interioristas-madrid/mid.webp",
        alt: "Person holding an orange material sample over a desk with design swatches",
        width: 1920,
        height: 1396,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording architecture and interior design content",
      },
      {
        type: "list",
        items: [
          "Using technical terms the client doesn't understand instead of explaining what changes in their daily life.",
          "Showing only the final result and not the process, which is what reduces the fear of hiring.",
          "Reading the script straight through, in a project-report tone, instead of speaking from key ideas.",
          "Recording one long video instead of short pieces you can publish over weeks.",
          "Changing outfit, background and light between pieces, so the profile looks like several different people.",
          "Showing client projects without their written permission.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your service has a mid-to-high ticket and your acquisition depends on someone trusting you before the first visit. If you aren't yet clear on which kind of project you want to attract, define the client first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a recording session for an architect or interior designer?",
        answer:
          "Between 2 and 3 hours for an introduction video, 8 to 10 method clips and the openings for ads. If you also want a masterclass or a course, it's better to book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I record my finished projects in the studio?",
        answer:
          "What gets recorded in the studio is you speaking to camera. Footage of the work is shot at the project itself, with the client's permission, and integrated later in editing.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and the ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and formats per platform. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you are an architect or interior designer and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },  "grabar-contenido-psicologos-terapeutas-madrid": {
    title: "Recording Video Content for Psychologists and Therapists in Madrid: How to Prepare the Session",
    description:
      "How to record content as a psychologist or therapist in a Madrid studio: which pieces to shoot, how to speak to camera with warmth and which ethical limits to respect.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["psychologists", "therapists", "Madrid studio", "organic content", "personal brand", "health"],
    keyword: "video content for therapists madrid",
    excerpt:
      "A patient picks a therapist on trust before credentials. What to record in a single Madrid session to leave with an intro video, educational clips and one respectful ad.",
    seoTitle: "Video Content for Psychologists and Therapists in Madrid",
    metaDescription:
      "Video content for psychologists and therapists in Madrid: which pieces to record in a 3-hour session, how to speak with warmth and which limits to respect.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a psychologist or therapist who wants to record content in Madrid, a 3-hour session with three pieces works best: a 2 to 3 minute intro video, 8 to 10 educational clips of 30 to 60 seconds and one simple ad to attract first consultations. One morning gives you material for weeks of social media and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with professionals whose service is chosen on trust. Someone looking for a therapist has often hesitated for weeks and wants to sense, before writing, how you speak and how you work. We direct the session with an advertising and sales mindset, but with a clear limit: we don't sell fear and we don't promise results, we show judgment and warmth.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-psicologos-terapeutas-madrid/hero.webp",
        alt: "Bright office with a sofa and desk, a calm setting for a consultation",
        width: 1920,
        height: 1440,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well in psychology and therapy",
      },
      {
        type: "paragraph",
        text: "Text on your website explains your approach, but it doesn't convey your voice, your pace or how you listen. That is exactly what a potential patient needs to check. Two minutes of video explaining who you help and what a first session is like lowers the barrier to taking the step, because they already know you.",
      },
      {
        type: "paragraph",
        text: "The sector is also full of very generic content: motivational quotes and symptom lists with no context. If you record thinking about a concrete question a real patient asks you, you stand out without needing to be controversial.",
      },
      {
        type: "paragraph",
        text: "An important point: patients are never recorded and no real consultation with anyone's data is shown. What gets recorded in the studio is you speaking to camera, with a polished background standing in for your office.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organize the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when you have the most energy. Structure: who you support, what usually happens when they arrive, what the first session looks like and how to book. Use the teleprompter so you don't lose the thread, but read slowly and with pauses. If it's your first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record educational clips with a single idea",
      },
      {
        type: "paragraph",
        text: "8 to 10 clips, each answering a real question: when it makes sense to ask for help, what happens in a first session, how long a process usually takes. With a Sony A7 shooting vertical and a lavalier mic, one clip every 5 minutes is a realistic pace if the script is clear. If you can't give an exact figure, give a range and explain what it depends on.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for a respectful ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to attract first consultations, record a 30 to 45 second piece with two different openings: a question and a calm statement. That is 10 more minutes. Always check each platform's health advertising policies, which limit what you can claim. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-psicologos-terapeutas-madrid/mid.webp",
        alt: "Person wearing headphones recording a conversation with a microphone in front of a laptop",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording psychology and therapy content",
      },
      {
        type: "list",
        items: [
          "Using clinical jargon the patient doesn't understand instead of explaining with everyday examples.",
          "Promising results or improvement timelines, which also clashes with professional codes of ethics and with ad policies.",
          "Giving advice as if it were a diagnosis for anyone watching the video.",
          "Reading the script straight through in a lecture tone, instead of speaking the way you would in session.",
          "Recording one long video instead of short pieces you can publish over weeks.",
          "Showing real cases or recognizable anecdotes about patients, even if you change the name.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your calendar depends on people finding you and trusting you before the first session. If you aren't yet clear on which kind of patient you want to support, define that profile first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a recording session for a psychologist or therapist?",
        answer:
          "Between 2 and 3 hours for an intro video, 8 to 10 educational clips and an ad with two openings. If you also want a talk or a course, it's better to book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I record with my patients or in my own office?",
        answer:
          "We don't recommend it. For confidentiality reasons patients are not recorded. In the studio you speak to camera against a polished background, and the privacy of your practice stays intact.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and the ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and formats per platform. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you are a psychologist or therapist and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-entrenadores-personales-fitness-madrid": {
    title: "Recording Video Content for Personal Trainers and Fitness Studios in Madrid",
    description:
      "How to record content as a personal trainer or fitness studio in a Madrid studio: which pieces to shoot, how to demonstrate exercises and how to prepare ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["personal trainers", "fitness", "Madrid studio", "organic content", "ads", "personal brand"],
    keyword: "video content for personal trainers madrid",
    excerpt:
      "People hiring a trainer want to see how you correct and how you talk before signing up. What to record in a single Madrid session for an intro, technique clips and a lead-gen ad.",
    seoTitle: "Video Content for Personal Trainers and Gyms in Madrid",
    metaDescription:
      "Video content for personal trainers and fitness studios in Madrid: which pieces to record in a 3-hour session and how to prepare ads that bring in leads.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a personal trainer or run a fitness studio and want to record content in Madrid, a 3-hour session with three pieces works best: a 60 to 90 second intro video, 10 to 12 vertical technique clips of 20 to 45 seconds and two versions of an ad to attract first trial classes. One morning gives you a month of social content and pieces ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we don't just lend you a well-lit room. Our team directs the session with an advertising and sales mindset: which hook opens the clip, which exercise looks good on camera and which line invites people to book. Fitness has plenty of pretty content and too little that makes someone get in touch.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-entrenadores-personales-fitness-madrid/hero.webp",
        alt: "Trainer and client exercising together in a bright gym",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why record in a studio if you already have a gym",
      },
      {
        type: "paragraph",
        text: "Recording on the gym floor has a practical problem: machine noise, background music, people crossing the frame and light that changes with the time of day. Audio is the first thing that ruins an explainer video, and in a gym it is very hard to control.",
      },
      {
        type: "paragraph",
        text: "In a studio you control sound, background and light, and the workout looks clean. There is one reasonable exception: if your selling point is your space, shoot the atmosphere scenes there and keep everything that needs clear voice in the studio, such as the intro, the explanations and the ad.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organize a fitness recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the spoken intro",
      },
      {
        type: "paragraph",
        text: "It goes first, with high energy and before you break a sweat. Structure: who you train, what they struggle with before starting with you, what the first session looks like and how to book. Use a teleprompter to keep the thread. If it is your first time on camera, 4 or 5 takes are normal.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record technique clips with a single correction",
      },
      {
        type: "paragraph",
        text: "Between 10 and 12 clips, each with one mistake and its fix: the squat where the knees cave in, the deadlift with a rounded back. With a Sony A7 in vertical and a lavalier microphone, one clip every 10 minutes is a realistic pace if you arrive with the exercise clear. Frame the full body and leave room at the top for subtitles.",
      },
      {
        type: "heading",
        level: 3,
        text: "Book a block for the lead-gen ad",
      },
      {
        type: "paragraph",
        text: "Record one 30 to 45 second piece with two different openings: a question and a statement. It takes 15 extra minutes and lets you test which one holds attention longer. Offer one concrete action, such as a trial class. To split the hours well, read our guide at /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-entrenadores-personales-fitness-madrid/mid.webp",
        alt: "Woman filming herself with a smartphone on a tripod while exercising at home",
        width: 1920,
        height: 1080,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording fitness content",
      },
      {
        type: "list",
        items: [
          "Promising fast results or weight-loss figures you can't guarantee, which ad policies also restrict.",
          "Filming the exercise without explaining why, so anyone copies it without knowing when not to.",
          "Using only wide shots where neither the technique nor the correction can be seen or heard.",
          "Outfits with large logos or busy patterns that distract on camera.",
          "Showing recognizable clients without their written permission.",
          "Recording one long video instead of short pieces to publish over weeks.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your calendar depends on people finding you and trusting you before the first class. If you haven't yet decided who you want to train, define that profile first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a recording session for a personal trainer?",
        answer:
          "Between 2 and 3 hours for an intro, 10 to 12 technique clips and an ad with two openings. If you have several trainers or want a full program, book a second 3-hour session.",
      },
      {
        type: "faq",
        question: "Can I bring equipment or a client to demonstrate exercises?",
        answer:
          "Yes. You can bring light weights, bands or a mat, and a client if you have their written consent. Before the session we review what fits on set and what is better recorded at your own studio.",
      },
      {
        type: "faq",
        question: "Do I need to bring recording equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and the exercises you want to explain.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and formats per platform. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you are a trainer or manage a fitness studio and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-academias-centros-formacion-madrid": {
    title: "Recording Video Content for Academies and Training Centers in Madrid",
    description: "How to record content as an academy or training center in a Madrid studio: which pieces to shoot, sample lessons and how to prepare enrollment ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: [
      "academies",
      "training centers",
      "Madrid studio",
      "organic content",
      "ads",
      "personal brand",
    ],
    keyword: "video content for training centers madrid",
    excerpt: "Someone shopping for a course wants to see who teaches before paying. What to record in a single Madrid session to leave with an intro, sample lessons and an enrollment ad.",
    seoTitle: "Video Content for Academies and Training in Madrid",
    metaDescription: "Video content for academies and training centers in Madrid: which pieces to record in 3 hours, sample lessons and an ad to attract enrollments.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run an academy or training center in Madrid, a 3-hour session with three pieces works best: a 2-minute intro video, 8 to 10 sample-lesson clips of 30 to 60 seconds and one 30 to 45 second ad to attract enrollments. One morning gives you a quarter of social content and material to test ads before you open registration.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team records academies, teachers and training managers. Someone shopping for a course compares several options and wants to see who teaches before paying. We direct the session with an advertising and sales mindset: each piece answers one specific student doubt, not the program sheet.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-academias-centros-formacion-madrid/hero.webp",
        alt: "Training room with attendees and a projection screen, a classroom setting",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video sells courses and training better than a brochure",
      },
      {
        type: "paragraph",
        text: "A course is a promise you can't test before buying. Video is the closest thing to a sample class: the student sees how you explain, at what pace and what level you expect. That removes the most common doubt, whether the teacher is worth the price.",
      },
      {
        type: "paragraph",
        text: "The sector also tends to communicate with syllabi and module lists, which look alike across academies. A 45-second clip where you fix a typical student mistake sets you apart without cutting your price.",
      },
      {
        type: "paragraph",
        text: "One caveat: don't promise jobs or specific salaries unless you can prove them. Show the method, the kind of exercises and a result people can check, such as a final project or a real certification.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organize the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the academy intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, while energy is high. Structure: who the course is for, what the student will be able to do at the end, what classes look like and how to book a seat. Use a teleprompter to keep the thread, without reading flat. If there are several teachers, record a 30-second intro for each.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record sample lessons with a single idea",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips, each answering a real doubt: the most common beginner mistake, a shortcut that saves hours, an exam question. With a Sony A7 shooting vertical and a lavalier microphone, one clip every 5 minutes is realistic if the script is clear. If your course uses a whiteboard or a screen, shoot that piece separately with a wider frame.",
      },
      {
        type: "heading",
        level: 3,
        text: "Book a block for the enrollment ad",
      },
      {
        type: "paragraph",
        text: "Record a 30 to 45 second piece with two openings: a student's question and a direct statement about the course outcome. It takes 15 extra minutes and lets you test on Meta Ads which one holds attention better. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-academias-centros-formacion-madrid/mid.webp",
        alt: "Black condenser microphone set up to record a trainer's voice",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording training content",
      },
      {
        type: "paragraph",
        text: "Most mistakes come from recording as if it were a live class, when short video needs a different pace. These are the ones we see most:",
      },
      {
        type: "list",
        items: [
          "Recording the whole class instead of short pieces you can publish for weeks.",
          "Starting with the syllabus instead of the student's doubt.",
          "Promising jobs, salaries or result timelines you can't prove.",
          "Talking to an imaginary room instead of one person looking at the camera.",
          "Using text-heavy slides that can't be read on a phone.",
          "Not recording the teacher: students buy the person before the program.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your enrollments depend on being found and trusted before registration opens. If you haven't defined your ideal student yet, define it first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a recording session for an academy or training center?",
        answer: "Between 2 and 3 hours for an intro video, 8 to 10 sample clips and an ad with two openings. If you want to record a full course, book separate 4-hour blocks.",
      },
      {
        type: "faq",
        question: "Can I bring several teachers to the same session?",
        answer: "Yes. With 3 or 4 teachers we plan 30 to 40 minute turns so each records an intro and 2 or 3 clips without waiting around.",
      },
      {
        type: "faq",
        question: "Do I need to bring recording equipment?",
        answer: "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and the questions for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer: "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run an academy or teach and want to record in Madrid, write to us at /#contacto with your offer and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-rrhh-headhunters-madrid": {
    title: "Recording Content for HR Consultancies and Headhunters in Madrid: How to Prepare the Session",
    description:
      "How to record content as an HR consultancy or headhunter in a Madrid studio: which pieces to shoot, how to attract candidates and client companies and how to prepare ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["human resources", "headhunters", "Madrid studio", "organic content", "employer branding", "ads"],
    keyword: "video content for hr consultancies",
    excerpt:
      "A recruitment firm competes on two fronts: candidates and client companies. What to record in a single Madrid session to attract both with an intro video, clips and an ad.",
    seoTitle: "Video Content for HR Consultancies and Headhunters in Madrid",
    metaDescription:
      "Video content for HR consultancies and headhunters in Madrid: which pieces to record in a 3-hour session to attract candidates and client companies.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run an HR consultancy or work as a headhunter and want to record content in Madrid, the format that works best is a 3-hour session with three pieces: a 2 to 3 minute intro video for client companies, 8 to 10 clips of 30 to 60 seconds for candidates and one simple ad to win new search mandates. One morning gives you weeks of LinkedIn content and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses that sell trust before product. A company handing you a critical vacancy and a candidate sharing their job situation both want to know who they're talking to. We direct the session with an ads and sales mindset: the video isn't there to show off, it's there to get people to contact you.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-rrhh-headhunters-madrid/hero.webp",
        alt: "Team of professionals gathered in a modern office discussing a project",
        width: 1920,
        height: 1080,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well in recruitment and human resources",
      },
      {
        type: "paragraph",
        text: "In recruitment you sell to two audiences at once. Companies need proof that you understand their business and screen well. Candidates need proof that you're serious and worth talking to. A two-minute video does both better than a services page, because your judgment shows when you speak.",
      },
      {
        type: "paragraph",
        text: "Most content in the sector also looks alike: copied job ads and generic interview tips. If you record answering a specific doubt you hear every week, you stand out without having to exaggerate.",
      },
      {
        type: "paragraph",
        text: "One important point: real hiring processes are never recorded, and no candidate or company is named without permission. In the studio you speak to camera about how you work, with a carefully built background that gives the image of a professional office.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organize the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when you have the most energy. Structure: which kind of company or profile you focus on, what your selection process looks like step by step, what sets you apart and how to contact you. Use a teleprompter so you don't lose the thread, but read slowly. If you don't usually speak to camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips built around a single question",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips, each answering a real question: what companies look for today in a sales profile, how to prepare for an interview, how long a process usually takes, which mistakes show up in a CV. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace with a clear script. If you don't have an exact figure, give a range and explain what it depends on.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for a lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to attract companies or candidates, record one 30 to 45 second piece per audience, each with two different openings: a question and a direct statement. It's 10 extra minutes per piece. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-rrhh-headhunters-madrid/mid.webp",
        alt: "Camera with a microphone recording a person speaking",
        width: 1920,
        height: 1440,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording human resources content",
      },
      {
        type: "list",
        items: [
          "Speaking to companies and candidates in the same video, when each audience needs its own piece.",
          "Using HR textbook language instead of explaining with examples from a real process, with no names.",
          "Showing data, screenshots or identifiable cases of candidates or clients.",
          "Promising hiring timelines or results that don't depend only on you.",
          "Reading the script straight through, with no pauses, in a corporate presentation tone.",
          "Recording a single institutional video instead of short pieces you can publish over several weeks.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your clients and candidates find you through referrals and LinkedIn, and you want them to arrive already knowing how you work. If you haven't yet defined which sector or profile you focus on, define that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a recording session for an HR consultancy?",
        answer: "Between 2 and 3 hours for an intro video, 8 to 10 clips and an ad with two openings. If several consultants want to record, it's better to plan 30 to 40 minute turns per person.",
      },
      {
        type: "faq",
        question: "Can I record with several team consultants in the same session?",
        answer: "Yes. With 3 or 4 people we organize turns so each records an intro and 2 or 3 clips without waiting around. That gives you a content bank spread across several faces of the consultancy.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer: "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and the ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer: "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run an HR consultancy or work as a headhunter and want to record in Madrid, write to us at /#contacto with your sector and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-marcas-moda-belleza-madrid": {
    title: "Recording Video Content for Fashion and Beauty Brands in Madrid: Which Pieces and How to Prepare",
    description:
      "How to record content for a fashion or beauty brand in a Madrid studio: which pieces to shoot, how to show product on video and how to prepare ads that sell.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["fashion", "beauty", "Madrid studio", "organic content", "ads", "product"],
    keyword: "fashion beauty video content madrid",
    excerpt:
      "In fashion and beauty, video decides the purchase: you see how it fits, how it applies, how it moves. What to record in one Madrid session for organic content and ads.",
    seoTitle: "Video Content for Fashion and Beauty Brands in Madrid",
    metaDescription:
      "Video content for fashion and beauty brands in Madrid: which pieces to record in a 4-hour session, how to show product and how to prepare ads.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a fashion or beauty brand and want to record content in Madrid, what works best is a 4-hour session with three types of piece: 10 to 12 vertical product-in-use videos of 15 to 30 seconds, 2 or 3 more crafted ad pieces with several openings and one brand video of 60 to 90 seconds. One morning covers the launch of a collection or a product line.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team directs the session with an ads and sales mindset: we know what to show in the first 3 seconds so someone keeps watching, both organically and on Meta or TikTok Ads. In fashion and beauty, product sells through movement, texture and real use, and that is planned before the camera turns on.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-marcas-moda-belleza-madrid/hero.webp",
        alt: "Team preparing a fashion shoot in a studio with a model, camera and lights",
        width: 1920,
        height: 1080,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why video sells more than photos in fashion and beauty" },
      {
        type: "paragraph",
        text: "A photo shows what a garment or product looks like. A video shows how a fabric falls when walking, how a foundation blends into skin or how shiny a lipstick is in natural light. Those are exactly the doubts that stop an online purchase, and a 20-second clip answers them before the customer has to ask.",
      },
      {
        type: "paragraph",
        text: "Product-in-use content is also the most reusable: the same clip works as an organic reel, as an ad and as a video on the product page. If you record it once with intent, you get value from it in three places.",
      },
      {
        type: "paragraph",
        text: "One caveat: at A0Studios we don't do retouched photographic catalogue shoots. We make video for social media and ads, which is where most sales for a small or mid-sized brand are decided today.",
      },
      { type: "heading", level: 2, text: "How to organize the recording session" },
      { type: "heading", level: 3, text: "Prepare product and look order before you arrive" },
      {
        type: "paragraph",
        text: "The most time lost in these sessions is spent searching for garments or products. Bring everything pressed, clean and numbered, with the look order decided. For beauty, bring two units of each product: one to shoot and a spare. With 12 looks or 12 products at 15 minutes per piece, you fill almost the whole session.",
      },
      { type: "heading", level: 3, text: "Record product in use, not product standing still" },
      {
        type: "paragraph",
        text: "Each clip shows one action: buttoning a jacket, turning to show the drape, applying the serum, blending the blush. With a Sony A7, a 50 mm lens and soft controlled light you get a clean finish that also changes little between clips, which matters for a coherent feed. Always shoot vertical and leave margin at the top and bottom for text.",
      },
      { type: "heading", level: 3, text: "Reserve a block for ads with several openings" },
      {
        type: "paragraph",
        text: "Pick the 2 or 3 products you most want to sell and record each with three different openings: a question, a before and after and a direct statement. It's the same product with 3 different first seconds, and it lets you test on Meta Ads which one opens best without recording again. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-marcas-moda-belleza-madrid/mid.webp",
        alt: "Creator recording a makeup tutorial with a camera on a tripod",
        width: 1920,
        height: 1080,
      },
      { type: "heading", level: 2, text: "Common mistakes when recording fashion and beauty content" },
      {
        type: "list",
        items: [
          "Recording the product standing still on a backdrop, with no action that explains why to buy it.",
          "Arriving without a look order and spending half the session deciding what to record next.",
          "Changing the light between clips, so the product colour doesn't match from one video to the next.",
          "Promising beauty results the product can't deliver, which ad policies also reject.",
          "Shooting horizontal thinking only of the website and having no vertical footage for reels and TikTok.",
          "Using copyrighted music without checking the licence before publishing or paying for an ad.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you are launching a collection, a new line or need to refresh ads that have gone flat. If you don't yet have a finished product or reference images of what you want to convey, it's better to sort that out first.",
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How long does a session last for a fashion or beauty brand?",
        answer: "Between 3 and 4 hours for 10 or 12 product-in-use videos, 2 or 3 ad pieces with several openings and one brand video. With many outfit changes or several models, a 5 or 6 hour block is better.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own model and makeup?",
        answer: "Yes, you bring the model or talent and the product. We provide Sony A7 cameras, lighting, microphones and a teleprompter. If you need makeup or hair, it is coordinated before the session and added to the quote.",
      },
      {
        type: "faq",
        question: "Can I record ad content in the same session?",
        answer: "Yes, and it's the most cost-effective option. You record the same product with several openings and get the variants to test on Meta and TikTok Ads, plus organic content.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer: "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a fashion or beauty brand and want to record in Madrid, write to us at /#contacto with your product and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-restaurantes-hoteles-madrid": {
    title: "Recording Video Content for Restaurants and Hotels in Madrid: Which Pieces to Shoot in a Studio",
    description:
      "How to record content for a restaurant or hotel in a Madrid studio: which pieces to shoot, how to show dishes and your offer and how to prepare booking ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["restaurants", "hotels", "hospitality", "Madrid studio", "organic content", "ads"],
    keyword: "restaurant hotel video content madrid",
    excerpt:
      "People choosing where to eat or stay watch the video first. What to record in one Madrid session for an intro, clips of dishes or experiences and a booking ad.",
    seoTitle: "Video Content for Restaurants and Hotels in Madrid",
    metaDescription:
      "Video content for restaurants and hotels in Madrid: which pieces to record in a 3-hour session, how to show your offer and prepare booking ads.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a restaurant or a hotel and want to record content in Madrid, a 3-hour studio session with three pieces works well: a 1 to 2 minute intro video with the person behind the business, 10 to 12 clips of 15 to 30 seconds of dishes, drinks or experiences and one simple ad to drive bookings. One morning gives you weeks of social content and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team records what is easiest to control in a studio: close-up product, the voice of the chef, owner or hotel manager and the openings of your ads. The real atmosphere of your venue is shot separately, on site. We direct the session with an ads and sales mindset: every clip has to prompt a booking, not just look good.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-restaurantes-hoteles-madrid/hero.webp",
        alt: "Cook in a white jacket working in a restaurant kitchen",
        width: 1920,
        height: 1080,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why video decides the booking in hospitality" },
      {
        type: "paragraph",
        text: "Nobody books a table or a room without checking what it's like first. A photo shows the dish; a video shows the steam, the cut, the sizzle or how the door of a room opens. That is what turns a search into a booking.",
      },
      {
        type: "paragraph",
        text: "In Madrid the choice is huge and the photos look alike. A real person explaining what makes your place different, with one concrete idea, sets you apart more than another ambience video with background music.",
      },
      {
        type: "paragraph",
        text: "A practical note: the studio doesn't replace shooting at your venue. It is for what needs controlled light and sound, and the image of your real space is complemented with footage shot at your premises.",
      },
      { type: "heading", level: 2, text: "How to organise the recording session" },
      { type: "heading", level: 3, text: "Start with the intro video" },
      {
        type: "paragraph",
        text: "It goes first, when energy is highest. Structure: who you are, what makes you different, what the guest should taste or experience and how to book. Use a teleprompter so you don't lose the thread, but speak as you would at the table. If it's your first time on camera, 4 or 5 takes are normal.",
      },
      { type: "heading", level: 3, text: "Record short product clips with a single action" },
      {
        type: "paragraph",
        text: "10 to 12 clips, each with one action: saucing a plate, slicing, pouring a drink, opening a hotel welcome box. With a Sony A7, a 50 mm lens and soft controlled light the finish is clean and the clips match each other, which helps a coherent feed. Always shoot vertical and leave margin at the top and bottom for text. Bring the dishes ready: food cools and loses its look within minutes.",
      },
      { type: "heading", level: 3, text: "Set aside a block for a booking ad" },
      {
        type: "paragraph",
        text: "Pick the offer you most want to fill, a weekend menu or a getaway, and record it with three different openings: a question, an image of the product and a direct statement. It's the same message with 3 different first seconds, and it lets you test on Meta Ads which one opens best without recording again. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-restaurantes-hoteles-madrid/mid.webp",
        alt: "Hotel lobby with a checkered floor and a bar",
        width: 1920,
        height: 1280,
      },
      { type: "heading", level: 2, text: "Common mistakes when recording restaurant and hotel content" },
      {
        type: "list",
        items: [
          "Recording only ambience and music, with no person explaining why to book with you.",
          "Arriving without the dishes or products ready and losing half the session waiting.",
          "Changing the light between clips, so food colours don't match from one video to the next.",
          "Promising something the venue then doesn't deliver, such as a dish that is no longer on the menu.",
          "Shooting horizontal thinking only of the website and having no vertical footage for reels and TikTok.",
          "Using copyrighted music without checking the licence before publishing or paying for an ad.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you are launching a new menu, opening a hotel or a season or need to refresh ads that have stopped working. If you don't yet have your offer defined, sort that out first and then record.",
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How long does a session last for a restaurant or hotel?",
        answer: "Between 3 and 4 hours for an intro video, 10 to 12 product clips and an ad with several openings. If you also want to record several menus or experiences, a 5-hour block is better.",
      },
      {
        type: "faq",
        question: "Can you record my venue in the studio?",
        answer: "No, the studio doesn't replace your space. Here we record product, voice and ad openings with controlled light and sound. The image of your real venue is shot separately at your premises.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer: "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You bring the dishes or products, your outfit and the ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer: "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a restaurant or hotel and want to record in Madrid, write to us at /#contacto with your offer and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-empresas-b2b-industriales-madrid": {
    title: "Recording Video Content for B2B Industrial and Technical Companies in Madrid",
    description:
      "How to record content for a B2B industrial or technical company in a Madrid studio: which pieces to shoot, how to explain a complex product and how to prepare ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["B2B companies", "industry", "Madrid studio", "corporate content", "ads", "LinkedIn"],
    keyword: "b2b industrial video content",
    excerpt:
      "A B2B buyer decides with several people over several weeks. What to record in a single Madrid session to explain your technical product, put a face on your team and test a lead-generation ad.",
    seoTitle: "Video Content for B2B Industrial Companies in Madrid",
    metaDescription:
      "Video content for B2B industrial and technical companies in Madrid: what to record in a 4-hour session and how to explain a complex product on camera.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If your company sells a technical product to other businesses and you want to record content in Madrid, a 4-hour session with three pieces works best: a 2 to 3 minute corporate video, 6 to 8 clips of 40 to 60 seconds where an engineer or salesperson answers a real customer question, and a lead-generation ad for LinkedIn or Meta. Half a day gives you material for a quarter of communication and one ad ready to test.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with marketing teams and companies such as IFEMA, the Madrid Chamber of Commerce and Cinesa. In B2B, several people decide over several weeks, and each looks for something different: the engineer checks credibility, the director checks return. We direct the session with an ads and sales mindset: every piece has to bring a sales meeting closer, not just look good.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-empresas-b2b-industriales-madrid/hero.webp",
        alt: "Worker operating a machine in an industrial plant",
        width: 1920,
        height: 1080,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why video helps sell a technical B2B product" },
      {
        type: "paragraph",
        text: "A datasheet says what your product does, but not who is behind it or how you solve a problem when something fails. A video in which a manager explains in two minutes what it is for, who it is for and the lead times shortens the first sales conversation, because the customer arrives with context.",
      },
      {
        type: "paragraph",
        text: "Most companies in the sector also publish plant photos and presentation videos with background music. If you record a person answering the question customers ask most, you stand out without a big production.",
      },
      {
        type: "paragraph",
        text: "A practical note: the studio doesn't replace your plant or your product in operation. Here we record voices, explanations and ads with controlled light and sound, and the real image of your facility is complemented with footage shot on site.",
      },
      { type: "heading", level: 2, text: "How to organise the recording session" },
      { type: "heading", level: 3, text: "Start with the corporate video" },
      {
        type: "paragraph",
        text: "It goes first, when the spokesperson has the most energy. Structure: what problem the company solves, for whom, what makes it different and how to ask for a meeting. Use a teleprompter so you don't lose the thread, but speak as you would on a customer visit. If it's your first time on camera, 4 or 5 takes are normal.",
      },
      { type: "heading", level: 3, text: "Record clips that answer one customer question" },
      {
        type: "paragraph",
        text: "6 to 8 clips, each with one real question: how long an installation takes, what maintenance it needs, how it differs from another solution. With a Sony A7 in horizontal and vertical and a lavalier microphone, one clip every 8 minutes is a realistic pace. If you can't give a price, give a range and explain what it depends on. Bring the product or a small part to show in hand.",
      },
      { type: "heading", level: 3, text: "Set aside a block for a lead-generation ad" },
      {
        type: "paragraph",
        text: "If you plan to invest in LinkedIn or Meta Ads to get meetings, record a 30 to 45 second piece with three different openings: a customer question, a concrete figure and a direct statement. It's the same message with 3 different first seconds, and it lets you test which opens best without recording again. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-empresas-b2b-industriales-madrid/mid.webp",
        alt: "Vintage camera on a desk with a person working in the background",
        width: 1920,
        height: 1273,
      },
      { type: "heading", level: 2, text: "Common mistakes when recording B2B industrial content" },
      {
        type: "list",
        items: [
          "Talking about the company instead of the customer's problem, with lines like we are leaders in the sector.",
          "Using acronyms and technical jargon without explaining them to whoever signs off the budget.",
          "Recording a single 8-minute video instead of short pieces that can be published for weeks.",
          "Having the director read corporate text in a press-release tone.",
          "Promising lead times or savings that the sales team can't later deliver.",
          "Showing recognisable clients or facilities without written permission.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your sales cycle is long and you need to be understood before the first meeting. If you're not yet clear who decides the purchase at your customer, define that profile first and then record.",
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How long does a session last for a technical B2B company?",
        answer: "Between 3 and 4 hours for a corporate video, 6 to 8 customer-question clips and an ad with several openings. If there are several spokespeople or products, a 5-hour block is better.",
      },
      {
        type: "faq",
        question: "Can you record my plant or my product in operation?",
        answer: "No, the studio doesn't replace your facility. Here we record voices, explanations and ads with controlled light and sound. The image of your plant is shot separately at your premises.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer: "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You bring the script, your outfit and, if you have one, the product or a sample to show.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer: "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If your company is technical B2B and you want to record in Madrid, write to us at /#contacto with your product and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-corredurias-seguros-madrid": {
    title: "Recording Content for Insurance Brokers and Agents in Madrid",
    description:
      "How to record content for an insurance brokerage or agent in a Madrid studio: which pieces to shoot, how to explain a policy clearly and how to prepare ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["insurance brokers", "insurance agents", "Madrid studio", "organic content", "ads", "LinkedIn"],
    keyword: "insurance broker video content madrid",
    excerpt:
      "Nobody buys insurance from someone they don't understand. What to record in a single session in Madrid to explain coverage clearly, put a face to your brokerage and test a lead-generation ad.",
    seoTitle: "Video Content for Insurance Brokers in Madrid",
    metaDescription:
      "Video content for insurance brokers and agents in Madrid: which pieces to record in a 3-hour session and how to explain a policy clearly on camera.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run an insurance brokerage or work as an agent and want to record content in Madrid, what works best is a 3-hour session with three pieces: a 2 to 3 minute intro video, 8 to 10 clips of 40 to 60 seconds answering a real client question and a simple ad to bring in quote requests. One morning gives you weeks of social content and a piece ready to test on Meta Ads or LinkedIn.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we work with professionals whose service is chosen on trust and clarity. Insurance is a product nobody wants to study, and whoever explains in two minutes what a policy covers keeps the client. Our team directs the session with an ads and sales mindset, without promising coverage or prices you can't later deliver.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-corredurias-seguros-madrid/hero.webp",
        alt: "Two smiling men reviewing documents at an office desk",
        width: 1920,
        height: 1280,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why video helps sell insurance" },
      {
        type: "paragraph",
        text: "A comparison site can give a price, but it can't tell you what happens after a claim or who picks up the phone. A video where an agent explains with real examples what a home or freelancer policy covers, and what usually falls outside it, conveys exactly what the comparison site doesn't: judgement and a familiar face.",
      },
      {
        type: "paragraph",
        text: "Most brokerages also publish generic images of smiling families and lines like your peace of mind comes first. If you record a person answering the question clients ask most, such as what happens if my insurance doesn't cover a breakdown, you stand out without a big production.",
      },
      {
        type: "paragraph",
        text: "One important point: the sector has rules on how coverage and prices are communicated. Record general explanations and indicative examples, and have your compliance team or legal adviser review the script before publishing or putting budget behind an ad.",
      },
      { type: "heading", level: 2, text: "How to organise the recording session" },
      { type: "heading", level: 3, text: "Start with the intro video" },
      {
        type: "paragraph",
        text: "It goes first, when the spokesperson has the most energy. Structure: who you are, which kind of client you help, what sets you apart from a comparison site and how to ask for a quote. Use a teleprompter so you don't lose the thread, but speak as you would in your office. If it's your first time on camera, 4 or 5 takes are normal.",
      },
      { type: "heading", level: 3, text: "Record clips that answer a single client question" },
      {
        type: "paragraph",
        text: "8 to 10 clips, each with one real question: what home insurance covers, what a deductible is, what to do in the first 24 hours after a claim. With a Sony A7 shooting horizontal and vertical, and a lavalier microphone, one clip every 8 minutes is a realistic pace. Bring an anonymised claim form or policy to show on screen and point at one specific clause.",
      },
      { type: "heading", level: 3, text: "Set aside a block for a lead-generation ad" },
      {
        type: "paragraph",
        text: "Pick the product you most want to sell, for example freelancer insurance, and record a 30 to 45 second piece with three different openings: a question, an everyday situation and a direct statement. It's the same message with 3 different first seconds, and it lets you test which opens best without recording again. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-corredurias-seguros-madrid/mid.webp",
        alt: "Two colleagues reviewing documents at an office desk",
        width: 1920,
        height: 1080,
      },
      { type: "heading", level: 2, text: "Common mistakes when recording insurance content" },
      {
        type: "list",
        items: [
          "Using policy jargon, such as clause or net premium, without explaining it in one sentence.",
          "Promising everything is covered when every contract has exclusions.",
          "Using fear as the only argument, with lines like imagine something happens to you.",
          "Recording a single 6-minute video instead of short pieces that can be published over weeks.",
          "Quoting fixed prices on video when they depend on each client profile.",
          "Showing documents with real client data without anonymising them.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you compete against comparison sites and direct insurers and your value is in the advice. If you don't yet know which client you are speaking to, define that profile first and then record.",
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How long does a session last for an insurance brokerage?",
        answer: "Between 3 and 4 hours for an intro video, 8 to 10 clips answering client questions and an ad with several openings. If there are several agents or several lines of business, a 5-hour block is better.",
      },
      {
        type: "faq",
        question: "Can I talk about prices and coverage in the video?",
        answer: "It's better to explain coverage in general terms and give indicative ranges. Fixed prices depend on each client, and your compliance team should review the script before publishing.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer: "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You bring the script, your outfit and, if you want to show one, an anonymised policy.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer: "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run an insurance brokerage or work as an agent and want to record in Madrid, write to us at /#contacto with your main line of business and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-ponentes-speakers-formadores-madrid": {
    title: "Recording Video Content for Speakers, Trainers and Keynote Presenters in Madrid",
    description:
      "How to record content as a speaker, trainer or keynote presenter in a Madrid studio: which pieces to shoot, how to prepare a demo reel and how to book more talks.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["speakers", "trainers", "keynote", "Madrid studio", "organic content", "personal brand"],
    keyword: "speaker demo video madrid",
    excerpt:
      "Whoever books a speaker wants to see them in action first. What to record in a single Madrid session: a demo reel, clips of your ideas and an ad to bring in talk requests.",
    seoTitle: "Speaker and Trainer Video Content in Madrid",
    metaDescription:
      "Video content for speakers, trainers and keynote presenters in Madrid: what to record in a 3-hour session and how to prepare a demo reel that books talks.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a speaker, trainer or keynote presenter and want to record content in Madrid, the best format is a 3-hour session with three pieces: a 2 to 3 minute demo reel, 8 to 10 clips of 30 to 60 seconds with your clearest ideas, and a simple ad to bring in talk or training requests. One morning gives you weeks of social content and something to send to event organizers and learning teams.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with professionals who sell the way they explain things. Whoever books you for an event or a course wants to see how you speak, how you connect and what happens with an audience in front of you. We direct the session with an ads and sales mindset: the goal isn't to make you look good, it's for someone to confirm the date.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-ponentes-speakers-formadores-madrid/hero.webp",
        alt: "Close-up of a silver corded microphone against a blurred background",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video helps you book more talks",
      },
      {
        type: "paragraph",
        text: "An organizer choosing between five speakers doesn't read five bios. They open the demo reel and decide within 30 seconds whether you fit their audience. Without one, you compete on a résumé alone, and in this field résumés look very similar.",
      },
      {
        type: "paragraph",
        text: "Also, many talks get filmed on a phone from the back row: poor sound, poor light and a wide shot that doesn't do you justice. A piece recorded in a studio, with a lavalier microphone and a good frame, shows your style without the conditions of a full room. It can open a quote or sit inside a cold email.",
      },
      {
        type: "paragraph",
        text: "One caveat: a studio doesn't replace live presence. Record the short, clear version of your ideas, not the full talk. If you have footage from real events, use it as a complement, not as the main piece.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organize the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the demo reel",
      },
      {
        type: "paragraph",
        text: "It goes first, while your energy is highest. Structure: the topic you speak about, for which audience, one strong idea in 60 seconds and how to book you. Use a teleprompter so you don't lose the thread, but keep the rhythm of someone standing in front of a room. If it's your first time on camera, 4 or 5 takes are normal.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record single-idea clips",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips, each with one idea from your talk: a common mistake, an example, a question you throw to the audience. With a Sony A7 in horizontal and vertical and a lavalier microphone, one clip every 8 minutes is a realistic pace. If you train teams, also record a 60-second mini lesson that works as a free sample.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for a lead-generation ad",
      },
      {
        type: "paragraph",
        text: "Pick the talk or course you most want to sell and record a 30 to 45 second piece with three different openings: a question to the audience, a common company problem and a direct statement. It's the same message with 3 different first seconds, so you can test which opens best on Meta Ads or LinkedIn without recording again. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-ponentes-speakers-formadores-madrid/mid.webp",
        alt: "Woman seen from behind writing with a marker on a white board full of diagrams",
        width: 1920,
        height: 1258,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording training content",
      },
      {
        type: "list",
        items: [
          "Trying to squeeze the whole talk into one 10-minute video instead of short pieces.",
          "Reading the script like a speech, without talking to one specific person.",
          "Opening with a long bio instead of an idea that hooks.",
          "Recording without thinking about the buyer, meaning the organizer or the head of learning.",
          "Showing text-heavy slides that can't be read in vertical format.",
          "Recording no piece designed for ads and relying only on word of mouth.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you already give talks or courses and want to be booked more often or at a better rate. If you're not yet clear on which audience you speak to, define that profile first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a speaker or trainer?",
        answer:
          "Between 3 and 4 hours for a demo reel, 8 to 10 idea clips and an ad with several openings. If you give several talks on different topics, a 5-hour block is better.",
      },
      {
        type: "faq",
        question: "Can I record a full talk in the studio?",
        answer:
          "You can, but it performs worse than short pieces. A one-hour talk with no audience loses energy. It's better to record 1 to 3 minute versions of your key ideas and use real event footage as a complement.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and, if needed, a board or an object to support your explanation.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and the strategy.",
      },
      {
        type: "paragraph",
        text: "If you are a speaker, trainer or keynote presenter and want to record in Madrid, write to us at /#contacto with your main topic and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-reformas-construccion-madrid": {
    title: "Recording Video Content for Renovation and Construction Companies in Madrid",
    description:
      "How to record content for a renovation or construction company in a Madrid studio: which pieces to shoot, how to explain a quote on video and how to win more projects.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["renovation", "construction", "Madrid studio", "meta ads", "organic content", "lead generation"],
    keyword: "renovation company video madrid",
    excerpt:
      "Anyone about to renovate looks for someone they can trust before asking for a quote. What to record in a single Madrid session to explain how you work, answer questions and bring in more projects.",
    seoTitle: "Renovation Company Video Content in Madrid",
    metaDescription:
      "Video content for renovation and construction companies in Madrid: what to record in a 3-hour session and how to explain a quote on video.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a renovation or construction company and want to record content in Madrid, the best format is a 3-hour session with three pieces: a 2 minute intro video explaining how you work, 8 to 10 clips of 30 to 60 seconds answering the usual questions of someone about to renovate, and a simple ad to bring in quote requests. One morning gives you weeks of social content and material for your campaigns.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team records people who earn a living by winning the client's trust. A renovation is a big purchase made with fear: fear of delays, of a budget that balloons, of a contractor who disappears. We direct the session with an ads and sales mindset: the goal is for whoever watches to think it won't happen with you.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-reformas-construccion-madrid/hero.webp",
        alt: "Man standing in front of a miter saw in a carpentry workshop",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works in the renovation business",
      },
      {
        type: "paragraph",
        text: "Someone renovating compares three or four companies with almost identical project photos. What hardly anyone shows is the person running the job speaking plainly about timelines, materials and what can go wrong. That video sets you apart more than another before-and-after gallery.",
      },
      {
        type: "paragraph",
        text: "Also, site photos are of uneven quality: they get taken on a phone between one job and the next. A piece recorded in a studio, with good sound and good light, projects a serious, organized company, and lets you then show real projects as proof. It works as a complement to your website and as a first contact before the site visit.",
      },
      {
        type: "paragraph",
        text: "One caveat: we don't film the building site in the studio. We film the person who explains it. You supply the real site footage, and we cut it into the edit when you hire editing.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organize the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "Structure: who you are, what kind of renovations you do (full refurbishments, bathrooms, kitchens, commercial units), what the process looks like from the visit to handover, and how to ask for a quote. It runs 2 minutes, with a teleprompter so you keep the thread, but in the tone of someone talking to a client in their living room. If it's your first time on camera, 4 or 5 takes are normal.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips that answer one question",
      },
      {
        type: "paragraph",
        text: "8 to 10 clips, each with a real question: how long a full renovation takes, which permits are needed, why one quote is cheaper than another, what can be done while living in the flat. With a Sony A7 in horizontal and vertical, and a lavalier microphone, one clip every 8 minutes is a realistic pace. These are pieces that answer what people search for before they call.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for a lead-generation ad",
      },
      {
        type: "paragraph",
        text: "Pick the service you most want to sell, for example full flat refurbishment, and record a 30 to 45 second piece with three different openings: a question, a common client fear and a direct statement. It's the same message with 3 different first seconds, and it lets you test on Meta Ads which one opens best without recording again. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-reformas-construccion-madrid/mid.webp",
        alt: "Architectural blueprints with drafting pencils and a metal ruler on a table",
        width: 1920,
        height: 1292,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording renovation content",
      },
      {
        type: "list",
        items: [
          "Talking only about materials and finishes, without touching timelines or budget, which is what worries clients.",
          "Promising fixed delivery dates that can't be kept later.",
          "Showing only the final result, without explaining how you get there.",
          "Using site jargon the client doesn't understand.",
          "Putting a salesperson who doesn't know the work in front of the camera instead of whoever runs it.",
          "Recording no piece designed for ads and relying only on word of mouth.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you already have finished projects you can show and want to win clients without depending on quote-comparison platforms. If you're not yet clear on which type of renovation you want to sell more of, define that service first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a renovation company?",
        answer:
          "Between 3 and 4 hours for an intro video, 8 to 10 clips answering client questions and an ad with several openings. If you offer several different services, a 5-hour block is better.",
      },
      {
        type: "faq",
        question: "Can we record on the building site instead of the studio?",
        answer:
          "You can, but sound and light on a site are hard to control. In the studio we record the person explaining, with clean audio, and you supply the real site footage for the edit.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and, if you want to show it, a materials sample board.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and the strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a renovation or construction company and want to record in Madrid, write to us at /#contacto with your main service and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-veterinarios-mascotas-madrid": {
    title: "Recording Content for Vets and Pet Brands in Madrid: How to Prepare the Session",
    description:
      "How to record content as a veterinary clinic or pet brand in a Madrid studio: which pieces to shoot, how to explain pet care with warmth and how to prepare an ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["vets", "pets", "Madrid studio", "organic content", "personal brand", "clinics"],
    keyword: "veterinary pet brand video content madrid",
    excerpt:
      "Pet owners choose a vet on trust before price. What to record in a single session in Madrid to get an intro video, care-tip clips and a lead-generation ad.",
    seoTitle: "Video Content for Vets and Pet Brands in Madrid",
    metaDescription:
      "Video content for vets and pet brands in Madrid: which pieces to record in a 3-hour session, how to explain pet care and how to win new clients.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a veterinary clinic or a pet brand and want to record content in Madrid, the best-performing plan is a 3-hour session with three pieces: a 2 to 3 minute intro video, 8 to 10 care-tip clips of 30 to 60 seconds and an ad to attract first visits or sales. One morning gives you weeks of social content and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses where the customer decides on trust. A pet owner doesn't just compare prices: they want to know who will treat their animal and how that person talks about it. We direct the session with an advertising and sales mindset, but without drama: we don't play on anyone's worry, we show judgement and warmth.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-veterinarios-mascotas-madrid/hero.webp",
        alt: "Vet wearing a face mask sitting next to a dog in a consulting room",
        width: 1920,
        height: 1440,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well for vets and pet businesses",
      },
      {
        type: "paragraph",
        text: "A new owner in your neighbourhood looks for a clinic on their phone and checks two things: reviews and what the team is like. A video in which you explain how you welcome a nervous animal or what happens at a first visit says more than a list of services. Someone who watches you speak calmly already knows how you will treat their dog or cat.",
      },
      {
        type: "paragraph",
        text: "The sector is also full of repeated questions: when to vaccinate, what to do with a puppy, how to tell whether a symptom is urgent. Recording the answer once and publishing it in short pieces saves you repeating it in every consultation and positions you as the reference in your area.",
      },
      {
        type: "paragraph",
        text: "If your business is a product brand, for example food, accessories or dog-walking services, the approach changes: less consultation and more demonstration, with your product in frame and someone explaining why you created it.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when you have the most energy. Structure: who you are, which animals you treat, what a first visit is like and how to book. Use a teleprompter so you don't lose the thread, but read slowly. If it's your first time in front of a camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record care-tip clips with a single idea",
      },
      {
        type: "paragraph",
        text: "8 to 10 clips, each with a real question: how often to deworm, what to check on a puppy, what to do with a dog during a heatwave. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace with a clear script. If you're unsure about a figure, give a range and explain what it depends on.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for a lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to attract new clients from your area, record a 30 to 45 second piece with two different openings: an owner's question and a calm statement. That's 10 more minutes and it lets you test which one opens best without recording again. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-veterinarios-mascotas-madrid/mid.webp",
        alt: "White and grey cat lying on the floor looking at the camera",
        width: 1200,
        height: 800,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording vet and pet content",
      },
      {
        type: "list",
        items: [
          "Giving clinical advice as if it were a diagnosis for any animal, without reminding viewers that each case needs a consultation.",
          "Using technical jargon the owner doesn't understand instead of explaining with everyday examples.",
          "Showing harsh or alarmist images to create fear and win clicks.",
          "Bringing animals to the studio without planning it, when the most practical option is for you to speak to camera and use your real footage in the edit.",
          "Recording one long video instead of short pieces you can publish over several weeks.",
          "Recording no piece designed for ads and relying only on neighbourhood word of mouth.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you want people to find you and trust you before their first visit. If you're not yet clear on which service you want to sell more of, define that service first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a veterinary clinic?",
        answer:
          "Between 2 and 3 hours for an intro video, 8 to 10 care-tip clips and an ad with two openings. If you also want to record several services separately, a 4-hour block is better.",
      },
      {
        type: "faq",
        question: "Can I bring animals to the studio?",
        answer:
          "It's possible, but it needs planning and you should tell us beforehand. The most practical option is for you to speak to camera in the studio and use your own footage of the clinic or the animals in the edit.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your clip ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and the strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a veterinary clinic or a pet brand and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-energia-solar-madrid": {
    title: "Recording Content for Solar Energy Companies in Madrid: How to Prepare the Session",
    description:
      "How to record content as a solar installer or energy company in a Madrid studio: which pieces to shoot, how to explain savings without overpromising and how to prepare an ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["solar energy", "self-consumption", "Madrid studio", "organic content", "ads", "installers"],
    keyword: "solar energy company video content madrid",
    excerpt:
      "Buying solar panels takes months of doubt and comparing quotes. What to record in a single session in Madrid to get an intro video, clips that answer common questions and a lead-generation ad.",
    seoTitle: "Video Content for Solar Energy Companies in Madrid",
    metaDescription:
      "Video content for solar energy companies in Madrid: which pieces to record in a 3-hour session, how to explain savings and how to win quote requests.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a solar energy or self-consumption company and want to record content in Madrid, the best-performing plan is a 3-hour session with three pieces: a 2 to 3 minute intro video, 8 to 10 clips of 30 to 60 seconds answering common questions and an ad to win quote requests. One morning gives you weeks of social content and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses where the purchase is big and carefully considered. Someone thinking about panels for their home or company compares several quotes and distrusts savings promises. We direct the session with an advertising and sales mindset, but with a clear limit: we don't inflate numbers, we explain with judgement and build trust.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-energia-solar-madrid/hero.webp",
        alt: "Worker installing solar panels on a roof",
        width: 1920,
        height: 1440,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well in the solar energy sector",
      },
      {
        type: "paragraph",
        text: "Installing panels is a decision worth several thousand euros and several years of payback. Customers fear overpaying, a sloppy installation and not understanding the bill. A video where you explain how you size an installation, what happens on installation day and how surplus compensation is processed answers those three doubts before the first call.",
      },
      {
        type: "paragraph",
        text: "The sector also gets the same questions again and again: how many panels a home needs, what happens on cloudy days, how long legalisation takes. Recording each answer once and publishing it as short pieces saves you repeating it at every sales visit and positions you as the company that explains things clearly.",
      },
      {
        type: "paragraph",
        text: "If your business serves companies and homeowner communities, the approach changes: less rooftop at home and more use case, with a manager who talks about timelines, maintenance and expected return without promising an exact figure.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when you have the most energy. Structure: who you are, which type of customer you install for, what the process looks like from the study to switch-on and how to ask for a quote. Use a teleprompter so you don't lose the thread, but read slowly. If it's your first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips that each answer one question",
      },
      {
        type: "paragraph",
        text: "8 to 10 clips, each with a real question: how many panels a semi-detached house needs, what surplus compensation is, what maintenance an installation requires. With a vertical Sony A7 and a lavalier microphone, one clip every 5 minutes is a realistic pace with a clear script. If you're unsure about a figure, give a range and explain what it depends on, because every roof is different.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for a lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to win quote requests in your area, record a 30 to 45 second piece with two different openings: a question about the electricity bill and a calm statement about how savings are calculated. It's 10 more minutes and lets you test which one opens better without recording again. To split your hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-energia-solar-madrid/mid.webp",
        alt: "Solar panels installed on a grey corrugated metal roof",
        width: 1200,
        height: 900,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording solar energy content",
      },
      {
        type: "list",
        items: [
          "Promising exact savings percentages without explaining that they depend on consumption, orientation and sun hours at each property.",
          "Filling the script with acronyms and technical terms the customer doesn't understand instead of explaining with examples from their own bill.",
          "Recording only product and panel footage with no person to explain the process and put a face to the company.",
          "Using the studio for scenes that only make sense on a roof, when the most practical option is for you to speak to camera and use your real installation footage in the edit.",
          "Recording one long video instead of short pieces you can publish over several weeks.",
          "Recording no piece designed for ads and relying only on salespeople and word of mouth.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you want people to know you and trust you before the first technical visit. If you're not yet clear on which type of installation you want to sell more of, define that offer first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a solar energy company?",
        answer:
          "Between 2 and 3 hours for an intro video, 8 to 10 clips answering common questions and an ad with two openings. If you also want to record several services separately, such as homes, businesses and communities, a 4-hour block is better.",
      },
      {
        type: "faq",
        question: "Can I show panels or installation material in the video?",
        answer:
          "Yes. The most practical option is to speak to camera in the studio and use your own footage of real installations in the edit. If you want to bring a panel or inverter as a prop, tell us before the session.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your clip ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Solo Grabación you get the raw footage. With Grabación + Edición we edit in DaVinci Resolve and CapCut with subtitles and platform-specific formats. With Producción Completa we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a solar energy or self-consumption company and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "preparar-directivo-primer-video-estudio-madrid": {
    title: "How to Prepare an Executive Who Has Never Recorded a Video in a Madrid Studio",
    description:
      "How to prepare an executive or CEO who has never recorded a video: script, rehearsal, outfit and direction in a Madrid studio so it feels natural and credible.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["executives", "CEO", "Madrid studio", "first video", "on-camera direction", "corporate content"],
    keyword: "prepare executive for first video madrid",
    excerpt:
      "An executive who has never recorded usually freezes in the first few minutes. How to prepare them before, during and after the session in Madrid so the video sounds like them and not like a press release.",
    seoTitle: "How to Prepare an Executive for Their First Video",
    metaDescription:
      "Prepare an executive who has never recorded a video: script, rehearsal and direction in a Madrid studio for a 2-hour session that feels natural.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "To prepare an executive who has never recorded a video, three things work best before they step into the studio: a script of ideas instead of a fixed text, a 20-minute rehearsal out loud and a short 2-hour session with takes of 30 to 60 seconds. The nerves fade in the first half hour and the rest of the session is productive.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team has directed sessions for teams at companies such as IFEMA, the Madrid Chamber of Commerce and Cinesa, and the pattern repeats: the executive knows their subject, but isn't used to a camera looking back. We direct with an advertising and sales mindset, because an executive video only works if it is clear what the viewer should do next.",
      },
      {
        type: "image",
        src: "/blog/preparar-directivo-primer-video-estudio-madrid/hero.webp",
        alt: "Bearded executive speaking to camera on a video call from an office",
        width: 1920,
        height: 1080,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why executives find it so hard to record themselves",
      },
      {
        type: "paragraph",
        text: "An executive is used to speaking in meetings, where there are reactions, gestures and questions. In front of a camera there is none of that, just a lens and a crew watching. The usual result is a press-release tone: long sentences, internal presentation language and a stiffness the viewer notices within five seconds.",
      },
      {
        type: "paragraph",
        text: "They also tend to arrive with a packed calendar and little patience for retakes. That is why preparation matters more than equipment: a Sony A7 and a lavalier microphone solve the technical side, but naturalness is built beforehand.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to prepare the session step by step",
      },
      {
        type: "heading",
        level: 3,
        text: "One week before: define a single idea per piece",
      },
      {
        type: "paragraph",
        text: "Each video should answer one specific question: why work with this company, what changes this year, how a project is decided. It is written as five or six key ideas, not a word-for-word script. If a teleprompter is used, it is written the way people speak, with sentences of 10 to 15 words.",
      },
      {
        type: "heading",
        level: 3,
        text: "The day before: a 20-minute rehearsal out loud",
      },
      {
        type: "paragraph",
        text: "Recording yourself on a phone two or three times and listening back is enough. It is uncomfortable, but it speeds up the session more than anything else: the executive spots their filler words and discovers which phrases come out naturally. For more tips, see /en/blog/overcome-fear-of-camera.",
      },
      {
        type: "heading",
        level: 3,
        text: "In the studio: start easy and direct from the room",
      },
      {
        type: "paragraph",
        text: "The first take never works and doesn't need to. We start with a short, low-risk piece, such as a 30-second introduction, and build up. The director gives one note per take, not ten. Takes of 30 to 60 seconds and a 5-minute break every half hour keep energy up. To see how to split the hours, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/preparar-directivo-primer-video-estudio-madrid/mid.webp",
        alt: "Cinema camera and lighting equipment set up on a film set for an interview",
        width: 1920,
        height: 1080,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording an executive for the first time",
      },
      {
        type: "list",
        items: [
          "Reading a fixed text from start to finish instead of speaking from a few ideas.",
          "Arriving without having rehearsed out loud even once.",
          "Trying to fit five messages into one video instead of recording separate pieces.",
          "New or uncomfortable clothes worn for the first time on the day of the session.",
          "Recording with a calendar full of meetings before and after, with no room for retakes.",
          "Not defining what the viewer should do when the video ends.",
        ],
      },
      {
        type: "paragraph",
        text: "Preparing an executive this way makes sense when the video will represent the company for months: the website, LinkedIn, a sales presentation or an ad. If it is only a one-off internal message, a lighter session may be enough.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session with an executive who has never recorded?",
        answer:
          "Between 2 and 3 hours for 5 or 6 pieces of 30 to 60 seconds. The first half hour is for settling in, so it is best not to plan more than one long piece or squeeze the calendar.",
      },
      {
        type: "faq",
        question: "Is it better to use a teleprompter or speak without a script?",
        answer:
          "The most natural approach is a script of key ideas, with the teleprompter used only for lines that cannot go wrong, such as figures or names. Reading everything sounds like a press release, and having nothing leads to rambling.",
      },
      {
        type: "faq",
        question: "What should the executive bring to the studio?",
        answer:
          "The idea script, comfortable clothes they have already worn that don't shine or have thin stripes, and water. We provide Sony A7 cameras, microphones, lighting and a teleprompter.",
      },
      {
        type: "faq",
        question: "Can you edit the video and adapt it for social media?",
        answer:
          "Yes. With Grabación + Edición we edit in DaVinci Resolve and CapCut with subtitles and formats for LinkedIn, Instagram and the web. With Producción Completa we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you need to record an executive for the first time and want to do it in Madrid, write to us at /#contacto with who they are and what you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "errores-grabar-testimoniales-empresa-madrid": {
    title: "Common Mistakes When Recording Company Testimonials in a Madrid Studio",
    description:
      "The most common mistakes when recording customer testimonials for a company and how to avoid them in a Madrid studio: questions, script, audio, length and permissions.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["testimonials", "case studies", "Madrid studio", "corporate video", "content direction", "sales"],
    keyword: "company testimonial video mistakes",
    excerpt:
      "A weak testimonial does not sell, even when the customer is delighted. The six mistakes we see most when recording testimonials in Madrid and how to fix them before the camera is on.",
    seoTitle: "Mistakes When Recording Company Testimonials in Madrid",
    metaDescription:
      "Mistakes when recording company testimonials and how to avoid them in a Madrid studio: questions, script, audio, length and permissions. A practical guide.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "The most common mistakes when recording company testimonials are asking vague questions, letting the customer read a script, recording with poor audio, running past 90 seconds and not getting written permission. They are fixed before recording, with 3 or 4 specific questions and a 20 to 30 minute session per customer.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team records testimonials for Madrid companies and directs them with an ads and sales mindset. A testimonial is not a filmed thank-you: it is proof another customer watches right before deciding whether to contact you. If it does not answer their doubt, it does not matter how well it is lit.",
      },
      {
        type: "image",
        src: "/blog/errores-grabar-testimoniales-empresa-madrid/hero.webp",
        alt: "Camera monitor during an interview shoot",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why company testimonials fail",
      },
      {
        type: "paragraph",
        text: "Most fail for the same reason: they are recorded to tick a box, not to convince. The customer is asked to speak well of the company and, with the best intentions, says generic things like the service was excellent. Anyone can say that about any supplier, and it moves nobody.",
      },
      {
        type: "paragraph",
        text: "A testimonial that sells tells a situation before, a decision and a result that can be checked. And the customer watching must recognise themselves in the story. For the overall approach, read /en/blog/customer-testimonial-video-production first; here we focus on what goes wrong.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to avoid mistakes when recording a testimonial",
      },
      {
        type: "heading",
        level: 3,
        text: "Prepare specific questions, not a script",
      },
      {
        type: "paragraph",
        text: "Send the customer 3 or 4 questions two days ahead: what problem they had, why they chose you, what changed and what they would recommend to someone in their position. No written text. If they read, it sounds like reading; if they answer in their own words, it sounds like a person. With a teleprompter we only support the opening line with their name and role.",
      },
      {
        type: "heading",
        level: 3,
        text: "Look after audio before image",
      },
      {
        type: "paragraph",
        text: "A testimonial with echo or office noise loses credibility in three seconds. In the studio we use a lavalier microphone, a Sony A7 on a medium shot and a room without reverb. If the customer cannot come and you record at their office, pick a closed room away from street-facing windows and do a 20 second test first.",
      },
      {
        type: "heading",
        level: 3,
        text: "Cut to 60 or 90 seconds and plan the use",
      },
      {
        type: "paragraph",
        text: "Record 20 minutes to keep 60 to 90 good seconds. Edit in DaVinci Resolve or CapCut with subtitles, because many people will watch without sound on LinkedIn or in an ad. And export two versions: a 60 second one for the website and a 20 to 30 second one for paid, with the strongest number in the first 3 seconds.",
      },
      {
        type: "image",
        src: "/blog/errores-grabar-testimoniales-empresa-madrid/mid.webp",
        alt: "Sony FS7 cinema camera on a film set during an interview shoot",
        width: 1200,
        height: 675,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording testimonials",
      },
      {
        type: "list",
        items: [
          "Asking vague questions like how did it go, which produce empty answers.",
          "Letting the customer read text written by your team, which shows from the first sentence.",
          "Not asking for a checkable detail: a timeframe, a figure or a before and after.",
          "Recording in a room with echo, noise or backlight and trusting it will be fixed in editing.",
          "Publishing one 3 minute video instead of 60 to 90 second pieces and shorter clips.",
          "Using the testimonial without written permission from the customer and their company, including use in ads.",
        ],
      },
      {
        type: "paragraph",
        text: "All of this makes sense if you already have satisfied customers and a clear offer. If you have not yet agreed with them which result can be shared, start there and record afterwards.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long does a testimonial recording session take?",
        answer:
          "Between 20 and 30 minutes per customer, plus 10 for preparation. If you will record several customers on the same day, a 3-hour session fits 4 or 5 testimonials with time for retakes.",
      },
      {
        type: "faq",
        question: "How many questions should you ask?",
        answer:
          "Three or four, sent in advance. More than five lengthens the video and dilutes the message. The most important one is what changed after working with you, because it is the most quoted.",
      },
      {
        type: "faq",
        question: "Do I need the customer's permission to use the video?",
        answer:
          "Yes, in writing and with the use spelled out: website, social media and, if applicable, ads. It should cover the company and not only the person speaking. It is best to get it on the day of recording.",
      },
      {
        type: "faq",
        question: "Can you record the testimonial at the customer's office?",
        answer:
          "We can advise on how to do it, but we recommend the studio: controlled sound, a polished background and light that does not change. We provide Sony A7 cameras, microphones, lighting and session direction.",
      },
      {
        type: "paragraph",
        text: "If you want to record customer testimonials in Madrid, write to us at /#contacto with the number of customers and how you plan to use the videos, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-clinicas-dentales-madrid": {
    title: "Recording Content for Dental Clinics and Dentists in Madrid: How to Prepare the Session",
    description:
      "How to record content as a dental clinic or dentist in a Madrid studio: which pieces to shoot, how to explain treatments without scaring patients and how to prepare a lead ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["dental clinics", "dentists", "Madrid studio", "organic content", "ads", "healthcare"],
    keyword: "dental clinic video content madrid",
    excerpt:
      "Patients choose a dentist while anxious and comparing clinics. What to record in a single session in Madrid to get an intro video, clips that answer common questions and a lead-generation ad.",
    seoTitle: "Video Content for Dental Clinics in Madrid",
    metaDescription:
      "Video content for dental clinics in Madrid: which pieces to record in a 3-hour session, how to explain treatments and how to win first appointments.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a dental clinic or are a dentist and want to record content in Madrid, the best-performing plan is a 3-hour session with three pieces: a 2 to 3 minute intro video, 8 to 10 clips of 30 to 60 seconds answering common patient questions and one ad to win first appointments. One morning gives you weeks of social posts and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses where trust weighs more than price. People looking for a dentist are often nervous, have put the visit off and compare several clinics. We direct the session with an ads and sales mindset, with one clear limit: in healthcare you don't promise results, you explain with judgment and offer reassurance.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-clinicas-dentales-madrid/hero.webp",
        alt: "Orange dental chair with medical equipment in a bright clinical office",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well for a dental clinic",
      },
      {
        type: "paragraph",
        text: "Going to the dentist causes anxiety, and anxiety drops when you see the face of the person who will treat you. A video explaining what a first visit is like, how a filling feels or how you work with nervous patients answers those doubts before they call. The patient arrives already feeling they know you.",
      },
      {
        type: "paragraph",
        text: "The sector also has many repeated questions: how long a cleaning takes, whether a root canal hurts, how long invisible orthodontics lasts, what a check-up covers. Recording each answer once and publishing it as short pieces saves you repeating it at reception and positions you as the clinic that explains things clearly.",
      },
      {
        type: "paragraph",
        text: "If your clinic has several specialists, the approach changes: one clip per professional, with their specialty and way of treating patients, helps people choose who they want to sit with.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organize the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when you have the most energy. Structure: who you are, which treatments you do most, what the first visit is like and how to book. Use a teleprompter so you don't lose the thread, but read slowly. If it's your first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips that answer one question each",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips, each with a real question: does a root canal hurt, how often should you get a cleaning, when is an implant considered. With a Sony A7 in vertical and a lavalier mic, one clip every 5 minutes is a realistic pace with a clear script. If you doubt a figure on timing or results, give a range and explain what it depends on, because every mouth is different.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for a lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you plan to run ads to win first appointments in your area, record a 30 to 45 second piece with two different openings: a question about fear of the dentist and a calm statement about what the first consultation is like. It adds 10 minutes and lets you test which opens better without re-recording. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-clinicas-dentales-madrid/mid.webp",
        alt: "Healthcare professional talking with a patient during a consultation",
        width: 1200,
        height: 782,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording dental clinic content",
      },
      {
        type: "list",
        items: [
          "Promising specific aesthetic results or exact timelines without explaining they depend on each patient and diagnosis.",
          "Using before-and-after images without the patient's explicit written consent.",
          "Filling the script with clinical terms patients don't understand instead of explaining with everyday examples.",
          "Recording only the office and equipment with no person on camera.",
          "Recording one long video instead of short pieces you can publish over weeks.",
          "Not recording any piece designed for ads and relying only on word of mouth and referrals.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you want patients to know you before the first visit. If you're not yet sure which treatment to push, define that offer first and then record. And check healthcare advertising rules before launching an ad.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long does a session for a dental clinic last?",
        answer:
          "Between 2 and 3 hours for an intro video, 8 to 10 clips answering questions and one ad with two openings. If you want to record several specialists separately, a 4-hour block works better.",
      },
      {
        type: "faq",
        question: "Can patients or treatments be filmed in the studio?",
        answer:
          "The most practical approach is to speak to camera in the studio and use real footage from your clinic in the edit, always with written consent from anyone who appears. No treatments are done in the studio.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your clip ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a dental clinic and want to record in Madrid, write to us at /#contacto with your main treatments and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-clinicas-estetica-madrid": {
    title: "Recording Content for Aesthetic and Cosmetic Medicine Clinics in Madrid: How to Prepare the Session",
    description:
      "How to record content as an aesthetic or cosmetic medicine clinic in a Madrid studio: which pieces to shoot, how to show treatments honestly and how to prepare a lead ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["aesthetic clinics", "cosmetic medicine", "Madrid studio", "organic content", "ads", "healthcare"],
    keyword: "aesthetic clinic video content madrid",
    excerpt:
      "People choosing an aesthetic clinic compare photos, reviews and faces. What to record in a single session in Madrid to get an intro video, clips that answer common questions and a lead-generation ad.",
    seoTitle: "Video Content for Aesthetic Clinics in Madrid",
    metaDescription:
      "Video content for aesthetic clinics in Madrid: which pieces to record in a 3-hour session, how to explain treatments and how to win first consultations.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run an aesthetic or cosmetic medicine clinic and want to record content in Madrid, the best-performing plan is a 3-hour session with three pieces: a 2 to 3 minute intro video, 8 to 10 clips of 30 to 60 seconds answering common treatment questions and one ad to win first consultations. One morning gives you weeks of social posts and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses where the decision is made by looking at who will treat you. People searching for an aesthetic clinic compare Instagram profiles, read reviews and want to see the person who will look after them. We direct the session with an ads and sales mindset, with one clear limit: in healthcare and aesthetics you don't promise results, you explain with judgment.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-clinicas-estetica-madrid/hero.webp",
        alt: "Treatment room of a modern clinic with a couch and professional equipment",
        width: 1696,
        height: 1300,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well for aesthetic clinics",
      },
      {
        type: "paragraph",
        text: "Aesthetics has plenty of similar offers and plenty of retouched photos. A two-minute video where you explain which treatments you do, who they are for and what the first consultation is like gives something a gallery can't: who you are and how you speak. That lowers the hesitation before booking.",
      },
      {
        type: "paragraph",
        text: "Short video also solves the usual problem of repeated questions. How long does a treatment take, when do changes show, what aftercare is needed. Record the honest answer once and reuse it on social media, on your website and in ads.",
      },
      {
        type: "paragraph",
        text: "One important point: the studio doesn't replace your clinic. You speak to camera against a clean backdrop, and real treatment footage is added in the edit only with written consent from everyone who appears.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organize the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when you have the most energy. Structure: who you are, which treatments you do most, what the first consultation is like and how to book. Use a teleprompter so you don't lose the thread, but read slowly. If it's your first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips that answer one question each",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips, each with a real question: how long does a treatment last, how many sessions are usually needed, what aftercare is required, who is it not recommended for. With a Sony A7 in vertical and a lavalier mic, one clip every 5 minutes is a realistic pace with a clear script. If you doubt a figure, give a range and explain what it depends on, because every skin type and every case is different.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for a lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you plan to run ads to win first consultations in your area, record a 30 to 45 second piece with two different openings: a question about a common doubt and a calm statement about what the initial assessment is like. It adds 10 minutes and lets you test which opens better without re-recording. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-clinicas-estetica-madrid/mid.webp",
        alt: "Woman lying down with a white face mask during a beauty treatment",
        width: 1200,
        height: 800,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording aesthetic clinic content",
      },
      {
        type: "list",
        items: [
          "Promising specific results or exact timelines without explaining they depend on each person and the prior assessment.",
          "Using before-and-after photos or videos without the written consent of the person shown.",
          "Filling the script with technical terms clients don't understand instead of explaining with everyday examples.",
          "Recording only the treatment room and devices with no person on camera.",
          "Recording one long video instead of short pieces you can publish over weeks.",
          "Ignoring each platform's healthcare and aesthetics advertising policies, which limit what you can show and claim.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you want people to know you before the first consultation. If you're not yet sure which treatment to push, define that offer first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long does a session for an aesthetic clinic last?",
        answer:
          "Between 2 and 3 hours for an intro video, 8 to 10 clips answering common questions and one ad with two openings. If you want to record several professionals separately, a 4-hour block works better.",
      },
      {
        type: "faq",
        question: "Can treatments or patients be filmed in the studio?",
        answer:
          "The most practical approach is to speak to camera in the studio and use real footage from your clinic in the edit, always with written consent from anyone who appears. No treatments are done in the studio.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your clip ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run an aesthetic clinic and want to record in Madrid, write to us at /#contacto with your main treatments and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-fisioterapeutas-clinicas-madrid": {
    title: "Video Content for Physiotherapists and Physio Clinics in Madrid: How to Prepare the Session",
    description:
      "How to record content as a physiotherapist or physio clinic in a Madrid studio: which pieces to shoot, how to demonstrate exercises and how to prepare a lead-generation ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["physiotherapists", "physio clinics", "Madrid studio", "organic content", "ads", "health"],
    keyword: "physiotherapist video content madrid",
    excerpt:
      "A patient in pain looks for someone who inspires trust and explains what is going on. What to record in one Madrid session: an intro video, exercise clips and a lead-generation ad.",
    seoTitle: "Video Content for Physiotherapists in Madrid",
    metaDescription:
      "Video content for physiotherapists and clinics in Madrid: which pieces to record in a 3-hour session, how to explain exercises and win first appointments.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a physiotherapist or run a physio clinic and want to record content in Madrid, a 3-hour session with three pieces works best: a 2 to 3 minute intro video, 8 to 10 clips of 30 to 60 seconds explaining common complaints and exercises, and one ad to attract first assessments. One morning gives you material for weeks of social media and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16 on the 7th floor, our team works with professionals whose service is chosen on trust. Someone arriving with lower back pain or a sports injury wants a person who explains what is happening without jargon. We direct the session with an ads-and-sales mindset, but with a clear limit: in healthcare you don't promise cures or fixed timelines, you show judgment and warmth.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-fisioterapeutas-clinicas-madrid/hero.webp",
        alt: "Physiotherapist adjusting a strap on a patient's leg in a clinic",
        width: 1880,
        height: 1253,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well in physiotherapy",
      },
      {
        type: "paragraph",
        text: "Physiotherapy is movement, and movement is easier to understand on video than in text. A 40-second clip explaining why your back hurts when you wake up and which gentle exercise helps is worth more than a paragraph on your website, and it shows how you work.",
      },
      {
        type: "paragraph",
        text: "Patients also compare nearby clinics with very little information. If they have seen you explain a complaint calmly, they arrive at the first appointment with more trust and fewer doubts. You can see it in the schedule.",
      },
      {
        type: "paragraph",
        text: "One important point: patients are not treated in the studio. You record yourself speaking to camera and demonstrating exercises against a clean background, and footage from your clinic is used in editing only with written consent from anyone who appears.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when your energy is highest. Structure: who you are, which injuries you treat most, what the first assessment looks like and how to book. Use a teleprompter to keep the thread, but read slowly. If it is your first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record exercise clips with a single idea",
      },
      {
        type: "paragraph",
        text: "8 to 10 clips, each answering a real question: why the neck hurts after sitting at work, how many sessions are usually needed, which stretch helps and which to avoid. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace. To demonstrate an exercise, shoot full-body and leave free floor space. If you are unsure about a timeline, give a range and explain what it depends on.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for a lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you plan to run ads to attract assessments in your area, record one 30 to 45 second piece with two different openings: a question about a common complaint and a calm statement about what the first consultation looks like. It takes 10 extra minutes and lets you test which opens better without recording again. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-fisioterapeutas-clinicas-madrid/mid.webp",
        alt: "Physiotherapist giving a back massage to a patient on a treatment table",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording physiotherapy content",
      },
      {
        type: "list",
        items: [
          "Promising that an injury heals in an exact number of sessions, without explaining that it depends on the person.",
          "Presenting an exercise as if it suits everyone watching, without saying it doesn't replace an assessment.",
          "Using clinical jargon the patient doesn't understand instead of explaining with everyday examples.",
          "Filming only the treatment table and equipment, with nobody on camera.",
          "Recording one long video instead of short pieces you can publish over weeks.",
          "Ignoring each platform's health advertising policies, which limit what you can claim.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you want people to know you before the first appointment. If you are not yet clear on which kind of patient you want to attract, define that profile first and record afterwards.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a recording session for a physiotherapist?",
        answer:
          "Between 2 and 3 hours for an intro video, 8 to 10 clips on exercises and common questions and an ad with two openings. If you want to record several clinic professionals separately, a 4-hour block is better.",
      },
      {
        type: "faq",
        question: "Can treatments or patients be recorded in the studio?",
        answer:
          "The practical approach is to speak to camera and demonstrate exercises in the studio, then use real footage from your clinic in editing, always with written consent from anyone who appears. Patients are not seen in the studio.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your clip ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you are a physiotherapist or run a clinic and want to record in Madrid, write to us at /#contacto with your main services and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-nutricionistas-dietistas-madrid": {
    title: "Video Content for Nutritionists and Dietitians in Madrid: How to Prepare the Session",
    description:
      "How to record content as a nutritionist or dietitian in a Madrid studio: which pieces to shoot, how to explain without promising miracles and how to prepare an ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["nutritionists", "dietitians", "Madrid studio", "organic content", "ads", "health"],
    keyword: "nutritionist video content madrid",
    excerpt:
      "People looking for a nutritionist want to see how you explain before booking. What to record in one Madrid session: an intro video, educational clips and a lead-generation ad.",
    seoTitle: "Video Content for Nutritionists in Madrid",
    metaDescription:
      "Video content for nutritionists and dietitians in Madrid: which pieces to record in a 3-hour session, how to explain clearly and how to prepare ads.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a nutritionist or dietitian who wants to record content in Madrid, the best approach is a 3-hour session with three pieces: a 90-second intro video, 10 to 12 vertical clips of 30 to 45 seconds answering real questions and two versions of an ad to attract first consultations. One morning gives you a month of social content and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, on the 7th floor of Ronda de Atocha 16, we work with health professionals whose service is chosen on trust. People looking for a nutritionist have usually tried diets on their own and distrust quick promises. We direct the session with an ads and sales mindset, but without selling shortcuts: we show judgment and method.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-nutricionistas-dietistas-madrid/hero.webp",
        alt: "Bowl with sweet potato, kale and vegetables, a healthy sample dish for nutrition content",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well in nutrition and dietetics",
      },
      {
        type: "paragraph",
        text: "Nutrition on social media is full of contradictory advice. A video where you calmly explain why a plan works and when it doesn't sets you apart from the noise better than any text. A prospective patient checks how you speak, whether you are easy to follow and whether you make them feel judged.",
      },
      {
        type: "paragraph",
        text: "Video also saves repeated questions. If you record once what happens in the first consultation, how long follow-up lasts and what it includes, you no longer have to explain it by message to everyone who writes.",
      },
      {
        type: "paragraph",
        text: "One important point: no patients or real data are shown, and no recognisable before-and-after shots are recorded. What we record in the studio is you speaking to camera, with a kitchen setting or polished background standing in for your practice.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, while you have the most energy. Structure: who you support, which approach you follow, what the first consultation is like and how to book. Use the teleprompter so you don't lose the thread, reading slowly. If it's your first time on camera, 5 or 6 takes are normal and the last is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips that answer one specific question",
      },
      {
        type: "paragraph",
        text: "Between 10 and 12 clips, each answering a real question: whether you should eat light at dinner, what to have for a rushed breakfast, how long a change of habits takes to show. With a vertical Sony A7 and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. If you can't give an exact figure, give a range and explain what it depends on.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for the lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to get first consultations, record a 30 to 45 second piece with two different openings: a question and a calm statement. That is 10 extra minutes. Always check each platform's health advertising policies, which limit what you can claim about weight and results. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-nutricionistas-dietistas-madrid/mid.webp",
        alt: "Man in a white t-shirt holding a black video camera during a shoot",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording nutrition content",
      },
      {
        type: "list",
        items: [
          "Promising a set amount of weight lost in a set time, which also breaks health advertising policies.",
          "Presenting a plan as if it suits everyone watching, without saying it doesn't replace an assessment.",
          "Demonising specific foods instead of explaining context and quantities.",
          "Filming only attractive dishes without you appearing to explain them.",
          "Editing one long video instead of short pieces you can publish over weeks.",
          "Showing before-and-after photos of patients without written consent.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your calendar depends on people finding you and trusting you before the first appointment. If you are not yet clear on which kind of patient you want to support, define that profile first and record afterwards.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a recording session for a nutritionist?",
        answer:
          "Between 2 and 3 hours for an intro video, 10 to 12 clips and an ad with two openings. If you also want to record recipes or a course, it is better to book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I cook or show dishes in the studio?",
        answer:
          "You can bring ready-made dishes and set them on a table to shoot detail shots and explain them to camera. If you want to cook live, let us know beforehand so we can plan the space.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your clip ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you are a nutritionist or dietitian and want to record in Madrid, write to us at /#contacto with your service and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-gestorias-asesorias-fiscales-madrid": {
    title: "Recording Video Content for Tax Advisory and Accounting Firms in Madrid",
    description:
      "How to record content for an accounting or tax advisory firm in a Madrid studio: which pieces to shoot, how to explain taxes without jargon and how to win clients with video.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["accounting firms", "tax advisors", "Madrid studio", "organic content", "freelancers", "SMEs"],
    keyword: "video content for accountants madrid",
    excerpt:
      "A freelancer or small business picks an accountant on trust and clarity, not on the fee. What to record in one Madrid session: an intro, tax-question clips and a lead-generation ad.",
    seoTitle: "Video Content for Accounting and Tax Firms in Madrid",
    metaDescription:
      "Video content for accounting and tax advisory firms in Madrid: which pieces to record in a 3-hour session, how to explain taxes without jargon and win clients.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run an accounting or tax advisory firm and want to record content in Madrid, what works best is a 3-hour session with three pieces: a 2 to 3 minute intro video, 10 to 12 clips of 30 to 60 seconds answering real tax questions and a simple ad to attract freelancers and small businesses. One morning gives you material for weeks of social media and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we work with service businesses where the client decides on trust. Someone looking for an accountant wants to know whether you will speak plainly or bury them in acronyms. Our team directs the session with an ads and sales mindset: which piece attracts someone with a problem right now and which one convinces someone comparing three firms.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-gestorias-asesorias-fiscales-madrid/hero.webp",
        alt: "Office desk with a phone and financial charts, a typical advisory firm workspace",
        width: 1920,
        height: 1281,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well for accounting and tax firms",
      },
      {
        type: "paragraph",
        text: "Taxes cause anxiety, and a video in which someone calmly explains what must be filed and when reduces that anxiety faster than any text on a website. The prospective client sees how you speak and decides whether you are the person they want handling their paperwork.",
      },
      {
        type: "paragraph",
        text: "The tax calendar also hands you recurring topics: quarterly filings, income tax season, year-end closing, regulation changes. Recording one batch of clips with the most repeated questions saves you from answering the same thing by phone every week.",
      },
      {
        type: "paragraph",
        text: "One important point: what you record are general criteria and explanations, not personalised advice or any client's data. In the studio it is you speaking to camera, with a polished background standing in for your office.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, while you have the most energy. Structure: which clients you serve (freelancers, small businesses, companies), what your monthly service includes, what first contact looks like and how to book. Use the teleprompter so you don't lose the thread, reading slowly. If it's your first time on camera, 5 or 6 takes are normal and the last is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips that answer one specific question",
      },
      {
        type: "paragraph",
        text: "Between 10 and 12 clips, each with a real question: when to register as self-employed, which expenses are deductible, what the difference is between freelancing and incorporating. With a vertical Sony A7 and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. If the answer depends on the case, say so and explain what it depends on, and always state the video's date because regulations change.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for the lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to win new clients, record a 30 to 45 second piece with two different openings: a question about a common problem and a calm statement. That is 10 extra minutes. To split the session hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-gestorias-asesorias-fiscales-madrid/mid.webp",
        alt: "Two professionals reviewing charts on a laptop during a work meeting",
        width: 1920,
        height: 1080,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording tax content",
      },
      {
        type: "list",
        items: [
          "Using acronyms and jargon (VAT returns, quarterly models, trade tax codes) without explaining them in one sentence.",
          "Giving figures or deadlines without a date, so the video becomes outdated when rules change.",
          "Presenting general advice as if it applied to every situation.",
          "Reading the script straight through in a manual tone instead of speaking as you would in a meeting.",
          "Recording one long video instead of short pieces you can publish over weeks.",
          "Showing real documents, names or client data on screen.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your client base depends on people finding you and trusting you before the first call. If you are not yet clear on which kind of client you want to take on, define that profile first and record afterwards.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a recording session for an accounting or tax advisory firm?",
        answer:
          "Between 2 and 3 hours for an intro video, 10 to 12 clips answering tax questions and an ad with two openings. If you also want to record several team members, a separate 4-hour block is better.",
      },
      {
        type: "faq",
        question: "Can I record tax content without giving personalised advice?",
        answer:
          "Yes, and it is the recommended approach. Record general criteria and explanations, state the video's date and make clear that each case is reviewed separately. That way the video brings in enquiries without committing you.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your clip ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run an accounting or tax advisory firm and want to record in Madrid, write to us at /#contacto with your service and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-opticas-oftalmologia-madrid": {
    title: "Recording Video Content for Opticians and Eye Clinics in Madrid",
    description:
      "How to record content for an optician or eye clinic in a Madrid studio: which pieces to shoot, how to explain eye tests and lenses in plain language and how to book more appointments.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["opticians", "eye clinics", "Madrid studio", "organic content", "ads", "eye health"],
    keyword: "video content for opticians madrid",
    excerpt:
      "People compare three opticians before walking in. What to record in one Madrid session: an intro, clips that answer eye-health questions and a lead-generation ad.",
    seoTitle: "Video Content for Opticians and Eye Clinics in Madrid",
    metaDescription:
      "Video content for opticians and eye clinics in Madrid: which pieces to record in a 3-hour session, how to explain lenses and eye tests and win more bookings.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run an optician or an eye clinic and want to record content in Madrid, what works best is a 3-hour session with three pieces: a 60 to 90 second intro video, 10 to 12 clips of 30 to 45 seconds answering real eye-health questions and a simple ad to book first check-ups. One morning gives you material for weeks of social media and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we work with businesses where the patient decides on trust and convenience. Someone looking for an optician usually compares three options nearby and wants to know who will explain things without confusing them. Our team directs the session with an ads and sales mindset: which piece gets someone to book a check-up this week and which one convinces someone torn between two centres.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-opticas-oftalmologia-madrid/hero.webp",
        alt: "Person holding a pair of glasses, a typical image from an optician's work",
        width: 1920,
        height: 1281,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works for an optician or eye clinic",
      },
      {
        type: "paragraph",
        text: "Vision raises very specific questions: when is a check-up due, what is the difference between contact lens types, are progressive lenses hard to get used to. A 40 second clip that answers one of them calmly positions you before the person ever steps into your centre.",
      },
      {
        type: "paragraph",
        text: "Video also shows what a photo cannot: how you talk to a nervous patient, how you explain a prescription and what the centre looks like inside. That closeness is hard for a large chain to copy.",
      },
      {
        type: "paragraph",
        text: "One important point: real patients and records are never filmed. In the studio it is you, or your team, speaking to camera against a clean background, so your practice's privacy stays intact. If you are visiting from abroad, our guide on /en/blog/rent-recording-studio-madrid-by-the-hour explains how booking by the hour works.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when you have the most energy. Structure: who you are, what kind of patient usually comes in, what happens in a first check-up and how to book. Use the teleprompter so you keep the thread, but read slowly. If it is your first time on camera, 4 or 5 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips that answer one question each",
      },
      {
        type: "paragraph",
        text: "Between 10 and 12 clips, each with a real question: how often to get your eyes checked, what changes between daily and monthly lenses, when a child should have a first check-up. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. If you cannot give an exact figure, give a range and explain what it depends on.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for the lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to get check-ups booked, record a 30 to 45 second piece with two different openings: a question and a calm statement. That is 10 extra minutes. Always check each platform's health advertising policies, which limit what you can claim about results. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-opticas-oftalmologia-madrid/mid.webp",
        alt: "Person sitting in front of a bookshelf during a shoot with a cinema camera",
        width: 1920,
        height: 1080,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording eye-health content",
      },
      {
        type: "list",
        items: [
          "Using clinical jargon as if patients knew what a dioptre or visual acuity is.",
          "Promising guaranteed results from a lens or a treatment, which also breaks advertising policies.",
          "Presenting general advice as if it replaced an individual check-up.",
          "Filming only the frame display without you explaining why you recommend each one.",
          "Editing one long video instead of short pieces you can publish over weeks.",
          "Showing patients or screens with real data without written consent.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your diary depends on being chosen before the first visit. If you are not yet sure which service to push first, for example contact lenses, children's check-ups or ophthalmology, decide that before recording.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for an optician or eye clinic?",
        answer:
          "Between 2 and 3 hours for an intro video, 10 to 12 clips and an ad with two openings. If you also want to record several team members, a separate 4-hour block is better.",
      },
      {
        type: "faq",
        question: "Can I record with patients or at my centre?",
        answer:
          "We don't recommend it. For privacy reasons patients are not filmed. In the studio you speak to camera against a clean background, and the running of your centre stays out of the shot.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your clip ideas. You can also bring a few frames to show on camera.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run an optician or eye clinic and want to record in Madrid, write to us at /#contacto with your service and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-franquicias-madrid": {
    title: "Recording Content for Franchises and Franchisors in Madrid: How to Attract Franchisees",
    description:
      "How to record content if you run a franchise or want to franchise your brand in Madrid: which pieces to shoot, how to show the model and how to prepare recruitment ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["franchises", "franchisors", "Madrid studio", "ads", "recruitment", "brand content"],
    keyword: "franchise video content madrid",
    excerpt:
      "A franchisee candidate buys trust in the model and in the people behind it. What to record in a single Madrid session to leave with an intro video, testimonials and recruitment ads.",
    seoTitle: "Video Content for Franchises and Franchisors in Madrid",
    metaDescription:
      "Video content for franchises in Madrid: what to record in a 3 to 4 hour session to attract franchisees with video and ads that convert.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a franchise or want to franchise your business and need somewhere to record content in Madrid, the most effective approach is a 3 to 4 hour session with four pieces: a 2 to 3 minute business model video, 2 or 3 franchisee testimonials, 6 to 8 short clips for social and one recruitment ad with several openings. One morning, material for a quarter.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team directs the session with an ads and sales mindset. A franchisee candidate decides with their own money: they want clear numbers, to see who is behind the brand and what the day to day looks like. The video has to answer that without return promises you can't prove.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-franquicias-madrid/hero.webp",
        alt: "Open sign on the door of a shop, a neighbourhood store",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video is key to attracting franchisees",
      },
      {
        type: "paragraph",
        text: "A PDF deck explains the investment, but it doesn't convey who you are or how you support the franchisee. A two-minute video with the founder explaining the model and why it was born closes the distance before the first call and filters candidates better.",
      },
      {
        type: "paragraph",
        text: "Video also scales. One well-recorded piece works for your website, for Meta Ads and LinkedIn campaigns, for the dossier you send candidates and for industry fairs. You record once and use it in five places.",
      },
      {
        type: "paragraph",
        text: "One important point: be careful what you claim about investment, payback periods and profit. Talk about what you offer (training, support, suppliers, location help) and leave profitability figures for the legal pre-contractual information document.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organize the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the business model video",
      },
      {
        type: "paragraph",
        text: "It goes first, with the founder or the expansion lead on camera. Structure: what problem the brand solves, how a unit works inside, what the franchisee receives (training, brand, support) and the next step. Use a teleprompter, but avoid a lecture tone. 4 to 6 takes is typical.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record testimonials from real franchisees",
      },
      {
        type: "paragraph",
        text: "Two or three franchisees, 60 to 90 seconds each, answering three questions: why I chose this brand, what was hardest at the start and what happens day to day. If they can't come to the studio, record them at their unit and use the studio for the rest. With a Sony A7 and a lavalier microphone, each testimonial takes 20 minutes.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for the recruitment ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to attract candidates, record a 30 to 45 second piece with three different openings: a question to the entrepreneur, a fact about the model and a line from the founder. That is 15 extra minutes and lets you test which opens best. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-franquicias-madrid/mid.webp",
        alt: "Two people sitting in front of a camera on a filming set",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording franchise content",
      },
      {
        type: "list",
        items: [
          "Promising returns or payback periods that aren't backed by real data from the network.",
          "Talking only about the brand and not about what the franchisee receives: training, support and suppliers.",
          "Recording one long corporate video instead of short, reusable pieces.",
          "Using only the founder and leaving out the voice of franchisees who already operate.",
          "Forgetting the next step: a video without a clear call to action generates no enquiries.",
          "Showing a unit that doesn't look like the one the franchisee will receive.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you already have a validated model in at least one unit and want to grow with partners. If you're still defining the model, settle that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a franchise?",
        answer:
          "Between 3 and 4 hours for the model video, 2 or 3 testimonials, 6 to 8 clips and an ad with three openings. If you also want to record a talk for fairs, book a separate block.",
      },
      {
        type: "faq",
        question: "Can I record my franchisees in the studio?",
        answer:
          "Yes, if they can travel. If not, they are recorded at their unit with a simple kit and the rest of the pieces are shot in the studio to keep the same visual quality.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your piece ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a franchise or want to franchise and need to record in Madrid, write to us at /#contacto with your model and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-concesionarios-talleres-madrid": {
    title: "Recording Video Content for Car Dealerships and Garages in Madrid: How to Prepare the Session",
    description:
      "How to record content as a car dealership or garage in a Madrid studio: which pieces to shoot, how to explain a repair on camera and how to prepare ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["car dealerships", "garages", "Madrid studio", "organic content", "ads", "automotive"],
    keyword: "car dealership video content madrid",
    excerpt:
      "Customers want to see who will look after them before they visit. What to record in one Madrid session to get an intro video, service clips and a lead-generation ad.",
    seoTitle: "Video Content for Car Dealerships and Garages in Madrid",
    metaDescription:
      "Video content for car dealerships and garages in Madrid: which pieces to record in a 3-hour session and how to prepare ads that bring in bookings.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a car dealership or a garage and want to record content in Madrid, a 3-hour session with three pieces works best: a 60 to 90 second intro video, 10 to 12 vertical clips of 20 to 45 seconds explaining services or models, and two versions of an ad to bring in bookings or test drives. One morning gives you material for a month of social media and pieces ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses where customers decide on trust: nobody wants to hand their car to a stranger. We direct the session with an ads and sales mindset, so the video is not a boring guided tour but a concrete reason to book.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-concesionarios-talleres-madrid/hero.webp",
        alt: "Red car parked in a car dealership showroom",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well in the automotive sector",
      },
      {
        type: "paragraph",
        text: "At a garage, customers usually fear two things: being overcharged and not being told what was done. A video where you show your face and calmly explain what a service includes and what the price depends on removes much of that distrust before the first call.",
      },
      {
        type: "paragraph",
        text: "At a dealership it is similar. Buyers have already seen the car on a listing site; what they have not seen is the person who will advise them. A salesperson who presents a model naturally and answers the usual doubts generates more qualified visits than yet another photo of the same car.",
      },
      {
        type: "paragraph",
        text: "Studio recording does not replace content at your premises: it complements it. In the studio you record what needs good sound and a clean background, such as the intro, the explanations and the ads. What needs the cars and the workshop is shot there with a simple kit.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when your energy is highest. Structure: who you are, what sets you apart (warranty, turnaround, service, brands you handle), what the first visit is like and how to book. With a teleprompter, reading slowly. If it is your first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips that answer a real question",
      },
      {
        type: "paragraph",
        text: "10 to 12 clips, each with a question you hear at the counter: how often to change the oil, what to check before the ITV inspection, what an official service includes, how much a checked used car costs. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. If you cannot give an exact price, give a range and explain what it depends on.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for the lead-generation ad",
      },
      {
        type: "paragraph",
        text: "Record a 30 to 45 second piece with two different openings: a question that worries people and a concrete offer, for example a service with a fixed price. It is 10 extra minutes and lets you compare which brings in more bookings. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-concesionarios-talleres-madrid/mid.webp",
        alt: "Mechanic in a grey uniform inspecting a car engine",
        width: 1920,
        height: 1080,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording automotive content",
      },
      {
        type: "list",
        items: [
          "Showing only the car or the premises and not the person who serves customers, which is what builds trust.",
          "Using technical jargon without explaining it, when the customer just wants to know what will be done and what it costs.",
          "Promising prices or turnaround times that cannot be met at the counter.",
          "Recording one long video instead of short pieces you can publish over several weeks.",
          "Filming with workshop noise in the background and poor sound, which is avoided by recording explanations in the studio.",
          "Not including a clear call to action: phone number, online booking or address.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your calendar depends on people finding you and trusting you before the first visit. If you are not yet sure which service you want to push, define that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a dealership or garage?",
        answer:
          "Between 3 and 4 hours for an intro video, 10 to 12 clips and an ad with two openings. If you also want to present several models, book a separate block.",
      },
      {
        type: "faq",
        question: "Can cars be recorded in the studio?",
        answer:
          "The studio is ideal for you speaking to camera. Cars and the workshop are better shot at your premises with a simple kit, and everything is then combined to keep the same quality.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your clip ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a car dealership or a garage and need to record in Madrid, write to us at /#contacto with your business and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-farmacias-parafarmacias-madrid": {
    title: "Recording Video Content for Pharmacies and Parapharmacies in Madrid: What to Shoot in One Session",
    description:
      "How to record content for a pharmacy or parapharmacy in a Madrid studio: which pieces to shoot, how to talk about products with rigour and which advertising limits apply.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["pharmacies", "parapharmacy", "Madrid studio", "organic content", "ads", "health"],
    keyword: "video content for pharmacies madrid",
    excerpt:
      "The pharmacist is the health professional people can reach without an appointment. What to record in one Madrid session to turn that trust into useful video and ads that respect the rules.",
    seoTitle: "Video Content for Pharmacies and Parapharmacies in Madrid",
    metaDescription:
      "Video content for pharmacies and parapharmacies in Madrid: which pieces to record in a 3-hour session, how to present products and which limits to respect.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a pharmacy or parapharmacy and want to record content in Madrid, a 3-hour session with three blocks works best: a 1 to 2 minute team intro video, 10 to 12 clips of 30 to 45 seconds answering counter questions and a couple of ads for specific services such as nutrition, dermocosmetics or weight control. One morning gives you a full month of social media material.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with neighbourhood businesses competing against chains and online shops. Your edge is that people know you and ask you things. We direct the session with an advertising and sales mindset, but in a regulated sector: we don't promise to cure anything, we show professional judgment and explain each product well.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-farmacias-parafarmacias-madrid/hero.webp",
        alt: "Pharmacists working in a classic-style pharmacy",
        width: 1880,
        height: 1253,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works for pharmacies and parapharmacies",
      },
      {
        type: "paragraph",
        text: "Pharmacy customers buy on trust and advice. At the counter you explain how to apply a cream, the difference between two supplements or when to see a doctor. That knowledge never leaves the shop. A 40-second clip with the same explanation reaches people who have never walked into your store.",
      },
      {
        type: "paragraph",
        text: "Online competitors win on price, not on advice. If you record around the question you get every week, you stand out from a catalogue without inventing anything.",
      },
      {
        type: "paragraph",
        text: "One caveat: medicines have strict advertising rules. Content should focus on dermocosmetics, nutrition, hygiene, child care and pharmacy services, and never replace a consultation.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the team intro video",
      },
      {
        type: "paragraph",
        text: "It goes first. Who you are, how many years the pharmacy has been open in your neighbourhood, which services you offer and how to book one. Use a teleprompter to keep the thread and, if there are several of you, a short take per person. 5 or 6 takes per piece is plenty.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips around the counter question",
      },
      {
        type: "paragraph",
        text: "10 to 12 clips, each with a real question: how to choose a sunscreen, what to look for in a cream for sensitive skin, when to take a supplement. With a Sony A7 in vertical and a lavalier microphone, one clip every 4 or 5 minutes is realistic if you bring the questions written down. If the advice depends on the person, say so clearly.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for service ads",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in Meta Ads to fill the diary for a service, record a 30 to 45 second piece with two different openings: a question and a calm statement. That is 10 extra minutes. Check the platform's health advertising policies before publishing. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-farmacias-parafarmacias-madrid/mid.webp",
        alt: "Professional cinema camera mounted on a recording set",
        width: 1920,
        height: 1080,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording pharmacy content",
      },
      {
        type: "list",
        items: [
          "Promising that a product cures or prevents something, which breaks the rules and the ad policies.",
          "Talking about prescription medicines or brands in a way that sounds like clinical advice.",
          "Recording a product catalogue instead of answering real customer questions.",
          "Reading the script in a datasheet tone instead of speaking as you do at the counter.",
          "Recording one long video instead of short clips that can be published for weeks.",
          "Showing recognisable customers or prescriptions in the background of the video.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your business depends on advice and on the neighbourhood choosing you over a chain. If you haven't decided which services to push yet, define those first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a pharmacy?",
        answer:
          "Between 2 and 3 hours for an intro video, 10 to 12 advice clips and one ad with two openings. If the team is large, add half an hour for every three people.",
      },
      {
        type: "faq",
        question: "Can I talk about medicines in the videos?",
        answer:
          "Better not to. Medicine advertising is heavily regulated. Focus on dermocosmetics, nutrition, hygiene and services, and always check the regulations and each platform's policies.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and, if you want, the products you will show.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a pharmacy or parapharmacy and need to record in Madrid, write to us at /#contacto with your business and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-wedding-planners-eventos-madrid": {
    title: "Video Content for Wedding Planners and Event Companies in Madrid: How to Prepare the Session",
    description:
      "How to record content as a wedding planner or event company in a Madrid studio: which pieces to shoot, how to sell your judgement on camera and which mistakes to avoid.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["wedding planners", "events", "Madrid studio", "organic content", "ads", "personal brand"],
    keyword: "wedding planner video content madrid",
    excerpt:
      "A couple or a company hires whoever makes them feel everything will go well. What to record in one Madrid session to get an intro video, advice clips and an ad that brings enquiries.",
    seoTitle: "Video Content for Wedding Planners and Events in Madrid",
    metaDescription:
      "Video content for wedding planners and event companies in Madrid: which pieces to record in 3 hours, how to build trust on camera and mistakes to avoid.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a wedding planner or run an event company and want to record content in Madrid, a 3-hour session with three pieces works best: a 2 to 3 minute intro video, 10 to 12 advice clips of 30 to 60 seconds and one simple ad to attract enquiries. One morning gives you material for weeks of social media and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we work with businesses that sell on trust. Someone hiring a planner for a wedding or a corporate event wants to see, before writing, how you speak under pressure and how you think. Our team directs the session with an ads and sales mindset: the goal is not a pretty video, it is that someone contacts you.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-wedding-planners-eventos-madrid/hero.webp",
        alt: "Bright wedding planner desk with laptop, notebook and decoration details",
        width: 1920,
        height: 1282,
        priority: true,
      },
      { type: "heading", level: 2, text: "Why video works so well for weddings and events" },
      {
        type: "paragraph",
        text: "Your photo portfolio shows results, but not how you work. In this sector the client buys peace of mind: they want to know someone is in control when something goes wrong. Two minutes of video explaining how you run a complicated day conveys that better than any gallery.",
      },
      {
        type: "paragraph",
        text: "Also, almost everyone in the sector posts the same thing: photos of setups and inspirational quotes. If you record around the questions you get in the first meeting, such as what it costs, how early to start or what happens if it rains, you stand out without effort.",
      },
      {
        type: "paragraph",
        text: "A practical note: the real wedding or event is not recorded in the studio. What gets recorded is you speaking to camera. Footage of real setups is added later as support, always with permission from clients and venues.",
      },
      { type: "heading", level: 2, text: "How to organise the recording session" },
      { type: "heading", level: 3, text: "Start with the intro video" },
      {
        type: "paragraph",
        text: "It goes first, when your energy is highest. Structure: which couples or companies you help, what usually goes wrong when they organise alone, what your process is and how to request a first meeting. Use a teleprompter so you don't lose the thread, and read with pauses. If it is your first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      { type: "heading", level: 3, text: "Record advice clips with a single idea" },
      {
        type: "paragraph",
        text: "Between 10 and 12 clips, each answering a real question: how early to book, how to split the budget, which suppliers to lock in first, what plan B to prepare. With a Sony A7 in vertical and a lavalier mic, one clip every 5 minutes is a realistic pace if the script is clear. If you can't give an exact figure, give a range and explain what it depends on.",
      },
      { type: "heading", level: 3, text: "Set aside a block for a lead-generation ad" },
      {
        type: "paragraph",
        text: "If you plan to spend on ads to attract enquiries, record a 30 to 45 second piece with two different openings: a direct question and a statement with a figure. It adds 10 minutes. In peak season your dates sell out, so it pays to have the ad ready before then. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-wedding-planners-eventos-madrid/mid.webp",
        alt: "Table set up for an event with candles and flowers",
        width: 1920,
        height: 1280,
      },
      { type: "heading", level: 2, text: "Common mistakes when recording wedding and event content" },
      {
        type: "list",
        items: [
          "Recording only pretty setups without explaining how you work or what sets you apart.",
          "Talking about prices without giving any range, which brings enquiries that don't fit.",
          "Using a catalogue tone instead of speaking as you do in the first meeting.",
          "Publishing images of clients or venues without permission.",
          "Recording one long video instead of short clips that can be published for weeks.",
          "Leaving the recording until summer, when you have no free slot in your calendar.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your clients come through referrals and search and you want to control how you are presented before the first call. If you haven't decided which type of event to sell more of, define that first and then record.",
      },
      { type: "heading", level: 2, text: "Frequently asked questions" },
      {
        type: "faq",
        question: "How long is a session for a wedding planner or event company?",
        answer:
          "Between 2 and 3 hours for an intro video, 10 to 12 advice clips and one ad with two openings. If the team is large, add half an hour for every three people.",
      },
      {
        type: "faq",
        question: "Can I record at the event itself instead of in the studio?",
        answer:
          "For your voice and advice, the studio is better: clean audio, controlled light and no interruptions. Footage of real events is added in editing as support, with permissions.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and, if you want, a few decoration details for the background.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you organise weddings or events and need to record in Madrid, write to us at /#contacto with your business and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-ong-fundaciones-madrid": {
    title: "Recording content for NGOs and foundations in Madrid: how to prepare the session",
    description:
      "How to record content for an NGO or foundation in a Madrid studio: which pieces to film, how to talk about impact without made-up figures and how to attract members and donors.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["ngo", "foundations", "madrid studio", "organic content", "donor acquisition", "nonprofit"],
    keyword: "ngo video content madrid",
    excerpt:
      "A donor gives to people they understand and trust. What to record in a single session in Madrid to get a mission video, impact clips and a member-acquisition ad.",
    seoTitle: "Recording Content for NGOs and Foundations in Madrid",
    metaDescription:
      "Recording content for NGOs and foundations in Madrid: which pieces to film in a 3-hour session, how to show impact with rigour and attract members.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run an NGO or a foundation and want to record content in Madrid, the best approach is a 3-hour session with three pieces: a 2 to 3 minute mission video, 8 to 10 clips of 30 to 60 seconds about impact and projects, and a simple ad to attract members or donors. One morning gives you material for weeks of social posts and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, on Ronda de Atocha 16, 7th floor, our team directs the session with an advertising and sales mindset, in the nonprofit sector too. Winning a member is selling a decision based on trust: donors want to understand what you do, who you help and what happens to their money. Here we don't exploit emotion or invent figures. We explain clearly and ask for the action.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-ong-fundaciones-madrid/hero.webp",
        alt: "Group of people with hands together in the centre, a symbol of teamwork and volunteering",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well for NGOs and foundations",
      },
      {
        type: "paragraph",
        text: "An annual report explains what you have done, but almost nobody reads it. A two-minute video where someone from your team describes the problem, the solution and what happens with each contribution reaches people who would never open a PDF. And a real voice builds more trust than institutional text.",
      },
      {
        type: "paragraph",
        text: "Also, many organisations post the same thing: event photos and generic thank-yous. If you record answering the question a real prospective member asks, such as where does my fee go or what changes with 10 euros a month, you stand out without dramatising anything.",
      },
      {
        type: "paragraph",
        text: "An important note: the people you serve are not recorded in the studio. What gets recorded is your team speaking to camera. If you later want footage of beneficiaries as support, it must come with signed consent and, for minors, authorisation from their guardians.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the mission video",
      },
      {
        type: "paragraph",
        text: "It goes first, when energy is highest. Structure: which problem you tackle, who you help, how you do it and how people can get involved. Use a teleprompter so you don't lose the thread, and read slowly. If the speaker has never been on camera, 5 or 6 takes are normal and the last one is usually the best. One clear voice works better than three people taking turns.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record impact clips with a single idea",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips, each answering a real question: what a donation is used for, how you decide who to help, how to volunteer. With a Sony A7 in vertical and a lavalier mic, one clip every 5 minutes is a realistic pace if the script is clear. Use only figures you can prove and always state the year.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for a member-acquisition ad",
      },
      {
        type: "paragraph",
        text: "If you plan to spend on ads to attract members, record a 30 to 45 second piece with two different openings: a question and a statement with a verifiable figure. It adds 10 minutes. Always finish with one concrete request, only one. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-ong-fundaciones-madrid/mid.webp",
        alt: "Person in front of a video camera during a studio recording",
        width: 1920,
        height: 1080,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording content for the nonprofit sector",
      },
      {
        type: "list",
        items: [
          "Relying on pity instead of explaining the problem, the solution and the result.",
          "Using impact figures with no source or year, which you then can't defend.",
          "Speaking in project jargon and acronyms that a donor doesn't know.",
          "Showing beneficiaries without consent, especially minors.",
          "Recording one long institutional video instead of short pieces for weeks.",
          "Ending without a clear request, leaving viewers unsure what to do.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your organisation depends on attracting members, volunteers or donations and people need to understand you in under a minute. If you haven't decided what your main request is, define that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for an NGO or foundation?",
        answer:
          "Between 2 and 3 hours for a mission video, 8 to 10 impact clips and one ad with two openings. If several team members take part, add half an hour for every three people.",
      },
      {
        type: "faq",
        question: "Can we record beneficiaries in the studio?",
        answer:
          "We don't recommend it. The studio is for your team and spokespeople. If you use footage of people you serve as support, it needs signed consent and guardian authorisation for minors.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and, if you want, your logo or some material from the organisation for the background.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run an NGO or foundation and need to record in Madrid, write to us at /#contacto with your organisation and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-agencias-viajes-turismo-madrid": {
    title: "Recording Content for Travel Agencies and Tourism Businesses in Madrid: How to Prepare the Session",
    description:
      "How to record content for a travel agency or tourism company in a Madrid studio: which pieces to shoot, how to sell destinations with judgement and what to avoid.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["travel agencies", "tourism", "Madrid studio", "organic content", "Meta Ads", "travel"],
    keyword: "video content for travel agencies madrid",
    excerpt:
      "Whoever books a trip buys a promise before seeing the destination. What to record in a single Madrid session to leave with an agency intro, destination clips and a lead-generation ad.",
    seoTitle: "Video Content for Travel Agencies and Tourism in Madrid",
    metaDescription:
      "Video content for travel agencies and tourism businesses in Madrid: which pieces to record in a 3-hour session, how to sell destinations and win bookings.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a travel agency or a tourism business and want to record content in Madrid, the format that works best is a 3-hour session with three pieces: a 2 to 3 minute agency intro, 8 to 10 clips of 30 to 60 seconds on destinations and travel tips, and one simple ad to attract enquiries. One morning gives you weeks of social content and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team directs the session with an ad and sales mindset. A trip is bought on trust: people want to know who will organise their holiday and what happens if something goes wrong. The studio doesn't replace footage of the destination, it complements it with what no catalogue photo gives: your face, your judgement and the way you explain things.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-agencias-viajes-turismo-madrid/hero.webp",
        alt: "World map with pins marking travel destinations",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well for travel agencies",
      },
      {
        type: "paragraph",
        text: "A catalogue shows destinations, but so does any online platform. What a small agency can offer and the big ones can't is a personal touch, and that only comes across on video. Two minutes explaining how you work, how you handle an incident and which kind of traveller you help lower the barrier to asking for a quote.",
      },
      {
        type: "paragraph",
        text: "The sector is also full of identical content: beaches, deals and countdowns. If you record answering what a real customer asks, such as when to book, what a package really includes or which insurance is needed, you stand out without competing on price alone.",
      },
      {
        type: "paragraph",
        text: "One important note: the studio is for your voice and your team. Footage of destinations, hotels and experiences comes from you, with clear usage rights, and we add it as support in the edit if you book that service.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when energy is highest. Structure: what kind of trips you organise, who you help, what sets you apart and how to ask for a quote. Use a teleprompter so you don't lose the thread, but read slowly. If the speaker has never recorded before, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record destination and tip clips with a single idea",
      },
      {
        type: "paragraph",
        text: "8 to 10 clips, each answering a real question: when to book a destination, which mistakes people make planning a family trip, what a closed package includes. With a Sony A7 shooting vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. If you're unsure about a figure such as a price or a date, give a range and say it depends on the season.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for a lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to attract enquiries, record a 30 to 45 second piece with two different openings: a question and a statement with a verifiable fact. That is 10 extra minutes. End with one concrete request, only one. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-agencias-viajes-turismo-madrid/mid.webp",
        alt: "Video camera recording during a content session",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording travel and tourism content",
      },
      {
        type: "list",
        items: [
          "Showing only prices and deals, without explaining who organises the trip or what happens if there is an incident.",
          "Using destination footage without clear usage rights, which can lead to a claim.",
          "Promising conditions that aren't in the contract, such as free cancellation or guaranteed places.",
          "Reading the script straight through in a brochure tone instead of speaking as you would to a client in the agency.",
          "Recording one long video instead of short pieces that can be published over weeks.",
          "Ending without a clear request, leaving viewers unsure how to ask for a quote.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your bookings depend on people finding you and trusting you before asking for a quote. If you haven't decided which type of traveller you want to attract, define that profile first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a travel agency?",
        answer:
          "Between 2 and 3 hours for an intro video, 8 to 10 destination and tip clips and one ad with two openings. If several team members take part, add half an hour for every three people.",
      },
      {
        type: "faq",
        question: "Can you record destinations in the studio?",
        answer:
          "No, the studio is for recording your team speaking to camera. Destination footage comes from you with clear usage rights, and if you book editing we add it as support.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a travel agency or a tourism business and want to record in Madrid, write to us at /#contacto with your service and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-colegios-escuelas-infantiles-madrid": {
    title: "Recording Content for Private Schools and Nurseries in Madrid: How to Prepare the Session",
    description:
      "How to record content for a private school or nursery in a Madrid studio: which pieces to shoot, how to speak to parents and what to avoid with minors.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["private schools", "nurseries", "Madrid studio", "organic content", "parent enrolment", "education"],
    keyword: "video content for schools madrid",
    excerpt:
      "Parents choose a school on trust before they read the brochure. What to record in a single Madrid session to leave with a school intro, parent-facing clips and an enrolment ad.",
    seoTitle: "Video Content for Private Schools and Nurseries in Madrid",
    metaDescription:
      "Video content for private schools and nurseries in Madrid: which pieces to record in a 3-hour session, how to speak to parents and what to avoid with minors.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a private school or a nursery and want to record content in Madrid, the format that works best is a 3-hour session with three pieces: a 2 to 3 minute school intro, 8 to 10 clips of 30 to 60 seconds for parents and one simple ad to attract visits during enrolment season. One morning gives you weeks of social content and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team directs the session with an ad and sales mindset. Parents looking for a school have been comparing for months and want to know who leads the educational project before booking a visit. The studio doesn't replace footage of your school, it complements it with what a brochure can't give: the face and voice of the people making the decisions.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-colegios-escuelas-infantiles-madrid/hero.webp",
        alt: "Empty classroom with wooden desks and large windows",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video helps win over parents",
      },
      {
        type: "paragraph",
        text: "Choosing a school is an emotional decision made by two people, usually browsing websites and social media in the evening. A video where the head explains the project, what a normal day looks like and what the first visit involves answers questions before they write to you. And they arrive at the visit already knowing who you are.",
      },
      {
        type: "paragraph",
        text: "The sector is full of generic videos with background music and lines like \"we educate for the future\". If you talk about something concrete, such as pupils per class, how the school communicates with parents or how the settling-in period works in nursery, you stand out without effort.",
      },
      {
        type: "paragraph",
        text: "One important point: pupils are not recorded in the studio. The people on camera are the leadership team or teachers with their own consent. Footage of the school in action, if you want it, is shot separately with signed consent from families.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the school intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when the speaker has the most energy. Structure: which families you serve, what sets you apart day to day, what the first visit is like and how to apply for a place. Use a teleprompter so you keep the thread, but read slowly. If it's the first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record short clips built around a parent's question",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips, each answering a real question: how a 2-year-old settles in, what happens if my child doesn't fit in, how assessment works, what the timetable is. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. If you can't give an exact figure, give a range and explain what it depends on.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for the enrolment ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to attract visits, record a 30 to 45 second piece with two different openings: a parent's question and a statement with a verifiable fact. That is 10 extra minutes. Always end with one request only, such as booking a visit. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-colegios-escuelas-infantiles-madrid/mid.webp",
        alt: "Teacher standing next to a table explaining a topic",
        width: 1920,
        height: 1272,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording content for schools",
      },
      {
        type: "list",
        items: [
          "Filling the video with facilities and music while nobody from the team speaks to camera.",
          "Using educational jargon parents don't understand instead of everyday examples.",
          "Promising academic results or guaranteed places that can't be kept.",
          "Recording minors without signed consent from families, which data protection law also requires.",
          "Making one long institutional video instead of short pieces you can publish over weeks.",
          "Leaving the recording for the month enrolment closes, with no time to promote it.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your school depends on parents getting to know you before the visit and you compete with other schools nearby. If you haven't yet defined what sets you apart, settle that with the leadership team first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a school or nursery?",
        answer:
          "Between 2 and 3 hours for an intro video, 8 to 10 parent-facing clips and one ad with two openings. If more than one team member takes part, add half an hour for every three people.",
      },
      {
        type: "faq",
        question: "Can pupils be recorded in the studio?",
        answer:
          "We don't recommend it. In the studio you record the leadership team or teachers. If you want footage of pupils, it is shot at the school with signed consent from each family.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a school or a nursery and want to record in Madrid, write to us at /#contacto with your school and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-galerias-arte-artistas-madrid": {
    title: "Recording Content for Art Galleries and Artists in Madrid: How to Prepare the Session",
    description:
      "How to record content as an art gallery or artist in a Madrid studio: which pieces to shoot, how to talk about the work without jargon and how to prepare an exhibition ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["art galleries", "artists", "Madrid studio", "organic content", "personal brand", "exhibitions"],
    keyword: "video content for art galleries madrid",
    excerpt:
      "A collector buys from someone who understands the work and earns their trust, not just from whoever has good pieces. What to record in a single Madrid session to leave with an intro video, clips about the work and an exhibition ad.",
    seoTitle: "Video Content for Art Galleries and Artists in Madrid",
    metaDescription:
      "Video content for art galleries and artists in Madrid: which pieces to record in a 3-hour session, how to talk about the work and how to promote an exhibition.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run an art gallery or you are an artist and want to record content in Madrid, the format that works best is a 3-hour session with three pieces: a 2 to 3 minute intro video, 8 to 10 clips of 30 to 60 seconds about the work and the process, and one simple ad to fill an opening night or sell a series. One morning gives you weeks of social content and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team directs the session with an ad and sales mindset, without stripping art of its tone. Someone who buys work or visits a gallery wants to hear from the person who makes or selects it. The studio doesn't replace the gallery space or the workshop: it gives you a clean background and clear sound so the person, not the set, is what people remember.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-galerias-arte-artistas-madrid/hero.webp",
        alt: "Group of people standing in front of a painting in an exhibition room",
        width: 1920,
        height: 1346,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video helps sell art",
      },
      {
        type: "paragraph",
        text: "A photo of a piece shows the result but doesn't explain why it exists. Two minutes of video where you tell where a series comes from, which technique you use or why you picked an artist for the gallery give the context that turns a browser into a buyer. And most art sales close after several contacts, not the first one.",
      },
      {
        type: "paragraph",
        text: "The sector has a problem: wall texts full of abstract words nobody outside the circuit understands. If you talk about a work in concrete sentences, such as what material it is, how long it took, or what you see from two metres away versus ten centimetres, you stand out without effort.",
      },
      {
        type: "paragraph",
        text: "One important point: recording work protected by another artist's rights, or showing pieces from other collections, requires written permission. In the studio you record the person speaking; if you want to show work, use your own images and edit them over the footage.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when you have the most energy. Structure: what you do or which artists you represent, what sets you apart, what can be bought and how to ask for information. Use a teleprompter so you keep the thread, but read slowly. If it's your first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips about the work, one idea each",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips, each answering a real buyer question: how to choose a first piece, how to look after a work, what separates a limited edition from an original, how to frame it. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. The artwork is then cut over the footage in DaVinci Resolve or CapCut.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for the exhibition ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads for an opening or a sale, record a 30 to 45 second piece with two different openings: a question and a statement with date and place. That is 10 extra minutes. Always end with one request only, such as confirming attendance. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-galerias-arte-artistas-madrid/mid.webp",
        alt: "Woman painting on a canvas set on an easel",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording art content",
      },
      {
        type: "list",
        items: [
          "Speaking in wall-text language full of abstractions instead of explaining the work with concrete examples.",
          "Spending the whole video on biography and never saying what can be bought or how.",
          "Showing other artists' work or third-party photographs without written permission.",
          "Making one long video instead of short pieces you can publish over weeks.",
          "Promising that a work will appreciate in value or deliver a return, which nobody can guarantee.",
          "Leaving the recording for opening week, with no time to promote it.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your sales depend on people finding you and trusting you before they visit the gallery or ask for a price. If you haven't yet defined which type of buyer you are aiming at, settle that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a gallery or an artist?",
        answer:
          "Between 2 and 3 hours for an intro video, 8 to 10 clips about the work and one ad with two openings. If you also want a long interview, book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can the artwork itself be recorded in the studio?",
        answer:
          "Small pieces yes, as long as they are yours or you have permission. For large or delicate work, it is better to record it at the gallery or workshop and use the studio for the spoken part.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the script, your outfit and your ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run an art gallery or you are an artist and want to record in Madrid, write to us at /#contacto with your project and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-peluquerias-barberias-madrid": {
    title: "Recording Video Content for Hair Salons and Barbershops in Madrid: How to Prepare the Session",
    description:
      "How to record content for a hair salon or barbershop in a Madrid studio: which pieces to shoot, how to show before and afters and how to prepare ads that book new clients.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["hair salons", "barbershops", "Madrid studio", "organic content", "ads", "beauty"],
    keyword: "video content for barbershops madrid",
    excerpt:
      "People choose a salon by the result and the service they see first. What to record in a single Madrid session to leave with an intro video, makeover clips and one ad to win new clients.",
    seoTitle: "Video Content for Hair Salons and Barbershops in Madrid",
    metaDescription:
      "Video content for hair salons and barbershops in Madrid: which pieces to record in a 3-hour session, how to show makeovers and prepare ads.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a hair salon or barbershop and want to record content in Madrid, a 3-hour session with three pieces works best: a 60 to 90 second intro video of the shop and team, 10 to 12 vertical makeover clips of 15 to 40 seconds and two versions of one ad to win first appointments. One morning gives you material for a month of social media and pieces ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses where the result is visible and the service is a personal choice. People looking for a salon usually check Instagram before booking. We direct the session with an advertising and sales mindset: which clip makes someone book, not just which clip looks good.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-peluquerias-barberias-madrid/hero.webp",
        alt: "Barber in a white shirt cutting a client's hair in a barbershop",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why record in a studio if your shop is already visual",
      },
      {
        type: "paragraph",
        text: "Your shop has plenty to show, but recording during service brings problems: noise from dryers and clippers, clients on screen without permission, changing light and no room to repeat a take. In a studio you control sound, light and timing, and you record without interrupting your appointment book.",
      },
      {
        type: "paragraph",
        text: "Consistency is the other advantage. A beauty business lives on posting often, and that rhythm is easier to keep when one morning a month produces the material for the following weeks. You can bring your own models, with their written consent, to record the makeovers calmly.",
      },
      {
        type: "paragraph",
        text: "If you want to show the shop as it is, you can combine both: the spoken part and the makeovers in the studio, and a few ambience shots recorded separately at your business.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when the team has the most energy. Structure: who you are, what sets you apart (technique, products, service), who you work with and how to book. Use the teleprompter to keep the thread, but speak the way you would at the chair. If it is your first time, 4 or 5 takes are normal.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record makeovers with one idea per clip",
      },
      {
        type: "paragraph",
        text: "Between 10 and 12 clips, each with a before, a process and an after: a fade, a colour change, a beard trim. With a Sony A7 in vertical and soft light, one clip every 10 minutes is a realistic pace with models ready. Add an opening line that hooks, such as the doubt clients usually have before a cut.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for the booking ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to win new appointments, record a 30 to 45 second piece with two different openings: a question and a direct statement. It adds 15 minutes. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-peluquerias-barberias-madrid/mid.webp",
        alt: "Person taking a photo with a phone of a woman during a makeover",
        width: 1920,
        height: 1272,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording salon and barbershop content",
      },
      {
        type: "list",
        items: [
          "Recording during service, with background noise and clients who haven't agreed to appear on camera.",
          "Showing only the final result, without the process that justifies the price.",
          "Promising results that depend on hair type, such as a colour lasting a fixed time.",
          "Using licensed music in clips that are later promoted with ads.",
          "Making one long video instead of short clips you can publish over weeks.",
          "Leaving out the price or how to book, which is what decides the appointment.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your appointment book depends on people finding you on social media before booking. If you haven't yet decided which service you want to sell more of, settle that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a hair salon or barbershop?",
        answer:
          "Between 2 and 3 hours for an intro video, 10 to 12 makeover clips and one ad with two openings. If you also want content to train your team, book a separate block.",
      },
      {
        type: "faq",
        question: "Can I bring models for the makeovers?",
        answer:
          "Yes, and it is the recommended way. You bring models with written consent to appear in video and advertising, and we work with controlled light and no shop noise.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You bring your tools of the trade, your outfit and your ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a hair salon or barbershop and want to record in Madrid, write to us at /#contacto with your business and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-tatuadores-estudios-tatuaje-madrid": {
    title: "Recording Video Content for Tattoo Artists and Tattoo Studios in Madrid: How to Prepare the Session",
    description:
      "How to record content for a tattoo artist or tattoo studio in a Madrid studio: which pieces to shoot, how to show the process and how to prepare ads that book consultations.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["tattoo artists", "tattoo studios", "Madrid studio", "organic content", "ads", "personal brand"],
    keyword: "video content for tattoo artists madrid",
    excerpt:
      "People choose a tattoo artist by style and way of working first. What to record in a single Madrid session to leave with an intro video, process clips and one ad to win new clients.",
    seoTitle: "Video Content for Tattoo Artists and Studios in Madrid",
    metaDescription:
      "Video content for tattoo artists and tattoo studios in Madrid: which pieces to record in a 3-hour session, how to show your process and prepare ads.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a tattoo artist or run a tattoo studio and want to record content in Madrid, a 3-hour session with three pieces works best: a 60 to 90 second intro video explaining your style and how you work, 10 to 12 vertical process clips of 15 to 40 seconds and two versions of an ad to win consultations. One morning gives you a month of social content.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses where the client chooses the person before the shop. People looking for a tattoo artist check Instagram and TikTok before writing. We direct the session with an advertising and sales mindset: which clip makes someone book, not just which clip looks good.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-tatuadores-estudios-tatuaje-madrid/hero.webp",
        alt: "Tattoo artist working on a client's arm",
        width: 1920,
        height: 1273,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why record in a studio if you already have your own tattoo studio",
      },
      {
        type: "paragraph",
        text: "Recording during a live tattoo session has limits: the machine is loud, the client's skin is private, work lighting is harsh and you cannot stop a four-hour session to redo a take. In a recording studio you control sound, light and timing, and you do not interrupt your calendar.",
      },
      {
        type: "paragraph",
        text: "You also gain consistency. A tattoo artist lives on being seen often, and it is easier to keep that rhythm if one morning a month produces the pieces for the following weeks. You can bring clients or models with written consent to record the process calmly, or record only the spoken part and use footage of your work that you already have.",
      },
      {
        type: "paragraph",
        text: "If you want to show your shop as it is, the two combine well: the spoken part and clips in the studio, plus ambience shots recorded separately in your own booth.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when your energy is highest. Structure: who you are, which style you do (and which you do not), how the process runs from consultation to healing and how to book. Use a teleprompter to keep the thread, but talk as you would in a consultation. If it is your first time, 4 or 5 takes are normal.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record the process with one idea per clip",
      },
      {
        type: "paragraph",
        text: "10 to 12 clips, each with one idea: from sketch to final design, the stencil on skin, a fine-line detail, a cover-up before and after. With a Sony A7 shooting vertical and soft light, one clip every 10 minutes is a realistic pace with prepared material. Open with a line that hooks, such as the doubt people usually have before a first tattoo.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for the lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you plan to spend on ads to win consultations, record a 30 to 45 second piece with two different openings: a question and a direct statement. It adds 15 minutes. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-tatuadores-estudios-tatuaje-madrid/mid.webp",
        alt: "Hand with tattoo machine creating a design",
        width: 1920,
        height: 1080,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording tattoo content",
      },
      {
        type: "list",
        items: [
          "Recording a client without written consent to appear in video and advertising.",
          "Showing only the final result, without the process that justifies the price.",
          "Posting fresh tattoos without clarifying that the skin is still healing.",
          "Using licensed music in clips that are later promoted with ads.",
          "Recording one long video instead of short clips to publish over several weeks.",
          "Leaving out how to book and how the quote is calculated, which is what decides the message.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your calendar depends on people finding you on social media before they write to you. If you are not yet sure which style you want to sell most, decide that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a tattoo artist or tattoo studio?",
        answer:
          "Between 2 and 3 hours for an intro video, 10 to 12 process clips and one ad with two openings. If you also want content for several artists in the studio, book one block per person.",
      },
      {
        type: "faq",
        question: "Can a real tattoo be recorded in the studio?",
        answer:
          "Yes, if you bring a client with written consent to appear in video and advertising. We record with controlled light and no shop noise. You can also bring your already recorded work and focus the session on the spoken pieces.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You bring your tools, your outfit and your ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you are a tattoo artist or run a tattoo studio and want to record in Madrid, write to us at /#contacto with your style and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-escritores-autores-madrid": {
    title: "Recording Video Content for Writers and Authors in Madrid: How to Prepare the Session",
    description:
      "How to record content as a writer or author in a Madrid studio: which pieces to shoot to promote a book, how to talk about your work on camera and how to prepare ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["writers", "authors", "Madrid studio", "organic content", "ads", "personal brand"],
    keyword: "video content for authors madrid",
    excerpt:
      "A book sells when readers get to know the person who wrote it. What to record in a single Madrid session to leave with an intro video, clips about your work and one ad to sell copies.",
    seoTitle: "Video Content for Writers and Authors in Madrid",
    metaDescription:
      "Video content for writers and authors in Madrid: which pieces to record in a 3-hour session, how to talk about your book on camera and prepare ads.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a writer or author and want to record content in Madrid, a 3-hour session with three pieces works best: a 2 minute intro video about you and your book, 8 to 10 vertical clips of 30 to 60 seconds with ideas from your work and a 30 to 45 second ad to sell copies. One morning gives you a month of social content and a piece to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with authors, both those published by a publishing house and self-published ones. A book competes with thousands of others, and what decides the purchase is often the person behind it. We direct the session with an advertising and sales mindset: which line from your book makes someone stop and want to read more.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-escritores-autores-madrid/hero.webp",
        alt: "Woman working on a laptop and writing in a notebook on a desk with coffee and a book",
        width: 1920,
        height: 1281,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video helps sell books",
      },
      {
        type: "paragraph",
        text: "The cover and the blurb explain what the book is, but not why a specific reader should care. On video you can say where the story comes from, who it will help and what the reader takes away by the last page. That closeness turns a stranger into someone who already knows how you think.",
      },
      {
        type: "paragraph",
        text: "Short video is also now a real way to discover books. If each clip tells one idea from the book in 40 seconds, each one works as a small entry point. And an author who already has a channel with steady presence also benefits for the next launch.",
      },
      {
        type: "paragraph",
        text: "It works the same for fiction, essays, business non-fiction or children's books. The tone changes, not the structure: one idea per clip and one clear request at the end.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organize the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when you have the most energy. Structure: who you are, what the book is about in one sentence, which reader it speaks to and where to get it. Use a teleprompter so you do not lose the thread, but do not read as if it were a speech. If it is your first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips with a single idea from your work",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips: a question the book raises, a passage read aloud, a curiosity about the writing process, a mistake you made while writing it. With a vertical Sony A7 and a lavalier microphone, one clip every 5 minutes is a realistic pace if you have prepared. Bring the physical book: on camera it builds trust.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for the book ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to sell copies, record a 30 to 45 second piece with two different openings: a question and a line from the book. It adds 10 minutes. End with one request only, such as going to the purchase page. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-escritores-autores-madrid/mid.webp",
        alt: "Shelves full of books in a bookstore",
        width: 1920,
        height: 1296,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording writer and author content",
      },
      {
        type: "list",
        items: [
          "Summarizing the whole plot instead of sparking curiosity to read it.",
          "Reading long passages on camera without cutting them into pieces under one minute.",
          "Talking only about yourself and not about the reader and the problem or emotion the book addresses.",
          "Using invented or exaggerated review quotes that cannot be proven.",
          "Recording one long video instead of short pieces to publish over several weeks.",
          "Forgetting to say where to buy the book and when it is available.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your book is close to publication or has been on sale for a while and you want to give it a second life. If you are not yet clear about the reader you are addressing, define that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a writer or author?",
        answer:
          "Between 2 and 3 hours for an intro video, 8 to 10 clips about your work and one ad with two openings. If you also want to record a talk or a course, book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I record a presentation or a reading of my book?",
        answer:
          "Yes. We can record a reading in the studio with good lighting and clean audio, then cut it into short clips. For a presentation with an audience, a separate event coverage format is better.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You bring the book, your outfit and your ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver the edited videos?",
        answer:
          "It depends on the service. With Recording Only you take the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. With Full Production we also handle the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you are a writer or author and want to record in Madrid, write to us at /#contacto with your book and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-chefs-obradores-panaderias-madrid": {
    title: "Recording Video Content for Chefs, Bakeries and Food Producers in Madrid: How to Prepare the Session",
    description:
      "How to record content as a chef, bakery or food producer in a Madrid studio: which pieces to shoot, how to show the product and how to prepare ads that fill the room.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["chefs", "bakeries", "food", "Madrid studio", "organic content", "ads"],
    keyword: "video content for chefs madrid",
    excerpt:
      "Food sells to the eyes before the palate. What to record in a single Madrid session to leave with an intro video, process clips and one ad that brings customers in.",
    seoTitle: "Video Content for Chefs and Bakeries in Madrid",
    metaDescription:
      "Video content for chefs, bakeries and food producers in Madrid: which pieces to record in a 3-hour session, how to show the product and prepare ads.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a chef or run a bakery or food workshop and want to record content in Madrid, a 3-hour session with three pieces works best: a 2 minute intro video on who cooks and why, 8 to 10 vertical clips of 20 to 45 seconds showing the process and a 30 second ad to fill tables or sell pre-orders. One morning gives you a month of social content.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses whose product sells through the eyes. A well-shot dish or loaf sells more than a thousand words, but only if someone directs what is shown and in what order. We direct the session with an advertising and sales mindset: which shot makes someone save the video and go and try it.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-chefs-obradores-panaderias-madrid/hero.webp",
        alt: "Chef in a white jacket chopping vegetables in a professional kitchen",
        width: 1920,
        height: 1080,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well for food businesses",
      },
      {
        type: "paragraph",
        text: "People decide where to eat or what to order by looking at their phone. A photo shows the result, but video shows the process: dough being stretched, sauce pouring, bread being torn open. That creates desire and also trust, because you can see the craft behind it.",
      },
      {
        type: "paragraph",
        text: "The sector has a problem: most content is the same overhead shot of a plate with background music. If you tell people who you are and why you do things your way, you stand out. And when the person who cooks speaks to camera, the brand stops being just another place in the neighbourhood.",
      },
      {
        type: "paragraph",
        text: "One practical note: a studio is not a professional kitchen. What we record here are the pieces where you speak, the plating and product shots under controlled light. Real service scenes are shot at your venue and combined in the edit.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when you have the most energy. Structure: who you are, where your way of cooking comes from, what makes you different and how to book or order. Use a teleprompter so you do not lose the thread, but do not read flat. If it is your first time on camera, 5 or 6 takes are normal and the last is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Shoot the product under controlled light",
      },
      {
        type: "paragraph",
        text: "8 to 10 process clips: kneading, slicing, plating, baking, tearing a loaf in half. With a Sony A7 in vertical and side light, steam, texture and shine look better than under the lighting of a venue. Bring the product ready and a few half-prepared items so we can shoot the before and after without waiting for the oven.",
      },
      {
        type: "heading",
        level: 3,
        text: "Book a block for the ad",
      },
      {
        type: "paragraph",
        text: "If you plan to run local Meta ads, record a 30 second piece with two different openings: a close-up of the product and a line from you to camera. It adds 10 minutes. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-chefs-obradores-panaderias-madrid/mid.webp",
        alt: "Hands kneading bread dough on a work table",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording food content",
      },
      {
        type: "list",
        items: [
          "Recording only the finished dish and not the process, which is what hooks viewers.",
          "Using the venue lighting, with harsh shadows and reflections, instead of controlled light.",
          "Talking about yourself like a CV instead of explaining why you cook what you cook.",
          "Publishing clips longer than a minute with no hook in the first 3 seconds.",
          "Not recording the price, the address or how to book, which turns a view into a customer.",
          "Mixing the menu, the venue and the story in one video without a single clear idea.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your business depends on being found and remembered. If you are not yet sure which product should be your star, decide that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a chef or a bakery?",
        answer:
          "Between 2 and 3 hours for an intro video, 8 to 10 process clips and an ad with two openings. If you also want a recipe series or a course, book a separate 4 hour block.",
      },
      {
        type: "faq",
        question: "Can we cook in the studio?",
        answer:
          "It is not a professional kitchen, so we do not recommend open flame or frying. We record plating, product and the parts that do not need cooking. Bring the preparations ready and we finish them on camera.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the product, your outfit and your clip ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you get the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you are a chef or run a bakery or food workshop and want to record in Madrid, write to us at /#contacto with your business and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-joyerias-marcas-joyeria-madrid": {
    title: "Recording Content for Jewelry Stores and Jewelry Brands in Madrid: How to Prepare the Session",
    description:
      "How to record content as a jewelry store or jewelry brand in a Madrid studio: which pieces to shoot, how to show shine and detail, and how to prepare ads that sell.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["jewelry stores", "jewelry brands", "Madrid studio", "organic content", "ads", "product"],
    keyword: "jewelry brand video content madrid",
    excerpt:
      "Jewelry is bought on desire and trust. What to record in a single Madrid session to get a brand intro, product clips and an ad that brings customers to the store or the website.",
    seoTitle: "Video Content for Jewelry Brands and Stores in Madrid",
    metaDescription:
      "Video content for jewelry stores and brands in Madrid: what to record in a 3-hour session, how to show the product and how to prepare ads that convert.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a jewelry store or a jewelry brand and want to record content in Madrid, a 3-hour session with three pieces works best: a 2-minute brand intro on who designs and why, 10 to 12 vertical product clips of 15 to 30 seconds, and a 30-second ad to sell online or bring people to the store. One morning gives you a month of social content.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses whose product is bought with the eyes and decided on trust. Jewelry is small, shiny and reflects everything, so filming it well takes controlled light and someone directing what is shown. We direct the session with an ads and sales mindset: which shot makes someone save the video and end up buying.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-joyerias-marcas-joyeria-madrid/hero.webp",
        alt: "Jewelry pieces displayed on white tissue paper inside a box",
        width: 1920,
        height: 1282,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well for jewelry",
      },
      {
        type: "paragraph",
        text: "A photo shows the piece, but video shows how light moves across it, how it looks on a hand and how big it really is. That is exactly what someone buying online something they cannot try on is unsure about. A 15-second clip of the piece turning cuts returns and private-message questions.",
      },
      {
        type: "paragraph",
        text: "The sector has a problem: most content is catalog photos with generic music. If you tell people who designs, where each piece comes from and how it is made, you stand out. And when the person behind the brand speaks to camera, the customer buys from someone, not from a shop window.",
      },
      {
        type: "paragraph",
        text: "One practical note: we record in the studio, with softbox light and controlled backgrounds, not in your store. Scenes from the shop or workshop are filmed at your space and combined later in the edit. If you have high-value pieces, you arrange transport and insurance in advance.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organize the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the brand intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, while you have the most energy. Structure: who you are, where your design approach comes from, what makes you different and how to buy or book an appointment. Use the teleprompter so you keep the thread, but do not read flat. If it is your first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Film the product under controlled light",
      },
      {
        type: "paragraph",
        text: "10 to 12 clips: the piece turning, a close-up of the detail, the jewel worn on a hand or neck, the box opening. With a Sony A7 and a macro lens under diffused light, the shine looks clean without harsh reflections. Bring clean pieces and wear gloves to avoid fingerprints, and group by collection so we do not rebuild the lighting each time.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for the ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in Meta ads, record a 30-second piece with two different openings: a close-up of the piece and a line from you to camera. It adds 10 minutes. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-joyerias-marcas-joyeria-madrid/mid.webp",
        alt: "Close-up of a silver ring on a person's finger",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording jewelry content",
      },
      {
        type: "list",
        items: [
          "Filming under store lighting, which creates harsh reflections and kills the shine of the piece.",
          "Showing only the jewel on an empty background, with no hand or neck to give scale.",
          "Talking about yourself like a résumé instead of explaining why you design what you design.",
          "Publishing clips longer than 30 seconds with no hook in the first 3 seconds.",
          "Not recording the price, the materials or how to buy, which is what turns desire into an order.",
          "Mixing the whole collection into one video with no single clear idea.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your business depends on being found and remembered. If you are not yet sure which collection should be your star, decide that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a jewelry store or brand?",
        answer:
          "2 to 3 hours for a brand intro, 10 to 12 product clips and an ad with two openings. If you have several collections, it is better to book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can small jewelry be filmed in good quality?",
        answer:
          "Yes. With a macro lens, diffused light and controlled backgrounds, shine and detail look good. The key is bringing clean pieces grouped by collection so the lighting does not need rebuilding.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring the pieces, your outfit and your clip ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you get the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a jewelry store or brand and want to record in Madrid, write to us at /#contacto with your business and the type of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-estudios-yoga-pilates-madrid": {
    title: "Recording Content for Yoga and Pilates Studios in Madrid: How to Prepare the Session",
    description: "How to record content as a yoga or pilates studio in a Madrid studio: which pieces to shoot, how to show exercises and how to prepare ads that fill classes.",
    readingTime: "5 min read",
    category: "Guide",
    tags: [
      "yoga",
      "pilates",
      "Madrid studio",
      "organic content",
      "ads",
      "wellness",
    ],
    keyword: "yoga pilates studio video content madrid",
    excerpt: "Students choose a class by who teaches it. What to record in a single Madrid session to get a studio intro, exercise clips and an ad that fills your trial class.",
    seoTitle: "Video Content for Yoga and Pilates Studios in Madrid",
    metaDescription: "Video content for yoga and pilates studios in Madrid: what to record in a 3-hour session, how to show exercises and how to prepare ads that convert.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a yoga or pilates studio and want to record content in Madrid, a 3-hour session with three pieces works best: a 2-minute intro on who teaches and how you work, 10 to 12 vertical clips of 15 to 30 seconds with exercises and tips, and a 30-second ad to fill your trial class. One morning gives you a month of social content.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses where people pick the teacher before the venue. Anyone searching for a pilates class in Madrid compares studios on Instagram and wants to see how you speak, how you correct and what the atmosphere is like. We direct the session with an ads and sales mindset: which clip makes someone book a trial class, not just leave a like.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-estudios-yoga-pilates-madrid/hero.webp",
        alt: "Woman in black sportswear doing a yoga pose",
        width: 1920,
        height: 1409,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video fills classes at a yoga or pilates studio",
      },
      {
        type: "paragraph",
        text: "A photo shows the room, but video shows the pace of the class, the teacher's tone of voice and whether a beginner would feel comfortable. That doubt delays a first booking more than the price does. A 20-second clip correcting a posture clearly answers questions nobody dares to ask by message.",
      },
      {
        type: "paragraph",
        text: "The sector has a problem: most content is relaxing music, shots of an empty room and generic wellness lines. If you show a specific exercise, bust a myth (for example, that you need to be flexible to start) or explain who each class is for, you stand out. And when the teacher speaks to camera, the student books with a person.",
      },
      {
        type: "paragraph",
        text: "A practical point: we record in the studio, with soft light and a controlled background, not in your room. For the real atmosphere of your classes, film it yourself in your space and we combine it later in editing. If you use machines such as the reformer, tell us beforehand: space and transport are arranged in advance. And if students appear in a clip, you need their written consent.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when your energy is highest. Structure: who you are, how you came to teach, who you help and how to book a trial class. We use a teleprompter so you keep the thread, without reading word for word. If it is your first time on camera, 5 or 6 takes are normal and the last is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record the exercises and the tips",
      },
      {
        type: "paragraph",
        text: "10 to 12 clips: one exercise explained in 20 seconds, a typical mistake and how to fix it, a 5-minute desk routine, an answer to the question you get asked most. With a Sony A7 in vertical and two shots, full body and close-up, the technique is clear. Bring plain clothes without big logos, plus your mat or the equipment you use.",
      },
      {
        type: "heading",
        level: 3,
        text: "Book a block for the ad",
      },
      {
        type: "paragraph",
        text: "If you will invest in Meta ads to attract students from your neighbourhood, record a 30-second piece with two different openings: a direct question to camera and a shot of the exercise. It takes 10 extra minutes. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-estudios-yoga-pilates-madrid/mid.webp",
        alt: "Woman doing pilates on a machine in a studio",
        width: 1920,
        height: 1080,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording yoga and pilates content",
      },
      {
        type: "list",
        items: [
          "Recording the empty room with background music, without showing or hearing the person teaching.",
          "Showing advanced poses that scare people who have never done yoga and will not dare to book.",
          "Using only generic wellness lines instead of a specific exercise or tip.",
          "Publishing clips longer than 30 seconds with no hook in the first 3 seconds.",
          "Not stating the trial class price, the schedule or how to book.",
          "Filming students without written consent to use their image on social media and in ads.",
        ]
      },
      {
        type: "paragraph",
        text: "It makes sense if your business depends on the neighbourhood finding and choosing you. If you are not yet sure which class you want to fill first, decide that and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a yoga or pilates studio?",
        answer: "2 to 3 hours for an intro video, 10 to 12 exercise clips and an ad with two openings. If you have several teachers, it is better to book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can exercises be filmed in good quality in a studio?",
        answer: "Yes. With two vertical shots, soft light and a clean background the technique is clearly visible. The key is to bring plain clothes and decide the exercise before recording.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer: "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You only bring your mat or equipment, your outfit and your clip ideas.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer: "It depends on the service. With Recording Only you get the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a yoga or pilates studio and want to record in Madrid, write to us at /#contacto with your business and the classes you want to fill, and A0Studios will propose the session plan.",
      }
    ],
  },
  "grabar-contenido-musicos-artistas-madrid": {
    title: "Recording Content for Musicians and Artists in Madrid: How to Prepare the Session",
    description:
      "How to record content as a musician or artist in a Madrid studio: which pieces to shoot, how to cut clips from your music and how to prepare ads to fill a venue.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["musicians", "artists", "Madrid studio", "organic content", "ads", "personal brand"],
    keyword: "video content for musicians madrid",
    excerpt:
      "An artist competes on presence as much as on music. What to record in one Madrid session to leave with an intro, social clips and an ad that sells tickets.",
    seoTitle: "Video Content for Musicians and Artists in Madrid",
    metaDescription:
      "Video content for musicians and artists in Madrid: which pieces to record in a 3-hour session, how to cut clips from your music and prepare ads.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you are a musician or artist and want to record content in Madrid, the best-working format is a 3-hour session with three pieces: a 1 to 2 minute intro video, 10 to 12 vertical clips of 15 to 45 seconds and one short ad to sell tickets or streams. One morning gives you a month of social content and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we don't record the album or the live show: we record the part that makes you sell. Our team directs the session with an advertising mindset, with judgement on what stops the scroll and what gets people to buy a ticket, not just an aesthetic eye.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-musicos-artistas-madrid/hero.webp",
        alt: "Condenser microphone with a blurred background in a studio",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video is key for a musician or artist",
      },
      {
        type: "paragraph",
        text: "Today almost nobody discovers an artist on an album. They discover them in a 20-second clip and then decide whether a ticket is worth it. Someone watching you on video looks for three things: how you sound, who you are and what they will find if they come to see you.",
      },
      {
        type: "paragraph",
        text: "The usual problem is filming on a phone in the rehearsal room, with poor sound and bad light. The music is good, but the piece doesn't show it. In the studio you control the light, the vocal sound and the background, and you can repeat until it works.",
      },
      {
        type: "paragraph",
        text: "One distinction: if you want release-quality music recording, that is a different job for a music studio. Here we mean promotional content: short acoustic takes, talking to camera and ads.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Record the intro video first",
      },
      {
        type: "paragraph",
        text: "It goes first, while your voice is fresh. Structure: who you are, what style you play, what someone can expect when they come to see you and where to get tickets. Use a teleprompter so you don't lose the thread, but speak as you would to a friend. If it is your first time talking to camera, 4 or 5 takes are normal.",
      },
      {
        type: "heading",
        level: 3,
        text: "Cut clips from your songs designed for vertical",
      },
      {
        type: "paragraph",
        text: "Between 10 and 12 clips: an acoustic chorus, a fragment of a new song, a story about how a track was born. With a Sony A7 in vertical and a condenser microphone, one clip every 10 minutes is a realistic pace. You bring the instruments you want to play, we provide cameras, light and direction.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for the ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads to fill a gig or launch a single, record a 20 to 30 second piece with two different openings: a direct question and a song fragment with the date. That is 15 extra minutes. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-musicos-artistas-madrid/mid.webp",
        alt: "Professional microphone with headphones in a recording setup",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording music and art content",
      },
      {
        type: "list",
        items: [
          "Recording the whole song instead of a 20-second fragment that hooks.",
          "Showing only the music without the person being seen or heard speaking.",
          "Forgetting the date, the venue and how to buy a ticket in the clip or caption.",
          "Using other artists' songs as background without holding the rights.",
          "Publishing all clips on the same day instead of spreading them over weeks.",
          "Leaving the ad without a second opening to compare which one works better.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your income depends on tickets, commissions or streams. If you are not yet sure which audience you want to fill your next date with, decide that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a musician or artist?",
        answer:
          "Between 2 and 3 hours for an intro video, 10 to 12 clips and one ad with two openings. With a full band, it is better to book a 4-hour block.",
      },
      {
        type: "faq",
        question: "Can music be recorded in the studio?",
        answer:
          "We record acoustic takes and promo clips with good voice and instrument sound. For an album recording or a release with professional mixing you need a separate music studio.",
      },
      {
        type: "faq",
        question: "Can I bring my own instruments?",
        answer:
          "Yes. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You bring the instruments, your outfit and the clip ideas. If they are very large, let us know beforehand.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you get the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you are a musician or artist and want to record in Madrid, write to us at /#contacto with your style and the date you want to fill, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-bodegas-vinotecas-bebidas-madrid": {
    title: "Recording Video Content for Wineries, Wine Shops and Drink Brands in Madrid: How to Prepare the Session",
    description:
      "How to record content for a winery, wine shop or drink brand in a Madrid studio: which pieces to shoot, how to show the product and how to prepare ads that sell.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["wineries", "wine shops", "drinks", "Madrid studio", "organic content", "ads"],
    keyword: "video content for wineries madrid",
    excerpt:
      "Wine and drinks sell on story and desire before spec sheets. What to record in a single Madrid session to leave with an intro video, product clips and one ad that sells.",
    seoTitle: "Video Content for Wineries and Drink Brands in Madrid",
    metaDescription:
      "Video content for wineries, wine shops and drink brands in Madrid: which pieces to record in a 3-hour session and how to prepare ads that sell.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a winery, a wine shop or a drinks brand and want to record content in Madrid, a 3-hour session with three pieces works best: a 1 to 2 minute intro video, 10 to 12 vertical product clips of 15 to 40 seconds and a short ad to sell bottles or fill tastings. One morning gives you a month of social content and a piece ready for Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team does not just film nice bottles: we direct the session with an ads-and-sales mindset. We know which shot stops the scroll, which line makes someone book a tasting and what to show so the product is wanted. It works the same for organic and paid.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-bodegas-vinotecas-bebidas-madrid/hero.webp",
        alt: "Group of people toasting with wine glasses around a table",
        width: 1920,
        height: 1080,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well for wine and drinks",
      },
      {
        type: "paragraph",
        text: "A bottle in a photo looks like any other. What sets a brand apart is who makes it, where it comes from and how it is enjoyed. That is explained better in 40 seconds of video than in a product sheet, and it is what moves someone from watching the clip to buying a first case.",
      },
      {
        type: "paragraph",
        text: "One limit is worth respecting: alcoholic drinks have strict advertising rules, including on Meta Ads. No minors, no linking alcohol to driving or performance, no promised effects. We check this in the script before recording, not after.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Record the intro video first",
      },
      {
        type: "paragraph",
        text: "It goes first, while your voice is fresh. Structure: who you are, what you do differently, where the product comes from and how to buy it or book a tasting. With a teleprompter, 90 seconds take 3 or 4 takes.",
      },
      {
        type: "heading",
        level: 3,
        text: "Product and service clips",
      },
      {
        type: "paragraph",
        text: "With a Sony A7 and a well-lit table, we record pouring, toasts, opening a bottle, pairings and a guided tasting. One clip every 10 minutes is a realistic pace. You bring the bottles, glasses and props; we provide cameras, light and direction.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for the ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads, record a 20 to 30 second piece with two different openings: a direct question and a product shot with an offer. That is 15 extra minutes. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-bodegas-vinotecas-bebidas-madrid/mid.webp",
        alt: "Wooden shelf with bottles in a wine shop",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording drinks content",
      },
      {
        type: "list",
        items: [
          "Filming only the bottle without the person behind the brand being seen or heard.",
          "10-second product shots that do not say how it is enjoyed or where to buy it.",
          "Ignoring alcohol advertising rules and getting the ad rejected.",
          "Leaving price, format or booking link out of the clip or caption.",
          "Publishing all clips on the same day instead of spreading them over weeks.",
          "Leaving the ad without a second opening to compare which one works better.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you sell bottles, cases, tastings or events and want video to carry part of the sale. If you are not yet sure which customer you want to reach, decide that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a winery or drinks brand?",
        answer:
          "Between 2 and 3 hours for an intro video, 10 to 12 clips and one ad with two openings. If you want several references or a full tasting, book a 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I bring my own bottles and glasses?",
        answer:
          "Yes. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You bring the product, glasses, props and your outfit. If it is a lot of volume, let us know before the session.",
      },
      {
        type: "faq",
        question: "Can alcohol be advertised on Meta Ads?",
        answer:
          "Yes, with restrictions: no minors, no linking alcohol to driving or performance and respecting local regulations. We review those points in the script before recording.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you get the raw footage. With Recording + Editing we cut in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you have a winery, a wine shop or a drinks brand and want to record in Madrid, write to us at /#contacto with your product and what you want to sell, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-decoracion-muebles-hogar-madrid": {
    title: "Recording Video Content for Home Decor and Furniture Brands in Madrid: How to Prepare the Session",
    description:
      "How to record content for a home decor or furniture brand in a Madrid studio: which pieces to shoot, how to show products in use and how to prepare ads that sell.",
    readingTime: "4 min read",
    category: "Guide",
    tags: ["home decor", "furniture", "home brands", "Madrid studio", "organic content", "ads"],
    keyword: "home decor video content madrid",
    excerpt:
      "Furniture is bought by imagining it at home. What to record in a single Madrid session to leave with a brand video, in-use product clips and an ad that sells.",
    seoTitle: "Video Content for Home Decor and Furniture Brands in Madrid",
    metaDescription:
      "Video content for home decor and furniture brands in Madrid: which pieces to record in a 3-hour session and how to prepare ads that sell.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a home decor, furniture or home textile brand and want to record content in Madrid, a 3-hour session with three pieces works best: a 1 to 2 minute brand video, 10 to 12 vertical clips of 15 to 30 seconds showing products in use, and a 20 to 30 second ad with two different openings.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team doesn't just film pretty sofas: we direct the session with ads and sales in mind. We know which shot makes someone picture the piece in their living room and which line gets them to click the product page, organically and in Meta Ads.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-decoracion-muebles-hogar-madrid/hero.webp",
        alt: "Living room with a grey and white sofa and minimalist decor",
        width: 1920,
        height: 1080,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well for home decor",
      },
      {
        type: "paragraph",
        text: "A catalogue photo shows the product, not what it is like to live with it. Video shows scale, texture, light and real use: how an extendable table opens, how a curtain falls, how much space a shelf takes. That reduces doubts and returns, which are expensive in furniture.",
      },
      {
        type: "paragraph",
        text: "Short in-use product video is also the most reusable format: the same clip works for Reels, TikTok, the product page and a catalogue ad. One 3-hour session covers several weeks of publishing.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Record the brand video first",
      },
      {
        type: "paragraph",
        text: "It goes first, while your voice is fresh. Structure: who you are, how what you sell is made or selected, what sets you apart and where to buy. With a teleprompter, 90 seconds take 3 or 4 takes.",
      },
      {
        type: "heading",
        level: 3,
        text: "Products in use, not on a white background",
      },
      {
        type: "paragraph",
        text: "With a Sony A7 and the natural light of our penthouse, we build small scenes: a set table, a reading corner, a made bed. One clip every 10 minutes is a realistic pace. You bring products, textiles and props; we bring cameras, lighting and direction. If the piece is large, tell us beforehand so we can plan access.",
      },
      {
        type: "heading",
        level: 3,
        text: "Reserve a block for the ad",
      },
      {
        type: "paragraph",
        text: "If you plan to invest in ads, record a 20 to 30 second piece with two openings: a direct question and a before-and-after shot. It adds about 15 minutes. To split budget between them you need to see which one holds attention better.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-decoracion-muebles-hogar-madrid/mid.webp",
        alt: "Green plant in a white pot on a shelf",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording home decor content",
      },
      {
        type: "list",
        items: [
          "Filming the product in isolation, with no scale or context of use.",
          "Scenes so full of props that the product gets lost.",
          "Not showing dimensions, materials or price in the clip or caption.",
          "Publishing all clips on the same day instead of spreading them over weeks.",
          "Leaving the ad without a second opening to compare which works better.",
          "Recording only horizontally when most viewing is vertical.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you sell online or in a shop and want video to carry part of the sale. If you are not yet clear on who you are addressing, decide that first and record with that customer in mind.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a home decor or furniture brand?",
        answer: "Between 2 and 3 hours for a brand video, 10 to 12 in-use product clips and an ad with two openings. If you have several collections, book a 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I bring large furniture to the studio?",
        answer: "Yes, with advance notice. We are on a 7th floor with a lift, so please confirm dimensions first. We provide Sony A7 cameras, microphones, lighting and a teleprompter; you bring the products and props.",
      },
      {
        type: "faq",
        question: "Can the same video be used for Reels and ads?",
        answer: "Yes. We record vertically and cut versions per platform. The ad gets its own structure with a hook in the first 3 seconds and a clear call to action.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer: "It depends on the service. With Solo Grabación you receive raw footage. With Grabación + Edición we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Producción Completa includes scripting and direction.",
      },
      {
        type: "paragraph",
        text: "If you run a home decor, furniture or home brand and want to record in Madrid, write to us at /#contacto with your product and what you want to sell, and A0Studios will propose the session.",
      },
    ],
  },
  "grabar-contenido-empresas-industriales-b2b-madrid": {
    title: "Recording Video Content for Industrial and B2B Companies in Madrid: How to Prepare the Session",
    description:
      "How to record content for an industrial or B2B company in a Madrid studio: which pieces to shoot, how to explain product and process and how to prepare lead generation ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["industrial companies", "B2B", "Madrid studio", "company video", "LinkedIn", "ads"],
    keyword: "b2b video content madrid",
    excerpt:
      "In B2B, trust is sold before product. What to record in a single Madrid session to leave with a company video, product clips and an ad that wins sales meetings.",
    seoTitle: "Video Content for Industrial and B2B Companies in Madrid",
    metaDescription:
      "Video content for industrial and B2B companies in Madrid: which pieces to record in a 3-hour session and how to prepare ads that win meetings.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        "type": "paragraph",
        "text": "If your company is industrial or B2B and you want to record content in Madrid, what works best is a 3-hour session with three pieces: a 2 to 3 minute company video, 8 to 10 clips of 30 to 60 seconds explaining a product or process, and one ad to win sales meetings. One morning gives your sales team, LinkedIn and website material for months."
      },
      {
        "type": "paragraph",
        "text": "At A0Studios, on the 7th floor at Ronda de Atocha 16, we work with teams that have long sales cycles and several people involved in each decision. We direct the session with an ads and sales mindset: the video is not decoration, it is the piece your salesperson sends before a meeting so the client arrives already convinced. Our team applies that approach to organic content, Meta Ads and LinkedIn Ads alike."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-empresas-industriales-b2b-madrid/hero.webp",
        "alt": "Workers walking through an industrial warehouse aisle",
        "width": 1920,
        "height": 1280,
        "priority": true
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Why video works for industrial and B2B companies"
      },
      {
        "type": "paragraph",
        "text": "A datasheet explains what a product does, but it does not show how your team works or why a client can trust your lead times. In B2B you sell trust, and a two-minute video with the face of the person who will answer the client shortens many early conversations."
      },
      {
        "type": "paragraph",
        "text": "Most competitors in the sector also have identical websites and drone shots of the factory with stock music. If you record a person explaining a real client problem, you already stand out. You do not need to be spectacular, you need to be specific."
      },
      {
        "type": "paragraph",
        "text": "One practical point: the studio does not replace the plant. What we record at A0Studios are explanations, interviews and product demos with clean sound and controlled lighting. If you need footage of the factory, it is shot separately on your premises and edited in afterwards."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "How to organise the recording session"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Start with the company video"
      },
      {
        "type": "paragraph",
        "text": "It goes first, while energy is high. Structure: which problem you solve, for what kind of company, how you work and how to get in touch. Use a teleprompter so you do not lose the thread, but leave pauses. If the spokesperson has never recorded before, 5 or 6 takes are normal and the last one is usually the best. More on this in /en/blog/startup-saas-video-content-madrid."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Record product or process clips with a single idea"
      },
      {
        "type": "paragraph",
        "text": "Record 8 to 10 clips, each answering a question your sales team really gets: delivery times, certifications, minimum order sizes, differences between two ranges. With a Sony A7 shooting vertically and a lavalier microphone, one clip every 6 minutes is a realistic pace if you bring the products or samples with you."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Reserve a block for a lead generation ad"
      },
      {
        "type": "paragraph",
        "text": "If you plan to invest in LinkedIn or Meta Ads, record a 30 to 45 second piece with two openings: a question about the client's problem and a concrete result. It adds about 15 minutes. With two openings you can see which holds attention better before splitting the budget. To plan the hours, see /en/blog/how-long-recording-session-lasts."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-empresas-industriales-b2b-madrid/mid.webp",
        "alt": "Man standing presenting to a team seated around a table with laptops",
        "width": 1920,
        "height": 1280
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Common mistakes when recording industrial and B2B content"
      },
      {
        "type": "list",
        "items": [
          "Talking about the company instead of the client's problem, in a catalogue tone.",
          "Using acronyms and technical jargon without explaining them to the person who approves the purchase.",
          "Having the CEO read a long text instead of recording the person who knows the product.",
          "Recording one 8-minute video instead of short pieces the sales team can send.",
          "Promising savings or lead times you cannot later back up with a document.",
          "Ignoring subtitles when most people watch LinkedIn without sound."
        ]
      },
      {
        "type": "paragraph",
        "text": "It makes sense if your sales cycle runs through meetings and proposals and you want video to work before the first call. If you are not yet clear on which type of client you address, define that profile first and then record."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Frequently asked questions"
      },
      {
        "type": "faq",
        "question": "How long is a session for an industrial or B2B company?",
        "answer": "Between 2 and 3 hours for a company video, 8 to 10 clips and an ad with two openings. If there are several spokespeople or product lines, book a 4-hour block."
      },
      {
        "type": "faq",
        "question": "Can I bring machinery or products to the studio?",
        "answer": "Yes, as long as they fit in the lift and you tell us beforehand. We are on a 7th floor. For very large pieces, it is better to record the demo on your premises and the explanation in the studio."
      },
      {
        "type": "faq",
        "question": "Can the same video work for LinkedIn and ads?",
        "answer": "Yes. We record vertically and cut versions per platform. The ad gets its own structure with a hook in the first 3 seconds and a clear call to action."
      },
      {
        "type": "faq",
        "question": "Do you deliver edited videos?",
        "answer": "It depends on the service. With Solo Grabación you receive raw footage. With Grabación + Edición we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Producción Completa includes scripting and direction."
      },
      {
        "type": "paragraph",
        "text": "If you run an industrial or B2B company and want to record in Madrid, write to us at /#contacto with your product and who you sell to, and A0Studios will propose the session."
      }
    ],
  },
  "grabar-contenido-youtubers-streamers-madrid": {
    title: "Recording Content for YouTubers, Streamers and Creators in Madrid: How to Prepare the Session",
    description:
      "How to record content for YouTubers, streamers and creators in a Madrid studio: which pieces to shoot in one session, how to pull vertical clips and prepare ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["YouTubers", "streamers", "content creators", "Madrid studio", "vertical clips", "ads"],
    keyword: "creator studio madrid",
    excerpt:
      "A 3-hour session in Madrid covers one long video, a dozen vertical clips and an ad piece. How to organise it if your channel is your living.",
    seoTitle: "Studio for YouTubers and Creators in Madrid",
    metaDescription:
      "Recording studio for YouTubers, streamers and creators in Madrid: which pieces to shoot in 3 hours, how to pull vertical clips and prepare ads.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        "type": "paragraph",
        "text": "If you are a YouTuber, streamer or creator who wants to record in a Madrid studio, what pays off most is a 3-hour session with three blocks: one long video of 8 to 12 minutes, 10 to 12 vertical clips for Shorts, Reels and TikTok, and one 30 to 45 second piece you can use as an ad. One morning leaves you with two or three weeks of publishing material without recording at home."
      },
      {
        "type": "paragraph",
        "text": "At A0Studios, at Ronda de Atocha 16, 7th floor, we don't just rent you a nice wall. Our team directs the session with an advertising and sales mindset: which hook holds the first 3 seconds, which clip shows your product or channel and which piece deserves a budget on Meta Ads or TikTok Ads."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-youtubers-streamers-madrid/hero.webp",
        "alt": "Studio microphone with headphones on a content creator's desk",
        "width": 1920,
        "height": 1280,
        "priority": true
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Why record in a studio if you already have a home setup"
      },
      {
        "type": "paragraph",
        "text": "A home setup works until the video has to carry a brand or a campaign. The usual problems are room echo, light that changes through the day and a background that looks like thousands of other channels. In the studio you control sound and light, and it shows in retention."
      },
      {
        "type": "paragraph",
        "text": "Recording away from home also changes the rhythm: you arrive with a script, you have three hours and you leave with everything done. No washing machine in the background, no neighbours. And if you work with brands, delivering studio-quality video lets you raise your rates."
      },
      {
        "type": "paragraph",
        "text": "One caveat: if your content is live with chat, the studio is for the edited pieces, intros and channel videos, not for replacing your daily live stream."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "How to organise the recording session"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Record the long video first"
      },
      {
        "type": "paragraph",
        "text": "It goes first, with the morning energy. Arrive with a bullet-point script, not a read-out text, and with the title and thumbnail already in mind. With a Sony A7 and a lavalier mic, a 10 minute video usually needs 60 to 90 minutes including retakes. To split the hours well, see /en/blog/how-long-recording-session-lasts."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Pull vertical clips with a single idea each"
      },
      {
        "type": "paragraph",
        "text": "10 to 12 clips of 30 to 45 seconds, shot vertically with the hook in the first sentence. One clip every 6 minutes is a realistic pace. Each answers one question: a tip, a mistake, an opinion. We edit them afterwards with subtitles in DaVinci Resolve or CapCut."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Set aside 20 minutes for an ad piece"
      },
      {
        "type": "paragraph",
        "text": "If you are promoting a course, a product or your membership, record a 30 to 45 second piece with two different openings. With two hooks you can test which one retains better before spreading budget. It is the part almost nobody plans and the one that pays the session back the most."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-youtubers-streamers-madrid/mid.webp",
        "alt": "Content creator editing video in DaVinci Resolve on a laptop",
        "width": 1920,
        "height": 1280
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Common mistakes when recording creator content"
      },
      {
        "type": "list",
        "items": [
          "Arriving without a script and spending half the session deciding what to talk about.",
          "Recording only horizontally and losing the whole Shorts, Reels and TikTok route.",
          "Opening the video with a 20 second intro before saying what it is about.",
          "Changing clothes and hairstyle between pieces that will be published the same day.",
          "Ignoring sound: a good microphone matters more than an expensive camera.",
          "Not recording any piece meant for ads and depending only on the algorithm."
        ]
      },
      {
        "type": "paragraph",
        "text": "It makes sense if you already publish regularly and want to level up or monetise with brands. If you are still testing what to talk about, start with a short session and define your topic first."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Frequently asked questions"
      },
      {
        "type": "faq",
        "question": "How long is a session for a YouTuber or streamer?",
        "answer": "Between 2 and 3 hours for one long video, 10 to 12 clips and an ad piece. If you record several channel videos, book a 4-hour block."
      },
      {
        "type": "faq",
        "question": "Can I bring my own gear?",
        "answer": "Yes. You can bring your camera, microphone or editing laptop. Tell us beforehand so we can set up light and sound around it."
      },
      {
        "type": "faq",
        "question": "Can you record vertical and horizontal at the same time?",
        "answer": "Yes. With two cameras we record the long video horizontally and the clips vertically, and reframe in editing so each format looks clean."
      },
      {
        "type": "faq",
        "question": "Do you deliver edited videos?",
        "answer": "It depends on the service. With Solo Grabación you receive raw footage. With Grabación + Edición we edit in DaVinci Resolve and CapCut with subtitles. Producción Completa includes scripting and direction."
      },
      {
        "type": "paragraph",
        "text": "If you are a creator and want to record in Madrid, write to us at /#contacto with your channel and what you want to achieve, and A0Studios will propose the session."
      }
    ],
  },
  "grabar-contenido-escuelas-idiomas-profesores-madrid": {
    title: "Recording Content for Language Schools and Teachers in Madrid: How to Prepare the Session",
    description:
      "How to record content as a language school or teacher in a Madrid studio: which pieces to shoot, how to film mini lessons and how to prepare an enrolment ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["language schools", "teachers", "Madrid studio", "organic content", "ads", "personal brand"],
    keyword: "language school video madrid",
    excerpt:
      "Students want to hear you before they enrol. What to record in a single Madrid session: an introduction, vertical mini lessons and an enrolment ad.",
    seoTitle: "Video Content for Language Schools in Madrid",
    metaDescription:
      "Video content for language schools and teachers in Madrid: which pieces to record in a 3-hour session, mini lessons and an enrolment ad.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        "type": "paragraph",
        "text": "If you run a language school or teach languages and want to record content in Madrid, what works best is a 3-hour session with three pieces: a 60 to 90 second introduction video, 10 to 12 vertical clips of 30 to 45 seconds with a mini lesson, and an ad to bring in enrolments. One morning gives you a month of social content and a piece ready to test on Meta Ads."
      },
      {
        "type": "paragraph",
        "text": "At A0Studios, at Ronda de Atocha 16, 7th floor, we don't just lend you a lit room. Our team directs the session with an advertising and sales mindset: which hook opens the clip, which phrase you teach in 30 seconds and which call to action leads to a trial lesson. Language content is full of loose vocabulary and short on pieces that make someone book."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-escuelas-idiomas-profesores-madrid/hero.webp",
        "alt": "Bright classroom with a whiteboard where a teacher gives a lesson",
        "width": 1920,
        "height": 1280,
        "priority": true
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Why video works for language schools and private teachers"
      },
      {
        "type": "paragraph",
        "text": "Anyone looking for a teacher or an academy wants to check two things before writing: that they understand you when you speak and that the class won't be boring. A text on your website can't show that. A 60 second video with your accent, your pace and a real example answers both doubts."
      },
      {
        "type": "paragraph",
        "text": "A 30 second mini lesson is also the ideal social format: it teaches something useful, shows your method and ends with a natural invitation. One phrase or a typical mistake explained well beats a list of 20 words."
      },
      {
        "type": "paragraph",
        "text": "If you teach children, students are not filmed without written consent from their guardians. In the studio you record alone against a clean backdrop, and the real classroom stays off camera."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "How to organise the recording session"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Start with the introduction video"
      },
      {
        "type": "paragraph",
        "text": "It goes first, while you have the most energy. Structure: who you teach, which method you use, what the first lesson looks like and how to book. Use a teleprompter so you don't lose the thread, but read with pauses. If it is your first time on camera, 5 or 6 takes are normal."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Record mini lessons with a single idea"
      },
      {
        "type": "paragraph",
        "text": "Between 10 and 12 clips of 30 to 45 seconds, each with one mistake or expression: the difference between two easily confused words, a phrase for a meeting or a tricky pronunciation. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is ready. If you teach in two languages, record one batch of each."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Reserve a block for the enrolment ad"
      },
      {
        "type": "paragraph",
        "text": "Record a 30 to 45 second piece with two different openings: a question about the student's level and a direct statement about your method. It adds 10 minutes and lets you test on Meta Ads which hook brings more trial lesson requests. To split the hours well, see /en/blog/how-long-recording-session-lasts."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-escuelas-idiomas-profesores-madrid/mid.webp",
        "alt": "Person with headphones in front of a laptop recording a video lesson",
        "width": 1920,
        "height": 1280
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Common mistakes when recording language content"
      },
      {
        "type": "list",
        "items": [
          "Recording only vocabulary lists with no context, which don't show how you teach.",
          "Speaking too fast or in a lecture tone instead of a conversational one.",
          "Promising fluency within a fixed time, which you can't guarantee and which clashes with ad policies.",
          "Opening the video with a long introduction before teaching anything useful.",
          "Recording one long video instead of short pieces that can be published over weeks.",
          "Recording no ad at all and relying only on organic reach."
        ]
      },
      {
        "type": "paragraph",
        "text": "It makes sense if your schedule depends on people finding you and trusting your method before the first lesson. If you are not yet sure which level or student profile you want to attract, define that first and then record."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Frequently asked questions"
      },
      {
        "type": "faq",
        "question": "How long is a session for a teacher or a language school?",
        "answer": "Between 2 and 3 hours for an introduction video, 10 to 12 vertical mini lessons and an ad with two openings. If you also want a recorded course, book a separate 4-hour block."
      },
      {
        "type": "faq",
        "question": "Can I record with my students?",
        "answer": "We don't recommend it. With minors you need written consent from guardians, and even then it is cleaner to record in the studio only with you and use examples without students."
      },
      {
        "type": "faq",
        "question": "Do I need to bring my own equipment?",
        "answer": "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You just bring the script, your outfit and the ideas for the mini lessons."
      },
      {
        "type": "faq",
        "question": "Do you deliver edited videos?",
        "answer": "It depends on the service. With Solo Grabación you receive raw footage. With Grabación + Edición we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Producción Completa also covers the script and strategy."
      },
      {
        "type": "paragraph",
        "text": "If you teach languages or run a school and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan."
      }
    ],
  },
  "grabar-contenido-servicios-a-domicilio-oficios-madrid": {
    title: "Recording Content for Home Service and Trades Businesses in Madrid",
    description:
      "How to record content as a plumber, electrician or home service company in a Madrid studio: which pieces to shoot, how to show your work and how to prepare local ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["home services", "trades", "Madrid studio", "organic content", "ads", "local lead generation"],
    keyword: "trades business video madrid",
    excerpt:
      "Someone with a burst pipe wants a trustworthy pro who answers fast. What to record in a single Madrid session: an introduction, tip clips and a local lead ad.",
    seoTitle: "Video Content for Trades Businesses in Madrid",
    metaDescription:
      "Video content for home service and trades businesses in Madrid: which pieces to record in a 3-hour session and how to prepare local lead ads.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a plumbing, electrical, locksmith, HVAC or any home service business in Madrid, what works best is a 3-hour session with three pieces: a 60 to 90 second introduction video, 10 to 12 tip clips of 30 to 45 seconds and an ad to bring in calls from your area. One morning gives you a month of social content and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we don't just lend you a lit room. Our team directs the session with an advertising and sales mindset: which hook opens the clip, which tip you give in 30 seconds and which call to action gets people to contact you. A customer with a breakdown doesn't compare résumés, they compare who feels trustworthy in ten seconds.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-servicios-a-domicilio-oficios-madrid/hero.webp",
        alt: "Chrome socket wrench heads arranged on a metal rail, tools of the trades",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works for home service businesses",
      },
      {
        type: "paragraph",
        text: "In a trade, you step into someone's home. Before calling, the customer wants to know who you are, how you speak and whether you seem reliable. A one-minute video where you introduce yourself, explain which areas you cover and what a first visit looks like answers that better than any text.",
      },
      {
        type: "paragraph",
        text: "The sector also competes almost always on price and on who shows up first. A profile with your own videos, giving concrete tips such as what to do when the circuit breaker trips or how to spot a leak, sets you apart without spending more on ads.",
      },
      {
        type: "paragraph",
        text: "One caveat: the studio doesn't replace your real jobs. Here you record the on-camera part with good image and sound. The work in the customer's home is filmed separately, with their permission, or covered with footage of tools and materials.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the introduction video",
      },
      {
        type: "paragraph",
        text: "It goes first, with your morning energy. Structure: who you are, which services you offer, which parts of Madrid you cover, how fast you respond and how to get in touch. Use the teleprompter so you don't lose the thread, but read slowly. If you've never filmed, 5 or 6 takes are normal and the last one is usually the keeper.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record tip clips with a single idea",
      },
      {
        type: "paragraph",
        text: "Between 10 and 12 clips, each answering a question customers really ask: how much it costs to replace a socket, when to service a boiler, what to do before the technician arrives. With a Sony A7 shooting vertical and a lavalier microphone, one clip every 6 minutes is a realistic pace. If you can't give a fixed price, give a range and explain what it depends on.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside 20 minutes for a local ad",
      },
      {
        type: "paragraph",
        text: "To bring in calls, record a 30 to 45 second piece with two different openings: a question about the most common breakdown and a statement about your response time. With two hooks you can test on Meta Ads, targeting your area, which one holds attention better. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-servicios-a-domicilio-oficios-madrid/mid.webp",
        alt: "Person recording a video with a mobile phone",
        width: 1920,
        height: 1280,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording trades content",
      },
      {
        type: "list",
        items: [
          "Filming in the workshop or the van with background noise and poor light.",
          "Talking only about how good you are instead of solving a specific customer question.",
          "Quoting exact prices you can't keep, instead of ranges with conditions.",
          "Showing a customer's address or details on screen without their permission.",
          "Recording one long video instead of short pieces you can publish over weeks.",
          "Not saying which areas you cover, the first thing someone searching nearby wants to know.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you depend on being found and called before the competition. If you're not yet sure which services you want to sell more of, define that first and then record.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a trades business?",
        answer:
          "Between 2 and 3 hours for an introduction video, 10 to 12 tip clips and an ad with two openings. If you also want to film several services separately, book a 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I record my real work in the studio?",
        answer:
          "The studio is for the on-camera part. For real jobs we recommend filming separately, with the customer's permission, and combining it in editing with the studio pieces.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You just bring the script, your uniform or work clothes and the ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you receive raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a trades or home service business and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-autoescuelas-formacion-vial-madrid": {
    title: "Recording Content for Driving Schools in Madrid",
    description: "How to record content for a driving school in a Madrid studio: which pieces to shoot, how to explain the licence clearly and how to prepare a local ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["driving schools", "road training", "Madrid studio", "organic content", "local ads", "driving licence"],
    keyword: "driving school video madrid",
    excerpt: "Someone choosing a driving school compares price, attitude and pass rate. What to record in one Madrid session: an introduction, exam-tip clips and a local ad.",
    seoTitle: "Video Content for Driving Schools in Madrid",
    metaDescription: "Video content for driving schools in Madrid: which pieces to record in a 3-hour session, how to explain the licence and prepare a local ad.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        "type": "paragraph",
        "text": "If you run a driving school in Madrid, what works best is a 3-hour session with three pieces: a 60 to 90 second introduction video, 10 to 12 exam-tip clips of 30 to 45 seconds and a local ad to bring in new students from your area. One morning gives you a month of social content and a piece ready to test on Meta Ads."
      },
      {
        "type": "paragraph",
        "text": "At A0Studios, at Ronda de Atocha 16, 7th floor, we don't just lend you a lit room. Our team directs the session with an advertising and sales mindset: which hook opens the clip, which tip you give in 30 seconds and which call to action gets people to contact you. Whoever searches for a driving school weighs attitude and trust almost as much as price."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-autoescuelas-formacion-vial-madrid/hero.webp",
        "alt": "Driving instructor explaining something to a student next to a traffic cone",
        "width": 1920,
        "height": 1280,
        "priority": true
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Why video works for a driving school"
      },
      {
        "type": "paragraph",
        "text": "Students spend many hours with you in a car. Before enrolling they want to know how you speak, how you explain and whether you'll be patient. A one-minute video where you introduce yourself and describe the first lesson answers that better than any text."
      },
      {
        "type": "paragraph",
        "text": "The sector competes mostly on price and friendliness. If you publish clips with concrete answers, such as which mistakes fail the practical test most or how many lessons people usually need, you stand out without cutting rates and people find you before they compare."
      },
      {
        "type": "paragraph",
        "text": "One caveat: the studio doesn't replace real lessons. Here you record the on-camera part with good image and sound. Footage of the car and practice sessions is filmed separately, with each student's permission."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "How to organise the recording session"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Start with the introduction video"
      },
      {
        "type": "paragraph",
        "text": "It goes first, with your morning energy. Structure: who you are, which licences you prepare students for, which areas of Madrid you cover, what the first lesson looks like and how to enrol. Use the teleprompter so you don't lose the thread, but read slowly. If you've never filmed, 5 or 6 takes are normal and the last one is usually the keeper."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Record tip clips with a single idea"
      },
      {
        "type": "paragraph",
        "text": "Between 10 and 12 clips, each answering a real question: how to handle a roundabout, what examiners check in a parking manoeuvre, when to sit the theory test. With a Sony A7 shooting vertical and a lavalier microphone, one clip every 6 minutes is a realistic pace. If you can't give a fixed price, give a range and explain what it depends on."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Set aside 20 minutes for a local ad"
      },
      {
        "type": "paragraph",
        "text": "To bring in enrolments, record a 30 to 45 second piece with two different openings: a question about exam nerves and a statement about your real pass rate, only if you can prove it. That lets you test on Meta Ads, targeting your neighbourhood, which one holds attention better. To split the hours well, read /en/blog/how-long-recording-session-lasts."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-autoescuelas-formacion-vial-madrid/mid.webp",
        "alt": "Cinema camera on a tripod ready to record in a studio",
        "width": 1920,
        "height": 1080
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Common mistakes when recording road training content"
      },
      {
        "type": "list",
        "items": [
          "Filming inside the car with traffic noise and poor light instead of on camera in a studio.",
          "Talking only about how good the school is instead of answering a specific student question.",
          "Promising a first-time pass, which you can't guarantee and which breeds distrust.",
          "Showing recognisable students or licence plates without their permission.",
          "Recording one long video instead of short pieces you can publish over weeks.",
          "Not saying which areas you cover, the first thing someone searching nearby looks for."
        ]
      },
      {
        "type": "paragraph",
        "text": "It makes sense if you depend on being found before the competition in your neighbourhood. If you haven't decided which licences you want to sell more of, define that first and then record."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Frequently asked questions"
      },
      {
        "type": "faq",
        "question": "How long is a session for a driving school?",
        "answer": "Between 2 and 3 hours for an introduction video, 10 to 12 tip clips and an ad with two openings. If you also want to film theory classes, book a separate 4-hour block."
      },
      {
        "type": "faq",
        "question": "Can I record inside the car in the studio?",
        "answer": "The studio is for the on-camera part. For the car interior we recommend filming separately, with the student's permission, and combining it in editing with the studio pieces."
      },
      {
        "type": "faq",
        "question": "Do I need to bring my own equipment?",
        "answer": "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You just bring the script, your clothes and the ideas for the clips."
      },
      {
        "type": "faq",
        "question": "Do you deliver edited videos?",
        "answer": "It depends on the service. With Recording Only you receive raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy."
      },
      {
        "type": "paragraph",
        "text": "If you run a driving school and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan."
      }
    ],
  },
  "grabar-contenido-administradores-fincas-madrid": {
    title: "Recording Content for Property Managers in Madrid",
    description: "How to record content for a property manager in a Madrid studio: which pieces to shoot, how to answer community questions and how to prepare a local ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["property managers", "homeowner communities", "Madrid studio", "organic content", "local ads", "community management"],
    keyword: "property manager video madrid",
    excerpt: "Someone choosing a property manager compares fees, attitude and response speed. What to record in one Madrid session: an introduction, community Q&A clips and a local ad.",
    seoTitle: "Video Content for Property Managers in Madrid",
    metaDescription: "Video content for property managers in Madrid: which pieces to record in a 3-hour session, how to answer owner questions and prepare a local ad.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        "type": "paragraph",
        "text": "If you are a property manager in Madrid, what works best is a 3-hour session with three pieces: a 60 to 90 second introduction video, 10 to 12 clips of 30 to 45 seconds answering common homeowner-association questions and a local ad to win new communities in your area. One morning gives you a month of content and a piece ready to test on Meta Ads."
      },
      {
        "type": "paragraph",
        "text": "At A0Studios, at Ronda de Atocha 16, 7th floor, we don't just lend you a lit room. Our team directs the session with an advertising and sales mindset: which hook opens the clip, which question you answer in 30 seconds and which call to action makes a community president contact you. Whoever searches for a property manager wants to feel that someone will pick up the phone."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-administradores-fincas-madrid/hero.webp",
        "alt": "Row of apartment buildings with red tiled roofs",
        "width": 1920,
        "height": 1280,
        "priority": true
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Why video works for a property manager in Madrid"
      },
      {
        "type": "paragraph",
        "text": "Changing manager is a decision taken at the owners' meeting, with several neighbours giving an opinion. Before proposing a change, the president usually checks the website and social profiles of two or three firms. A one-minute video explaining how you work conveys attitude and organisation better than a list of services."
      },
      {
        "type": "paragraph",
        "text": "The sector competes on fees and on trust. If you publish clips that explain real issues, such as what to do about unpaid fees, how to call an owners' meeting or when a reserve fund is needed, you stand out without lowering prices and people find you before comparing quotes."
      },
      {
        "type": "paragraph",
        "text": "One nuance: don't record legal tips as if they were personalised advice. Explain the general criterion and make clear that every community has its own bylaws and situation."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "How to organise the recording session"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Start with the introduction video"
      },
      {
        "type": "paragraph",
        "text": "It goes first, with your morning energy. Structure: who you are, how many communities you manage and in which areas of Madrid, how you handle incidents and how to ask for a quote. Use a teleprompter so you don't lose the thread, reading slowly. If you have never recorded before, 5 or 6 takes are normal and the last one is usually the good one."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Record question clips with a single idea"
      },
      {
        "type": "paragraph",
        "text": "Between 10 and 12 clips, each on a real question from presidents and neighbours: how a special levy is approved, what happens without quorum, what community insurance includes. With a Sony A7 in vertical and a lavalier microphone, one clip every 6 minutes is a realistic pace. If you can't give a fixed figure, give a range and explain what it depends on."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Reserve 20 minutes for a local ad"
      },
      {
        "type": "paragraph",
        "text": "To win communities, record a 30 to 45 second piece with two different openings: a question about complaints nobody handles and a statement about your response time, only if you can prove it. That lets you test on Meta Ads, targeting your area, which one holds attention better. To split the hours well, read /en/blog/how-long-recording-session-lasts."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-administradores-fincas-madrid/mid.webp",
        "alt": "Work meeting with people seated around a table with documents",
        "width": 1920,
        "height": 1280
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Common mistakes when recording property management content"
      },
      {
        "type": "list",
        "items": [
          "Recording a generic company video instead of answering a specific question from the community.",
          "Giving closed legal advice without clarifying that every community has its own bylaws.",
          "Showing neighbours, building entrances or real documents without their permission.",
          "Talking about technology and the online portal without explaining what changes for the owner.",
          "Recording one long video instead of short pieces you can publish for weeks.",
          "Not saying which areas of Madrid you cover, the first thing people searching nearby look for."
        ]
      },
      {
        "type": "paragraph",
        "text": "It makes sense if you depend on recommendations and on being compared at an owners' meeting. If you haven't decided what kind of communities you want to win, define that first and record afterwards."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Frequently asked questions"
      },
      {
        "type": "faq",
        "question": "How long is a session for a property manager?",
        "answer": "Between 2 and 3 hours for an introduction video, 10 to 12 question clips and an ad with two openings. If you also want a series of videos for owners, book a separate 4-hour block."
      },
      {
        "type": "faq",
        "question": "Can I record in a real community?",
        "answer": "The studio works for the on-camera part. For building entrances or common areas we recommend filming separately, with the community's permission, and combining it in editing with the studio pieces."
      },
      {
        "type": "faq",
        "question": "Do I need to bring my own equipment?",
        "answer": "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You just bring the script, your clothes and the ideas for the clips."
      },
      {
        "type": "faq",
        "question": "Do you deliver edited videos?",
        "answer": "It depends on the service. With Recording Only you receive raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy."
      },
      {
        "type": "paragraph",
        "text": "If you are a property manager and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan."
      }
    ],
  },
  "grabar-contenido-empresas-ciberseguridad-it-madrid": {
    title: "Recording Content for Cybersecurity and IT Companies in Madrid",
    description: "How to record content for a cybersecurity or IT services company in a Madrid studio: which pieces to shoot, how to explain risks without jargon and how to prepare an ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["cybersecurity", "IT companies", "Madrid studio", "B2B content", "LinkedIn", "ads"],
    keyword: "cybersecurity company video madrid",
    excerpt: "Whoever hires IT security is buying peace of mind, and it is conveyed by talking. What to record in one Madrid session: an introduction, real-risk clips and an ad to win meetings.",
    seoTitle: "Video Content for Cybersecurity and IT Companies in Madrid",
    metaDescription: "Video content for cybersecurity and IT companies in Madrid: which pieces to record in a 3-hour session, how to explain risks without jargon and prepare an ad.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        "type": "paragraph",
        "text": "If you run a cybersecurity or IT services company in Madrid and want to record content, what works best is a 3-hour session with three pieces: a 2 minute introduction video, 8 to 10 clips of 30 to 60 seconds explaining real risks without jargon and an ad to book meetings with decision-makers. One morning gives you a month of LinkedIn content and a piece ready to test on Meta Ads."
      },
      {
        "type": "paragraph",
        "text": "At A0Studios, at Ronda de Atocha 16, 7th floor, we work with B2B companies whose service is hard to see: nobody sees an audit or a firewall. Our team directs the session with an advertising and sales mindset: which hook opens the clip, which concrete risk you explain in 40 seconds and which call to action makes a manager ask you for a meeting. We don't just sell the space, we sell judgement."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-empresas-ciberseguridad-it-madrid/hero.webp",
        "alt": "Open laptop with code on screen, a security-focused work environment",
        "width": 1920,
        "height": 1280,
        "priority": true
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Why video works for cybersecurity and IT services"
      },
      {
        "type": "paragraph",
        "text": "Whoever hires a security provider is buying peace of mind, and peace of mind is conveyed by talking. An SME manager who has heard of ransomware won't read a technical PDF, but will watch one minute in which someone explains what would happen if tomorrow they couldn't open their files."
      },
      {
        "type": "paragraph",
        "text": "The sector also competes with a very similar message: everyone promises protection. If you record answering a specific question, such as what to do in the first 2 hours after an attack or why a backup isn't enough, you stand out without needing to scare anyone."
      },
      {
        "type": "paragraph",
        "text": "One important limit: client data, real IP addresses and screenshots of production systems are never shown. In the studio you speak to camera, and to explain concepts we use graphics and example screens."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "How to organise the recording session"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Start with the introduction video"
      },
      {
        "type": "paragraph",
        "text": "It goes first, when your energy is highest. Structure: which kind of company you protect, which problem you solve, what your first meeting is like and how to get in touch. Use a teleprompter so you don't lose the thread, and read slowly. If it is your first time on camera, 5 or 6 takes are normal and the last one is usually the best."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Record risk clips with a single idea"
      },
      {
        "type": "paragraph",
        "text": "Between 8 and 10 clips, each with one real threat and one concrete action: the fake supplier email, the reused password, the employee who leaves with access. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace with a locked script. If you can't give an exact figure, give a range and explain what it depends on."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Set aside a block for an ad aimed at decision-makers"
      },
      {
        "type": "paragraph",
        "text": "Record a 30 to 45 second piece with two different openings: an uncomfortable question and a calm statement. It adds 10 minutes. For a high-ticket B2B service, the goal of the ad isn't to sell, it is to get a meeting. To split the hours well, see /en/blog/how-long-recording-session-lasts."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-empresas-ciberseguridad-it-madrid/mid.webp",
        "alt": "Professional cinema camera on a recording set",
        "width": 1920,
        "height": 1080
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Common mistakes when recording cybersecurity and IT content"
      },
      {
        "type": "list",
        "items": [
          "Filling the video with acronyms and technical terms the manager doesn't understand.",
          "Basing the whole message on fear, with alarmist headlines that cost you credibility.",
          "Showing screens with real client data or your own infrastructure.",
          "Talking about products and tools instead of the problem the client is suffering.",
          "Recording a single long video instead of short pieces you can publish for weeks.",
          "Not saying which type of company you serve or in which area, the first thing people comparing providers look for."
        ]
      },
      {
        "type": "paragraph",
        "text": "It makes sense if your clients arrive through referrals and trust before asking for a quote. If you haven't decided which sector or company size you target, define that profile first and record afterwards."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Frequently asked questions"
      },
      {
        "type": "faq",
        "question": "How long is a session for a cybersecurity or IT company?",
        "answer": "Between 2 and 3 hours for an introduction video, 8 to 10 risk clips and an ad with two openings. If you also want a webinar or a course, it is better to book a separate 4-hour block."
      },
      {
        "type": "faq",
        "question": "Can I show my tools or screens in the video?",
        "answer": "Yes, with example screens or demo environments. We don't recommend showing real client data or production systems, for confidentiality and security."
      },
      {
        "type": "faq",
        "question": "Do I need to bring my own equipment?",
        "answer": "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You just bring the script, your clothes and the ideas for the clips."
      },
      {
        "type": "faq",
        "question": "Do you deliver edited videos?",
        "answer": "It depends on the service. With Recording Only you receive raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy."
      },
      {
        "type": "paragraph",
        "text": "If you run a cybersecurity or IT company and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan."
      }
    ],
  },
  "grabar-contenido-empresas-logistica-transporte-madrid": {
    title: "Recording Content for Logistics and Transport Companies in Madrid",
    description: "How to record content for a logistics or transport company in a Madrid studio: which pieces to shoot, how to explain your service without jargon and how to prepare an ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["logistics", "transport", "Madrid studio", "B2B content", "LinkedIn", "ads"],
    keyword: "logistics company video madrid",
    excerpt: "Whoever hires logistics is buying reliability, and it comes across by speaking. What to record in one Madrid session: an introduction, clips with real answers and an ad to win quote requests.",
    seoTitle: "Video Content for Logistics Companies in Madrid",
    metaDescription: "Video content for logistics and transport companies in Madrid: which pieces to record in a 3-hour session, how to explain your service and prepare an ad.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a logistics or transport company in Madrid and want to record content, what works best is a 3-hour session with three pieces: a 2 minute introduction video, 8 to 10 clips of 30 to 60 seconds explaining how you work and an ad to win quote requests. One morning gives you a month of LinkedIn content and a piece ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we work with companies whose service is hard to see: nobody sees a well-planned route or a warehouse that meets its deadlines. Our team directs the session with an advertising and sales mindset: which hook opens the clip, which concrete client problem you solve in 40 seconds and which call to action makes a purchasing manager ask you for a quote. We don't just sell the space, we sell judgement.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-empresas-logistica-transporte-madrid/hero.webp",
        alt: "Trucks parked in a row, a transport fleet ready to leave",
        width: 1920,
        height: 1279,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works in logistics and transport",
      },
      {
        type: "paragraph",
        text: "Whoever hires a logistics operator or a transport company is buying reliability. And reliability comes across by speaking: how you handle an incident, which deadlines you promise and which you don't, how you communicate a delay. A text on your website says the same as your competitors; a manager explaining it to camera shows they have lived it.",
      },
      {
        type: "paragraph",
        text: "The sector also tends to communicate with photos of trucks and phrases like \"your trusted partner\". If you record answering the real question a client asks before hiring, you stand out without needing a big production.",
      },
      {
        type: "paragraph",
        text: "A practical point: you don't need to record in the warehouse or bring out the fleet. In the studio you talk to camera, and images of the operation are added separately, using your own footage, with no client data or visible licence plates.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the introduction video",
      },
      {
        type: "paragraph",
        text: "It goes first, when energy is highest. Structure: which type of client you serve, which routes or services you cover, what the process looks like from request to delivery and how to ask for a quote. Use a teleprompter so you don't lose the thread, but read with pauses. If it is your first time on camera, 5 or 6 takes are normal and the last one is usually the best.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips that answer a real question",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips, each with a client question: how long an urgent delivery takes, what happens if there is an incident, how a shipping price is calculated, what the difference is between full load and groupage. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. If you can't give an exact figure, give a range and explain what it depends on.",
      },
      {
        type: "heading",
        level: 3,
        text: "Book a block for a lead-generation ad",
      },
      {
        type: "paragraph",
        text: "If you are going to invest in ads to get quote requests, record a 30 to 45 second piece with two different openings: a question about a common problem and a statement with your own figure. It is 10 extra minutes and lets you test which converts better. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-empresas-logistica-transporte-madrid/mid.webp",
        alt: "Courier in a high-visibility vest stepping out of a delivery van",
        width: 1880,
        height: 1255,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording logistics and transport content",
      },
      {
        type: "list",
        items: [
          "Talking only about the fleet and warehouse square metres instead of the problems the client has.",
          "Promising deadlines that cannot be met and later turn into complaints.",
          "Showing licence plates, delivery notes or real client data on screen or in the background.",
          "Using sector jargon (groupage, last mile, cross-docking) without explaining it to the buyer.",
          "Recording a single long corporate video instead of short pieces you can publish for weeks.",
          "Not saying which areas or cargo types you cover, the first thing people comparing providers look for.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your clients compare several providers and decide on trust before asking for a quote. If you haven't yet defined which sector or client size you target, define that profile first and record afterwards.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a logistics or transport company?",
        answer: "Between 2 and 3 hours for an introduction video, 8 to 10 clips and an ad with two openings. If you also want videos of several managers or different service lines, it is better to book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I show my trucks or my warehouse in the video?",
        answer: "Yes, with your own footage that you provide, reviewed so no licence plates or client data are visible. In the studio we record the spoken part against a polished background and combine it in editing with your images.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer: "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You just bring the script, your clothes and the ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer: "It depends on the service. With Recording Only you receive raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a logistics or transport company and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-empresas-limpieza-facility-services-madrid": {
    title: "Recording Content for Cleaning and Facility Services Companies in Madrid: How to Prepare the Session",
    description:
      "How to record content for a cleaning or facility services company in a Madrid studio: which pieces to shoot, how to show your method without client footage and how to prepare an ad.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["cleaning", "facility services", "Madrid studio", "B2B content", "ads", "lead generation"],
    keyword: "cleaning company video content madrid",
    excerpt:
      "Whoever hires cleaning for an office or building compares near-identical quotes and decides on trust. What to record in one Madrid session to get an introduction, method clips and a lead-generation ad.",
    seoTitle: "Video Content for Cleaning Companies in Madrid",
    metaDescription:
      "Video content for cleaning and facility services companies in Madrid: which pieces to record in a 3-hour session and how to prepare an ad.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a cleaning or facility services company and want to record content in Madrid, what works best is a 3-hour session with three pieces: a 90-second introduction video, 8 to 10 vertical clips of 30 to 45 seconds about your method and an ad with two openings to bring in quote requests. One morning gives you a month of social posts and a piece ready to test on Meta Ads or LinkedIn.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, we work with service companies where competitors' quotes look alike. When price is level, the winner is whoever feels reliable: punctual, organised and with a trained team. Our team directs the session with an ads and sales mindset so every piece answers a real client doubt, not just looks good.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-empresas-limpieza-facility-services-madrid/hero.webp",
        alt: "Hands in blue gloves cleaning a desk with a spray bottle and cloth",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video helps sell cleaning services",
      },
      {
        type: "paragraph",
        text: "A cleaning service is bought unseen. The client, whether an office manager, a property administrator or a hotel, fears two things: the team changing every week and nobody answering when something goes wrong. A video where you explain how you organise shifts, which products you use and who handles an incident answers those doubts better than a PDF.",
      },
      {
        type: "paragraph",
        text: "The sector also tends to rely on generic stock photos. If you or your operations lead speak against a polished background, you already stand out. In the studio there is no need to show client premises: you record the spoken part and combine it in editing with your own working footage, always with permission.",
      },
      {
        type: "paragraph",
        text: "If you also want to hire staff, the same session works: a short clip explaining conditions and training attracts better candidates than a text ad.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the introduction video",
      },
      {
        type: "paragraph",
        text: "Four parts: what kind of clients you serve, how the service works from the first visit, what sets you apart (supervision, stable team, response time) and how to ask for a quote. Use a teleprompter and read with pauses. If it is your first time on camera, 4 or 5 takes are normal.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record method clips with a single idea",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips: how a shift is organised, what is checked in an inspection, roughly what it costs to clean a 200 m² office and what drives the price, what to do if something breaks. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace. Give ranges and explain what moves them, not fixed figures.",
      },
      {
        type: "heading",
        level: 3,
        text: "Book a block for the ad",
      },
      {
        type: "paragraph",
        text: "Record a 30 to 45 second piece with two openings: a question about the usual problem (\"How many times have you changed cleaning company this year?\") and a statement with a figure of your own that you can prove. It adds 10 minutes and lets you test which holds attention better, targeting by area. To split the hours well, see /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-empresas-limpieza-facility-services-madrid/mid.webp",
        alt: "Sony FS7 cinema camera system set up on a film set",
        width: 1920,
        height: 1080,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording cleaning and service content",
      },
      {
        type: "list",
        items: [
          "Using only generic stock images instead of showing who answers for the service.",
          "Talking about quality without explaining the method: shifts, supervision and incident control.",
          "Showing client premises without permission or with visible data.",
          "Promising fixed deadlines or prices without knowing the size of the premises.",
          "Recording one long corporate video instead of short reusable pieces.",
          "Forgetting a staff-recruitment clip in the same session.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if you compete for recurring contracts and your clients compare several offers. If you haven't defined which type of client you want to sell to, define that profile first and record afterwards.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a cleaning company?",
        answer:
          "Between 2 and 3 hours for an introduction video, 8 to 10 clips and an ad with two openings. If you also want videos of several managers or service lines, it is better to book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I show my team working in the video?",
        answer:
          "Yes, with your own footage and with permission from the client and the people shown. In the studio we record the spoken part against a polished background and combine it in editing with that footage.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer:
          "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You just bring the script, your clothes and the ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer:
          "It depends on the service. With Recording Only you receive raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a cleaning or facility services company and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-coworkings-oficinas-flexibles-madrid": {
    title: "Recording Video Content for Coworkings and Flexible Offices in Madrid: How to Prepare the Session",
    description:
      "How to record content for a coworking or flexible office in a Madrid studio: which pieces to shoot, how to show prices and community and how to drive visits.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["coworking", "flexible offices", "Madrid studio", "ads", "organic content", "lead generation"],
    keyword: "video content for coworking madrid",
    excerpt:
      "Nobody rents a desk without visiting first. What to record in a single Madrid session to leave with an intro video, lead-generation clips and an ad that fills your visit calendar.",
    seoTitle: "Video Content for Coworkings and Flexible Offices in Madrid",
    metaDescription:
      "Video content for coworkings and flexible offices in Madrid: which pieces to record in a 3-hour session, how to show prices and drive visits.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        type: "paragraph",
        text: "If you run a coworking space or flexible offices in Madrid and want to record content, a 3-hour session with three pieces works best: a 2 to 3 minute intro video, 8 to 10 clips of 30 to 60 seconds and one ad to drive visits to the space. One morning gives you material for weeks of social media and an ad ready to test on Meta Ads.",
      },
      {
        type: "paragraph",
        text: "At A0Studios, at Ronda de Atocha 16, 7th floor, our team works with businesses whose product is chosen by feel: nobody rents a desk without visiting first. We direct the session with an advertising and sales mindset, so the video doesn't just show the space, it makes someone book a visit.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-coworkings-oficinas-flexibles-madrid/hero.webp",
        alt: "A group of people sitting around a wooden table in a coworking space",
        width: 1920,
        height: 1280,
        priority: true,
      },
      {
        type: "heading",
        level: 2,
        text: "Why video works so well for coworkings and flexible offices",
      },
      {
        type: "paragraph",
        text: "Photos of coworking spaces all look alike: desks, plants and a meeting room. What a photo can't show is who works there, what the community is like and what happens on a Tuesday morning. Two minutes of video with the voice of the person who runs the space answers that better than any gallery.",
      },
      {
        type: "paragraph",
        text: "Also, someone looking for an office usually compares 3 to 5 spaces before asking for a visit. If yours is the one that explains prices, terms and who it is for most clearly, you arrive at the visit with an advantage.",
      },
      {
        type: "paragraph",
        text: "One important point: members are never recorded without permission and screens with company information are never shown. What we record in the studio is you speaking to camera, and the real space is shown afterwards with your own footage.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to organise the recording session",
      },
      {
        type: "heading",
        level: 3,
        text: "Start with the intro video",
      },
      {
        type: "paragraph",
        text: "It goes first, when you have the most energy. Structure: who the space is for, what a desk or private office includes, roughly what it costs and how to book a visit. With a teleprompter, reading with pauses. If it's your first time on camera, 4 or 5 takes are normal.",
      },
      {
        type: "heading",
        level: 3,
        text: "Record clips with a single idea",
      },
      {
        type: "paragraph",
        text: "Between 8 and 10 clips: how a flexible desk differs from a fixed one, what the fee includes, the minimum term, what happens if your team grows. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace. Give price ranges and explain what moves them.",
      },
      {
        type: "heading",
        level: 3,
        text: "Set aside a block for the ad",
      },
      {
        type: "paragraph",
        text: "Record a 30 to 45 second piece with two openings: a question (\"how much do you pay for an office you use three days a week?\") and a statement with a number of your own. It's 10 minutes more and lets you see which one holds attention better, targeting by area of Madrid. To split the hours well, read /en/blog/how-long-recording-session-lasts.",
      },
      {
        type: "image",
        src: "/blog/grabar-contenido-coworkings-oficinas-flexibles-madrid/mid.webp",
        alt: "Person sitting in front of a bookshelf during a recording with a cinema camera",
        width: 1920,
        height: 1080,
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when recording coworking content",
      },
      {
        type: "list",
        items: [
          "Showing only the empty space, with nobody explaining who it is for.",
          "Talking about community without giving a concrete example of what happens in it.",
          "Hiding prices, when it's the first thing someone comparing wants to know.",
          "Showing members or screens with company data without permission.",
          "Recording one long corporate video instead of short reusable pieces.",
          "Forgetting a clip aimed at small teams and another for freelancers, who look for different things.",
        ],
      },
      {
        type: "paragraph",
        text: "It makes sense if your occupancy depends on a steady flow of visits and you compete with other spaces in the same area. If you haven't defined which type of client you want to fill the space with, define that profile first and record afterwards.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        question: "How long is a session for a coworking space?",
        answer: "Between 2 and 3 hours for an intro video, 8 to 10 clips and an ad with two openings. If you also want videos of several managers or several locations, it is better to book a separate 4-hour block.",
      },
      {
        type: "faq",
        question: "Can I show my space in the video?",
        answer: "Yes, with your own footage and with permission from the people shown. In the studio we record the spoken part against a polished background and combine it in editing with that footage.",
      },
      {
        type: "faq",
        question: "Do I need to bring my own equipment?",
        answer: "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You just bring the script, your clothes and the ideas for the clips.",
      },
      {
        type: "faq",
        question: "Do you deliver edited videos?",
        answer: "It depends on the service. With Recording Only you receive raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy.",
      },
      {
        type: "paragraph",
        text: "If you run a coworking or flexible office space and want to record in Madrid, write to us at /#contacto with your space and the kind of pieces you need, and A0Studios will propose the session plan.",
      },
    ],
  },
  "grabar-contenido-ingenierias-consultoria-tecnica-madrid": {
    title: "Recording Content for Engineering and Technical Consulting Firms in Madrid",
    description: "How to record content as an engineering or technical consulting firm in a Madrid studio: which pieces to shoot, how to explain technical work clearly and how to prepare ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["engineering firms", "technical consulting", "Madrid studio", "organic content", "ads", "B2B"],
    keyword: "video content for engineering firms in madrid",
    excerpt: "Whoever hires an engineering firm decides on trust. What to record in a single Madrid session to leave with a company video, clear technical clips and an ad to book meetings.",
    seoTitle: "Video Content for Engineering Firms in Madrid",
    metaDescription: "Video content for engineering and technical consulting firms in Madrid: which pieces to record in a 3-hour session and how to explain technical work clearly.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        "type": "paragraph",
        "text": "If you run an engineering firm or a technical consultancy and want to record content in Madrid, the format that works best is a 3-hour session with three pieces: a 2 to 3 minute company video, 6 to 8 clips of 40 to 60 seconds explaining a technical problem in plain language and a short ad to book meetings with clients. One morning gives you weeks of LinkedIn content and a piece ready to test on Meta Ads or LinkedIn Ads."
      },
      {
        "type": "paragraph",
        "text": "At A0Studios, at Ronda de Atocha 16, 7th floor, we often see the same problem: very good firms whose work is hard to show. An engineering project doesn't fit in a photo. Our team directs the session with an ads and sales mindset: what a procurement manager or a developer understands in 30 seconds and what makes them ask for a meeting."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-ingenierias-consultoria-tecnica-madrid/hero.webp",
        "alt": "Engineer working on drawings with a pencil at a desk",
        "width": 1920,
        "height": 1080,
        "priority": true
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Why video helps sell technical services"
      },
      {
        "type": "paragraph",
        "text": "Whoever hires an engineering firm usually compares three or four providers with similar proposals on paper. What breaks the tie is trust: seeing the person who will lead the project explain how they work, which risks they spot and how they communicate."
      },
      {
        "type": "paragraph",
        "text": "The sector also communicates poorly on video: drawings, acronyms and the tone of a technical report. If you record one person answering a specific client question, you stand out without a big production."
      },
      {
        "type": "paragraph",
        "text": "One important point: we don't record confidential documents or client data. In the studio you record the spoken part against a polished background and combine it in editing with site footage or renders you already have cleared."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "How to organise the recording session"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Start with the company video"
      },
      {
        "type": "paragraph",
        "text": "It goes first, when energy is highest. Structure: which problem you solve, for which type of client, what the process looks like from the first meeting and how to get in touch. Use the teleprompter and read slowly. If it is your first time on camera, 5 or 6 takes are normal and the last is usually the best."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Record clips that explain a single problem"
      },
      {
        "type": "paragraph",
        "text": "Between 6 and 8 clips, each answering a real question: how long a permit takes, which mistakes make a project more expensive, when a prior audit makes sense. With a Sony A7 in vertical and a lavalier microphone, one clip every 6 minutes is a realistic pace. If you can't give an exact figure, give a range and explain what it depends on."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Set aside a block for the ad"
      },
      {
        "type": "paragraph",
        "text": "Record a 30 to 45 second piece with two openings: an uncomfortable industry question and a statement with a figure of your own. It is 10 minutes more and lets you see which one holds attention better. To split the hours well, read /en/blog/how-long-recording-session-lasts."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-ingenierias-consultoria-tecnica-madrid/mid.webp",
        "alt": "Person holding a camera during a recording session",
        "width": 1920,
        "height": 1281
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Common mistakes when recording engineering and technical consulting content"
      },
      {
        "type": "list",
        "items": [
          "Filling the video with acronyms and regulations without explaining what they mean for the client.",
          "Showing only drawings and renders, with nobody putting a face to the work.",
          "Promising deadlines or savings without explaining what they depend on.",
          "Showing client data or documents without permission.",
          "Recording one long corporate video instead of short reusable pieces.",
          "Reading the script in the tone of a technical report instead of speaking as you would in a meeting."
        ]
      },
      {
        "type": "paragraph",
        "text": "It makes sense if your clients decide on trust and your competitors look very similar on paper. If you haven't decided which type of client you want to reach, define that profile first and record afterwards."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Frequently asked questions"
      },
      {
        "type": "faq",
        "question": "How long is a session for an engineering or technical consulting firm?",
        "answer": "Between 2 and 3 hours for a company video, 6 to 8 clips and an ad with two openings. If you also want interviews with several managers, it is better to book a separate 4-hour block."
      },
      {
        "type": "faq",
        "question": "Can I show real projects in the video?",
        "answer": "Yes, with your own footage and client authorisation. In the studio we record the spoken part and combine it in editing with that material."
      },
      {
        "type": "faq",
        "question": "Do I need to bring my own equipment?",
        "answer": "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You just bring the script, your clothes and the ideas for the clips."
      },
      {
        "type": "faq",
        "question": "Do you deliver edited videos?",
        "answer": "It depends on the service. With Recording Only you receive raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy."
      },
      {
        "type": "paragraph",
        "text": "If you run an engineering or technical consulting firm and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan."
      }
    ],
  },
  "grabar-contenido-empresas-mudanzas-guardamuebles-madrid": {
    title: "Recording Content for Moving and Storage Companies in Madrid",
    description: "How to record content as a moving or storage company in a Madrid studio: which pieces to shoot, how to build trust and how to prepare ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["moving companies", "storage", "Madrid studio", "organic content", "ads", "local services"],
    keyword: "video content for moving companies in madrid",
    excerpt: "Whoever books a move decides on trust. What to record in a single Madrid session to leave with a company video, clips that answer doubts and an ad to collect quote requests.",
    seoTitle: "Video Content for Moving Companies in Madrid",
    metaDescription: "Video content for moving and storage companies in Madrid: which pieces to record in a 3-hour session and how to build trust to win quote requests.",
    heroKicker: "Blog / A0Studios",
    body: [
      {
        "type": "paragraph",
        "text": "If you run a moving or storage company and want to record content in Madrid, the format that works best is a 3-hour session with three pieces: a 2 to 3 minute company video, 8 to 10 clips of 30 to 50 seconds answering the real questions of people about to move, and a short ad to collect quote requests. One morning gives you weeks of social content and a piece ready to test on Meta Ads or Google."
      },
      {
        "type": "paragraph",
        "text": "At A0Studios, at Ronda de Atocha 16, 7th floor, we see the same thing in this sector: whoever books a move fears breakages and surprise costs. Our team directs the session with an ads and sales mindset: show who will walk into the customer's home, how you work and what the price includes, with no fluff."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-empresas-mudanzas-guardamuebles-madrid/hero.webp",
        "alt": "Cardboard boxes piled up in a room during a house move",
        "width": 1920,
        "height": 1272,
        "priority": true
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Why video works so well for moving and storage companies"
      },
      {
        "type": "paragraph",
        "text": "A move is a service you buy without being able to try it first. Customers leave their furniture and memories with strangers, so they need to see faces, uniforms, vans and how you treat things. One minute of video with the manager explaining how you protect a sofa or a heavy piano outweighs three paragraphs on a website."
      },
      {
        "type": "paragraph",
        "text": "Also, almost every company in the sector says the same thing: punctuality, care and a fair price. If you record answers to what people actually ask (how much it costs, what happens if something breaks, how long an 80 square metre flat takes), you stand out without inventing anything."
      },
      {
        "type": "paragraph",
        "text": "One practical note: the studio session focuses on the spoken part and simple demonstrations with boxes, blankets and packing material. Footage of trucks and real moves comes from your own material, and we combine it in editing."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "How to organise the recording session"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Start with the company video"
      },
      {
        "type": "paragraph",
        "text": "It goes first, while you have the most energy. Structure: who you help (flats, offices, business relocations), how the process works from quote to last piece of furniture, what the price includes and how to request a quote. Use a teleprompter so you don't lose the thread, but speak slowly. If it's your first time on camera, 5 or 6 takes are normal."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Record clips that each answer one question"
      },
      {
        "type": "paragraph",
        "text": "Between 8 and 10 clips, each with a real question: how much a move costs in Madrid, how to pack dishes, the difference between furniture storage and a storage unit, what to do with a building without a lift. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. If you can't give a fixed price, give a range and explain what it depends on."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Set aside a block for a lead-generation ad"
      },
      {
        "type": "paragraph",
        "text": "To collect quote requests, record a 30 to 45 second piece with two different openings: a question (moving this month?) and a statement (fixed quote before we move a single box). It adds 10 minutes and lets you compare which works better. To split the session hours well, see /en/blog/how-long-recording-session-lasts."
      },
      {
        "type": "image",
        "src": "/blog/grabar-contenido-empresas-mudanzas-guardamuebles-madrid/mid.webp",
        "alt": "Cardboard boxes neatly arranged on metal shelves in a warehouse",
        "width": 1920,
        "height": 1277
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Common mistakes when recording content for moving and storage companies"
      },
      {
        "type": "list",
        "items": [
          "Talking only about low prices, without explaining what is included or what the insurance covers.",
          "Showing only vans and not the people who will enter the customer's home.",
          "Promising dates or timeframes without explaining what they depend on, such as access, lifts or parking.",
          "Recording one long video instead of short pieces you can publish for weeks.",
          "Showing real customers' homes or belongings without their permission.",
          "Reading the script in a brochure tone instead of speaking as you would during a quote visit."
        ]
      },
      {
        "type": "paragraph",
        "text": "It makes sense if most of your customers compare quotes and choose you on trust. If you haven't decided whether you want more private customers or more businesses, define that profile first and record afterwards."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Frequently asked questions"
      },
      {
        "type": "faq",
        "question": "How long is a session for a moving company?",
        "answer": "Between 2 and 3 hours for a company video, 8 to 10 clips and an ad with two openings. If you also want to interview the loading crew or record several services, it is better to book a separate 4-hour block."
      },
      {
        "type": "faq",
        "question": "Can I record a real move in the studio?",
        "answer": "Not usually. In the studio we record the spoken part and demonstrations with packing material. Footage of real moves comes from your own material and we join it in editing."
      },
      {
        "type": "faq",
        "question": "Do I need to bring my own equipment?",
        "answer": "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You just bring the script, your work clothes if you want to appear in uniform and the ideas for the clips."
      },
      {
        "type": "faq",
        "question": "Do you deliver edited videos?",
        "answer": "It depends on the service. With Recording Only you receive raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy."
      },
      {
        "type": "paragraph",
        "text": "If you run a moving or storage company and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan."
      }
    ],
  },  "grabar-contenido-catering-banquetes-madrid": {
    title: "Recording Content for Catering and Banquet Companies in Madrid",
    description: "How to record content as a catering or banquet company in a Madrid studio: which pieces to shoot, how to build trust and how to prepare ads.",
    readingTime: "5 min read",
    category: "Guide",
    tags: ["catering", "banquets", "Madrid studio", "organic content", "ads", "events"],
    keyword: "video content for catering companies in madrid",
    excerpt: "Whoever hires a caterer is betting their event and decides on trust. What to record in a single Madrid session to leave with a company video, clips that answer doubts and an ad to collect quote requests.",
    seoTitle: "Video Content for Catering Companies in Madrid",
    metaDescription: "Video content for catering and banquet companies in Madrid: which pieces to record in a 3-hour session and how to build trust to win event bookings.",
    heroKicker: "Blog / A0Studios",
    body: [
        {
          "type": "paragraph",
          "text": "If you run a catering or banquet company and want to record content in Madrid, the format that works best is a 3-hour session with three pieces: a 2 to 3 minute company video, 8 to 10 clips of 30 to 50 seconds answering the real doubts of people organising an event, and a short ad to collect quote requests. One morning gives you weeks of social content and a piece ready to test on Meta Ads."
        },
        {
          "type": "paragraph",
          "text": "At A0Studios, at Ronda de Atocha 16, 7th floor, we see the same thing in this sector: whoever hires a caterer fears the food, the service or the timing will fail on the day. Our team directs the session with an ads and sales mindset: show how you work, what the price per guest includes and who will be there, with no fluff."
        },
        {
          "type": "image",
          "src": "/blog/grabar-contenido-catering-banquetes-madrid/hero.webp",
          "alt": "A buffet table with silver chafing dishes filled with prepared dishes",
          "width": 1920,
          "height": 1280,
          "priority": true
        },
        {
          "type": "heading",
          "level": 2,
          "text": "Why video works so well for catering and banquet companies"
        },
        {
          "type": "paragraph",
          "text": "Everyone has photos of dishes. Almost nobody shows the team, the process and how a last-minute problem gets solved, and that is exactly what decides a booking. Two minutes of video explaining a service from start to finish reduces the client's uncertainty before the first call."
        },
        {
          "type": "paragraph",
          "text": "Clients also compare quotes that look almost identical on paper. If you record around one concrete question (what happens with allergies, how many waiters per guest, until when the guest count can be changed), you stand out without lowering prices."
        },
        {
          "type": "paragraph",
          "text": "One practical note: a full catering service is not cooked in the studio. We record the spoken part and demonstrations with hand-held product, such as plating, and footage of real events comes from your own material, joined in editing."
        },
        {
          "type": "heading",
          "level": 2,
          "text": "How to organise the recording session"
        },
        {
          "type": "heading",
          "level": 3,
          "text": "Start with the company video"
        },
        {
          "type": "paragraph",
          "text": "It goes first, while you have the most energy. Structure: what kinds of events you do (weddings, corporate, cocktails), how the process runs from the first call to the clean-up, what the price per person includes and how to request a quote. Use a teleprompter so you don't lose the thread, but speak slowly. If it's your first time on camera, 5 or 6 takes are normal."
        },
        {
          "type": "heading",
          "level": 3,
          "text": "Record clips that each answer one question"
        },
        {
          "type": "paragraph",
          "text": "Between 8 and 10 clips, each with a real doubt: how much catering costs per person in Madrid, how far ahead to book, how allergies and intolerances are handled, the difference between a cocktail and a seated menu. With a Sony A7 in vertical and a lavalier microphone, one clip every 5 minutes is a realistic pace if the script is clear. If you can't give a fixed price, give a range and explain what it depends on."
        },
        {
          "type": "heading",
          "level": 3,
          "text": "Set aside a block for a lead-generation ad"
        },
        {
          "type": "paragraph",
          "text": "To collect quote requests, record a 30 to 45 second piece with two different openings: a question (organising an event this quarter?) and a statement (a closed quote before you sign anything). It adds 10 minutes and lets you compare which works better. To split the session hours well, see /en/blog/how-long-recording-session-lasts."
        },
        {
          "type": "image",
          "src": "/blog/grabar-contenido-catering-banquetes-madrid/mid.webp",
          "alt": "A chef in a white jacket working in a professional kitchen",
          "width": 1200,
          "height": 675
        },
        {
          "type": "heading",
          "level": 2,
          "text": "Common mistakes when recording content for catering and banquet companies"
        },
        {
          "type": "list",
          "items": [
            "Showing only dishes, and not the people who will serve the event or how they coordinate.",
            "Talking about price without explaining what it includes: staff, tableware, setup and clean-up.",
            "Promising menus or timeframes without explaining what they depend on, such as guest numbers or the venue.",
            "Recording one long video instead of short pieces you can publish for weeks.",
            "Showing real clients' events without their permission.",
            "Reading the script in a brochure tone instead of speaking as you would on a pre-event visit."
          ]
        },
        {
          "type": "paragraph",
          "text": "It makes sense if most of your clients compare several quotes and choose on trust. If you haven't decided whether you want more weddings or more corporate events, define that profile first and record afterwards."
        },
        {
          "type": "heading",
          "level": 2,
          "text": "Frequently asked questions"
        },
        {
          "type": "faq",
          "question": "How long is a session for a catering company?",
          "answer": "Between 2 and 3 hours for a company video, 8 to 10 clips and an ad with two openings. If you also want to interview your kitchen or service team, it is better to book a separate 4-hour block."
        },
        {
          "type": "faq",
          "question": "Can I record a real service in the studio?",
          "answer": "Not usually. In the studio we record the spoken part and demonstrations with product, such as plating. Footage of real events comes from your own material and we join it in editing."
        },
        {
          "type": "faq",
          "question": "Do I need to bring my own equipment?",
          "answer": "No. We provide Sony A7 cameras, microphones, lighting and a teleprompter. You just bring the script, your work clothes if you want to appear in uniform and the ideas for the clips."
        },
        {
          "type": "faq",
          "question": "Do you deliver edited videos?",
          "answer": "It depends on the service. With Recording Only you receive raw footage. With Recording + Editing we edit in DaVinci Resolve and CapCut with subtitles and platform formats. Full Production also covers the script and strategy."
        },
        {
          "type": "paragraph",
          "text": "If you run a catering or banquet company and want to record in Madrid, write to us at /#contacto with your service and the kind of pieces you need, and A0Studios will propose the session plan."
        }
      ],
  },
}
