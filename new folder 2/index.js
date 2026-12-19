// class = blueprint to create the objects;
// class className{
//     constructor(){

//     }
//     meathod(){

//     }
// }
class student{
    constructor(name,age,city){
        this.name=name;
        // this.age=age;
        // this.city=city
    }
    introduce(){
        console.log(`hi, i am ${this.name}`)
    }
}

let s1=new student("Vinod")
console.log(s1);
console.log(s1.name);
s1.introduce();    // hi, i  am vinod

