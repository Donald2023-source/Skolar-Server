export function generateStudentId(
  sequence: number,
  admissionYear: number,
): string {
  const paddedSequence = String(sequence).padStart(5, "0");

  return `SK-${admissionYear}-${paddedSequence}`;
}
