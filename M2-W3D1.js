/* ESERCIZIO 1
 Scrivi una funzione chiamata "crazySum" che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma di quei due valori, ma se il loro valore è lo stesso allora deve ritornare la loro somma moltiplicata per 3.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

function sum(num1,num2) {
    if(num1 === num2 ){
        return (num1 + num2) * 3;
    }

return num1 + num2
}

console.log(sum(20, 20));
console.log(sum(30, 20));


/* ESERCIZIO 2
 Scrivi una funzione chiamata "boundary", che accetta un numero intero come parametro e ritorna true se tale parametro è incluso tra 20 e 100 (incluso) o se è esattamente uguale a 400.
*/

function boundary(num) {
    if(num >=20 && num <=100 || num ===400){
        return true;
    }
    return false;
}
console.log(boundary(401))

/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 3
 Scrivi una funzione chiamata "reverseString", che accetta una stringa come parametro e la ritorna invertita (es.: EPICODE => EDOCIPE).
*/

/* SCRIVI QUI LA TUA RISPOSTA */

function reverseString(name) {
return name.split("").reverse().join("");
}

console.log(reverseString("Daniele"))



/* ESERCIZIO 4
 Scrivi una funzione chiamata "upperFirst", che accetta una stringa come parametro e la ritorna rendendo maiuscola ogni lettera iniziale di ogni parola.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
function upperfirst(name) {
  return name
  .split(" ") 
 
  .map(word => word[0].toUpperCase() + word.slice (1)) 
  .join(" ");
 }

 console.log(upperfirst("ciao a tutti"))

/* ESERCIZIO 5
 Scrivi una funzione chiamata "giveMeRandom", che accetta come parametro un numero chiamato n e ritorna un array contenente n numeri random contenuti tra 0 e 10.
*/


/* SCRIVI QUI LA TUA RISPOSTA */
function giveMeRandom(n) {
 let arr = [];
 for (let i=0; i<n; i++) {
    arr.push(Math.floor(Math.random() *11));

 }

 return arr;
}

console.log(giveMeRandom(5));

//EXTRA:
/* ESERCIZIO 1
 Scrivi una funzione chiamata "area" che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

function area (l1,l2) {
    return l1*l2
}
console.log (area(12,10))

/* ESERCIZIO 2
 Scrivi una funzione chiamata "crazyDiff" che calcola la differenza assoluta tra un numero fornito e 19.
 Se il valore calcolato è più grande di 19, la funzione deve tornare tale risultato moltiplicato per 3.
*/

function crazyDiff(num) {
    if(num - 19 >=19){
        return (num-19) *3;
    } else {
        return num-19
    }
     }
 console.log (crazyDiff(300))
/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 3
 Scrivi una funzione chiamata "codify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "code" all'inizio della stringa fornita e ritornare il risultato, ma se la stringa fornita comincia proprio con "code" allora deve ritornarla senza modifiche.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

function codify(name){
    if (name.startsWith("code")){
        return name
    } else {
        return "code"+name
    }
}

console.log(codify("lukaku"))

/* ESERCIZIO 4
 Scrivi una funzione chiamata "check3and7" la quale accetta un numero intero positivo come parametro.
 La funzione deve controllare che tale parametro sia un multiplo di 3 o di 7, e in tal caso tornare true; altrimenti deve tornare false.
 SUGGERIMENTO: operatore modulo
*/

/* SCRIVI QUI LA TUA RISPOSTA */

function check3and7(num) {
    if(num % 3 === 0 || num & 7 === 0){
        return true;
    } else {
        return false;
    }
}

console.log (check3and7(70))

/* ESERCIZIO 5
 Scrivi una funzione chiamata "cutString", che accetta una stringa come parametro e la ritorna senza il primo e l'ultimo carattere.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

function cutString(name){
    return name.slice(1,-1)
}

console.log(cutString("maradona"))