// ## სწავლის შედეგი 3: მასივები (Arrays)

// 1. გაქვთ შემდეგი სახელები:  
//    `ana`, `nika`, `elene`, `diana`, `avtandili`, `nini`, `levani`, `nugzari`, `qetevani`, `zura`, `teona`.

//    გამოიყენეთ `for` ციკლი და შექმენით ახალი მასივი, სადაც იქნება მხოლოდ ის სახელები, რომელთა სიგრძე 5 ზე მეტია.

// 2. დაამატეთ ერთი სახელი ახალი მასივის დასაწყისში და ერთი სახელი ბოლოში.

// 3. მოცემულია შემდეგი მასივი:

// ```javascript
// arrOfAges = [15, 12, 25, 18, 20, 19, 34, 45, 17];
// ```

// `filter()` მეთოდის გამოყენებით შექმენით ახალი მასივი, სადაც იქნება მხოლოდ ის ასაკი, რომელიც მეტია 18-ზე .

// 4. მოცემულია ორი მასივი:

// ```javascript
// arr1 = [-2, 0, 5, 9, 1];
// arr2 = [6, 3, -4, 10, 7];
// ```

// გააერთიანეთ ეს ორი მასივი და მიიღეთ ახალი მასივი, დაალაგეთ ახალი მასივი კლებადობით და შედეგი გამოიტანეთ კონსოლში.

// ---

1.
const names = [`ana`, `nika`, `elene`, `diana`, `avtandili`, `nini`, `levani`, `nugzari`, `qetevani`, `zura`, `teona`]

for(const name of names){
    if(name.length >= 5){
        console.log(name)
    }
};

2.
const newNames = names.unshift("giorgi");
const newNames2 = names.push("luka");

3.
const arrOfAges = [15, 12, 25, 18, 20, 19, 34, 45, 17];
const newArrOfAges = arrOfAges.filter( age => age > 18);
console.log(newArrOfAges);

4.

const arr1 = [-2, 0, 5, 9, 1];
const arr2 = [6, 3, -4, 10, 7];

const merged = [...arr1, ...arr2];
console.log(merged)

const klebadNum = merged.sort((a, b) => b - a);
console.log(klebadNum);