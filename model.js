function blocks(text) {
  if (typeof text !== "string" || text.length > 16000)
    throw new RangeError("Use up to 16,000 characters.");
  return text
    .replace(/\r\n?/g, "\n")
    .trim()
    .split(/\n[ \t]*\n+/)
    .filter(Boolean)
    .map((block) =>
      block
        .split("\n")
        .map((v) => v.trim())
        .filter(Boolean),
    );
}
function calculate(text, keyword = "", low = false) {
  const rows = [],
    invalid = [],
    buckets = new Map();
  let total = 0;
  blocks(text).forEach((card, i) => {
    const header = card[0].match(/^(\d{4}-\d\d-\d\d)\s*·\s*([1-5])\/5$/);
    if (!header || card.length < 2) {
      invalid.push(i + 1);
      return;
    }
    const date = header[1],
      rating = +header[2],
      parsed = new Date(date + "T00:00:00Z");
    if (!Number.isFinite(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== date) {
      invalid.push(i + 1);
      return;
    }
    const comment = card.slice(1).join(" ");
    if (!comment.toLowerCase().includes(keyword.trim().toLowerCase()) || (low && rating > 3))
      return;
    rows.push({ date, rating, comment });
    total += rating;
    const key = date.slice(0, 7);
    const group = buckets.get(key) || { sum: 0, count: 0 };
    group.sum += rating;
    group.count++;
    buckets.set(key, group);
  });
  const months = [...buckets.keys()]
    .sort()
    .map((key) => ({
      month: key,
      count: buckets.get(key).count,
      mean: buckets.get(key).sum / buckets.get(key).count,
    }));
  return { rows, invalid, months, mean: rows.length ? total / rows.length : null };
}
if (typeof module !== "undefined") module.exports = { calculate };
