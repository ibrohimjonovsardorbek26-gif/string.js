let ism = "sardorbek";
let vowels = "aeiouAEIOU";
let count = 0;
for (let i = 0; i < ism.length; i++) {
  let harf = ism[i].toLowerCase();
  if (vowels.includes(harf)) {
    count++;
  }
}
console.log(count);
// =======================================

let matn = "  salom dunyo   ";
let natija = matn.trim().toUpperCase();
console.log(natija);
// =============================
let text = "JavaScript dasturlash tili";
let harf = "a";
let count2 = 0;
for (let i = 0; i < text.length; i++) {
  if (harf.includes(text[i])) {
    count2++;
  }
}
console.log(count2);
// ==============================
let text2 = "https://najotta'lim.uz";
if (text2.startsWith("https://") && text2.endsWith(".uz")) {
  console.log("Xavfsiz sayt");
} else {
  console.log("bowqa manzil");
}
// ===============================
let text3 = "Men Python Organaman";
let almash = text3.replace("Python", "JavaScript");
let natija2 = almash.indexOf("JavaScript");
let last = almash.slice(natija2, natija2 + 10);
console.log(almash);
console.log(last);
// =====================================

let matn1 = "JS";
for (let i = 0; i < matn1.length; i++) {
  console.log(i + ": " + matn1.charAt(i));
}
// ====================================

let matn2 = "assalomu alaykum ustoz";
let birinchi = matn2.indexOf("a");
let oxirgi = matn2.lastIndexOf("a");
let result = birinchi + oxirgi;
console.log(birinchi);
console.log(oxirgi);

console.log(result);
// ===============================

let text4 = "HA! ";
let qaytar = text4.repeat(3);
let result1 = qaytar.concat("kettik!");
console.log(result1);
//======================================

let matn3 = "Salom Bolalar";
let yangiMatn = "";
for (let i = 0; i < matn3.length; i++) {
  if (matn3[i] !== " ") {
    yangiMatn += matn3[i];
  }
}
console.log(yangiMatn);

// =======================================
let kirishRuxsati = false;
let matn4 = kirishRuxsati.toString();
if (matn4.length > 5) {
  console.log("5ta dan katta");
} else if (matn4.length < 5) {
  console.log("5ta dan kichik");
} else {
  console.log("5ta ga teng");
}
