let productPriceOne : number = 100;
let productPriceTwo : number = 100;
let productPriceThree : number = 100;
let productPriceFour : number = 100;
let productPriceFive : number = 100;

let total: number = (productPriceFive + productPriceFour + productPriceThree + productPriceTwo + productPriceOne);
let total_descuento: number = (total)*0.97;
let descuento: number = (total - total_descuento);
/*let msg: string = `
Hola mi nombre es:
${nombre}
*/



console.log("Pan: ",productPriceOne);
console.log("Leche: ",productPriceTwo);
console.log("Agua: ",productPriceThree);
console.log("Carne: ",productPriceFour);
console.log("Frijoles: ",productPriceFive);
console.log("Descuento aplicado: ",descuento);
console.log("Total a pagar: ",total);
console.log("Total a pagar con descuento: ",total_descuento);





