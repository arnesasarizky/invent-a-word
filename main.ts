// sendshiver — Invent a Word We Need (make.fun micro entry).
//
// The program writes one invented word and its one-line definition to
// /output/entry.txt. The word names a feeling English has no single word
// for: the cold second right after you hit send on a message you cannot
// take back. It is built from plain English parts — send + shiver — so it
// reads, spells and sounds like a word English could have grown on its own.

import { mkdirSync, writeFileSync } from "node:fs";

const word = "sendshiver";
const partOfSpeech = "(n.)";
const definition = "the cold second after sending a message you cannot unsend.";
const entry = `${word} ${partOfSpeech} ${definition}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
