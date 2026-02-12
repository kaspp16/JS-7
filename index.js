//oppgave 1
let alfabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
console.log(alfabet.length);

//oppgave 2

function minTekst(str) {
    if (str.length === 0) {
        return "Teksten er tom";
    } else {
        return "Teksten er ikke tom";
    }
}

// Test
console.log(minTekst(''));              // Teksten er tom
console.log(minTekst('Røyken VGS'));    // Teksten er ikke tom

//oppgave 3

let tekst = "HELLO WORLD";
console.log(tekst.indexOf("W"));

//oppgave 4

/*
Forskjell mellom charAt() og at():

- charAt(index) returnerer tegnet på gitt indeks.
- at(index) gjør det samme, men støtter også negative indekser.
  Eksempel:
    text.charAt(-1)  -> "" (tom streng)
    text.at(-1)      -> siste tegn i strengen

at() er derfor mer fleksibel enn charAt().
*/

//oppgave 5

/*
Forskjell mellom slice(), substring() og substr():

slice(start, slutt):
- Trekker ut tekst fra start til (men ikke inkludert) slutt.
- Kan bruke negative indekser.

substring(start, slutt):
- Trekker ut tekst fra start til (men ikke inkludert) slutt.
- Kan IKKE bruke negative indekser.
- Bytter plass på start og slutt hvis start > slutt.

substr(start, lengde):
- Trekker ut tekst fra start med angitt lengde.
- Start kan være negativ.
- Denne metoden er utdatert (deprecated).
*/

//oppgave 6

let text1 = "Apple, Banana, Kiwi";
let result1 = text1.slice(7, 13);
console.log(result1);

//oppgave 7

let text2 = "Apple, Banana, Kiwi";
let result2 = text2.substring(7, 13);
console.log(result2);

//oppgave 8

let text3 = "Apple, Banana, Kiwi";
let result3 = text3.substr(7, 6);
console.log(result3); // Banana

//oppgave 9

let text4 = "Hello World!";
console.log(text4.toUpperCase());

//oppgave 10

let text5 = "Hello World!";
console.log(text5.toLowerCase());

//oppgave 11

function delTekst(str) {
    return str.trim().split(" ");
}

let text6 = '      Røyken Videregående Skole      ';
console.log(delTekst(text6));

//oppgave 12

function erPalindrom(str) {
    let renset = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    let reversert = renset.split("").reverse().join("");
    return renset === reversert;
}

console.log(erPalindrom("level"));
console.log(erPalindrom("Rare palindrome day happening on February 2"));

//oppgave 13

function sorterAlfabetisk(str) {
    return str.split("").sort().join("");
}

let x = "serdar";
console.log(sorterAlfabetisk(x));

//oppgave 14

function tellBokstav(tekst, bokstav) {
    let teller = 0;
    for (let i = 0; i < tekst.length; i++) {
        if (tekst.charAt(i) === bokstav) {
            teller++;
        }
    }
    return teller;
}

console.log(tellBokstav("Welcome to Norge", "o")); // 3






