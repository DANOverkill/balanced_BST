function arrayFix(arr) {
  let arrayNoDuplicates = [...new Set(arr)];
  let array = arrayNoDuplicates.sort((a, b) => a - b);
  return array;
}

export default arrayFix;
