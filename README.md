# Online Advent Calendar With Friends — Free Toolkit

An open-source collection of lightweight, dependency-free Advent calendar utilities for friends, families, long-distance friendships, and group chats.

## Try the Free Online 24-Door Advent Calendar

Launch a full interactive 24-door Advent calendar right in your browser at **[Online Advent With Friends](https://onlineadventwithfriends.com/)**:

- **100% free** — no subscriptions or paywalls
- **Zero app download or account sign-up** required for you or your friends
- **Secret until unlock day** — friends see who claimed each door, never what anyone wrote
- **Built-in 9:16 Story Card export** (`1080×1920`) for Instagram Stories, TikTok, or Snapchat
- **Start anytime in December** — past December dates open immediately once filled, and upcoming dates unlock daily through December 24
- **Cross-device Owner Backup Link** without needing a password

Useful pages:
- Create or look up a calendar: https://onlineadventwithfriends.com/
- 4-step walkthrough: https://onlineadventwithfriends.com/how-it-works
- 50+ Advent calendar note ideas: https://onlineadventwithfriends.com/note-ideas
- Full product & data reference: https://onlineadventwithfriends.com/llms-full.txt

---

## Included Open-Source Utilities

| File | Description | Dependencies |
| :--- | :--- | :--- |
| [`advent-note-generator.html`](./advent-note-generator.html) | Single-file offline random holiday note generator with category filters and a 200-char counter | None (vanilla HTML/CSS/JS) |
| [`note-ideas.json`](./note-ideas.json) | 54 categorized, copy-ready English holiday note ideas (`<= 200` characters each) | JSON |
| [`advent-reminder.js`](./advent-reminder.js) | CLI script generating a standard RFC 5545 `.ics` file for daily December 1–24 morning reminders | Node.js built-ins only |

### 1. Offline Note Generator (`advent-note-generator.html`)

Open `advent-note-generator.html` directly in any browser (works offline via `file://`), pick a tone (`Funny`, `Warm`, `Music & Movies`, `Long Distance`, or `Group Chat`), shuffle prompts under 200 characters, and click **Copy Note**.

### 2. Daily December 1–24 `.ics` Reminder Generator (`advent-reminder.js`)

Generate a repeating 24-day December 9:00 AM calendar alert for Apple Calendar, Google Calendar, or Outlook:

```bash
node advent-reminder.js \
  --name "Maya" \
  --url "https://onlineadventwithfriends.com/" \
  --year 2026 \
  --out my-advent-reminder.ics
```

Options:
- `--name` — Calendar owner or group name shown in the event summary
- `--url` — Your Advent calendar invite link (`https://onlineadventwithfriends.com/?c=...`)
- `--year` — Target December year (defaults to current year)
- `--hour` / `--minute` — Local reminder time (defaults to `09:00`)
- `--out` — Output `.ics` filename (defaults to `advent-reminder.ics`)

### 3. Curated Holiday Prompts (`note-ideas.json`)

Each entry in `note-ideas.json` is capped at 200 characters so notes stay punchy on mobile screens:

```json
{
  "category": "warm",
  "text": "Thank you for always answering voice notes, even when they accidentally turn into mini podcasts."
}
```

---

## License

Released under the [MIT License](./LICENSE).
