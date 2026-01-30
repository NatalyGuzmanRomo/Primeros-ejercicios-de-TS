import type { Animal } from "./objects2";
console.log("Arrays");

const grades : number [] = [1, 2, 3, 4];

const names : (string | number)[] = [1, 2, "Hola"];

grades.push(5);
const array : Animal [] = []
let gato : Animal = {name : "Peluchin", type : "gato", age : 2, ownerName : "Nataly", sound: function sound (){console.log("gato")}};
let gato2 : Animal = {name : "Manchas", type : "gato", age : 2, ownerName : "Nataly", sound: function sound (){console.log("gato")}};
array.push(gato, gato2);
console.log(array);



//.map()
//.push() Añade uno o más elementos al final.
//.pop() Elimina el último elemento y te lo devuelve.
//.foreach() Se usa para ejecutar una función por cada elemento del array.
//.reduce() Sirve para "reducir" todo el array a un único valor