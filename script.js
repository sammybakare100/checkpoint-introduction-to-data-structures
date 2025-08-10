function sumOfDistinctElements(arr1, arr2) {
  let sum = 0;

  // Check for elements only in arr1
  arr1.forEach((el) => {
    if (!arr2.includes(el)) {
      sum += el;
    }
  });

  // Check for elements only in arr2
  arr2.forEach((el) => {
    if (!arr1.includes(el)) {
      sum += el;
    }
  });

  return sum;
}

// Example
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];

console.log("Sum of distinct elements:", sumOfDistinctElements(set1, set2)); // Output: 13

// problem 2

function dotProductProc(v1, v2, resultObj) {
  resultObj.value = 0;
  for (let i = 0; i < v1.length; i++) {
    resultObj.value += v1[i] * v2[i];
  }
}

function checkOrthogonalityProc(pairs) {
  pairs.forEach((pair, index) => {
    const result = { value: 0 };
    dotProductProc(pair[0], pair[1], result);
    if (result.value === 0) {
      console.log(`Pair ${index + 1} is orthogonal.`);
    } else {
      console.log(`Pair ${index + 1} is NOT orthogonal.`);
    }
  });
}

//problem 2

function dotProductProc(v1, v2, resultObj) {
  resultObj.value = 0;
  for (let i = 0; i < v1.length; i++) {
    resultObj.value += v1[i] * v2[i];
  }
}

function checkOrthogonalityProc(pairs) {
  pairs.forEach((pair, index) => {
    const result = { value: 0 };
    dotProductProc(pair[0], pair[1], result);
    if (result.value === 0) {
      console.log(`Pair ${index + 1} is orthogonal.`);
    } else {
      console.log(`Pair ${index + 1} is NOT orthogonal.`);
    }
  });
}
