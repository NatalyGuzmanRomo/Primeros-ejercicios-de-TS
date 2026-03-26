//¿Qué es un objeto en Java Script?


//¿Cómo puedo acceder a la propiedad(key) de un objeto?

//¿Qué es una interface y para que sirve Typescript?
interface User {
    printMessage: () => void; //Función flecha
    tags: string[];
    name: "Nataly",
    lastName: "Guzmán Romo",
    password: "12345",
    age: 19,
    isAdmin: true,
    address: Address
    msg?:"Hola"

}

interface Address {
    city: "Aguascalientes";
        cp: 19323;

}
const userDos: User= {
    printMessage: () => {}, //Función flecha
    tags: ["1"],
    name: "Nataly",
    lastName: "Guzmán Romo",
    password: "12345",
    age: 19,
    isAdmin: true,
    address: {
        city: "Aguascalientes",
        cp: 19323,
    },

};

const user: User= {
    printMessage: () => {}, //Función flecha
    tags: [],
    name: "Nataly",
    lastName: "Guzmán Romo",
    password: "12345",
    age: 19,
    isAdmin: true,
    address: {
        city: "Aguascalientes",
        cp: 19323
    }
};

console.log(user.age);//user["address"]

console.log(user.msg);

if(userDos.msg === undefined){
    console.log("No tengo valor");
} else {
    console.log("Tengo valor");
}
//¿Cómo marco una propiedad como opcional?

//¿Qué es el destructuring de objetos?

