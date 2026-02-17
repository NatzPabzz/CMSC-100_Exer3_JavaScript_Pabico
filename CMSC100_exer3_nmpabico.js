function validatePassword(x,y) {
let pass1 = x.split("");
let pass2 = y.split("");

let compare1 = [];
let compare2 = [];

var Ccheck = 0;
var Ncheck = 0;
var check = 0;

let alpha = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];
let Calpha = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];
let num = [1,2,3,4,5,6,7,8,9,0];

if(pass1.length >= 8 && pass2.length >= 8){
pass1.forEach((p1, index) => {
    alpha.forEach((a1, index) => {
        if(a1 = p1){
        compare1.push(p1);
        check++;
    }})
    Calpha.forEach((ca1, index) => {
    if(ca1 = p1){
        compare1.push(p1);
        Ccheck++;
    }})
    num.forEach((n1, index) => {
    if(n1 = p1){
        compare1.push(p1);
        Ncheck++;
    }})
})

if(check == 0 || Ccheck == 0 || Ncheck == 0){
    console.log("Password should contain at least 1 UpperCase, 1 lowercase, and 1 number");
    return 0;
}


pass2.forEach((p2, index) => {
    check = 0;
    Ccheck = 0;
    Ncheck = 0;
    alpha.forEach((a1, index) => {
    if(a1 = p2){
        compare2.push(p2);
    }})
    Calpha.forEach((ca1, index) => {
    if(ca1 = p2){
        compare2.push(p2);
    }})
    num.forEach((n1, index) => {
    if(n1 = p2){
        compare2.push(p2);
    }})
})

compare1.forEach((c1, index) => {
    if(c1 != compare2[index]){
        console.log("Password inputed is wrong");
        return 0;
    }
})

console.log("Password is valid!");
return 1;

}
else{
    console.log("Password is not 8 characters long");
    return 0;
}
}

function reversePassword(x) {
    let pass = x.split();
    let reverse = [];

    pass.forEach((pass, index) => {
        reverse.push(pass);
    })

    return pass = reverse.join("");
}

function storePassword(n,x,y) {
    if(validatePassword(x,y) == 1){
        let reverse = reversePassword(x);
        let result = {n:reverse}
        return result;
    }
    else{
        let result = {n:x}
        return result;
    }
}

validatePassword("helloworld", "hello");
validatePassword("hello", "hello");
validatePassword("hello1234", "hello1234");
validatePassword("Hello1234", "Hello1234")
validatePassword("HELLO1234", "HELLO1234");

storePassword("John", "Pass1234", "Pass1234"); 
storePassword("John", "Pass123", "Pass12345");