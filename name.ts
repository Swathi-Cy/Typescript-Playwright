console.log("Hello TS");

//Declaring the variable and ts is statically typed language 
//which means, by the time you type only you get to know the error 
//whereas JavaScript is runtime based as we only know the err at the runtime

let dname: string;
dname = "NaveenAutomationLabs"

let snamme = "Hi"// here the type is decided in CompileTime not on Runtine

//Null and undefined can be added as datatypes here
let city: null = null;
let country: undefined = undefined;
//any is the type where a variable can be assigned to any type of 
let value: any = 80;
value = "Small";
value = null;


//void function
function printHello(): void {
    console.log("Hello")
}