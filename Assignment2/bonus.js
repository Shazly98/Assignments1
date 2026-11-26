/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function (arr, k) {
  let missing = 0;

  for (let i = 1; missing < k; i++) {
    if (!arr.includes(i)) {
      missing = missing + 1;
    }

    if (missing === k) {
      return i;
    }
  }
};
