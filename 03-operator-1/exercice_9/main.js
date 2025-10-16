// Exercice 9
// Écrivez votre code ici
// Calcul du patrimoine
const maisonFamiliale = 60000000;
const terrains = 40000000;
const liquidites = 20000000;

const totalHeritage = maisonFamiliale + terrains + liquidites;

// calcul des parts pour chaque catégorie
const partPremiereCategorie = totalHeritage * 0.75;
const partDeuxiemeCategorie = totalHeritage * 0.25;

// Calcul des parts individuelles dans la premiere categorie
const enfants = 3; 
const ericEtClaire = 2;
const partEnfant = partPremiereCategorie/ enfants;

const paul = partEnfant;
const marie = partEnfant;
const eric = partEnfant / ericEtClaire;
const clair = partEnfant / ericEtClaire;

//calcul des parts individuelles dans la deuxième catégorie
const heritiersDeuxiemeCat = 3;

const partDeuxiemeCat = partDeuxiemeCategorie / heritiersDeuxiemeCat;

const madameMukuna = partDeuxiemeCat;
const joseph = partDeuxiemeCat;
const sarah = partDeuxiemeCat;

console.log("Héritage de Paul : " + paul +" CDF");
console.log("Héritage de Marie : " + marie + "CDF");
console.log("Héritage d'Eric:" + eric + " CDF");
console.log("Héritage de Claire : " + clair + "CDF");
console.log("Héritage de Madame Mukuna : " + madameMukuna + "CDF");
console.log("Héritage de Joseph:" + madameMukuna + "CDF");
console.log("Héritage de Joseph: " + joseph + "CDF");
console.log("Héritage de Sarah : " + sarah + "CDF");

module.exports = {
    maisonFamiliale,
    terrains,
    liquidites,
    totalHeritage,
    partPremiereCategorie,
    partDeuxiemeCategorie,
    paul,
    marie,
    eric,
    clair,
    madameMukuna,
    joseph,
    sarah,

};