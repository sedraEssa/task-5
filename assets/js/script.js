// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.
// Example:
// Input: "javascript" 
// Output: "tpircsavaj"
//or this inputs or "12345" or 12345 or java_script
const reverse =(text)=>{
    if(typeof text!=="string"){
        return "please enter the string"
    }
    let rev=""
    for (let i = text.length-1; i >= 0; i--) {
        rev+=text[i]
    }
    return rev
}
console.log("the reverse of the string is: " + reverse("javascript"))
// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.
// Example:
// Input: "madam" 
// Output: true
// Input: "hello"
// Output: false
// or this inputs  Madam or mad am
const palindromeCheck =(text)=> {
    if(typeof text!=="string"){
        return "please enter the string"
    }
    const word=text.toLowerCase()
    return reverse(word) === word}
console.log(`Is the word symmetrical or not? ${palindromeCheck("madam")}`)
// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.
// Example:
// Input: [1, 5, 3, 9, 2] 
// Output: 9
// or this inputs  [] or['a','b','c'] or [1,2,'a'] 
const array=[1, 5, 3, 9, 2]
function maximum (array){
    if (array.length === 0) {
        console.log("this array is empty");
        return null;
    }
    if (typeof array[0] !== "number") return null;
    let max=array[0]
    for(let i=1;i<array.length;i++){
        if (typeof array[i] !== "number") {
            console.log ("please enter numbers only")
            return null; 
        }
        if(array[i]>max){
            max=array[i]
        }
    }
    return max
}
const result = maximum(array);
if (result !== null) {
    console.log(`the max number in the array is : ${result}`);
}
// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5 
// Output: 120
//or this inputs  0 or -2 or 20000 or "sss"
// in the value 2000 the result is infinity you can use the BigInt(i)
function factorial (number){
    if(typeof number !== "number" || number<0 || number % 1 !== 0 ){return null}
    let result=1;
    for(let i=number ; i>0 ; i--){
        result *= i;
    }
    return result
}
const n=factorial(5)
if(n===null){
    console.log("invaild input")
}else{console.log(`the factorial of the number is : ${n}`)}
// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.
// Example:
// Input: 7 
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)
// or this inputs or 2.2 or "3"
function primeCheck (number){
    if(typeof number !== "number" || number % 1 !== 0 || number <=1 ){return false}
    for(let i=2 ; i*i<=number ; i++){ 
        if(number % i===0){
            return false
        }
    }
    return true
}
console.log(`is the number prime or not : ${primeCheck(10)}`)
// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
//or this inputs ["a","b","a"] or []

function undoubleArray(array){
    if (array.length === 0) {
        return "the array is empty";
    }
    let new_array=[]
    for(let i=0 ;i<array.length ; i++){
        let found=false
        for(let j=0 ;j<new_array.length;j++){
            if(array[i]===new_array[j]){
                found=true;
                break;
            }
        }
        if (found === false) {
            new_array[new_array.length] = array[i];
        }
    }
    return new_array
}
let arr=["a","b","a"]
console.log(`the new array without douplicate value is : ${undoubleArray(arr)}`)

// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55
const numbers = []
for (let i = 1; i <= 100; i++) {
    if(i !==20){
    numbers[numbers.length] = i;
    }
}
const findMissingNumber = (arr) => {
    let sum = 0
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i]
    }
    let n = arr.length + 1;
    // let n = 100;
    let total = (n * (n + 1)) / 2;
    return total - sum;
    // return 5050 - sum
}
console.log(`the missing number is : ${findMissingNumber(numbers)}`)
// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
// or this input 123 or ""
const Capitalize =(sentance)=>{
    if (typeof sentance !== "string") {
    return "please enter a string";
    }
    if (sentance.length === 0) {
        return "the sentence is empty";
    }
    let result =""
    for (let i = 0; i < sentance.length; i++) {
        if(i==0 || sentance[i - 1] == " "){
            result+=sentance[i].toUpperCase()
        }else{result+=sentance[i]}
    }
    return result 
}
const result1 = Capitalize("hello world from javascript");
if (result1 === "please enter a string" || result1 === "the sentence is empty") {
    console.log(result1);
} else {
    console.log(`The sentence after capitalization is: ${result1}`);
}
// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).
// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false
//or this input 12,33
function AnagramCheck(first_word, second_word) {
    if (typeof first_word !== "string" ||
    typeof second_word !== "string") {
    return false;
    }
    first_word = first_word.toLowerCase();
    second_word = second_word.toLowerCase();
    if (first_word.length !== second_word.length) {    return false;}
    let found_letter = [];
    for (let i = 0; i < second_word.length; i++) {
        found_letter[i] = false;
    }
    for (let i = 0; i < first_word.length; i++) {
        let found = false;
        for (let j = 0; j < second_word.length; j++) {
            if (first_word[i] === second_word[j] && found_letter[j] === false) {
                found_letter[j] = true;
                found = true;
                break;
            }
        }
        if (found === false) {
            return false;
        }
    }
    return true;
}
console.log(`Are the two words identical or not : ${AnagramCheck("hello","world")}`)
// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.
// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
//or this inputs [1, 2, 3], -2  or [1, 2, 3, 4], 2.5
function ChunkArray(array, size) {
    if (typeof size !== "number" || size % 1 !== 0 || size <= 0) {
        return "please enter a positive integer";
    }
    if (array.length === 0) {
        return "the array is empty";
    }
    let newArray = []
    let checkArray = []
    for (let i = 0; i < array.length; i++) {
        checkArray[checkArray.length] = array[i]
        if (checkArray.length == size) {
            newArray[newArray.length] = checkArray
            checkArray = []
        }
    }
    if (checkArray.length > 0) {
        newArray[newArray.length] = checkArray
    }
    return newArray
}
let inputarr=[1,2,3,4,5,6,7]
console.log("the result of the chunck function is  :", ChunkArray(inputarr, 2))
// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.
// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
const findPair=(array,number)=>{
    for (let i = 0; i < array.length; i++) {
        for (let j = i+1; j < array.length; j++) {
            if(array[i]+array[j]===number){
                return [array[i],array[j]]
            }
        }        
    }
    return null
}
let array_of_numbers=[10,5,2,7,8,3]
console.log("The two numbers are",findPair(array_of_numbers,10))
// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.
// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
// or this inputs [1, 2, 3], -1 or [1, 2, 3], 2.5 or [],2
function RotateArray(array,number){
    if (array.length === 0) return "The array is empty";
    if (typeof number !== "number" || number % 1 !== 0) return "Please enter an integer";
    if (number < 0) return "Please enter a positive number";
    if (number > array.length) {
    number = number % array.length;}
    let newarray=[]
    let j=0
    for (let i = number; i < array.length; i++) {
        newarray[j]=array[i]
        j++
    }
    for(let i=0;i<number;i++){
        newarray[j]=array[i]
        j++
    }
    return newarray
}
const Arr=[1,2,3,4,5]
console.log("the result of rotate arrat to the left is :",RotateArray(Arr,2))
// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).
// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
//or this inputs [5,5][5,5,5]
function findIntersection (array1,array2){
    let result=[]
    let indexResult=0
    for(let i=0;i<array1.length;i++){
        for(let j=0;j<array2.length;j++){
            if(array1[i]==array2[j]){
                let found=false                     
                for(let k=0;k<result.length;k++){     
                    if(result[k]==array1[i]){         
                        found=true                
                    }
                }
                if(!found){                         
                    result[indexResult]=array1[i]
                    indexResult++
                }
            }
        }
    }
    return result
}
let array1 = [1, 2, 3, 4 ];
let array2= [3, 4, 5, 6];
console.log(findIntersection(array1, array2));

// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.
// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }
// or this inputs "aaaa" or "abcabc" or 1234
function Frequemcy(word){
    if (typeof word !== "string") {
    return "Please enter a string";
}
    const result={}
    for (let i = 0; i < word.length; i++) {
        const test=word[i]
        if(result[test]==undefined){
            result[test]=1
        }
        else{
            result[test]=result[test]+1
        }
        
    }
    return result
}
console.log(Frequemcy("hello"))
// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.
// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]
// or this input [1, { a: 1 }, 2]
function Flatten (array){
    const result=[]
    let index=0
    for (let i = 0; i < array.length; i++) {
        const item_in_array=array[i]
        if(typeof item_in_array === "object" && item_in_array !==null  && item_in_array.length !== undefined){
            const flat=Flatten(item_in_array)
            for (let j = 0; j < flat.length; j++) {
                result[index]=flat[j]
                index++
            }
        }
        else{
            result[index]=item_in_array
            index++
        }
    }
    return result
}
console.log("the flatten array:", Flatten([1, [2, 3], [4, [5, 6]]]))

// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.
// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"
function findLongestWord(sentence){
    if (typeof sentence !== "string") {
    return "please enter a string"
    }
    let new_word=""
    let longest_word=""
    for (let i = 0; i < sentence.length; i++) {
        let word_char=sentence[i]
        if(word_char==" " || word_char == "," || word_char == "."){
            if(new_word.length>longest_word.length){
                longest_word=new_word
            }
            new_word=""
        }
        else{
            new_word+=word_char
        }
    }
    if(new_word.length >longest_word.length){
        longest_word=new_word
    }
    return longest_word
}
console.log(findLongestWord("The quick brown fox jumped over the lazy dog")) 


// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.
// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'
//or this inputs [1,1,2]
function FrequenntElement(array) {
    let freqElement=null
    let maxcount = 0
    for (let i = 0; i < array.length; i++) {
        const nowelement=array[i]
        let count = 1
        for (let j = i + 1; j < array.length; j++) {
            if (nowelement == array[j]) {
                count++
            }
        }
        if (count > maxcount) {
            maxcount = count
            freqElement = nowelement
        }
    }
    return freqElement;
}
let elem=['a', 'b', 'c', 'a', 'b', 'a']
console.log("the frequent element is:",FrequenntElement(elem))

// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.
// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

function sortArray(people){
    for (let i = 0; i < people.length; i++) {
        for (let j = 0; j < people.length-1; j++) {
            if(people[j].age>people[j+1].age){
                let r=people[j]
                people[j]=people[j+1]
                people[j+1]=r
            }
        }
    }
    return people
}
const people = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
];
console.log("the array after sorting is:",sortArray(people));
// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.
// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)
function  NonRepeating(sentence){
    for (let i = 0; i < sentence.length; i++) {
            let result=false
        for (let j = 0; j < sentence.length; j++) {
            if ( i !== j && sentence[i]==sentence[j]) {
                result=true
                break;
            }
        }
        if(!result){
            return sentence[i]
        }
    }
    return null
}
console.log(NonRepeating("swiss"))
// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.
// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]
function findDifference(firstArray,secontArray){
    let result=[]
    let found
    let index=0
    for (let i = 0; i < firstArray.length; i++) {
        found=false
        for (let j = 0; j < secontArray.length; j++) {
            if(firstArray[i]==secontArray[j]){
                found=true
                break
            }
        }
        if(found==false){
            result[index]=firstArray[i]
            index++
        }
    }
    for (let i = 0; i < secontArray.length; i++) {
        found=false
        for (let j = 0; j < firstArray.length; j++) {
            if(secontArray[i]==firstArray[j]){
                found=true
                break
            }
        }
        if(found==false){
            result[index]=secontArray[i]
            index++
        }
    }
    return result
}
let array11=['a','b','c'];
let array22=['c','d','e'];
console.log(findDifference(array11,array22))
