//birinchi masala

let son=Number(prompt("Sonni kiriting:"));

if (son>0) {
    console.log("Son musbat");
} else if (son<0) {
    console.log("Son manfiy");
} else {
    console.log("Son 0 ga teng");
}

//ikkinchi masala

let son1=Number(prompt("1 inchi sonni kiriting:"));
let son2=Number(prompt("2 inchi sonni kiriting:"));

if (son1>son2) {
    console.log("birinchi son katta");
} else if(son1<son2) {
    console.log("ikkinchi son katta");
} else {
    console.log("Ikki sonlar o'zaro teng");
}

//uchinchi masala

let a=Number(prompt("Sonni kiriting:"));

if (a==0) {
    console.log("0 ga Teng");
} else {
    console.log("Teng emas 0 ga")
}

//tortinchi masala

let num1=Number(prompt("1 inchi sonni kiriting:"));
let num2=Number(prompt(" 2 inchi sonni kiriting:"));

if (num1==num2) {
    console.log("Sonlar teng");
} else {
    console.log("Sonlar teng emas");
}

// beshinchi masala

let b=Number(prompt("Sonni kiriting:"));

if (b%3==0 && b%5==0) {
    console.log('FIZZBUZZ');
} else if(b%3==0) {
    console.log('FIZZ');
} else if(b%5==0) {
    console.log('BUZZ');
}

//oltinchi masala

let yosh=Number(prompt("Yoshingizni kiriting:"));

if (yosh>17) {
    console.log("Haydovchilik guvohnomasini olshingiz mumkin");
} else {
    console.log("yoshsiz");
}

//yettinchi masala

let haftaKuni=Number(prompt(" Hafta kunini son sifatida kiriting:"));

if (haftaKuni==1) {
    console.log("Dushanba");
} else if (haftaKuni==2) {
    console.log("Seshanba");
} else if (haftaKuni==3) {
    console.log("Chorshanba");
} else if (haftaKuni==4) {
    console.log("Payshanba");
} else if (haftaKuni==5) {
    console.log("Juma");
} else if (haftaKuni==6) {
    console.log("Shanba");
} else if (haftaKuni==7) {
    console.log("Yakshanba");
} else {
    console.log("Siz xato son kiritingdingiz");
}


//sakkizinchi masala

let q=Number(prompt("uch xonali son kriting:"));

if (q%2==0) {
    console.log("Juft son");
} else {
    console.log("Toq son");
}

//toqqizinchi masala

let w=Number(prompt("Son kiriting:"));

if (w>0) {
    w++;
} else {
    w=w-2;
}

console.log("Son:", w);

// oninchi masala

let e=10;
let n=23;
let f=-1;
let musbat=0;

if (e>0) {
    musbat++;
} 
if (n>0) {
    musbat++;
}
if (f>0) {
    musbat++;
}

console.log("Musbat sonlar:",musbat); 