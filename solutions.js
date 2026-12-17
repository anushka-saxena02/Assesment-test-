// JavaScript Assessment Solutions (Questions 1–10)
// Submitted by: Anushka Saxena

// Q1. Even or Odd
function checkEvenOdd(num) {
  if (!Number.isInteger(num)) throw new Error("Please provide an integer.");
  return num % 2 === 0 ? "Even" : "Odd";
}

// Q2. Largest of Three Numbers
function largestOfThree(a, b, c) {
  return Math.max(a, b, c);
}

// Q3. Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Q4. Palindrome Check
function isPalindrome(str) {
  return str === reverseString(str) ? "Palindrome" : "Not a Palindrome";
}

// Q5. FizzBuzz from 1 to 100
function fizzBuzz() {
  const result = [];
  for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i);
  }
  return result;
}

// Q6. Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Q7. Second Largest Distinct Number
function findSecondLargest(arr) {
  const uniqueNumbers = [...new Set(arr)].sort((a, b) => b - a);
  return uniqueNumbers.length < 2
    ? "Second largest number does not exist."
    : uniqueNumbers[1];
}

// Q8. Count Vowels
function countVowels(str) {
  const matches = str.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

// Q9. Remove Duplicates from Array
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

// Q10. Prime Number Check
function isPrime(num) {
  if (!Number.isInteger(num) || num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Sample test cases
console.log("Q1:", checkEvenOdd(10)); // Even
console.log("Q2:", largestOfThree(10, 25, 15)); // 25
console.log("Q3:", reverseString("Hello")); // olleH
console.log("Q4:", isPalindrome("madam")); // Palindrome
console.log("Q5:", fizzBuzz()); // Results from 1 to 100
console.log("Q6:", sumArray([10, 20, 30, 40, 50])); // 150
console.log("Q7:", findSecondLargest([10, 40, 20, 50, 30])); // 40
console.log("Q8:", countVowels("Hello World")); // 3
console.log("Q9:", removeDuplicates([10, 20, 10, 30, 20, 40])); // [10, 20, 30, 40]
console.log("Q10:", isPrime(7) ? "Prime Number" : "Not a Prime Number"); // Prime Number
