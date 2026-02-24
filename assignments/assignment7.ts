/*Write a program to perform the following tasks:
1. Count the total number of words in the sentence.
2. Print the sentence words in reverse order.
3. Convert the first character of each word to uppercase and print original sentence */

const originalString: string = "Java programming is fun and challenging";

let countWords: number = originalString.trim().split(/\s+/).length;

console.log("Total number of words in the sentence: " + countWords);

