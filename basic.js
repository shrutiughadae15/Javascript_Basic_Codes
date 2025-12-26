// function checkEvenOdd(num){
//     if(num % 2==0){
//         console.log("Number is even");
//     }
//     else {
//         console.log("Number is odd");
//     }
// }

// checkEvenOdd(2);
// checkEvenOdd(7);




// function checkAge(age){
//     if(age>=18){
//         console.log("Eligible for Vote");
//     }
//     else{
//           console.log(" Not Eligible for Vote")
//     }
// }

// checkAge(21);


// function findGreater(a,b){
//     if(a>b){
//         console.log("a is greater");
//     }
//     else if(a<b){
//         console.log("b is greater");
//     }
//     else{
//         console.log("a and b are equal");
//     }
// }

// findGreater(6,7)


// function checkPassFail(marks){
//     if(marks>=40){
//         console.log("Pass");
//     }
//     else{
//         console.log("Fail");
//     }
// }

// checkPassFail(45);


// function checkTemperature(temp){
//     if(temp>30){
//        console.log("Fail");
//     }
//     else if(temp==20 & temp==30){
//              console.log("Normal");
//     }
//     else{
//      console.log("Cold");
//     }

//     }
// checkTemperature(30);

// Write a function printNumbers(n)
// → Print numbers from 1 to n using a loop.

// function printNumbers(n){
//     for(let i=0;i<=n;i++){
//         console.log(i);
//     }
// }
// printNumbers(5);


// Create a function printTable(num)
// → Print multiplication table of num (1–10).

// function printTable(n){
//     let num=0;
//     for(let i=1;i<=n;i++){
//           num=n*i;
//         console.log(num);
//     }
// }
// printTable(5);

// Write a function sumOfNumbers(n)
// → Return sum of numbers from 1 to n.
// function sumOfNumbers(n){
//     let sum=0;
//     for(let i=0;i<n;i++){
//          sum=(n *(n+1))/2;
//          console.log(sum)
//     }
// }
// sumOfNumbers(5);


// Create a function countDown(n)
// → Print numbers from n to 1.
// function countDown(n){
    
//     for(let i=n;i=1;i--){
//          console.log(i);
//     }
// }
// countDown(5);




// Write a function printEvenNumbers(n)
// → Print all even numbers between 1 and n.

// function printEvenNumbers(n){
//     for(let i=0;i<n;i++){
//         if(i%2==0){
//             console.log(i);
//         }
//     }
// }

// printEvenNumbers(10);



// Write a function countEvenOdd(n)
// → Count how many even and odd numbers exist from 1 to n.

// function countEvenOdd(n){
//     let ecount=0;
//     let ocount=0;

//     for(let i=0;i<n;i++){
//         if(i%2==0){
//            ecount++;
//         }
//         else{
//             ocount++;

//         }
      
//     }
//      console.log("count of even number is",ecount );
//        console.log("count of odd number is",ocount );
// }
// countEvenOdd(20);



// Create a function findLargest(arr)
// → Find the largest number in an array using loop and if–else.

// function findLargest(arr){
//     let max = 0;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>max){
//             max=arr[i];
//         }
//     }
//     console.log("larget element is",max)
// }

// findLargest([1,2,3,4,5,6]);


// function printPattern(n){
//     for(let rows=0;rows<n;rows++){
//         for(let cols=0;cols<rows+1;cols++){
//              process.stdout.write("* ");
//         }
//  console.log();
//     }
  
   
// }
// printPattern(6);





m