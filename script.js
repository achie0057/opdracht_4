// Haal het element "leeftijd" op uit het HTML-document
let outputtext = document.getElementById("leeftijd");

// Vraag in welk jaar de gebruiker is geboren
let geboortejaar = prompt("In welk jaar ben je geboren?");

// Bereken de leeftijd
let leeftijd = 2026 - Number(geboortejaar);

// Zet de tekst in het HTML-element
outputtext.innerHTML = "Je bent ongeveer " + leeftijd + " jaar oud.";

console.log("leeftijd");
