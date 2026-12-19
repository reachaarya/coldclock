# ColdClock: Devpost text

Paste each section under the matching Devpost heading. Replace everything in **[FILL IN]** with your own words before you submit, and delete this line.

**Tagline:** How many hours until your home is dangerously cold, and what to do before then.

**Try it out links**
- Live site: https://reachaarya.github.io/coldclock/
- Demo, nothing to set up: https://reachaarya.github.io/coldclock/app.html?demo=1
- Code: https://github.com/reachaarya/coldclock

**Video:** [FILL IN: YouTube link]

**Built with:** html5, css3, javascript, svg, service-worker, web-serial, open-meteo, national-weather-service, github-pages, node.js (tests only), claude-code

---

## Inspiration

In February 2021, a winter storm killed 246 people in Texas. 161 of them died from cold exposure, and 107 of the 158 people who died of hypothermia were 60 or older ([Texas DSHS](https://www.dshs.texas.gov/sites/default/files/news/updates/SMOC_FebWinterStorm_MortalitySurvReport_12-30-21.pdf)).

Weather apps say how cold it is outside. Outage maps guess when the power will come back. Neither one tells a family how long their own home will stay warm enough to be safe.

**[FILL IN: 2 or 3 sentences about why this matters to you. Were you in North Texas in 2021? Is there someone you were thinking of?]**

## What it does

Weather apps forecast the outdoors. ColdClock forecasts the inside of your house, and it learns your house from one thermometer reading.

- **A countdown.** Answer up to 7 quick questions and see how many hours until your home reaches a danger line, with a range and a clock time. The line is 64°F if someone 65 or older, a baby, or someone with a powered medical device is home, and 50°F if not.
- **A timed plan.** What to do right now, what to do later, and a "leave by" time. Carbon monoxide safety always comes first.
- **It learns your home.** Add a thermometer reading and it works out how fast your home really loses heat, then updates everything.
- **It works when things are bad.** It works offline after one visit, in English and Spanish. It writes "I'm OK" texts for you to send, and it has a safety card to print before the storm.

## Does it work? Try it

Open the [demo](https://reachaarya.github.io/coldclock/app.html?demo=1). It needs no ZIP code and no setup. Scroll to "Make it more accurate" and click **Simulate a sensor (demo)** to watch the countdown change as the app learns the house.

Then try [your own ZIP code](https://reachaarya.github.io/coldclock/app.html) with the live forecast.

There are 71 automated tests for the math, the plan rules, the check-in text, the offline files and the translations. We also ran the cooling code against published results from RMI, an energy research group. These are hours until a home with no heat drops from 68°F to 40°F, when it's about -10°F outside:

| Home | RMI | ColdClock |
|---|---|---|
| 1950s | 8 | 8.0 |
| 1980s | 23 | 23.1 |
| 2009 code | 45 | 44.9 |
| Zero Energy Ready | 61 | 60.9 |
| Passive House | 152 | 151.2 |

The cooling speeds were worked out from these same RMI numbers, so a match shows the code does the math right. It doesn't prove the estimate fits every home. That's why ColdClock shows a range and learns from your readings.

## How we built it

It's plain HTML, CSS and JavaScript, with no framework and nothing to install, hosted on GitHub Pages.

- **The math:** Newton's law of cooling, the same rule that describes a mug of hot chocolate going cold. ColdClock steps through the hourly forecast 10 minutes at a time. It runs three times, with a typical, a faster and a slower cooling speed, to get the range.
- **Learning:** with a thermometer reading, it runs the formula backward to find how fast this home is cooling.
- **The plan:** fixed rules based on published safety guidance (CDC, FDA and others), so it works offline and anyone can check it. No AI runs inside the app.
- **The data:** forecasts from Open-Meteo, cold weather alerts from the National Weather Service, and ZIP codes from Zippopotam.us.
- **The structure:** the math, the plan and the check-in files never touch the screen or the internet, so they can be tested on their own.
- **Optional sensor:** in Chrome or Edge, the app can read a USB temperature sensor. The demo simulates one. **[FILL IN: keep this sentence if the board is still untested: "We wrote firmware for a small ESP32 board, but we haven't tested it on real hardware yet." If you did test it, say what happened.]**

## What AI built, and what I did

We used Claude Code, an AI coding assistant. It wrote most of the code from a written plan, one checkpoint at a time, and each checkpoint was reviewed and approved before the next one started. The [AI log](https://github.com/reachaarya/coldclock/blob/main/AI-LOG.md) records what it did at each step.

**[FILL IN, in your own words. The rules require this. Be specific:**
- **What did you decide? (the idea, the design, what to change or reject)**
- **What did you write or change by hand?**
- **What did you test yourself?**
- **Did you use any other AI tools, for example for research or the plan?]**

## Challenges we ran into

- **One reading or many?** At first, adding a second reading soon after the first made the app forget what the first had taught it, so the countdown jumped back up. Now it keeps using the latest reading until the readings cover 30 minutes.
- **Working offline.** A countdown that stops when the Wi-Fi dies is no use in an outage. The app saves itself, the forecast and the last countdown on your device. If the forecast is gone, it keeps counting from the last result and tells you so.
- **A browser that crashed on simple math.** The demo kept crashing the tab. It turned out that Chrome on our computer crashed on a blank page doing plain math, with none of our code. We moved our testing to Edge.

**[FILL IN, optional: the hardest part for you]**

## Accomplishments that we're proud of

- It answers a question the usual weather apps and outage maps don't.
- It's honest. It shows a range, explains its limits, and never tells anyone it's safe to stay.
- Every screen and the printed card are in English and Spanish.

**[FILL IN: what are you most proud of?]**

## What we learned

**[FILL IN, in your own words. Judges score this. Some ideas: how Newton's law of cooling works on a house, what surprised you in the 2021 report, what it was like to plan a project and check an AI's work, how you found bugs.]**

## Limitations

- It treats the whole house as one temperature. It ignores sunlight, body heat and wind.
- The home types are estimates from one study (RMI).
- It assumes there is no heat source.
- It's a planning tool, not a safety guarantee. If you feel unsafe, leave. In an emergency, call 911.

## What's next for ColdClock

- Learn a home's cooling speed from a smart thermostat's history, before the outage happens.
- Real reminders to check in, in a phone app.
- More languages.
- Test the estimate with sensors in several real homes.
