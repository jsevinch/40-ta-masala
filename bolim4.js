//birinchi masala va ikkinchi masala

let sonlar=[10,20,40,30,50];
let yigindi=0;

for (let i=0; i<sonlar.length; i++) {
    yigindi=yigindi+sonlar[i];
}

let ortacha=yigindi/sonlar.length;

console.log("O'rtacha qiymat:", ortacha);
console.log("Yigindi:", yigindi);

//uchinchi masala

let str="salom hammaga";
let natija="";

for (let i=0; i<str.length; i++) {
    if (i==0||str[i-1]==" ") {
        natija=natija+str[i].toUpperCase();
    } else {
        natija=natija+str[i];
    }
}

console.log(natija);

//tortinchi masala

let soz="Assalom hammaga nima gaplar qalay";
let sozlar=soz.split("");
let uzunliklar=[];

for (let i=0; i<sozlar.length; i++) {
    uzunliklar.push(sozlar[i].length);
}

console.log(uzunliklar);

// beshinchi masalaga tushunmadim


// oltinchi masala

let mahsulotlar=[{nomi: "Olma", narx: 10000}, {nomi: "Banan", narx: 20000}];

for (let i=0; i<mahsulotlar.length; i++) {
    mahsulotlar[i].narx+=2000;
}

console.log(mahsulotlar);

// yettinchi masala

let number=[10,23,12,45,56,67,78];
let yig=0;

for (let i=0; i<number.length; i++) {
    yig=yig+number[i];
}

let arifmetik=yig/number.length;

console.log("Arifmetik:", arifmetik);

// sakkizinchi masala

let gap1="assa3lom55 nima";
let raqamBor=false;

for(let i=0; i<gap1.length; i++) {
    if(gap1[i]>="0" && gap1[i]<="9") {
        raqamBor=true;
        break;
    } 
   
    if(raqamBor) {
        console.log("Raqam bor");
    } else {
        console.log("Raqam yoq");
    }

    }

    
//toqqizinchi masala va oninchi masala

let raqam=[12,23,34,5,6,89];
let juftSonlar=[];
let toqSonlar=[];

for(let i=0; i<raqam.length; i++) {
    if(raqam[i]%2==0) {
        juftSonlar.push(raqam[i]);
    } else {
        toqSonlar.push(raqam[i]);
    }
}



console.log(juftSonlar);
console.log(toqSonlar);