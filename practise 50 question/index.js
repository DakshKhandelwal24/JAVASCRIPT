// Question 1

// setTimeout(() => {
//     console.log("Exam Starts Now")
// },2000)

// Question 2
// const productPrices = [450, 780, 320, 900, 550, 670];
// a=productPrices.slice(1,4)
// console.log(a)

// Question 4
// const productPrices = [450, 780, 320, 900, 550, 670];
// let total = 0
// let minimum_price = productPrices[0]
// productPrices.forEach((price) => {
//     total=total+price;

// if (price<minimum_price){
//     minimum_price = price
// }
// })

// console.log("total =",total)
// console.log("minimum price = ",minimum_price)




// const productPrices = [450, 780, 320, 900, 550, 670];
// let total=0
// let minimum = productPrices[0]
// productPrices.forEach((a) => {
//     total=total+ a
// if (a<minimum){
//     minimum = a
// }})
// console.log("total is = ",total)
// console.log("minimum = ",minimum)


// Question 6

// const productPrices = [450, 780, 320, 900, 550, 670];
// let a = productPrices.filter((price) => price< 600);
// console.log(a.reverse())  

// aak a kar ka variable lena hi h jab bhi aak filter lo 




// Question 7

// const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
// let A = [...cities]
// let b = A.sort().reverse()
// b.push("Gandhinagar")
// console.log(b.join("-"))

// imp baat copy bana na ka lia [...variableName]


// Question 10



// const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
// A=[...cities]
// A.splice(0,2,"ahmedbad","mehasana")

// console.log(A)

// insert kuch nhi h items add kar na ka bol raha and also 
// splice ma 1st = start index 2nd = delete count and last ma itens add kar ta jao vo delete wala ka place pe jud jayaga
// so is ma 2 delete count tha to shurat ka 2 delete ho gaya inki place pe do new aa gaya
// and code print ho gaya 



// Question 12


// const productPrices = [450, 780, 320, 900, 550, 670];
// let A = [...productPrices];
// A.splice(3, 3);
// let result = A.concat([1100, 1300]);
// console.log(result);

// concat is a inbuilt function that does not to modify array
// koi aak variable lo usko = ma concat karao




// Question 14


// let cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
// let result = cities.filter((price) => price.length >7)
// console.log(result)



// har baaar aak new variable lo chaiya filter ho chaya concat ho 



// Question 17

// const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
// const a = cities.map((city) => {
//     return   city.toUpperCase() + " City"
// });
// // console.log([...a])
// console.log(JSON.stringify([...a]))


// Question 27


// const numbers = [12, 25, 8, 40, 15, 30];
// const a = numbers.reduce((sum,num) =>{
//     return (num*num) + sum
// })
// console.log(a)


// Question 29
// const numbers = [12, 25, 8, 40, 15, 30];
// const a = [...numbers]
// a.shift()
// a.pop()
// a.unshift(5)
// a.push(50)
// console.log(a)

// shift 1st ko remove karagaa and argument nhi lega
// pop last wala ko remove kara ga but argument nhi lega
// unshift argument lega aaur usko 1st ma add kara Ga
// push last ma element ko dala ga



// Question 32

// const numbers = [12, 25, 8, 40, 15, 30];
// let b = numbers.includes(15)
// console.log(b)


// Question 36

// const numbers = [12, 25, 8, 40, 15, 30];
// let b = numbers.indexOf(40)
// console.log(b)


// Question 40

// meathod 1
// const numbers = [12, 25, 8, 40, 15, 30];
// let b = [...numbers]
// let result = b.concat([100,200])
// console.log(result)



// meathod 2


// const numbers = [12, 25, 8, 40, 15, 30];
// let result = [...numbers, 100, 200];
// console.log(result);



// Question 42

// const numbers = [12, 25, 8, 40, 15, 30];
// const a = numbers.pop()
// console.log("Last=",a)
// const [...others]=numbers;
// console.log(others)

// pop return kar ta and list se bhi nikal detA H 
// remove return nhi kar ta h


// Question 8

// num=0
// if(num==0){
//     console.log("zero")   
// }else{
//     console.log("non zero")
// }


// Question 30

// temp = 32
// if (temp>=35){
//     console.log("Hot")
// }else if(temp>=25 && temp<35){
//     console.log('warm')
// }else{
//     console.log(Cool)
// }


// Question 48

// n = 45
// if(n%5==0 && n%9==0){
//     console.log("Divisible")
// }else{
//     console.log("Not divisible")
// }


// Question 50

// let month = 11;

// switch (month) {
//     case 1:
//         console.log("January");
//         break;

//     case 2:
//         console.log("February");
//         break;

//     case 3:
//         console.log("March");
//         break;

//     case 4:
//         console.log("April");
//         break;

//     case 5:
//         console.log("May");
//         break;

//     case 6:
//         console.log("June");
//         break;

//     case 7:
//         console.log("July");
//         break;

//     case 8:
//         console.log("August");
//         break;

//     case 9:
//         console.log("September");
//         break;

//     case 10:
//         console.log("October");
//         break;

//     case 11:
//         console.log("November");
//         break;

//     case 12:
//         console.log("December");
//         break;

//     default:
//         console.log("Invalid month");
// }




// question 13


// for (let i = 10; i >= 1; i--) {
//     if (i % 3 === 0) {
//         continue;
//     }
//     console.log(i);
// }


//  Question 20

// let i = 1
// while(i<=4){
//     console.log(i**3)
//     i++
// }


// Question 35


// let i = 5;

// do {
//     console.log(i);
//     i = i + 5;
// } while (i <= 20);



// Question 46


// for (let i = 1; i <= 3; i++) {
//     let row = "";

//     for (let j = 1; j <= i; j++) {
//         row += "* ";
//     }

//     console.log(row);
// }


// Question 9


// let count = 0
// let a = setInterval(() => {
//     console.log("processing...")

//     count++

//     if (count==4){
//         clearInterval(a)
//     }
// },1000)



// qUESTION 18


// console.log(x);
// var x = 10;
// console.log(x);

// output = phala undefined kyoki value hi nhi batai thi
// uska baaad value = 10 



// Question 43

// function demo() {
//   console.log(typeof value);
//   let value = 100;
// }
// demo();


// output = error type of phala puch lia baad m value batai