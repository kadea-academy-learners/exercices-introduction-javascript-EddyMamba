// Exercice 8
// Écrivez votre code ici
let salaireMensuel = 500;
let loyer = salaireMensuel * 0.3;
let nourriture = salaireMensuel * 0.2;
let transport = salaireMensuel * 0.1;
let autresDepenses = 50 +25;
let totalDepenses = loyer + nourriture + transport + autresDepenses;
let reste = salaireMensuel - totalDepenses;

module.exports = {
    salaireMensuel,
    loyer,
    nourriture,
    transport,
    autresDepenses,
    totalDepenses,
    reste,
};
// 8. Vérifier si le budget est bien géré
if (reste >= 100) {
    console.log("Budget bien géré");
} else {
    console.log("Attention, budget serré");
}

// 9. Ajouter la catégorie de dépense "loisirs"
let loisirs = salaireMensuel * 0.15;

// Recalculer les dépenses totales et le reste avec la nouvelle dépense
totalDepenses = loyer + nourriture + transport + autresDepenses + loisirs;
reste = salaireMensuel - totalDepenses;

console.log("\n--- Après ajout des loisirs ---");
console.log("Dépenses totales mises à jour : " + totalDepenses + "€");
console.log("Reste mis à jour : " + reste + "€");
// 10. Calculer et afficher les pourcentages de chaque dépense
console.log("\n--- Répartition des dépenses ---");
console.log("Loyer : " + ((loyer / salaireMensuel) * 100).toFixed(2) + "%");
console.log("Nourriture : " + ((nourriture / salaireMensuel) * 100).toFixed(2) + "%");
console.log("Transport : " + ((transport / salaireMensuel) * 100).toFixed(2) + "%");
console.log("Autres dépenses : " + ((autresDepenses / salaireMensuel) * 100).toFixed(2) + "%");
console.log("Loisirs : " + ((loisirs / salaireMensuel) * 100).toFixed(2) + "%");

// 11. Simuler une augmentation de 10% du salaire
salaireMensuel *= 1.10; // ou salaireMensuel = salaireMensuel * 1.10;

// Recalculer toutes les valeurs avec le nouveau salaire
loyer = salaireMensuel * 0.30;
nourriture = salaireMensuel * 0.20;
transport = salaireMensuel * 0.10;
autresDepenses = 75; // Le montant reste le même, on le réinitialise pour le calcul
loisirs = salaireMensuel * 0.15;
totalDepenses = loyer + nourriture + transport + autresDepenses + loisirs;
reste = salaireMensuel - totalDepenses;

console.log("\n--- Après augmentation de salaire ---");
console.log("Nouveau salaire mensuel : " + salaireMensuel + "€");
console.log("Nouveau reste : " + reste + "€");
// 12. Vérifier si les dépenses sont trop élevées
if (totalDepenses > (salaireMensuel * 0.90)) {
    console.log("Dépenses trop élevées, réduisez vos charges");
} else {
    console.log("Dépenses bien gérées par rapport au nouveau salaire");
}

