// let phone_price = [1000,5000,2000,3030,500,35000]

// destructre
// let [phone_price_one,phone_price_two] = [phone_price[0],phone_price[1]]

// let min = phone_price[0]
// for (let price of phone_price){
//     if(min > price){
//         min = price
//     }
    
// }
// console.log("goriber phone",phone_price_one)

let products = [
    {phone : "iphone",price : 50000, color : "white"},
    {phone : "sumsung",price : 400, color : "black"},
    {phone : "realme",price : 54000, color : "blue"},
    {phone : "walton",price : 700000, color : "kala"}
]



// let max = products[0]

// for (let product of products){
//     if(max.price < product.price){
//         max = product
//     }
// }
// console.log(max)

function min_product(asbe){
    return asbe
}

const min = min_product(products)
console.log(min)

min_product(products)

let min_product = function (){
    console.log("ami expression")
}

min_product()

let max_product = () =>{
    console.log("ami arrow funciton bolchi")
}

max_product()