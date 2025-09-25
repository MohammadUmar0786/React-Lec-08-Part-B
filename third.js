// Main point (Previous same example modified):-
// Means, can do same second.js work in this below way also:-
// Closure introduced:-

let b=20;
function greet(){
    let a=10
    function meet(){
        console.log(a);
    }
    return meet; 
}
const num = greet();
num(); // No error, possible due to "closure"
// return meet => isse meet ka refrence niche greet ke pass aajyega jisko hum num m daal diya.
// num() => num ko call kiya hune mtlb indirectly meet ko hi call kiya.

