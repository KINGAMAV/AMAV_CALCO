const ecran = document.getElementById('ecran');
const touches = document.querySelectorAll('.chiffre, .operation');
const egal = document.getElementById('egal');
const effacer = document.getElementById('effacer');

let expression = "";

// Quand on clique sur un chiffre ou une opération
touches.forEach(bouton => {
    bouton.addEventListener('click', () => {
        expression += bouton.textContent;
        ecran.value = expression;
    });
});

// Quand on clique sur "C" (effacer)
effacer.addEventListener('click', () => {
    expression = "";
    ecran.value = "";
});

// Quand on clique sur "=" (calculer)
egal.addEventListener('click', () => {
    try {
        // Remplace le symbole "÷" ou "×" si tu les utilises
        let resultat = eval(expression);
        ecran.value = resultat;
        expression = resultat.toString();
    } catch {
        ecran.value = "Erreur";
        expression = "";
    }
});