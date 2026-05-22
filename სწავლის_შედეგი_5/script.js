// ## სწავლის შედეგი 5: HTML ელემენტების შეცვლა



// 1. გამოიყენეთ `getElementById()`, `querySelector()` ან `querySelectorAll()` HTML ელემენტების საპოვნელად. თითოეული ელემენტი გამოიტანეთ კონსოლში

// 2. შეცვალეთ ნაპოვნი ელემენტების ფერები და ზომები. შეგიძლიათ შეცვალოთ:

//    - ტექსტის ფერი
//    - ფონის ფერი
//    - ფონტის ზომა
//    - კლასის დამატება ან წაშლა

// 3. ჯავასკიპდიდან შექმენით ახალი პარაგრაფი ტექსტით და დაამატეთ ის HTML გვერდზე.

// 4. ნაპოვ ელემენტებზე დაამატეთ event listener-ები (`focus`, `blur`, `change`, `click`). როდესაც რომელიმე ივენთი ამოქმედდება, კონსოლში აჩვენეთ ივენთის შესაბამისი შეტყობინება.

// ---


1.
const ElementById = document.getElementById("myId");
console.log(ElementById);
const ElementByClass = document.querySelector(".myClass");
console.log(ElementByClass);
const ertnairiClasebi = document.querySelectorAll(".sandro");
console.log(ertnairiClasebi);

2.
ElementById.style.width = "200px"
ElementById.style.height = "200px"
ElementById.style.color = "red"


ertnairiClasebi.forEach((elem) => {
  elem.style.backgroundColor = "blue";
  elem.style.width = "100px";
  elem.style.height = "100px";  
  elem.style.margin = "10px";
});


3.
const newHtmlElem = document.createElement("p");
newHtmlElem.textContent = "agia Chemi axali Paragrapi";

document.body.appendChild(newHtmlElem);



4.

const newInput = document.querySelector(".inputidzeGiorgi");
newInput.addEventListener("focus", (event) => {
    console.log("focus happend");
});

newInput.addEventListener("blur",(event) => {
    console.log("dablara dzamiaa")
})


newInput.addEventListener("change", (event) => {
    console.log("axali ambavi moyevi rame------", event.target.value);
});

newInput.addEventListener("click", (event) => {
console.log("daawkapune");
});
