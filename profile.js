let coffee = {
  name :  "iced americano",
  price: 40,
  instock: true ,
  category:"drinks"
};

let cake ={
  name :  "brownie",
  price: 60,
  instock: true ,
  category:"desserts"
};
let juice={ 
  name :  "fresh juice",
  price: 30,
  instock: false ,
  category:"drinks"
};
 let cart =[ "iced americano","brownie","fresh juice" ];

let totalprice = coffee.price + cake.price + juice.price ;

if (totalprice > 100) {
    finalprice = totalprice * 0.9;
} else {
    finalprice = totalprice;
}
 console.log( "before discount :"+ totalprice );
 console.log( "after discount :"+ finalprice );

 cart.forEach(product => {
    if (product.instock === true) {
        console.log(product.name +"instock");
    } else {
        console.log(product.name +"out of stock");
    }
});
cart.forEach(product=> {
 if (product .instock && product.price<50){
    document.writeln( product.name+ " available and its price is less than 50"+"<br>")
 }
 if (product .instock || product.price<25){
    document.writeln( product.name+ " available " || "its price is less than 25")
 }
})
function printBudgetCategory(finalPrice) {
  if (finalPrice < 50) {
    console.log("Low budget");
  } else if (finalPrice >= 50 && finalPrice <= 100) {
    console.log("Medium budget");
  } else {
    console.log("High budget");
  }
}

function checkProductCategory(category) {
  switch (category.toLowerCase()) {
    case "coffee":
      console.log("Take care of warranty!");
      break;
    case "brownie":
      console.log("Check size before buying!");
      break;
    case "juice":
      console.log("Consume before expiry!");
      break;
    default:
      console.log("Unknown category");
  }
};
