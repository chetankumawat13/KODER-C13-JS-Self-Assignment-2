// 🔁 Topic 2: Loops (20 Questions)
// 🟢 Beginner (1–10)

// 1️⃣ Print numbers from 1 to 10.

// for(let i = 1; i <= 10; i++){
//     console.log(i);
// }

// let i = 1;
// while(i <= 10){
//     console.log(i);
//     i++;
// }





// 2️⃣ Print even numbers between 1 and 50.

// for(i = 2; i <= 50; i+=2){
//     console.log(i);
// }

// for(i = 1; i <= 50; i++){
//     if(i % 2 === 0) console.log(i);
// }

// let i = 2;
// while(i <= 50){
//     console.log(i);
//     i+=2;
// }




// 3️⃣ Print odd numbers between 1 and 50.

// for(let i = 1; i <= 50; i+=2){
// console.log(i);
// }

// let i = 1;
// while(i <= 50){
//     console.log(i);
//     i+=2;
// }


// 4️⃣ Print sum of first N natural numbers.

// let N = 30;
// let sum = 0;
// for(let i = 1; i <= N; i++){
//     sum = sum + i
// }
// console.log(sum);

// let N = 39;
// let i = 1;
// sum = 0;
// while(i <= N){
//     sum = sum + i;
//     i++;
// }
// console.log(sum);


// 5️⃣ Print multiplication table of a given number.

// let num = 20;
// for(let i = 1; i <=20; i++){
//     console.log(`${num} x ${i} = ${i * num}`);
// }

// let i = 1;
// let num = 30;
// while(i <= num){
//     console.log(`${num} x ${i} = ${i * num}`);
//     i++;
// }


// 6️⃣ Print factorial of a number.


// let mult = 1;
// let num = 5;
// for(let i = 1; i <= num; i++){
//     mult = mult * i;
// }
// console.log(mult);


// let i = 1;
// let mult = 1;
// let num = 8;
// while(i <= num){
//     mult = mult * i;
//     i++;
// }
// console.log(mult);




// 7️⃣ Print all numbers from N down to 1 (reverse loop).

// let N = 123;
// for(let i = N; i >= 1; i--){
//     console.log(i);
// }

// let i = 128;
// while(i >= 1){
//     console.log(i);
//     i--;
// }





// 8️⃣ Count the number of digits in a given number.

// let num = 3450;
// let count = 0;
// while(num > 0){
//     num = Math.floor(num/10);
//     count++
// }
// console.log(count);




// 9️⃣ Calculate the sum of digits of a number.

// let num = 328;
// let sum = 0;
// while(num > 0){
//     digit = num % 10;
//     sum = sum + digit;
//     num = Math.floor(num/10);
// }
// console.log(sum);



// 🔟 Reverse a given number (e.g. 123 → 321).

// let num = 54321;
// let reverse = 0;
// while(num > 0){
//     let digit = num % 10;
//     reverse = (reverse * 10) + digit;
//     num = Math.floor(num/10)
// }
// console.log(reverse);





// 🟠 Intermediate (11–20)

// 11️⃣ Check if a number is a palindrome.

// let num = 1221;
// let orginalNum = num;
// let reverse = 0;
// while(num>0){
//    let digit = num % 10;
//    reverse = (reverse * 10) + digit;
//    num = Math.floor(num/10);
// }
// if(orginalNum === reverse){
//     console.log(`${orginalNum} is a palindrome no.`);
// }else{
//     console.log(`${orginalNum} is not a palindrome no.`);
// }



// // 12️⃣ Check if a number is an Armstrong number.

// let num = 153;
// let orginalNum = num;
// let sum = 0;
// while(num > 0){
//     let digit = num % 10;
//     sum  = sum + (digit**3);
//     num = Math.floor(num/10);
// }
// if(orginalNum == sum){
//     console.log("Armstrong no.");
// }else{
//     console.log("not armstrong no.");
// }




// 13️⃣ Print the Fibonacci series up to N terms.

// let i = 1;
// let n = 10;
// let a = 0;
// let b = 1;
// while(i <= n){
//     console.log(a);
//     let next = a + b;
//     a = b;
//     b = next;
//     i++;
// }


// // 14️⃣ Find the LCM and GCD of two numbers.
// let a = 12;
// let b = 18;
// let x = a;
// let y = b;

// while(b !== 0){
//     let temp = b;
//     b = a % b;
//     a = temp;
// }
// let gcd = a;
// let lcm = (x * y)/ gcd;
// console.log(`gcd is ${gcd} and lcm = ${lcm}`);



// 15️⃣ Find all prime numbers between 1 to 100.

for(let num = 2; num <= 100; num++){
    let i;
    for( i = 2; i <= Math.sqrt(num); i++){
        if(num % i === 0){
            break;
        }
    }
    if(i > Math.sqrt(num)){
        console.log(num);
    }
}


// 16️⃣ Check if a number is prime or not.
// 17️⃣ Print the pattern of stars (e.g., pyramid or square).
// 18️⃣ Find the sum of even and odd digits separately.
// 19️⃣ Count how many prime digits a number has.
// 20️⃣ Check if a number is a strong number (sum of factorial of digits = number).