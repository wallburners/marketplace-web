function isNumber(str) {
  return /^\+?\d+$/.test(str);
}

export default {
  isNumber,
};
