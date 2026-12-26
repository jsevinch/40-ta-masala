// birinchi masala

let n=Number(prompt(`Son kiriting:`));

for(let i=0; i<n; i++) {
    if(i%2!==0) {
        console.log("",i);
    }
}

//ikkinchi masala
let yigindi=0;

for(let i=0; i<n; i++) {
    if(i%2==0) {
        yigindi=yigindi+i;
    }
}

console.log("Yigindi:", yigindi);

//uchinchi masala
let nStr=String(n);
let teskari="";

for (let i=nStr.length-1; i>=0; i--) {
     teskari=teskari+nStr[i];
}

console.log(teskari);

//tortinchi masala

let kopaytma=1;

for(let i=0; i<n; i++) {
    if(i%2!==0) {
        kopaytma=kopaytma*i;
    }
}

console.log(`Kopaytma: ${kopaytma}`);

// beshinchi masala

for (let i=1; i<=50; i++) {
    if (i%2==0) {
        console.log(`${i}`);
    }
}

// oltinchi masala

let satr="Hello world";
console.log(satr.length);

//yettinchi masala

let tes='';

for (let i=satr.length-1; i>=0; i--) {
     tes=tes+satr[i];
}

console.log(`${tes}`);

//sakkizinchi masala

for (let i=1; i<=20; i++) {
    if (i%3!==0) {
        console.log(`${i}`);
    } 
}

// toqqizinchi masala

let son=Number(prompt("Son kiriting:"));

console.log("Sonning uzunligi" ,String(son).length);

// oninchi masala

let alifbo="abcdefghijklmnopqrstuvwxyz";

for (let i=0; i<alifbo.length; i++) {
    console.log((i+1)+"."+alifbo.charAt(i));
}