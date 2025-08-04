//1 swap two var
let a=2;
let b =3;
let temp =a ;
a=b;
b=temp;

//2 Check if a Number is Odd or Even
let section_a=[];
let section_b=[];

function check(Number){
let Number;
if (Number % 2== 0)
console.log(section_a.push(Number))
else
    console.log(section_b.push(number))
}

console.log(section_a);
console.log(section_b);

//3 Factorial of a Number
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

//4 Palindrome Check
function palindromeCheck(str) {
  const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleanStr === cleanStr.split('').reverse().join('');
}

//5 Find the Largest of Three Numbers
function largest(a,b,c){
return Math.max(a,b,c);    
}

//6 Fibonacci Sequence
function fibonacci(n) {
    let f ;
    for(i=0 ; i<=n ; i++){
      f=i
    }
    return f ;
    } /*i dont understand it */

//7 Sum of Digits
function sumOfDigits(number) {
  let sum = 0;
  const digits = Math.abs(number).toString().split('');

  for (let digit of digits) {
    sum += parseInt(digit, 10);
  } 
  return sum;
}

//8 Check Prime Number
function prime(n){
    if (n>1) {
        console.log(n)
    }
    for (i=2 ; i<n ; i++)
    {
        if (n % i ===0)
            return false;
    }
    return true;
}

//9 Reverse a String
function reverse(str){
    return str.split('').reverse().join('')
}

//10 Find the Factorial of a Number Using a Loop
function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  
  return result;
}

//11 Find the GCD of Two Numbers
function gcd (a,b){
    a=Math.abs(a);
    b=Math.abs(b);

    while (b!==0)
    {
        let g =b ;
        b=a%b;
        a=g;
    }
    return a ;
}

12//Check if a Number is Perfect
function perfect(n){
    let sum =0;
    for (i=0 ; i<n ; i++){
        a = i /n ;
        sum = sum+a
    }
    return sum ; 
}

//13 Find the LCM of Two Numbers
function lmc (a,b){
    a = Math.abs(a);
    b = Math.abs(b);
    
    let max = Math.max(a, b);
    let min = Math.min(a, b);
    let lcm = max;
  
    while (lcm % min !== 0) {
        lcm += max;
    }
    
    return lcm;
}

//14 Remove Duplicates from an Array

function removeDup(array){
return [...new Set(array)];
}

//15 Sum of Elements in an Array 
 function sumArr (array){
     let sum = 0;
    for (i =0 ; i < array.length ; i++){
        sum += Array[i];
    }
    return sum ; 
 }

//16 Find the Maximum Number in an Array
function maxArr(array){
   return Math.max(...arr); 
}

//17 Find the Minimum Number in an Array
function minArr(arr) {
  return Math.min(...arr);
}

//18 Find the Common Elements Between Two Arrays 
function commonEle(arr1, arr2) {
  return arr1.filter(item => arr2.includes(item));
}

//19 Count the Occurrences of a Value in an Array
function count(arr, n) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === n ) {
      count++;
    }
  }
  return count;
}

//20 Find the Index of an Element in an Array
function find(arr,n){
    let f ;
    for (let i = 0; i < arr.length; i++) {
    if (arr[i] === n ) {
    return i ; 
    }
  }

}

//21 Sort an Array in Ascending Order
function sortAsc(arr) {
  return arr.sort((a, b) => a - b);
}

//22 Convert a String to an Array 
const str = "Sara";
const arr = str.split("");
console.log(arr);

//23 Join an Array into a String
const arr = ['s', 'a', 'r', 'a'];
const str = arr.join('');
console.log(str); 

//24 Find the Length of a String
const str ="sara";
const length=str.length;
console.log(length); 

//25 Convert a String to Uppercase
function convertUp(str){
    return str.toUpperCase();
}

//26 Convert a String to Lowercase
function convertLow(str){
    return str.toLowerCase();
}

//27 Check if a String Contains a Substring
function containsSubstring(mainStr, subStr) {
  return mainStr.includes(subStr);
}

//28 Remove Whitespace from a String
function tirmSapce(str) {
  if (typeof str !== 'string') {

  return str.trim();
}
}

//29 Get the Character at a Specific Index in a String
function getChar (str , Index){
      return str.substring(index, index + 1);
}

//30 Check if a String Starts with a Specific Substring
function emailStartsWith(email, substring) {
   return email.toLowerCase().startsWith(substring.toLowerCase());
}

//31 Check if a String Ends with a Specific Substring
function fileEnds(file, substring) {
   return file.toLowerCase().endsWith(substring.toLowerCase());
}

//32 Extract a Substring from a String
function extractWithSlice(str, start, end) {
  return str.slice(start, end);
}




