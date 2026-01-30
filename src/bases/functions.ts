function functionExponente(e: number, b: number) : number{
    return b ** e;
}
console.log(functionExponente(2,3));

function printMessage(msg : string) : void{
    console.log(msg);
}
printMessage("Hola");

function saludar(name : string) : String{
    return name;
    //return `Hola${name}`;
}
console.log(saludar("Hola"));
//let saludo = saludar("Nataly")
//console.log(saludo);
