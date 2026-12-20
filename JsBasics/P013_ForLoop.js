/*
Loop
===============
- Any code if you wanted to run multiple time then use loop

1.for loop
=================
- When number of iterations are fixed 
scenario: 
    -calendar/date picker days 30,31 feb 28/29
    -dropdown,list,menu with fixed number options
    

2.while loop
=================
- It is called entry controlled loop
- When number of iterations are not fixed

secnarios: 
    - Any action where number of steps are not fixed
    - pagination where number of pages are not fixed
    - Dynamic list/options

3.do-while loop
===================
- do while is exit controlled loop
- One time execution/iteration which is not based on condition status

scenario: 
one time iteration

Array/Object
===================
1.for...of loop
2.for...in loop


*/

console.log("Hello");
console.log("Hello");
console.log("Hello");
console.log("Hello");
console.log("Hello");

console.log("-----------");

for(let i=1;i<=5;i++)
{
    console.log("Hello");
    
}

console.log("----------");
//print 1 to 10 numbers

for(let i=1;i<=10;i++)
{
    console.log(i);
    
}

console.log("----------");
//print 10 to 1

for(let i=10;i>=1;i--)
{
    console.log(i);
    
}
console.log("-------------");

//for loop condition is always true: infinite
// for(;;)
// {
//     console.log('Hi');
    
// }


//Factorial of number
//5!=5*4*3*2*1=120


let fact=1;
for(let num=5;num>=1;num--)
{
   fact=fact*num;
}

console.log("Factorial of number 5 is: "+fact);

//sum of 100 natural numbers 
//1+2+3+4.....+100=5050

let sum=0;
for(let i=1;i<=100;i++)
{
    //sum=sum+i;
    sum+=i;

}

console.log("Sum of 100 natural numbers: "+sum);

//find all even number upto 25

for(let i=1;i<=25;i++)
{
    if(i%2===0)
    {
        console.log("Even number: "+i);
        
    }
}















