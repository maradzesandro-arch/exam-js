// ## სწავლის შედეგი 2: If/Else, ციკლები, ღილაკები და Input

// 1. შექმენით ცვლადები: `age1` და `age2` და შეინახეთ მათში რიცხვითი მნიშვნელობები. პირობითი ოპერაორის მეშვებით შეამოწმეთ, თუ `age1` მეტია `age2` ზე კონსოლში გამოიტანეთ "age1 მეტია", თუ `age2`მეტია კონსოლში გამოიტანეთ "age2 მეტია", თუ ასაკი ტოლია მაშინ გამოიტანეთ "age1 ტოლია age2 ის".
// 2. სასურველი ციკლის გამოყენებით კონსოლში გამოიტანეთ ყველა ლუწი რიცხვი 1 დან 30 მდე.
// 3. HTML-ში შექმენით ღილაკი. როდესაც დააჭერთ ღილაკს, ღილაკის ქვევით გამოვიდეს შეტყობინება 'დამალული ტექსტი'.
// 4. HTML-ში შექმენით input ველი. როდესაც მასში ტექსტს აკრეფთ, მის ქვევით გამოვიდეს აკრეფილი ტექსტი.

1.
let age1 = 20;
let age2 = 30;

if (age1 > age2){
    console.log("age1 მეტია age2 ზე")
}else if (age2 > age1) {
    console.log("age2>age1")
}else{
    console.log(age1=age2)
};


2.
const i = 1
for (let i = 1; i <= 30; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


3.
const myButton = document.querySelector("button");
const myParagraph = document.querySelector("p");

myButton.addEventListener("click", function() {
    myParagraph.classList.toggle("hidden")
})

const myInput = document.querySelector("input");
const myParagraph2 = document.querySelector(".paraghrap2");
myInput.addEventListener("input", function(){
    myParagraph2.textContent = myInput.value;
});






