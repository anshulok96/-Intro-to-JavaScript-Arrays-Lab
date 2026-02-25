/*
Exercise 1: Define an empty array

1) Create an empty array and assign it to a variable called `foods`.

Exercise 1 has been completed for you:
*/

const foods = [];  

console.log('Exercise 1 result:', foods);

// Add items to the array
foods.push('pizza');
foods.push('cheeseburger');

console.log('Exercise 2 result:', foods);
// Insert at the beginning
foods.unshift('taco');

console.log('Exercise 3 result:', foods);
// Retrieve 'pizza' using its index
const favFood = foods[1];

console.log('Exercise 4 result:', favFood);
// Insert 'tofu' at index 2 without removing anything
foods.splice(2, 0, 'tofu');

console.log('Exercise 5 result:', foods);
// Replace 'pizza' with 'sushi' and 'cupcake'
foods.splice(1, 1, 'sushi', 'cupcake');

console.log('Exercise 6 result:', foods);
// Create a new array with 'sushi' and 'cupcake'
const yummy = foods.slice(1, 3);

console.log('Exercise 7 result:', yummy);
// Find the index of 'tofu'
const soyIdx = foods.indexOf('tofu');

console.log('Exercise 8 result:', soyIdx);
// Join all elements with ' -> '
const allFoods = foods.join(' -> ');

console.log('Exercise 9 result:', allFoods);
// Check if 'soup' exists in the array
const hasSoup = foods.includes('soup');

console.log('Exercise 10 result:', hasSoup);
const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];

// Create empty array
const odds = [];

// Iterate through nums
for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 !== 0) {
        odds.push(nums[i]);
    }
}

console.log('Exercise 11 result:', odds);
// Create empty arrays
const fizz = [];
const buzz = [];
const fizzbuzz = [];

// Loop through nums
for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 3 === 0) {
        fizz.push(nums[i]);
    }

    if (nums[i] % 5 === 0) {
        buzz.push(nums[i]);
    }

    if (nums[i] % 3 === 0 && nums[i] % 5 === 0) {
        fizzbuzz.push(nums[i]);
    }
}

console.log('Exercise 12 Results:');
console.log('  fizz:', fizz);
console.log('  buzz:', buzz);
console.log('  fizzbuzz:', fizzbuzz);
// Get the last nested array
const numArrays = [
	[100, 5, 23],
	[15, 21, 72, 9],
	[45, 66],
	[7, 81, 90]
];

// Exercise 13
const numList = numArrays[numArrays.length - 1];

console.log('Exercise 13 result:', numList);

// Retrieve 66 from nested arrays

const num = numArrays[2][1];

console.log('Exercise 14 result:', num);
// Initialize total
let total = 0;

// Outer loop (each nested array)
for (let i = 0; i < numArrays.length; i++) {
    // Inner loop (each number inside nested array)
    for (let j = 0; j < numArrays[i].length; j++) {
        total += numArrays[i][j];
    }
}

console.log('Exercise 15 result:\n', total);
