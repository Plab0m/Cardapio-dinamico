const list = document.querySelector(".containerProducts");
let myLi = " ";
let toggle = true;
const showAll = document.querySelector("#showAll");
const showVegan = document.querySelector("#showVegan");
const showDisc = document.querySelector("#showDisc");
const showSum = document.querySelector("#showSum");

menuOptions.forEach((product) => {
  myLi += `
    <li>
    <img src="${product.src}">
    <p>${product.name}</p>
    <p class="item-price">R$ ${product.price.toFixed(2)}</p>
    </li>
    `;
});
showAll.addEventListener("click", () => {
  toggle == false ? (list.innerHTML = '', toggle = true) : (list.innerHTML = myLi, toggle = false)
});

