
import { randomInt } from "crypto";

export function generateOrganizationCode(): string {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  return Array.from(
    { length: 3 },
    () => letters[randomInt(0, letters.length)],
  ).join("");
}
