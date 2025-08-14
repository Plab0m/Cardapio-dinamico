const list = document.querySelector(".containerProducts");
const showAll = document.querySelector("#showAll");
const showVegan = document.querySelector("#showVegan");
const showDisc = document.querySelector("#showDisc");
const showSum = document.querySelector("#showSum");
const sumResult = document.querySelector("#sum")

let myLi = "";
let myLi2 = "";
let toggle = true;
let toggle2 = true;
let applyDiscount = "";
let foreachFlag = false;
let discountFlag = false;
let toggle3 = true;
let veganFlag = false;

  const sumFull = menuOptions.reduce((acc, curr) => {
    return acc + Number(curr.price);
  }, 0);

showAll.addEventListener("click", () => {
  if (toggle2 == true && foreachFlag == false) {
    menuOptions.forEach((product) => {
      myLi += `
    <li>
    <img src="${product.src}">
    <p>${product.name}</p>
    <p class="item-price">R$ ${product.price.toFixed(2)}</p>
    </li>
    `;
    });
    list.innerHTML = myLi;
    toggle2 = false;
    foreachFlag = true;
  } else if (toggle2 == true) {
    list.innerHTML = myLi;
    toggle2 = false;
  } else {
    list.innerHTML = '';
    toggle2 = true;
  }
});

showDisc.addEventListener("click", () => {
  if (toggle == true && discountFlag == false) {
    menuOptions.map((item) => {
      item.price = (item.price * 0.8).toFixed(2);
      applyDiscount += `
    <li>
    <img src="${item.src}">
    <p>${item.name}</p>
    <p class="item-price">R$ ${item.price}</p>
    </li>
    `;
    });
    list.innerHTML = applyDiscount;
    toggle = false;
    discountFlag = true;
  } else if (toggle == true) {
    list.innerHTML = applyDiscount;
    toggle = false;
  } else {
    list.innerHTML = myLi;
    toggle = true;
  }
});

showSum.addEventListener("click", () => {
sumResult.innerHTML = ` Soma total dos itens: R$ ${sumFull.toFixed(2)}`
});

showVegan.addEventListener("click", () => {
  const veganOnly = menuOptions.filter((item) => {
    return item.vegan === true;
  });
  if (toggle3 == true && veganFlag == false) {
    veganOnly.forEach((product) => {
      myLi2 += `
    <li>
    <img src="${product.src}">
    <p>${product.name}</p>
    <p class="item-price">R$ ${product.price.toFixed(2)}</p>
    </li>
    `;
    });
    list.innerHTML = myLi2;
    toggle3 = false;
    veganFlag = true;
  } else if (toggle3 == true) {
    list.innerHTML = myLi2;
    toggle3 = false;
  } else {
    list.innerHTML = '';
    toggle3 = true;
  }
});
