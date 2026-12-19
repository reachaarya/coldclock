# ColdClock

When the power goes out in a winter storm, ColdClock tells you how many hours until your home becomes dangerously cold, and gives you a timed plan to stay safe.

**Live site:** https://reachaarya.github.io/coldclock/

**Demo, no setup needed:** https://reachaarya.github.io/coldclock/app.html?demo=1

Built for Hackstead: Winterfest.

## Why

The February 2021 Texas winter storm killed 246 people. 161 of those deaths were from cold exposure ([Texas DSHS][dshs]). A weather app tells you how cold it is outside. ColdClock estimates how long your own home stays safe inside, and what to do before it isn't.

## What it does

- **Countdown:** hours until your home reaches a danger line, shown with a range. The line is 64°F if someone 65 or older, a baby, or someone who needs a powered medical device is home, and 50°F if not.
- **Timed plan:** what to do right now, what to do later, and a "leave by" time.
- **Learns your home:** add thermometer readings and it works out how fast your home really loses heat.
- **"I'm OK" texts:** writes the message for you to send, and adds a reminder to your calendar.
- **Safety card:** one sheet to print, English on the front and Spanish on the back.
- **English and Spanish**, and it works offline after the first visit.
- **Optional USB temperature sensor:** works in Chrome or Edge on a computer. The demo can simulate one. The firmware in `firmware/` has not been tested on a real board yet.

## How it works

A house with no heat cools toward the outdoor temperature: quickly at first, then more slowly. This is Newton's law of cooling. ColdClock starts with a typical cooling speed for your type of home, then steps through the hourly forecast 10 minutes at a time to predict the temperature inside. With a drafty home starting at 68°F and -10°F outside, it predicts about 8 hours to reach 40°F, which matches [RMI's published result][rmi] for a 1950s home. The typical cooling speeds were worked out from RMI's numbers, so this shows the code is right, not that the model fits every home.

The site explains the math, the tests and the limits: [How it works](https://reachaarya.github.io/coldclock/how.html).

**It is an estimate, not a guarantee.** If you feel unsafe, leave. In an emergency, call 911.

## Run it on your computer

You need Python 3 (any simple web server works). There is nothing to install or build.

```
git clone https://github.com/reachaarya/coldclock.git
cd coldclock
python3 -m http.server
```

Then open http://localhost:8000/. On Windows, the command may be `python` instead of `python3`.

## Run the tests

You need Node.js (tested with version 24).

```
npm test
```

The tests cover the cooling math, the estimator, the plan rules, the check-in text and calendar file, the offline file list, the sensor messages, and that English and Spanish have the same strings.

## What's in the folders

| Path | What it is |
|---|---|
| `index.html`, `app.html`, `card.html`, `how.html` | The four pages |
| `js/model.js`, `js/estimate.js` | The cooling math and the countdown |
| `js/plan.js`, `js/checkin.js` | The plan rules, the check-in text and the calendar file |
| `js/strings/` | Every word on the site, in English and Spanish |
| `sw.js` | Saves the site on your device so it works offline |
| `firmware/` | Code for the optional USB sensor |
| `test/` | Unit tests |
| `docs/qa.md` | Manual test results |

It is plain HTML, CSS and JavaScript, with no framework and no npm packages.

## Privacy

There are no accounts, no trackers and no ads. Your answers stay on your device. To find your location, your ZIP code is sent to Zippopotam.us (or to Open-Meteo if that fails). If you press "Use my location", your browser's location is used instead. Either way, the location is sent to Open-Meteo for your forecast and to the National Weather Service for cold alerts.

## Sources

Deaths and how homes cool:

- [Texas DSHS: February 2021 winter storm deaths][dshs]
- [ProPublica: carbon monoxide poisonings in the Texas storm](https://www.propublica.org/article/texas-carbon-monoxide-poisoning)
- [RMI: Hours of Safety in Cold Weather][rmi]

Safety advice:

- [CDC: winter weather safety](https://www.cdc.gov/winter-weather/prevention/index.html)
- [CDC: protect yourself during a power outage](https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-during-a-power-outage.html)
- [FDA: insulin storage in an emergency](https://www.fda.gov/drugs/emergency-preparedness-drugs/information-regarding-insulin-storage-and-switching-between-products-emergency)
- [University of Illinois Extension: frozen pipes](https://extension.illinois.edu/news-releases/cold-weather-frozen-pipes-extension-gives-you-all-you-need-know)

Data:

- [Open-Meteo](https://open-meteo.com/) weather forecasts (CC BY 4.0)
- [National Weather Service](https://www.weather.gov/documentation/services-web-api) alerts
- [Zippopotam.us](https://www.zippopotam.us/) ZIP code lookup

## AI use

Claude Code helped write this project. [AI-LOG.md](AI-LOG.md) records what it did at each step.

## License

The code is under the [MIT License](LICENSE). The Inter font is under the SIL Open Font License (`assets/fonts/OFL.txt`).

[dshs]: https://www.dshs.texas.gov/sites/default/files/news/updates/SMOC_FebWinterStorm_MortalitySurvReport_12-30-21.pdf
[rmi]: https://rmi.org/insight/hours-of-safety-in-cold-weather
