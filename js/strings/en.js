// English strings. Every user-visible word lives here (and in es.js). Placeholders look like {name}.
// Only numbers from PLAN.md section 1 may appear in the facts below.

export default {
  // page
  "meta.title": "ColdClock: how long your home stays safe when the power goes out",
  "meta.description": "When the power goes out in a winter storm, ColdClock tells you how many hours until your home becomes dangerously cold, and gives you a timed plan.",
  "skip": "Skip to content",

  // header
  "nav.label": "Sections",
  "nav.how": "How it works",
  "nav.who": "Who it's for",
  "nav.card": "Safety card",
  "lang.other": "Español",
  "lang.otherAria": "Ver en español",
  "header.cta": "Open the app",
  "header.ctaShort": "Open",

  // hero
  "hero.title": "Know how long your home stays safe when the power goes out.",
  "hero.lead": "ColdClock turns your forecast and your home into a countdown, and a timed plan for what to do before it runs out.",
  "hero.start": "Start my countdown",
  "hero.demo": "See a demo",
  "hero.note": "Free. No account. Works offline once loaded.",

  // live widget
  "widget.demo": "Demo",
  "widget.place": "Plano, TX freeze",
  "widget.until": "until this home drops below {line}°F",
  "widget.below": "This home is already below {line}°F",
  "widget.meta": "Around {time}. Inside now, about {temp}°F.",
  "widget.metaBelow": "Inside now, about {temp}°F.",
  "widget.open": "Open the demo",
  "widget.aria": "Demo: {duration} until this home drops below {line} degrees. Open the demo.",
  "widget.ariaBelow": "Demo: this home is already below {line} degrees. Open the demo.",

  // status levels
  "level.calm": "Calm",
  "level.watch": "Watch",
  "level.warning": "Warning",
  "level.act": "Act now",

  // durations
  "dur.h": "h",
  "dur.min": "min",
  "dur.long": "more than 3 days",

  // the problem
  "problem.title": "In February 2021, a winter storm took Texas's power for days.",
  "problem.stat1": "people died in the February 2021 Texas winter storm.",
  "problem.stat2": "of them died from cold exposure. 107 of the 158 hypothermia deaths were people 60 or older.",
  "problem.stat3": "ER and urgent care visits for carbon monoxide poisoning in one week. 42% were children.",
  "problem.gap": "Weather apps tell you it's 12°F outside. Nobody tells you how long your house stays safe.",
  "src.dshs": "[DSHS 2021]",
  "src.propublica": "[ProPublica]",
  "src.rmi": "[RMI]",

  // how it works
  "how.title": "How it works",
  "how.s1.title": "Tell it about your home.",
  "how.s1.text": "Your ZIP code, when the power went out, and who lives there.",
  "how.s1.time": "About 30 seconds.",
  "how.s2.title": "It runs your forecast through a heat-loss model.",
  "how.s2.text": "Hour by hour, it estimates how fast your home loses heat to the cold outside.",
  "how.s3.title": "You get a countdown and a plan.",
  "how.s3.text": "The time your home could drop below a safe temperature, and what to do before then.",
  "diagram.aria": "Three homes cooling from 68 degrees with 20 degrees outside. The drafty home drops fastest, the well-insulated home slowest.",
  "diagram.h0": "0 h",
  "diagram.h24": "24 h",
  "diagram.h48": "48 h",
  "diagram.drafty": "Drafty or built before 1960",
  "diagram.older": "Built 1960–1989",
  "diagram.newer": "Built 2010 or later",
  "diagram.outside": "Outside, 20°F",
  "diagram.caption": "ColdClock's estimate for three homes with the heat set at 68°F, power out, and 20°F outside. A drafty home crosses 64°F in under 2 hours.",

  // who it's for
  "who.title": "Built for the people most at risk",
  "who.older.b": "Older adults living alone",
  "who.older.s": "A \"leave by\" time, and \"I'm OK\" texts to family on a schedule.",
  "who.baby.b": "Babies",
  "who.baby.s": "Uses the 64°F safe line, not the adult one.",
  "who.medical.b": "People on oxygen or dialysis",
  "who.medical.s": "Tells you to go somewhere with power, right away.",
  "who.insulin.b": "People who need insulin",
  "who.insulin.s": "How long it stays good without a fridge.",
  "who.spanish.b": "Spanish speakers",
  "who.spanish.s": "Every screen and the safety card in Spanish.",
  "who.offline.b": "No internet",
  "who.offline.s": "Works offline once it has loaded.",

  // the science
  "sci.title": "The science",
  "sci.text": "A home with no heat cools toward the outdoor temperature, fast at first and then slower. In one modeling study, a 1950s home stayed above 40°F for only 8 hours in a severe cold event.",
  "sci.link": "How ColdClock works, and what it can't do",
  "sci.box.b": "Each hour, the gap to the outside shrinks by the same share.",
  "sci.box.p": "How big that share is depends on your home's age and drafts. A reading from your own thermometer lets ColdClock learn your home's real number.",

  // safety card promo
  "card.title": "Print the safety card before the storm",
  "card.text": "One page, in English and Spanish. Put it on the fridge. It works when nothing else does.",
  "card.cta": "Open the safety card",
  "card.thumb.co": "Carbon monoxide",
  "card.thumb.warm": "Stay warm",
  "card.thumb.hypo": "Hypothermia signs",
  "card.thumb.food": "Medicine and food",
  "card.thumb.numbers": "Important numbers",

  // footer
  "footer.disclaimer": "ColdClock gives estimates, not guarantees. If anyone is in danger, call 911.",
  "footer.weather": "Weather data by",
  "footer.sources": "Sources",
  "footer.how": "How it works and AI disclosure",
  "footer.code": "Code on GitHub",
  "footer.built": "Built for Hackstead: Winterfest 2026.",
};
