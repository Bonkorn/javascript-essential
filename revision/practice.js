// ============================================================================
// JavaScript Revision Guide - practice.js
// Uncomment one question at a time to test it in Node (Parts 1-9)
// or in the browser with index.html (Parts 10-12).
// ============================================================================


// ----------------------------------------------------------------------------
// Part 1: Names and values
// ----------------------------------------------------------------------------

// 1. You want to count the customers of today. The count starts at 0 and goes
// up by 1 for each customer. Which word do you use to make the name `customers`?
// Give a reason.
// answer: let, so the value can be changed later

// 2. What does this code print? Draw the wires for each line first.
// let today = 5;
// const yesterday = today;
// today = 8;
// console.log(yesterday);
// answer: 1. today points to 5, yesterday points to 5, today points to 8, yesterday will print 5


// ----------------------------------------------------------------------------
// Part 2: Text is not a number
// ----------------------------------------------------------------------------

// 3. Write down the output of each line. Then run the code.
// console.log("2" + "2");
// console.log(2 + 2);
// console.log("2" + 2);
// console.log("22" === "2" + 2);
// answer: 1. 22; 2. 4; 3. 22; 4. true


// 4. A friend wants to check if a table number is 4, and writes
// `if (table = 4)`. What is wrong with this line?
// answer: it only has = which is used for set value, == or === should be used to compare value


// ----------------------------------------------------------------------------
// Part 3: Making a decision
// ----------------------------------------------------------------------------

// 5. A classmate changes the order of the questions in `getLabel`:
// What are the three outputs? Can any price ever get the label "cheap"?
// function getLabel(price) {
//   if (price < 10) {
//     return "normal";
//   } else if (price < 5) {
//     return "cheap";
//   } else {
//     return "expensive";
//   }
// }
//
// console.log(getLabel(3));
// console.log(getLabel(7));
// console.log(getLabel(15));
// answer: 1. normal; 2. normal; 3. expensive; 4. no


// 6. A ride at a fair is for people who are 120 cm or taller AND 10 years or
// older. Write the condition with the names `height` and `age`. Then test it
// on paper with a person who is exactly 120 cm and exactly 10 years old.
// answer: 
// function checkBody(height, age) {
//     if(height >= 120 && age >= 10) {
//         return "you may ride.";
//     }
//     else {
//         return "you cannot ride."
//     }
// }
// console.log(checkBody(120, 10));
// console.log(checkBody(119, 10));
// console.log(checkBody(120, 9));

// 7. Why does this code stop with an error? How do you repair it?
// const people = 6;

// if (people > 4) {
//   let table = "big table";
// } else {
//   let table = "small table";
// }

// console.log(table);
// answer: because code from outside don't know the names from inside, fix:
// const people = 6;

// if (people > 4) {
//     let table = "big table";
//     console.log(table);
// } else {
//     let table = "small table";
//     console.log(table);
// }


// ----------------------------------------------------------------------------
// Part 4: Functions: give back or print
// ----------------------------------------------------------------------------

// 8. What does the last line of this code print? Explain where the result
// comes from.
// function printTea(cups) {
//   console.log(cups * 2);
// }

// const total = printTea(3) + 10;
// console.log(total);
// answer: NaN; console.log(6) + 10


// 9. Change `printTea` so that `total` becomes 16.
// answer:
// function printTea(cups) {
//   return(cups * 2);
// }

// const total = printTea(3) + 10;
// console.log(total);

// ----------------------------------------------------------------------------
// Part 5: Arrays and loops
// ----------------------------------------------------------------------------

// 10. Write a loop that adds up the prices in `menu`. Start from the loop in
// the guide. Which part must change, and why?
// const menu = [
//   { name: "roti canai", price: 3 },
//   { name: "satay", price: 8 },
//   { name: "teh tarik", price: 2 },
// ];
// answer:
// let sum = 0;

// function sumPrice() {
//     for (let i = 0; i < menu.length; i += 1) {
//         sum += menu[i].price;
//     }

//     console.log(sum);
//     return sum;
// }

// sumPrice();

// 11. A classmate writes `index <= prices.length` in the loop, with `<=` in
// place of `<`. Make the trace table for [3, 8, 2]. What does `prices[index]`
// give in the last turn, and what happens to `sum`?
// const prices = [3, 8, 2];

// let sum = 0;
// for (let index = 0; index <= prices.length; index += 1) {
//   sum = sum + prices[index];
// }

// console.log(sum);
// answer:
// NaN, because for loop still continues when its at the last index of prices, prices[3] do not exist, so it sum non-number value

// ----------------------------------------------------------------------------
// Part 6: Two names, one array
// ----------------------------------------------------------------------------

// 12. What are the two outputs? Draw the wires first.
// const monday = ["Ali", "Mei", "Raj"];
// const tuesday = monday;

// tuesday.shift();

// console.log(monday.length);
// console.log(monday === tuesday);
// answer:
// 2; true; m

// 13. Change ONE line of the code in question 12, so that Monday keeps all
// three people.
// answer:
// const tuesday = monday.slice();

// 14. Your code must check if the array `orders` is empty. A classmate writes
// `if (orders === [])`. Why does this never work? What do you write in its place?
// answer:
// if (orders.length === 0) or if (!orders.length)

// ----------------------------------------------------------------------------
// Part 7: Take items out, or copy them
// ----------------------------------------------------------------------------

// 15. Write the two outputs for each method, starting each time from
// ["a", "b", "c", "d"]: `splice(0, 1)` and `slice(0, 1)`. What do you get back,
// and what is left in the array?
// const letters1 = ["a", "b", "c", "d"];
// const result1 = letters1.splice(0, 1);
// console.log(result1);
// console.log(letters1);

// const letters2 = ["a", "b", "c", "d"];
// const result2 = letters2.slice(0, 1);
// console.log(result2);
// console.log(letters2);
// answer:
// a;b,c,d ; a;a,b,c,d

// 16. For each job, choose `splice` or `slice`:
// (a) Show the first three people in the queue on a screen.
// (b) Raj is tired of waiting and goes home.
// (c) Save a copy of the queue before you change it.
// answer: a)slice; b)splice; c)slice


// ----------------------------------------------------------------------------
// Part 8: Methods that do the loop for you
// (Shared menu for questions 17-20)
// ----------------------------------------------------------------------------
// const menu = [
//     { name: "roti canai", price: 3 },
//     { name: "satay", price: 8 },
//     { name: "teh tarik", price: 2 },
//     { name: "nasi kandar", price: 9 },
// ];

// 17. The menu has 4 dishes. A callback changes each dish into the text
// "sold out". How many items are in the array that `map` gives you? Can a
// callback of `map` ever make that number smaller?
// answer:
// 17. 4 items. For each dish that goes in, exactly one thing comes out.
// No callback can make the number smaller. Even a callback with no return
// gives 4 items: four times undefined. To get fewer items, use filter.

// 18. No dish costs more than RM100. What do you get from `find` with the
// condition `dish.price > 100`? What do you get from `filter` with the same
// condition? Guess first, then run both.
// answer: undefined for find; [] for filter


// 19. Choose the method for each job:
// (a) The customer asks: "which dishes can I buy with RM8?"
// (b) The customer asks: "how much is the satay?"
// (c) The stall wants a list of all the prices, without the names.
// answer: a. filter; b. find; c. map


// 20. This code gives an empty array. Which word is missing?
// const cheap = menu.filter(function (dish) {
//   dish.price <= 5;
// });
//
// console.log(cheap);
// answer: return


// ----------------------------------------------------------------------------
// Part 9: From an array to text
// ----------------------------------------------------------------------------

// 21. Run these two lines. Look very carefully at each character between the
// names. What is different?
// const names = ["satay", "roti canai"];
// console.log(names.join(", "));
// console.log(names.toString());
// answer: join convert array to string allows customization of string,
// toString only convert array to string


// 22. A classmate writes the line `food.concat(drinks);` and then prints
// `food`. The drinks are not there. What did the classmate forget?
// answer: they should use const both = food.concat(drinks); then print both instead


// ----------------------------------------------------------------------------
// Part 10: Changing the page (Run in browser with index.html)
// ----------------------------------------------------------------------------
// 23. Remove the line `list.replaceChildren();` from the code below. How many
// lines does the page show now, and which ones?
// const list = document.querySelector("#queue");

// function showQueue(queue) {
//   list.replaceChildren(); // empty the list
//   queue.forEach(function (person) {
//     const line = document.createElement("li");
//     line.textContent = person;
//     list.append(line);
//   });
// }

// showQueue(["Ali", "Mei"]);
// showQueue(["Ali", "Mei", "Raj"]);
// answer: 5 lines; Ali, Mei, Ali, Mei, Raj


// 24. You want to show what a customer typed. Which of the two properties
// (`textContent` or `innerHTML`) do you use? What can go wrong with the other one?
// answer: textContent, innerHTML can go wrong if customer includes html tag/formatting like <body>, <style>, <script>, etc


// 25. How many lines does the list show after this code? Think of the poster.
// const list = document.querySelector("#queue");
// const line = document.createElement("li");
// line.textContent = "Siti";
//
// list.append(line);
// list.append(line);
// answer: 1 line, because Siti already exists, append does nothing


// ----------------------------------------------------------------------------
// Part 11: Reacting to the user (Run in browser with index.html)
// ----------------------------------------------------------------------------
// 26. A classmate writes `button.addEventListener("click", welcome());` with
// the brackets. What does the page show before anybody clicks? What happens
// after a click?
// answer: a) it runs the welcome function before anyone clicks; b) nothing happens

// 27. In the complete example, a classmate moves the reading of the box to the
// top of the file. You type "Raj" and click. What does the new line in the list
// show, and why?
// const queue = ["Ali", "Mei"];

// const list = document.querySelector("#queue");
// const customerBox = document.querySelector("#customer");
// const button = document.querySelector("#join");
// const typed = customerBox.value;

// function showQueue(queue) {
//     list.replaceChildren();
//     queue.forEach(function (person) {
//         const line = document.createElement("li");
//         line.textContent = person;
//         list.append(line);
//     });
// }
// showQueue(queue);
// button.addEventListener("click", function () {
//     queue.push(typed);
//     showQueue(queue);
// });
// answer: a bullet with nothing; because value is already declared when the page loads, and does not change when user types


// 28. A customer typed `2` in the box for the plates. A classmate wants to add
// one extra plate, and then calculate the price of all the plates. One plate
// costs RM8. For 3 plates, the classmate expects 24. What does this code print,
// and which line do you change?
// const plates = "2";
// const plusOne = plates + 1;
// console.log(plusOne * 8);
// answer: a) 168; b) const plates = "2"; const plates = 2;


// ----------------------------------------------------------------------------
// Part 12: Practice: build something yourself
// ----------------------------------------------------------------------------

const films = [
  { title: "River", rating: 8 },
  { title: "Night Bus", rating: 5 },
  { title: "The Kite", rating: 8 },
];

// Task 1. Write the function `getAverageRating(films)`. Use a `for` loop.
// For the films above, it returns 7. For an empty array, there is no average,
// so it returns `null`.
// Hint: an average is the sum divided by the number of items. Part 5 shows how
// to get the sum. Do the check for the empty array first.
// answer:
function getAverageRating(films) {
    if(films.length === 0) {
        return null;
    }

    let getAverage = 0;
    for (let i = 0; i < films.length; i += 1) {
        getAverage = getAverage + films[i].rating;
        console.log(getAverage);
    }
    return getAverage / films.length;
}
console.log(getAverageRating(films));


// Task 2. Write the function `getGoodFilms(films, lowestRating)`. It hands back
// a list of only the films that have this rating or a higher one. With 8, you
// get "River" and "The Kite".
// Hint: look at `getDishesFrom` in part 8.
// answer:
function getGoodFilms(films, lowestRating) {
    const goodFilms = films.filter(function (x) {
        return x.rating >= lowestRating;
    })

    const goodFilms2 = goodFilms.map(function (x) {
        return x.title;
    })
    return goodFilms2;
}
console.log(getGoodFilms(films,8));

// Task 3. Make a page with an empty list, a box and a button "Show films".
// The user types a rating and clicks. The list shows only the films with that
// rating or a higher one. Each line looks like this: `River (rating 8)`.
// When the user clicks two times, no film is there two times.
// Hint: do it in small steps, and test after each step. First make a click show
// one word. Then show all the films. Then read the box. Then use your function
// from task 2.
// answer:
const pageTitle = document.querySelector("#notice");
const theButton = document.querySelector("#join");
const userInput = document.querySelector("#customer");
const theList = document.querySelector("#queue");

pageTitle.textContent = "Find films with the rating";
theButton.textContent = "Show films";

theButton.addEventListener("click", showFilms);

function showFilms() {
  theList.replaceChildren();

  const minRating = Number(userInput.value);

  const matchingFilms = films.filter(function (film) {
    return film.rating >= minRating;
  });


  matchingFilms.forEach(function (x) {
    const addLine = document.createElement("li");
    addLine.textContent = `${x.title} (rating ${x.rating})`;
    theList.append(addLine);
  })

}