// ## სწავლის შედეგი 4: Date, String, Storage, Time, alert, Event Listeners

// 1. დროისა და თარიღის ფუნქციის გამოყენებით, მიიღეთ დღევანდელი დღე და დაბეჭდეთ მიმდინარე რიცხვი, თვე და წელი კონსლში;

// 2. მოცემულია ცვლადი: name = `ilarion`. ჩაშენებული ფუნქციის დახმარებით გადაიყვანეთ სტრიქონი მაღალ რეგისტრში;

// 3. შექმენით ინფუთი და ღილაკი , ღილაკზე დაჭერისას შეინახეთ ლოკალურ საცავში ინფუთში ჩაწერილი ტექსტი. გვერდის გადატვირთვისას კონსოლში
//    გამოიტანეთ ლოკალურ საცავში შენახული ტექსტი.

// 4. შექმენით ღილაკი , ღილაკზე დაჭერისას alert ის დახმარებით გამოაჩინეთ შეტყობინება "Hello JavaScript".

// 5. ტაიმერის ფინქციის გამოყენებით კონსოლში ყოველ 1 წამში დაბეჭდეთ ციფრები 1 დან 10 ის ჩათვლით

// ---

1.
const newDate = new Date();

const imenaDgevandeloba = [
  newDate.getDate(),           
  newDate.getMonth() + 1,      
  newDate.getFullYear()        
];
console.log(imenaDgevandeloba);

2.
let name = "ilarioni"
const moshniSityvebi = name.toUpperCase();
console.log(moshniSityvebi);


3.
const myInput = document.querySelector("input");
const myButton = document.querySelector(".chemiButtoni");
myButton.addEventListener("click", function() {
    localStorage.setItem("myText", myInput.value);
});

4.
const alertButton = document.querySelector(".alertButton")
alertButton.addEventListener("click", function(){
    alert ("Hello Javascript")
})

5.
let number = 1
const myInterval = setInterval(() => {

    if(number >= 10){
        clearInterval(myInterval)
    }

    console.log(number);

    number++
}, 1000);


