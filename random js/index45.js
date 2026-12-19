//Template Literals(Backticks``) => Provides a way to write

//1. Insert variables (Interpolation)
let name = "dakah";
let city = "indore"
console.log(`The ${name} is from the ${city}`)

//2. Insert expressions
let m1 = 85;
let m2 = 90;
let total =m1+m2;
console.log(`The student gets total marks as ${total}& avg marks is ${(m1+m2)/2}`)

//3. Multiline strings (no \n needed)
//Hi Guys,
//Good sfternoon!
//console.log("Hi Guys,\nGood afternoon!");
console.log(`Hi Guys,
    Good afternoon!`)

//4. HTML templates (very common)
let heading = `<h2>Hello <em style="color:red">Folks</em></h2>`
document.body.innerHTML=heading;

let productCard = `<div style="border:3px solid; width:30vw">
        <img src=""  width=100%>
        <h3>Product Name :Nike Shoes</h3>
        <p>Price :1000 Rs.</p>
        <button>Add to Cart</button>
    </div>`
    document.body.innerHTML = productCard;

let data = [
    {name: "Adidas Shoes", price: "Rs 1500"}
];

let productCard2 = "";

data.forEach(product => {
    let productCard = `<div style="border:3px solid; width:30vw">
        <img src="" width=100%>
        <h3>Product Name: ${product.name}</h3>
        <p>Price: ${product.price}</p>
        <button>Add to Cart</button>
    </div>`;

    productCard2 += productCard;
});

document.body.innerHTML = productCard2;