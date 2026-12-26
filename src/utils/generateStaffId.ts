/** Creates an ID associated with the supplied organization. */
export function generateStaffId(organizationId: string): string {
  const organizationCode = organizationId
    .trim()
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 8)
    .toUpperCase();

  if (!organizationCode) {
    throw new Error(
      "organizationId must contain at least one letter or number.",
    );
  }

  return `SCH-${organizationCode}`;
}
