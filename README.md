# Letter Combinations of a Phone Number

## Problem Description

Given a string containing digits from 2-9, return all possible letter combinations that the number could represent. The mapping of digits to letters (just like on the telephone buttons) is given below:

```
2: abc
3: def
4: ghi
5: jkl
6: mno
7: pqrs
8: tuv
9: wxyz
```

## Solution

This solution uses a **backtracking/recursive approach** to generate all possible combinations of letters for the given digits.

### Algorithm

1. **Base Case**: If the input string is empty, return an empty array
2. **Recursive Case**: For each digit, try all possible letters and recursively build combinations
3. **Termination**: When the current string length equals the input digits length, add the combination to results

### Time Complexity
- **Time**: O(4^N × N) where N is the length of the input string
  - 4^N because some digits (7, 9) have 4 letters
  - × N for string concatenation
- **Space**: O(N) for the recursion stack

## Usage

```javascript
// Example usage
const result = letterCombinations("23");
console.log(result); // ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]
```

## Examples

| Input | Output |
|-------|--------|
| `"2"` | `["a", "b", "c"]` |
| `"23"` | `["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]` |
| `"234"` | `["adg", "adh", "adi", "aeg", "aeh", "aei", "afg", "afh", "afi", "bdg", "bdh", "bdi", "beg", "beh", "bei", "bfg", "bfh", "bfi", "cdg", "cdh", "cdi", "ceg", "ceh", "cei", "cfg", "cfh", "cfi"]` |
| `""` | `[]` |

## Implementation Details

The solution consists of two main functions:

1. **`letterCombinations(digits)`**: Main function that initializes the result array and calls the recursive helper
2. **`buildStr(currentDigitsIndex, currentString, digits, results)`**: Recursive helper that builds combinations

The digit-to-letter mapping is stored in a `Map` for efficient lookups.

## Code Structure

```javascript
var letterCombinations = function(digits) {
  const result = [];
  if (digits) {
    buildStr(0, "", digits, result);
  }
  return result;
};
```

The recursive function builds strings character by character, exploring all possible paths through the digit-letter mappings.

## Edge Cases Handled

- Empty input string returns empty array
- Single digit returns array of single letters
- Multiple digits generate all possible combinations

## Related Problems

- [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/)
- [Combination Sum](https://leetcode.com/problems/combination-sum/)
- [Subsets](https://leetcode.com/problems/subsets/)

## Tags

- Backtracking
- Recursion
- String Manipulation
- Combinatorics
