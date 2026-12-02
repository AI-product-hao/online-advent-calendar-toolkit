#!/usr/bin/env node
/**
 * Generate a standard RFC 5545 .ics daily December 1-24 morning reminder
 * for a friend-filled online Advent calendar (zero external dependencies).
 *
 * Usage:
 *   node advent-reminder.js --name "Maya" --url "https://onlineadventwithfriends.com/?c=abcd1234xy" --out advent.ics
 */

const fs = require("node:fs");

function parseArgs(argv) {
  const opts = {
    name: "Friends",
    url: "https://onlineadventwithfriends.com/",
    year: new Date().getFullYear(),
    hour: "09",
    minute: "00",
    out: "advent-reminder.ics",
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") opts.help = true;
    else if (a === "--name" && argv[i + 1]) opts.name = argv[++i];
    else if (a === "--url" && argv[i + 1]) opts.url = argv[++i];
    else if (a === "--year" && argv[i + 1]) opts.year = Number(argv[++i]) || opts.year;
    else if (a === "--hour" && argv[i + 1]) opts.hour = String(argv[++i]).padStart(2, "0");
    else if (a === "--minute" && argv[i + 1]) opts.minute = String(argv[++i]).padStart(2, "0");
    else if (a === "--out" && argv[i + 1]) opts.out = argv[++i];
  }
  return opts;
}

function escapeIcsText(str) {
  return String(str)
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function buildIcs(opts) {
  const uid = `advent-${opts.year}-${Date.now()}@onlineadventwithfriends.com`;
  const dtStamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const dtStart = `${opts.year}1201T${opts.hour}${opts.minute}00`;
  const summary = escapeIcsText(`Open today's Advent door (${opts.name})`);
  const description = escapeIcsText(`Open today's secret friend note: ${opts.url}`);

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//OnlineAdventWithFriends//Toolkit//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    "DURATION:PT15M",
    "RRULE:FREQ=DAILY;COUNT=24",
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `URL:${opts.url}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      "Usage: node advent-reminder.js [--name <name>] [--url <url>] [--year <YYYY>] [--hour <HH>] [--minute <MM>] [--out <file.ics>]"
    );
    process.exit(0);
  }
  const ics = buildIcs(opts);
  fs.writeFileSync(opts.out, ics, "utf8");
  console.log(`Wrote 24-day December reminder to ${opts.out}`);
}

main();
