//For output
/*window.alert("Welcome to PKMC BCA alert");
document.write("Welcome to PKMC BCA write");
console.log("Welcome to PKMC BCA console");
console.info("Welcome to PKMC BCA info");
console.warn("Welcome to PKMC BCA warn");
console.error("Welcome to PKMC BCA error");
*/

//For input using response
/*
var response=confirm("Are you 18+?");
if(response)
{
    alert("You are eligible to vote.");
}
else
{
    alert("You are not eligible to vote.")
}
*/

//For input using prompt
/*
var age=prompt("Enter your age");
if(age>=18)
{
    alert("You are eligible to vote.");
}
else
{
    alert("You are not eligible to vote.")
}
*/

/*
var A=prompt("Enter first element:");
var B=prompt("Enter second element:");
alert("The sum of A and B is" +(parseInt(A)+parseInt(B)));
*/

/* 
    write js program to take three input:
    two number and 
    one arithmetic operator and 
    calculate result based on given operator
 */

var A=prompt("Enter first element:");
var B=prompt("Enter second element:");
var O=prompt("Enter the operator:");
if(O=="+")
{
    alert("A+B="+(parseInt(A)+parseInt(B)));
}
else if(O=="-")
{
    alert("A-B="+(parseInt(A)-parseInt(B)));
}
else if(O=="*")
{
    alert("A*B="+(parseInt(A)*parseInt(B)));
}
else
{
    alert("A/B="+(parseInt(A)/parseInt(B)));
}