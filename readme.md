<!-- Let's understand example of third.js file -->

<!--Problem Statement:- -->
=> fn poora chala memory allocate hui aur return meet waali lineke baad fn end ho gya, usko uss stack memory se release kr diya gya, but fhir bhi hum isko call kr pa rhe h num() krke, how this is possible ?? 

<!-- Reason:-->
=> Apne fn ko memory allocate hot h heap k andar, stack mein toh 
uska refrence rheta h, so agar wo chala bhi gya stack se toh koi problem nhi h, 
kuch nhi fhark padega bcoz wo heap mein to present h, same goes with
array, obj also aur Iska refrence toh humne pakad ke rkha hua h.

<!-- Closure fn -->
=> Now, Closure tells that:-
    => yhe meet wala jo fn h usko hum closure bola hua h
    => Yhe Closure ek essa special fn h jo jis jis variable ko
    access kr skta h, jese yha "a" h inn sabka "refrence" note
    krke rkh leta h bcoz future mein access kr skhu inn variables ko
    acc. to need 
 
=> Aur yhe jo hum return kr rhe h wo bas ussi fn ko return nhi kr rha, 
saath mein uss fn ka bhi refrence return kr rha h jisko yhe "a" variable use kr rha h.    

=> Means, In Short "Closure fn" unn sab variables aur usse related fn jo usko use kr rhe h unn 
sabka refence stored krke rkha h aur hume return krta h jab chaiye ho humko.*/

<!-- General Doubt -->
=> Direct call kr nhi skte kya  esse:- meet()
=> Aap esse direct meet() ko call nhi kr skte 
bcoz wo greet fn k andar h.

<!-- Closure fn summary -->
=> Closure fn say that mein jinko use kr ra hu variables aur
usse related fn unn sabka refrence laakr dunga, ab aap
bhale hi fn end ho gya ho uske baad bhi bhara se usko 
call kr skte h.

=> Apne iss third.js file ke example mein hum Kr toh direct skte the console.log greet fn mein hi print a & b but 
hume closure fn ke baare mein smjhna tha isliye yhe example liya.

<!-- Will use this "Closure fn" concept in
"Password generator fn" -->
<!-- But, why as project is working fine -->

=> Bcoz, Isee apna project badhiya optimized ho jaayega.

<!--Problem Statement for our project: -->
=> Jab bhi koi event triggered kr rhe h toh apne uss event k according useState fn jese setlength wgrh saare fn apne 
main fn ko call kr rhe h.
=> Isse uss fn aur uske andar likhe saari line of
code ko memory mil rhi h baar baar, aur isse kitna time lg rha h same fn ko baar baar memory mein create krne mein.
=> So, issi problem se hum bachna chaate h.

=> Means, kya iss fn ko baar baar craete hone se bacha skte h hum ?, kya mein ussi fn ko use kr skta h jo ek baar create hua h memory mein ?? Kyunki wapis se create krne mein khaafi time lgta h as fn bhi obj hi h aur usko memory wgrh allocate krni baar baar isse accha ek baar kro aur baar baar use kro.

=> Let's go to "Lec 08 (Part-B)" again to optimized our project.