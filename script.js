function stringtoNumber(string) {
    let hashcode = 0;
    for(let i = 0; i < string.length; i++) {
        hashcode += string.charCodeAt(i);
    }

    return hashcode;
}

function hash(name, surname) {
    console.log(stringtoNumber(name));
    console.log(stringtoNumber(surname));
    return stringtoNumber(name) + stringtoNumber(surname);
}

console.log(hash("nasrin" , "thaiba")) //1268 this is a bucket


function stringtoDiffNumber(string) {
    let hashcode = 0;
    const primeNumber = 31;

    for(let i = 0; i < string.length; i++) {
        hashcode = primeNumber * hashcode + string.charCodeAt(i)
    }

    return hashcode;
}

console.log(stringtoDiffNumber("sara")); //3522813
console.log(stringtoDiffNumber("rasa")); //3493053

console.log(stringtoDiffNumber("sara") % 16); //13
console.log(stringtoDiffNumber("rasa") % 16); //13
// both store as linkedlist in bucket 13 because both have different key