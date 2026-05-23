//Example 1

let s ='hello world'
console.log("Total length of words:" +s.length)
let words=s.split(" ")
console.log("Split of array:"+s.split( " "))
let lastwords=words[words.length-1]
console.log("Length of last word:"+lastwords.length)

// example 2

let s1=" fly me to the moon "
let trimmed=s1.trim()
console.log("string of trim:"+trimmed)
let words1=trimmed.split(" ")
console.log("split of into array:"+words1)
let lastwords1=words1[words1.length-1]
console.log("Length of last word:"+lastwords1.length)

// example 3

function isAnagram(str1, str2){
    let word1=str1.replaceAll(" ","");
    let word2=str2.replaceAll(" ","");

    word1=word1.toLowerCase();
      word2=word2.toLowerCase();

      let stored1=word1.split("").sort().join("");
      let stored2=word2.split("").sort().join("");

      return stored1 === stored2;

}
console.log(isAnagram ('listen', 'silent') )
console.log( isAnagram('hello', 'world')  )

