/*Create a function or callable object that takes an integer as
 an argument and returns "Even" for even numbers or "Odd" for odd 
 numbers. 
The function should also return "Even" or "Odd" when 
accessing a value at an integer index.*/
function evenOrOdd(n) {
  return n % 2 === 0 ? "Even" : "Odd";
}

const handler = {
  apply(target, thisArg, args) {
    return target(args[0]);
  },
  get(target, prop) {
    return target(Number(prop));
  }
};

const eo = new Proxy(evenOrOdd, handler);

// Tests
console.log(eo(2));   // "Even"
console.log(eo(3));   // "Odd"

console.log(eo[10]);  // "Even"
console.log(eo[7]);   // "Odd"




/*Factorials are often used in probability and are used as an introductory problem for looping constructs. In this kata you will be summing together multiple factorials.

Here are a few examples of factorials:

4 Factorial = 4! = 4 * 3 * 2 * 1 = 24

6 Factorial = 6! = 6 * 5 * 4 * 3 * 2 * 1 = 720 */
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function sumFactorials(arr) {
  let sum = 0;
  
  for (let num of arr) {
    sum += factorial(num);
  }
  
  return sum;
}






/*If we list all the natural numbers below 10 that are multiples of 3 or 5, we get 3, 5, 6 and 9. The sum of these multiples is 23.

Finish the solution so that it returns the sum of all the multiples of 3 or 5 below the number passed in.

Additionally, if the number is negative, return 0.

Note: If a number is a multiple of both 3 and 5, only count it once.

Courtesy of projecteuler.net (Problem 1)*/
function solution(number) {
  if (number < 0) return 0;

  let sum = 0;

  for (let i = 0; i < number; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
      sum += i;
    }
  }

  return sum;
}








/*Ava, Mark, Sheila, and Pete are at a party. However, Ava and Sheila are only staying if there are at least 4 people, Pete is only staying if there's at least 1 person, and Mark is only staying if there are at least 5 people. Therefore, Mark leaves, which makes Ava and Sheila leave, and Pete is left alone.

Given an array with the preferences of every person at a party for the minimum number of people present, determine how many people will stay.

Examples
[4, 5, 4, 1] ➞ 1
# Ava's minimum number is 4, Mark's is 5, Sheila's is 4, and Pete's is 1.
# Only 1 person (Pete) stays.

[10, 12, 15, 15, 5] ➞ 0

[2, 1, 2, 0] ➞ 4*/

function partyPeople(arr) {
  let people = arr.length;

  let changed = true;

  while (changed) {
    changed = false;

    const staying = arr.filter(min => min <= people);

    if (staying.length !== people) {
      people = staying.length;
      arr = staying;
      changed = true;
    }
  }

  return people;
}