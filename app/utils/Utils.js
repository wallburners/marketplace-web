import setObjectValue from "set-value";

function isNumber(str) {
  return /^\+?\d+$/.test(str);
}

function toFullYear(timestamp) {
  if (!timestamp) {
    return "";
  }
  return (new Date(timestamp * 1000)).getFullYear();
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

function truncate(fullStr = "", strLen) {
  if (fullStr.length <= strLen) return fullStr;
  let separator = "...";
  let sepLen = separator.length,
    charsToShow = strLen - sepLen,
    frontChars = Math.ceil(charsToShow / 2),
    backChars = Math.floor(charsToShow / 2);

  return fullStr.substr(0, frontChars) + separator + fullStr.substr(fullStr.length - backChars);
}

function getContainedSize(img) {
  let ratio = img.naturalWidth / img.naturalHeight;
  let width = img.height * ratio;
  let height = img.height;
  if (width > img.width) {
    width = img.width;
    height = img.width / ratio;
  }
  return [width, height];
}

function randomFloatRange(min, max) {
  return (Math.random() * (min - max) + max).toFixed(4);
}

function countdownFromNowToDate(timestamp) {
  let countDownDate = new Date(timestamp * 1000);
  let now = new Date().getTime();
  let left = countDownDate - now;

  let days = Math.floor(left / (1000 * 60 * 60 * 24));
  let hours = Math.floor((left % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((left % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((left % (1000 * 60)) / 1000);
  return {
    days: pad2(days),
    hours: pad2(hours),
    minutes: pad2(minutes),
    seconds: pad2(seconds),
    fancyText: `${days}j ${hours}h ${minutes}m`,
  };
}

function rareness(total, translation) {
  return translation.rareness.find(
    (d) => total >= ( d.min ?? 0 )
           && total <= ( d.max ?? Number.MAX_SAFE_INTEGER ),
  );
}

export default {
  getContainedSize,
  isNumber,
  countdownFromNowToDate,
  toFancyDate,
  toFullYear,
  random,
  randomFloatRange,
  truncate,
  pad2,
  setObjectValue,
  rareness,
};
