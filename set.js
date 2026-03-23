let numbers = [1, 2, 2, 3, 4, 4, 5];

function number(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (result.includes(arr[i]) === false) {
      result.push(arr[i]);
    }
  }

  return result;
}

console.log(number(numbers));