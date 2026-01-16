let anzeige = document.getElementById("anzeige");

// Wert hinzufügen bzw. einblenden 
function add(x) {
  anzeige.value += x;
}

// Rechnung
function clr() {
  anzeige.value = "";
}

// rechnung wird ausgeführt 
function calc() {
  try {
    anzeige.value = eval(anzeige.value);
  }
  //Falls Fehler passiert 
  catch {
    anzeige.value = "Fehler";
  }
}
