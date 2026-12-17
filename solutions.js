// JavaScript Assessment Solutions (Questions 1–1

// Q1. Even or Odd
let num = 10;
if (num % 2 === 0) {
console.log("Even");
} else {
console.log("Odd");
}


// Q2. Largest of Three Numbers
   let a = 10;
   let b = 25;
   let c = 15;
   if (a >= b && a >= c) {
   console.log(a);
    } else if (b >= a && b >= c) {
     console.log(b);
      } else {
    console.log(c);
}


// Q3. Reverse a String
    let str = "Hello";
     let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
     reversed += str[i];
        }
       console.log(reversed);

// Q4. Palindrome Check
     let str = "madam";
      let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
     }
    if (str === reversed) {
     console.log("Palindrome");
      } else {
     console.log("Not a Palindrome");
    }

// Q5. FizzBuzz from 1 to 100
    for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
        }
      else if (i % 3 === 0) {
     console.log("Fizz");
      }
    else if (i % 5 === 0) {
    console.log("Buzz");
     }
    else {
    console.log(i);
       }
}



// Q6. Sum of Array
      let arr = [10, 20, 30, 40, 50];
      let sum = 0;
     for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
}
    console.log("Sum:", sum);

// Q7. Second Largest Distinct Number
      let arr = [10, 40, 20, 50, 30];
       let largest = arr[0];
       let secondLargest = arr[0];
       for (let num of arr) {
       if (num > largest) {
     secondLargest = largest;
     largest = num;
      }
   else if (num > secondLargest && num !== largest) {
secondLargest = num;
}
}
console.log("Second Largest:", secondLargest)

// Q8. Count Vowels
     let str = "Hello World";
      let count = 0;
  for (let char of str.toLowerCase()) { if ("aeiou".includes(char)) {
    count++;
   }
    }
console.log("Vowels:", count)

// Q9. Remove Duplicates from Array
     let arr = [10, 20, 10, 30, 20, 40];
let num = [...new Set(arr)];
console.log(num);

// Q10. Prime Number Check
    let num = 7;
  let isPrime = true;
  if (num <= 1) {
  isPrime = false;
}
for (let i = 2; i <= Math.sqrt(num); i++) {
if (num % i === 0) {
isPrime = false;
break;
}
}
if (isPrime) {
console.log("Prime Number");
} else {
console.log("Not a Prime Number");
}
