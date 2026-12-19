# ColdClock demo video script

Length: about 3 minutes 30 seconds. The event asks for 3 to 5 minutes, so don't go under 3:00.

Say it in your own words. The lines below are a starting point. Keep the numbers exactly as written: they come from the sources on the site.

## Before you record

- Use **Microsoft Edge**. Chrome on the development PC crashes.
- Record the **live site**: https://reachaarya.github.io/coldclock/
- Open three tabs:
  1. The landing page. If you've set up a home before, use a private window so the app starts fresh.
  2. The demo: https://reachaarya.github.io/coldclock/app.html?demo=1
  3. How it works: https://reachaarya.github.io/coldclock/how.html
- Set the language to English, hide your bookmarks bar, turn off notifications, and zoom to 100%.
- Use a window about 1280 by 720 or 1920 by 1080.
- The live countdown uses today's real forecast, so your numbers will change. Wherever you see [brackets], read what's on your screen.
- Practice once with a timer.

## Script

### 0:00 to 0:25, the problem
**On screen:** one line of text on black: "February 2021. Texas. 246 people died." Then the landing page.

> In February 2021, a winter storm killed 246 people in Texas. Most of them died from the cold, and most of the people who died of hypothermia were 60 or older. When your power goes out, a weather app tells you how cold it is outside. It can't tell you how long your house stays safe.

### 0:25 to 1:20, the countdown
**On screen:** click "Start my countdown". ZIP code 75024. Leave "Yes, it's out now". Pick "3 h ago". Leave the heat at 68. Tick "Someone 65 or older" and "Medicine that must stay cold". Click "Start my countdown".

> This is ColdClock. Let's say my grandma lives in Plano. Her power went out three hours ago, and her heat was set to 68. She's over 65, and she has insulin in the fridge.
>
> ColdClock takes the real forecast for her ZIP code and estimates how fast her house is losing heat. It says she has about [7 hours and 53 minutes] until her home drops below 64 degrees. That's the minimum safe temperature for older adults. It also shows a range, because every house is different. And it gives her one clear instruction: leave by [6:25 PM].

### 1:20 to 1:45, the plan
**On screen:** scroll slowly through "Your plan". Stop on carbon monoxide, then the fridge and "leave" steps.

> Then she gets a plan, in order, with real times. Carbon monoxide always comes first. During that 2021 storm there were more than 1,400 ER and urgent care visits for carbon monoxide poisoning in one week, and 42 percent were children. The plan changes with who's home. Because she has insulin, it tells her how to keep it safe.

### 1:45 to 2:25, it learns your house
**On screen:** switch to the demo tab. Show the countdown ([6 h 4 min]). Scroll to "Make it more accurate" and click "Simulate a sensor (demo)". The page goes back to the top by itself, and the countdown drops within a second. Let it run until "Act now" (about 6 seconds).

> Here's my favorite part. This is the demo, with a made-up freeze. The app starts with a typical house, but you can add a thermometer reading, and it learns how fast your house really cools. I'm simulating a temperature sensor here, where one second is ten minutes. Watch the countdown. This house is draftier than average, so it drops from [6 hours] to [about two and a half], and now it says act now.

### 2:25 to 2:50, everything else
**On screen:** scroll to "I'm OK" check-ins and show the message. Click "Español". Open the safety card.

> It writes an "I'm OK" text for her to send to family. The app works in Spanish too. There's a safety card you can print before the storm, in both languages. And after one visit, it works with no internet, which matters, because the Wi-Fi goes out too.

### 2:50 to 3:30, how it works, and what it can't do
**On screen:** switch to How it works. Show the formula, then the RMI table, then "What it can't do".

> Under the hood, it's Newton's law of cooling, the same math as a mug of hot chocolate going cold, run through the forecast in ten-minute steps. The code matches published results from an energy research group called RMI.
>
> It's an estimate, not a guarantee. It doesn't know about wind or sunlight, so it never tells anyone it's safe to stay.
>
> **[SAY IN YOUR OWN WORDS, about 10 seconds: which AI tool you used, what it did, and what you decided or did yourself.]**
>
> I'm [first name], and this is ColdClock.

## Only say these if they're true

- "I built this sensor": only if you have flashed the board and it has given the app a real reading. If it has, plug it in at 1:45 instead of using the simulation.
- "I wrote the model" or "I wrote the code": the AI log says Claude Code wrote it. You can say what you chose, checked, tested and approved.

## After you record

- Add captions. YouTube makes them automatically, but fix the numbers and "ColdClock".
- Upload to YouTube as **Unlisted**, then open the link in a private window to check it plays.
- Check the length is over 3:00.
- Paste the link into Devpost and at the top of `docs/devpost.md`.
