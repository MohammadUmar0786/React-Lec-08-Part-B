// Let's understand Closures:-

// Normal basic js:-

let b=20;
function greet(){
    let a=10;
    let c="Rahul";
    console.log(a); // No error
    console.log(b); // No error (Bhaar waale ko andar access kr skte h)
}
console.log(c); // Error -> ReferenceError: c is not defined (Andar waale ko bhaar access nhi kr skte)
greet()



