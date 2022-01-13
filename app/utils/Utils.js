import setObjectValue from "set-value";

function isNumber(str) {
  return /^\+?\d+$/.test(str);
}

function toFancyDate(timestamp) {
  if (!timestamp) {
    return "-";
  }
  let date = new Date(timestamp * 1000);
  return date.toLocaleDateString("default", { year: "numeric", month: "long", day: "numeric" });
}

function random(size) {
  return Math.random()
    .toString(36)
    .replace(/[^a-z]+/g, "")
    .substr(0, size);
}

function pad2(number) {
  return ("0" + number).slice(-2);
}

function truncate(fullStr, strLen) {
  if (fullStr.length <= strLen) return fullStr;
  let separator = "...";
  let sepLen = separator.length,
    charsToShow = strLen - sepLen,
    frontChars = Math.ceil(charsToShow / 2),
    backChars = Math.floor(charsToShow / 2);

  return fullStr.substr(0, frontChars) + separator + fullStr.substr(fullStr.length - backChars);
}

export default {
  isNumber,
  toFancyDate,
  random,
  truncate,
  pad2,
  setObjectValue,
};
