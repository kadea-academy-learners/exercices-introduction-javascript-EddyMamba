// Exercice 5
// Écrivez votre code ici
function celsiusToFahrenheit(celsius){
    return (celsius * 9/5) + 32;
}
let celsius = 25;
let fahreneit = celsiusToFahrenheit(celsius);
console.log(celsius + "°C = "+ fahreneit + "°F");

module.exports = { celsiusToFahrenheit };
