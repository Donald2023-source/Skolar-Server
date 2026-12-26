export function generateStaffId(sequence: number): string {
  if (sequence > 9999) {
    throw new Error("Staff ID limit exceeded");
  }

  return String(sequence).padStart(4, "0");
}