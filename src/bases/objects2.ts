export interface Animal {
    name: string,
    type: string,
    age: number,
    ownerName: string,
    sound : () => void;
}
const Perro: Animal = {
    name: "Peluchin",
    type: "Perro",
    age: 2,
    ownerName: "Nataly",
    sound: () => { 
        console.log("guau, guau");
}
}

const Gato: Animal = {
    name: "Manchas",
    type: "Gato",
    age: 2,
    ownerName: "Nataly",
    sound: () => { 
        console.log("miau, miau");
}
}

Gato.sound();
Perro.sound();