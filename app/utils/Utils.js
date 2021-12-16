function isNumber(str) {
  return /^\+?\d+$/.test(str);
}

function toFancyDate(timestamp) {
  let date = new Date(timestamp * 1000);
  return date.toLocaleDateString("default", { year: "numeric", month: "long", day: "numeric" });
}

function random(size) {
  return Math.random()
    .toString(36)
    .replace(/[^a-z]+/g, "")
    .substr(0, size);
}

export default {
  isNumber,
  toFancyDate,
  random,
};
