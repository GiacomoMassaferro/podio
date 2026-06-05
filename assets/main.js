console.log("main.js caricato");
const atleti = ["Antonio", "Bruno", "Carlo", "Diego", "Emanuel"];
const punteggi = [78, 93, 86, 91, 82];
let primo;
let primoPunteggio = 0;
let secondo;
let secondoPunteggio = 0;
let terzo;
let terzoPunteggio = 0;

for (let i = 0; i < punteggi.length; i++) {
    if (punteggi[i] > primoPunteggio) {
        primoPunteggio = punteggi[i];
        primo = atleti[i];
    } else if (punteggi[i] > secondoPunteggio && punteggi[i] < primoPunteggio) {
        secondoPunteggio = punteggi[i];
        secondo = atleti[i];
    } else if (punteggi[i] > terzoPunteggio && punteggi[i] < secondoPunteggio && punteggi[i] < primoPunteggio) {
        terzoPunteggio = punteggi[i];
        terzo = atleti[i];
    }
}

console.log("il pdio è:", "primo posto", primo, "secondo posto", secondo, "terzo posto", terzo);
