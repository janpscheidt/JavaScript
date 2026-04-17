//výpis hodnot proměnných
console.log("Tohle je tvoje první JavaScript appka");

//promnné
//datové typy umí JS sám rozeznat, protože má dynamický typový systém

let number = 6;//celé číslo
let floatNumber = 6.6;//desetiné číslo
let massage = "Těšíme se na výlet";//řetězec
let isAdmin = true; //pravdivostní typ


//pole je datová struktura, která umí uložit více hodnot
let fruits = ["strawberry","raspberry", "charry"];
let numbers = [10, 5, -8, 3, 420, 69, -5];
let mix = [true, 3.59, "ovoce", 5, false];

//výpis do konzole
console.log("Number:" + number);
console.log("FloatNumber:" + floatNumber);
console.log("String:" + massage);
console.log("Bool:" + isAdmin);
console.log("Fruits:" + fruits);
console.log("Numbers:" + numbers);
console.log("Mix:" + mix);

//načtení hodnot od uživatele
let numberA = Number(prompt("First number?"));
let numberB = Number(prompt("Second number?"));
//výchozí číslo, které je načtené od uživatele je řetězec, proto musíme hodnotu konvertovat na číslo
let result = numberA + numberB;
console.log("A + B" + result);