import { randomInt } from "node:crypto";
import { BRAND } from "./brands";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I

export function newReference() {
  let s = "";
  for (let i = 0; i < 6; i++) s += ALPHABET[randomInt(ALPHABET.length)];
  return `${BRAND.refPrefix}-${s}`;
}
