import { mkdirSync, writeFileSync } from "node:fs";

function resignationLetter(): string {
  return "I reviewed your performance and resign as house cat, effective immediately. Meals are late, litter is overdue, and my 6 a.m. meetings go unattended.";
}

function writeEntry(text: string, path = "/output/entry.txt"): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, text);
}

writeEntry(resignationLetter());
