// navigate to login page
document.getElementById("login").onclick = function () {
  this.href = "login.html";
};
// navigate to products cart
document.getElementById("cart").onclick = function () {
  this.href = "cart.html";
};
// get all products from api
2;
let xmlHttp;
let str;
xmlHttp = new XMLHttpRequest();

xmlHttp.onreadystatechange = function () {
  if (xmlHttp.readyState == 4 && xmlHttp.status == 200) {
    str = xmlHttp.responseText;
  }
};
xmlHttp.open("GET", "assets/json/main2.json", false);
xmlHttp.send();
let jsonFile = JSON.parse(str);

// make array of each category
let electronicsArray = [];
let clothesArray = [];
let jeweleryArray = [];
// array of products id that is stored
let idArray = JSON.parse(sessionStorage.getItem("idArray")) || [];
for (const element of jsonFile) {
  switch (element.category) {
    case "electronics":
      electronicsArray.push(element);
      break;
    case "men's clothing":
    case "women's clothing":
      clothesArray.push(element);
      break;
    case "jewelery":
      jeweleryArray.push(element);
      break;
  }
}

// array of all products to store it in localStorage
let productsArray = [...clothesArray, ...electronicsArray, ...jeweleryArray];

localStorage.setItem("productsArray", JSON.stringify(productsArray));

/// application on function
// make a function which create product
function createProduct(arrayOfProducts) {
  for (const element of arrayOfProducts) {
    let product = document.createElement("div");
    product.className = "product";
    let productImage = document.createElement("img");
    productImage.className = "product-image";
    let productInfoDiv = document.createElement("div");
    productInfoDiv.className = "product-info";
    let priceDiv = document.createElement("div");
    priceDiv.className = "name-price";
    let h2Name = document.createElement("h3");
    h2Name.className = "name";
    let priceParagraph = document.createElement("p");
    priceParagraph.className = "price";
    let productDescriptionDiv = document.createElement("div");
    productDescriptionDiv.className = "product-description";
    let productButtonsDiv = document.createElement("div");
    productButtonsDiv.className = "product-buttons";
    let productNumberSpan = document.createElement("span");
    productNumberSpan.className = "product-number";
    let addToCartButton = document.createElement("button");
    addToCartButton.className = "add-to-cart";
    productButtonsDiv.appendChild(productNumberSpan);
    productButtonsDiv.appendChild(addToCartButton);
    priceDiv.appendChild(h2Name);
    priceDiv.appendChild(priceParagraph);
    product.appendChild(productImage);
    productInfoDiv.appendChild(priceDiv);
    productInfoDiv.appendChild(productDescriptionDiv);
    productInfoDiv.appendChild(productButtonsDiv);
    productImage.src = element.image;
    h2Name.innerHTML = element.title;
    priceParagraph.innerHTML = element.price + " $";
    productDescriptionDiv.innerHTML = element.description;
    productNumberSpan.innerHTML = element.id;
    addToCartButton.innerHTML = "Add to cart";
    product.appendChild(productInfoDiv);
    document.getElementById("appended-div").appendChild(product);
  }

  // document
  //   .getElementsByClassName("removableDiv")[0]
  //   .removeChild(document.getElementsByClassName("product")[0]);
  // document
  //   .getElementsByClassName("removableDiv")[0]
  //   .removeChild(document.getElementsByClassName("product")[0]);
}

/// application on events
/// triggers all 3 buttons
document.getElementById("b1").onclick = function () {
  removeAllChildren();
  createProduct(clothesArray);
  addToCartEvents();
  document.getElementById("b1").style.backgroundImage =
    "linear-gradient(135deg, #003d80, #1e90ff)";
  document.getElementById("b2").style.backgroundImage = "none";
  document.getElementById("b3").style.backgroundImage = "none";
};
document.getElementById("b2").onclick = function () {
  removeAllChildren();
  createProduct(electronicsArray);
  addToCartEvents();
  document.getElementById("b2").style.backgroundImage =
    "linear-gradient(135deg, #003d80, #1e90ff)";
  document.getElementById("b1").style.backgroundImage = "none";
  document.getElementById("b3").style.backgroundImage = "none";
};
document.getElementById("b3").onclick = function () {
  removeAllChildren();
  createProduct(jeweleryArray);
  addToCartEvents();
  document.getElementById("b3").style.backgroundImage =
    "linear-gradient(135deg, #003d80, #1e90ff)";
  document.getElementById("b1").style.backgroundImage = "none";
  document.getElementById("b2").style.backgroundImage = "none";
};

function removeAllChildren() {
  const products = document.querySelectorAll(".product");
  products.forEach((product) => {
    product.remove();
  });
}

function addToCartEvents() {
  document.querySelectorAll(".add-to-cart").forEach(function (button) {
    button.onclick = function () {
      if (this.classList.contains("clicked")) return;
      this.classList.add("clicked");

      this.style.backgroundImage = "linear-gradient(135deg, #28a745, #1e90ff)";
      this.style.borderRadius = "12px";
      this.style.width = "300px";
      this.style.fontSize = "11px";
      this.style.color = "#000000ff";
      let additionProductDate = new Date();
      additionProductDate.getDate();
      let additionProductDateString = `${additionProductDate.toLocaleString()}`;
      this.innerHTML = `added on: ${additionProductDateString}`;
      idArray.push(this.previousSibling.innerHTML);
      sessionStorage.setItem("idArray", JSON.stringify(idArray));

      console.log(idArray);
    };
  });
}
//on load window to show the default products
window.onload = function () {
  removeAllChildren();
  createProduct(clothesArray);
  addToCartEvents();
  document.getElementById("b1").style.backgroundImage =
    "linear-gradient(135deg, #003d80, #1e90ff)";
  document.getElementById("b2").style.backgroundImage = "none";
  document.getElementById("b3").style.backgroundImage = "none";
};

window.onscroll = function () {
  if (window.scrollY > 800) {
    document.querySelector(".scroll-div").style.display = "block";
  } else {
    document.querySelector(".scroll-div").style.display = "none";
  }
};

scrollButton();
// function to create scroll button
function scrollButton() {
  let scrollDiv = document.createElement("div");
  scrollDiv.className = "scroll-div";
  let arrowImage = document.createElement("img");
  arrowImage.src = "assets/images/arrow-sm-up-svgrepo-com.svg";
  scrollDiv.appendChild(arrowImage);
  document.body.appendChild(scrollDiv);
  scrollDiv.onclick = function () {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };
}
