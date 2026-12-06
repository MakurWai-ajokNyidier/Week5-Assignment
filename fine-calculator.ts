export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {

  if (
    !(dueDate instanceof Date) ||
    !(returnDate instanceof Date) ||
    isNaN(dueDate.getTime()) ||
    isNaN(returnDate.getTime())
  ) {
    throw new Error("Invalid date provided");
  }

  if (ratePerDay < 0) {
    throw new Error("Fine rate cannot be negative");
  }

  const due = Date.UTC(
    dueDate.getUTCFullYear(),
    dueDate.getUTCMonth(),
    dueDate.getUTCDate(),
  );

  const returned = Date.UTC(
    returnDate.getUTCFullYear(),
    returnDate.getUTCMonth(),
    returnDate.getUTCDate(),
  );

  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const overdueDays = Math.max(
    0,
    Math.ceil((returned - due) / millisecondsPerDay),
  );

  return Number((overdueDays * ratePerDay).toFixed(2));
}