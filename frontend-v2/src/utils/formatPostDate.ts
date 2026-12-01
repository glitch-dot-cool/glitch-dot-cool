export function formatPostDate(
  iso: string,
  style: "long" | "short" | "monthYear" = "long",
): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }

  if (style === "short") {
    return `${date.getMonth() + 1}-${date.getDate()}-${String(
      date.getFullYear(),
    ).slice(-2)}`;
  }

  if (style === "monthYear") {
    return date.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
      day: "2-digit",
    });
  }

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
