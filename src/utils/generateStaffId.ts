
export function generateStaffId(
  organizationCode: string,
  sequence: number,
): string {
  if (sequence < 1 || sequence > 9999) {
    throw new Error("Staff ID limit exceeded");
  }

  if (!/^[A-Z]{3}$/.test(organizationCode)) {
    throw new Error("Invalid organization code");
  }

  return `${organizationCode}${String(sequence).padStart(4, "0")}`;
}
