// Q1: Check Even or Odd
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
console.log("Q1:", checkEvenOdd(7));


// Q2: Reverse a String
function reverseString(str) {
    let result = "";
    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }
    return result;
}
console.log("Q2:", reverseString("hello"));


// Q3: Largest number in array
function findLargest(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log("Q3:", findLargest([2, 9, 4, 1]));


// Q4: Palindrome check
function isPalindrome(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return str === reversed;
}
console.log("Q4:", isPalindrome("madam"));


// Q5: Remove duplicates
function removeDuplicates(arr) {
    let unique = [];
    for (let i = 0; i < arr.length; i++) {
        if (!unique.includes(arr[i])) {
            unique.push(arr[i]);
        }
    }
    return unique;
}
console.log("Q5:", removeDuplicates([1, 2, 2, 3, 4, 4]));


// Q6: Character frequency
function charFrequency(str) {
    let freq = {};
    for (let i = 0; i < str.length; i++) {
        let ch = str[i];
        if (freq[ch]) {
            freq[ch]++;
        } else {
            freq[ch] = 1;
        }
    }
    return freq;
}
console.log("Q6:", charFrequency("hello"));


// Q7: Calculator
function calculator(a, b, op) {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") return a / b;
    return "Invalid operator";
}
console.log("Q7:", calculator(10, 5, "+"));


// Q8: Sort array without sort()
function sortArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}
console.log("Q8:", sortArray([5, 2, 8, 1]));


// Q9: Cart system
let cart = [];

function addItem(name, price) {
    cart.push({ name: name, price: price });
}

function getTotal() {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price;
    }
    return total;
}

addItem("Shirt", 500);
addItem("Shoes", 1000);
console.log("Q9:", cart, "Total:", getTotal());


// Q10: Quiz scoring
function calculateScore(user, correct) {
    let score = 0;
    for (let i = 0; i < user.length; i++) {
        if (user[i] === correct[i]) {
            score++;
        }
    }
    return score;
}

console.log("Q10:", calculateScore(["A", "B", "C"], ["A", "C", "C"]));