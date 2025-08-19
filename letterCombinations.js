/**
 * @param {string} digits
 * @return {string[]}
 */

var letterCombinations = function (digits) {
  const result = [];
  if (digits) {
    buildStr(0, "", digits, result);
  }
  return result;
};

function buildStr(currentDigitsIndex, currentString, digits, results) {
  if (digits.length === currentString.length) {
    return results.push(currentString);
  }
  const currentDigit = digits[currentDigitsIndex];
  const currentDigitChars = digitsLettersMap.get(currentDigit);
  for (const char of currentDigitChars) {
    buildStr(currentDigitsIndex + 1, currentString + char, digits, results);
  }
}

const digitsLettersMap = new Map(
  Object.entries({
    2: "abc",
    3: "def",
    4: "ghi",
    5: "jkl",
    6: "mno",
    7: "pqrs",
    8: "tuv",
    9: "wxyz",
  })
);
