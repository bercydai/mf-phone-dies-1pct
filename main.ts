import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE_MAX_LEN = 140;
// Selected sharpest candidate: instant recognition + double twist on the loading spinner
const BATTERY_JOKE =
  'At 1% I dimmed my screen and closed 14 apps at 11:42 to Google "how long does 1% last"—it died on the loading spinner and answered me.';

function verifyJokeLength(joke: string): void {
  if (joke.trim() !== joke || joke.trim().length === 0) {
    throw new Error("Joke must be non-empty without leading or trailing whitespace");
  }
  const chars = [...joke].length;
  if (chars < 1 || chars > JOKE_MAX_LEN) {
    throw new Error(`Joke length ${chars} must be 1..${JOKE_MAX_LEN}`);
  }
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("Joke must fit on a single line");
  }
}

function emitBatteryJoke(): void {
  verifyJokeLength(BATTERY_JOKE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true, mode: 0o755 });
  }
  const file = join(dir, "entry.txt");
  writeFileSync(file, BATTERY_JOKE, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(file, 0o644);
  }
}

emitBatteryJoke();
