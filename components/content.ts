export type Lang = "en" | "de";

export const videoUrls = {
  // Placeholder YouTube links carried over from the old site.
  trailer: {
    en: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
    de: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
  },
  episode: {
    en: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
    de: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
  },
} satisfies Record<string, Record<Lang, string>>;

export const interestOptions = ["join", "host"] as const;
export type Interest = (typeof interestOptions)[number];

export const content = {
  en: {
    nav: {
      home: "Home",
      how: "How it works",
      team: "Find your team",
      open: "Open navigation",
      close: "Close navigation",
      language: "Language",
    },
    ctaIntro: "Watch the intro series",
    ctaJoin: "Join a group",
    footer: { legal: "Legal notice", privacy: "Privacy policy" },
    video: { close: "Close video" },

    home: {
      hero: "Rise by lifting others.",
      sub: "Tired of doing it all alone? Find your goal, then reach it with a small team: 4 to 6 people, six weeks, in person in Berlin, for free.",
      teamScene: "Zoe and the crew standing together as a small team",
      promise: ["Willpower was never your problem.", "Your environment was."],
      trailer: "Episode 0: Welcome to WeGrow",
      play: "Welcome to WeGrow · 2:18",
      playAria: "Play video: Welcome to WeGrow, 2 minutes 18 seconds",
      thumbAlt: "Zoe speaking to the camera in a bright room with plants",
      how: "How it works",
      cards: [
        {
          title: "1. Dreaming",
          text: "You know something is missing. You are just not sure what yet. Seven short videos and a workbook help you figure it out.",
          link: "Start the Dreaming Series",
          art: "Zoe dreaming",
        },
        {
          title: "2. Doing",
          text: "Discipline gets replaced by something that actually works: a small group that keeps you accountable and supports you all the way.",
          link: "Join a Success Team",
          art: "Zoe with two crew members",
        },
        {
          title: "3. What's next",
          text: "It doesn’t have to end after six weeks. We are building a place where lifting each other up becomes a habit, not a phase.",
          link: "",
          art: "Lu walking toward a flag",
        },
      ],
    },

    form: {
      title: "Find your team.",
      text: "Our first group starts in January 2027 in Berlin. Tell us a little about yourself and what you'd like to work on, and we'll get in touch before it begins. Joining is free.",
      name: "Your name",
      email: "Email",
      interest: "I'm interested in",
      interests: {
        join: "Joining a Success Team",
        host: "Hosting a team at my organization",
      } satisfies Record<Interest, string>,
      message: "What would you like to work on?",
      placeholder: "A goal, a project, or just a feeling that something needs to change",
      privacy: { before: "By sending, you agree that we store your details to process your request. More in our ", link: "privacy policy", after: "." },
      send: "Send",
      sending: "Sending…",
      success: "Thank you! We've got your message and will be in touch before the first group begins.",
      errors: {
        nameRequired: "Please tell us your name.",
        nameLength: "Please use between 2 and 100 characters.",
        emailRequired: "Please enter your email address.",
        emailInvalid: "That doesn't look like an email address.",
        interestRequired: "Please choose an option.",
        messageRequired: "Please tell us a little about what you'd like to work on.",
        messageLength: "Please write between 10 and 2000 characters.",
        server: "Something went wrong. Please try again in a moment.",
      },
    },

    dreaming: {
      title: "The Dreaming Series",
      sub: "Seven short videos and one workbook. You start with “I feel stuck and I don't know why.” You finish with a goal that has a date on it.",
      start: "Start with Episode 1",
      workbook: "Download the workbook",
      heroArt: "Zoe dreaming with her workbook",
      episodesTitle: "All episodes",
      episodesSub: "Watch them in order and keep the workbook open. Don't just watch and nod. Pick up a pen.",
      episode: "Episode",
      ctaTitle: "Done dreaming? Time for doing.",
      ctaButton: "Join a Success Team",
      episodes: [
        {
          title: "Why This Works (and Why Willpower Doesn't)",
          text: "Why you can fix a friend's problem in seconds but not your own. And what you were missing instead of willpower.",
          art: "A friend stuck in fog while Zoe has a bright idea",
        },
        {
          title: "You Are Not Your Resume",
          text: "Your job title isn't who you are. Go back to what pulled you in as a kid and find the thread.",
          art: "Zoe next to a resume, with her five-year-old self singing",
        },
        {
          title: "Built, Not Born",
          text: "Nobody makes it alone. Look at what shaped you, and imagine what full support would have changed.",
          art: "A big blob lifting a small blob up, next to a growing sprout",
        },
        {
          title: "Case File: You",
          text: "Play detective with small questions. Write 20 things that make you happy and describe your Perfect Day.",
          art: "Zoe looking at a list of clues through a magnifying glass",
        },
        {
          title: "The Target",
          text: "Turn a dream into one goal with a date. Find your Spark, a Role Model, and write your Problem List.",
          art: "A target with an arrow in the center and a calendar date",
        },
        {
          title: "The Vent",
          text: "Doubt is normal. Let it out on purpose with a five-minute blowup, then get back to work.",
          art: "A blob letting off steam next to a timer",
        },
        {
          title: "From Dreaming to Doing",
          text: "Clarity isn't action. See how a Success Team helps you reach your goal, and how to join one.",
          art: "The whole crew together walking toward a flag",
        },
      ],
    },
  },

  de: {
    nav: {
      home: "Startseite",
      how: "So funktioniert's",
      team: "Team finden",
      open: "Navigation öffnen",
      close: "Navigation schließen",
      language: "Sprache",
    },
    ctaIntro: "Intro-Reihe ansehen",
    ctaJoin: "Einer Gruppe beitreten",
    footer: { legal: "Impressum", privacy: "Datenschutz" },
    video: { close: "Video schließen" },

    home: {
      hero: "Wachse, indem du andere mitziehst.",
      sub: "Keine Lust mehr, alles allein zu schaffen? Finde dein Ziel und erreiche es mit einem kleinen Team: 4 bis 6 Leute, sechs Wochen, vor Ort in Berlin, kostenlos.",
      teamScene: "Zoe und die Crew stehen zusammen als kleines Team",
      promise: ["Willenskraft war nie dein Problem.", "Dein Umfeld war es."],
      trailer: "Folge 0: Willkommen bei WeGrow",
      play: "Willkommen bei WeGrow · 2:32",
      playAria: "Video abspielen: Willkommen bei WeGrow, 2 Minuten 32 Sekunden",
      thumbAlt: "Zoe spricht in einem hellen Raum mit Pflanzen in die Kamera",
      how: "So funktioniert's",
      cards: [
        {
          title: "1. Dreaming",
          text: "Du spürst, dass etwas fehlt. Du weißt nur noch nicht, was. Sieben kurze Videos und ein Arbeitsbuch helfen dir, es herauszufinden.",
          link: "Dreaming-Reihe starten",
          art: "Zoe träumt",
        },
        {
          title: "2. Doing",
          text: "Disziplin wird durch etwas ersetzt, das wirklich funktioniert: eine kleine Gruppe, die dich in die Verantwortung nimmt und dich den ganzen Weg begleitet.",
          link: "Success Team beitreten",
          art: "Zoe mit zwei Crew-Mitgliedern",
        },
        {
          title: "3. Was als Nächstes kommt",
          text: "Nach sechs Wochen muss nicht Schluss sein. Wir bauen einen Ort, an dem sich gegenseitig zu stärken zur Gewohnheit wird, nicht zur Phase.",
          link: "",
          art: "Lu läuft auf eine Fahne zu",
        },
      ],
    },

    form: {
      title: "Finde dein Team.",
      text: "Unsere erste Gruppe startet im Januar 2027 in Berlin. Erzähl uns ein bisschen über dich und woran du arbeiten möchtest, dann melden wir uns vor dem Start bei dir. Die Teilnahme ist kostenlos.",
      name: "Dein Name",
      email: "E-Mail",
      interest: "Ich interessiere mich für",
      interests: {
        join: "Einem Success Team beitreten",
        host: "Ein Team in meiner Organisation ausrichten",
      } satisfies Record<Interest, string>,
      message: "Woran möchtest du arbeiten?",
      placeholder: "Ein Ziel, ein Projekt oder einfach das Gefühl, dass sich etwas ändern muss",
      privacy: { before: "Mit dem Absenden stimmst du zu, dass wir deine Angaben zur Bearbeitung deiner Anfrage speichern. Mehr in der ", link: "Datenschutzerklärung", after: "." },
      send: "Senden",
      sending: "Wird gesendet…",
      success: "Danke! Wir haben deine Nachricht erhalten und melden uns vor dem Start der ersten Gruppe bei dir.",
      errors: {
        nameRequired: "Bitte sag uns deinen Namen.",
        nameLength: "Bitte verwende 2 bis 100 Zeichen.",
        emailRequired: "Bitte gib deine E-Mail-Adresse ein.",
        emailInvalid: "Das sieht nicht nach einer E-Mail-Adresse aus.",
        interestRequired: "Bitte wähle eine Option.",
        messageRequired: "Bitte erzähl uns kurz, woran du arbeiten möchtest.",
        messageLength: "Bitte schreib zwischen 10 und 2000 Zeichen.",
        server: "Da ist etwas schiefgelaufen. Bitte versuch es gleich noch einmal.",
      },
    },

    dreaming: {
      title: "Die Dreaming-Reihe",
      sub: "Sieben kurze Videos und ein Arbeitsbuch. Du startest mit „Ich stecke fest und weiß nicht, warum.“ Am Ende hast du ein Ziel mit einem Datum.",
      start: "Mit Episode 1 starten",
      workbook: "Arbeitsbuch herunterladen",
      heroArt: "Zoe träumt mit ihrem Arbeitsbuch",
      episodesTitle: "Alle Episoden",
      episodesSub: "Schau sie der Reihe nach und lass das Arbeitsbuch offen. Nicht nur zuschauen und nicken. Nimm einen Stift in die Hand.",
      episode: "Episode",
      ctaTitle: "Genug geträumt? Zeit fürs Tun.",
      ctaButton: "Success Team beitreten",
      episodes: [
        {
          title: "Warum das funktioniert (und Willenskraft nicht)",
          text: "Warum du das Problem einer Freundin in Sekunden löst, aber nicht dein eigenes. Und was dir statt Willenskraft gefehlt hat.",
          art: "Eine Freundin steckt im Nebel, während Zoe eine zündende Idee hat",
        },
        {
          title: "Du bist nicht dein Lebenslauf",
          text: "Dein Jobtitel ist nicht, wer du bist. Geh zurück zu dem, was dich als Kind begeistert hat, und finde den roten Faden.",
          art: "Zoe neben einem Lebenslauf, mit ihrem fünfjährigen Ich, das singt",
        },
        {
          title: "Gemacht, nicht geboren",
          text: "Niemand schafft es allein. Schau dir an, was dich geprägt hat, und stell dir vor, was volle Unterstützung verändert hätte.",
          art: "Ein großer Blob hebt einen kleinen hoch, daneben wächst ein Spross",
        },
        {
          title: "Akte: Du",
          text: "Ermittle mit kleinen Fragen. Schreib 20 Dinge auf, die dich glücklich machen, und beschreib deinen perfekten Tag.",
          art: "Zoe betrachtet eine Liste von Hinweisen durch eine Lupe",
        },
        {
          title: "Das Ziel",
          text: "Mach aus einem Traum ein Ziel mit Datum. Finde deinen Funken, ein Vorbild, und schreib deine Problemliste.",
          art: "Eine Zielscheibe mit einem Pfeil in der Mitte und ein Kalenderdatum",
        },
        {
          title: "Dampf ablassen",
          text: "Zweifel sind normal. Lass sie bewusst raus, mit fünf Minuten Wutausbruch, und dann geht's weiter.",
          art: "Ein Blob lässt Dampf ab, daneben eine Stoppuhr",
        },
        {
          title: "Vom Träumen zum Tun",
          text: "Klarheit ist noch kein Handeln. Erfahre, wie ein Success Team dir hilft, dein Ziel zu erreichen, und wie du einem beitrittst.",
          art: "Die ganze Crew läuft gemeinsam auf eine Fahne zu",
        },
      ],
    },
  },
} as const;

export type Content = (typeof content)[Lang];

export function localePath(lang: Lang, path = "") {
  return `/${lang}${path}`;
}

export function switchPath(path: string, lang: Lang) {
  const clean = path.replace(/^\/(?:en|de)/, "") || "/";
  return `/${lang}${clean === "/" ? "" : clean}`;
}
