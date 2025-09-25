// Basic js:-

let b=20;
function greet(){
    let a=10
    function meet(){
        console.log(a);
    }
    meet()
}
greet() // No error

/* Yha upar greet fn call hua andar gye aur andar meet fn call
hoya hua h jo a ki value print kr rha h, ok no issue */

/* Now, check same this example in "third.js" */