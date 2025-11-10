let Verdi = 10; //Hvor mye penger jeg har
let AntallPizza = 0; //hvor mange pizzaer jeg har
let steketid = 4000; // hvor lang tid ovnen din brukter tid til å lage pizza
let OvnNivå = 1; //hvilken nivå ovnene din er på
let IngredienserNivå = 0; //hvilken nivå ingrediensene dine er på
let Solgt = 0; // hvor mange du har solgt
let Skittenhetskala = 0; // hvor skitten kjøkkenet ditt er
let salgspris = 15; // hvor mye du selger pizzaen din for
let ovnHastighet = 1; // hvor lang tid ovnen bruker til å lage pizza

function LagPizza() {
  if (Verdi >= 10) {
    if (Skittenhetskala >= 10) {
      alert("Kjøkkenet er for skittent! Vask før du kan lage mer pizza.");
      return;
    }

    Verdi -= 10;
    oppdaterUI();

    setTimeout(function () {
      AntallPizza += ovnHastighet;
      Skittenhetskala += 1; // Øker for hver pizza du lager
      if (Skittenhetskala > 10) Skittenhetskala = 10; // maks 20
      oppdaterUI();
    }, steketid);
  } else {
    alert("Du har ikke nok penger til å lage pizza!");
  }
}

function KjopBedreOvn() {
  if (Verdi >= 50) {
    Verdi -= 50;
    steketid = Math.max(500, steketid / 2);
    OvnNivå++;
    ovnHastighet++;
    alert("Du har oppgradert ovnen til nivå " + OvnNivå + "!");
    oppdaterUI();
  } else {
    alert("Du har ikke nok penger til å kjøpe en bedre ovn.");
  }
}

function BedreIngredienser() {
  if (Verdi >= 30) {
    Verdi -= 30;
    IngredienserNivå++;
    salgspris += 5;
    alert("Ingrediensene dine er nå på nivå " + IngredienserNivå + "!");
    oppdaterUI();
  } else {
    alert("Du har ikke nok penger til bedre ingredienser.");
  }
}

function VaskKjokken() {
  if (Skittenhetskala > 0) {
    Skittenhetskala = 0;
    alert("Kjøkkenet er rent og pent igjen!");
    oppdaterUI();
  } else {
    alert("Kjøkkenet er allerede rent!");
  }
}

function SelgePizza() {
  if (AntallPizza > 0) {
    const totalPris = AntallPizza * salgspris;
    Verdi += totalPris;
    Solgt += AntallPizza;
    AntallPizza = 0;
    oppdaterUI();
  } else {
    alert("Du har ingen pizzaer å selge!");
  }
}

function oppdaterUI() {
  document.getElementById("Verdi").textContent = Verdi;
  document.getElementById("AntallPizzaer").textContent = AntallPizza;
  document.getElementById("solgt").textContent = Solgt;
  document.getElementById("OvnNivaa").textContent = OvnNivå;
  document.getElementById("IngredienserNivaa").textContent = IngredienserNivå;

  // Oppdater skittenhets-skala
  const skala = document.getElementById("skala");
  const skittenhetText = document.getElementById("skittenhetVerdi");
  if (skala) {
    skala.value = Skittenhetskala;
    skittenhetText.textContent = Skittenhetskala;
  }

  // Oppdater salgspris-knapp
  const selgKnapp = document.querySelector("footer button");
  if (selgKnapp) {
    selgKnapp.textContent = `TRYKK FOR Å SELGE`;
  }
}

oppdaterUI();
