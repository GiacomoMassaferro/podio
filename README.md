# esercizio 7
Dati gli atleti ["Antonio", "Bruno", "Carlo", "Diego", "Emanuel"] e i relativi punteggi [78, 93, 86, 91, 82], determina chi ha ottenuto il punteggio più alto, il secondo e il terzo più alto per assegnare rispettivamente oro, argento e bronzo.
## ragionamento
- dichiaro l'array atleti ["Antonio", "Bruno", "Carlo", "Diego", "Emanuel"];
- dichiaro l'array punteggi [78, 93, 86, 91, 82];
- let primo;
- let primoPunteggio=0;
- let secondo;
- let secondoPunteggio=0;
- let terzo;
- let terzoPunteggio=0;

- PER (let i=0; i<punteggi.length; i++)
    - let primoProv;
    - let secondoProv;
    - let terzoProv;
    - SE (punteggi[i]>primoPunteggio)
        - primoPunteggio= punteggi[i];
        - primo= atleti[i];
    - ALTRIMENTI SE (punteggi[i]>secondoPunteggio && punteggi[i]<primoPunteggio)
        - secondoPunteggio= punteggi[i];
        - secondo= atleti[i];
    - ALTRIMENTI SE (punteggi[i]>terzoPunteggio && punteggi[i]<secondoPunteggio && punteggi[i]<primoPunteggio)
        - terzoPunteggio= punteggi[i];
        - terzo= atleti[i];
- stampo "il podio è:" primo, secondo, terzo;
