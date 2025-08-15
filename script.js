const list = document.querySelector(".containerProducts");
const showAll = document.querySelector("#showAll");
const showVegan = document.querySelector("#showVegan");
const showDisc = document.querySelector("#showDisc");
const showSum = document.querySelector("#showSum");
const sumResult = document.querySelector("#sum");

//alternar visibilidade + retornar estado
function toggleVisibility(element) {
  if (element.style.visibility === "visible") {
    element.style.visibility = "hidden";
    return "hidden";
  } else {
    element.style.visibility = "visible";
    return "visible";
  }
}

// gerar lista em string usando array
function generateList(listToGenerate) {
  let myLi = "";
  const newList = listToGenerate.forEach((product) => {
    myLi += `
    <li>
    <img src="${product.src}">
    <p>${product.name}</p>
    <p class="item-price">R$ ${product.price.toFixed(2)}</p>
    </li>
    `;
  });
  return myLi;
}
// mostrar tudo
const showAllList = generateList(menuOptions);

showAll.addEventListener("click", () => {
  if (toggleVisibility(list) == "visible") {
    list.innerHTML = showAllList;
  }
});

// obter produtos com desconto
function getDiscountedProducts(products) {
  return products.map((product) => ({
    ...product,
    price: product.price * 0.9,
  }));
}
//aplicar o desconto
let discountedProductsHtml = "";

showDisc.addEventListener("click", () => {
  if (discountedProductsHtml === "") {
    const discountedMenu = getDiscountedProducts(menuOptions);
    discountedProductsHtml = generateList(discountedMenu);
  }
  list.innerHTML = discountedProductsHtml;
});
//somar produtos

function getSumPrices(products) {
  const prices = products.map((product) => product.price);
  return prices.reduce((acc, curr) => acc + curr, 0);
}

showSum.addEventListener("click", () => {
  sumResult.innerHTML = ` Soma total dos itens: R$ ${getSumPrices(
    menuOptions
  ).toFixed(2)}`;
});

// mostrar veganos
let veganProductsHtml = "";

showVegan.addEventListener("click", () => {
  if (veganProductsHtml === "") {
    const veganOnly = menuOptions.filter((item) => item.vegan === true);
    veganProductsHtml = generateList(veganOnly);
  }
  list.innerHTML = veganProductsHtml;
});
