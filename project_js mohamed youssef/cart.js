// make list of gradients

let gradientList = [
  "linear-gradient(135deg, #667eee 0%, #764ba2 100%)",
  "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
  "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
  "linear-gradient(135deg, #b993d6 0%, #8ca6db 100%)",
  "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
  "linear-gradient(135deg, #5a67d8 0%, #9f7aea 100%)",
  "linear-gradient(135deg, #4299e1 0%, #805ad5 100%)",
  "linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)",
  "linear-gradient(135deg, #553c9a 0%, #b794f6 100%)",
  "linear-gradient(135deg, #4c51bf 0%, #6b46c1 100%)",
  "linear-gradient(135deg, #5b21b6 0%, #8b5cf6 100%)",
  "linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)",
  "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
  "linear-gradient(135deg, #4338ca 0%, #7e22ce 100%)",
  "linear-gradient(135deg, #8b5fbf 0%, #6d28d9 100%)",
  "linear-gradient(135deg, #ff9472 0%, #f2709c 100%)",
  "linear-gradient(135deg, #56ccf2 0%, #2f80ed 100%)",
];

// choosing specific background number from a list
// function to choose random number
let number;
function randomNumber() {
  number = Math.trunc(
    Math.random() * (100 - (100 - (gradientList.length - 1)))
  );
  console.log(number);
  document.body.style.background = gradientList[number];
}
setInterval(randomNumber, 2000);
// get array of all products from local storage
let productsArray = JSON.parse(localStorage.getItem("productsArray"));
let chosenProductsArray = [];
// function to show stored items

updateBody();
function updateBody() {
  if (sessionStorage.getItem("idArray") != null) {
    document.getElementById("img1").src =
      "assets/images/cart-check-svgrepo-com.svg";
    document.getElementById(
      "p1"
    ).innerHTML = `Great You Are Added Some Products. this is your products: `;
    // get array "string array" on chosen products id from session storage
    let idArrayString = JSON.parse(sessionStorage.getItem("idArray"));
    // convert string array of id products to number array of products
    let idArrayNumber = idArrayString.map((number) => +number);
    // filter array of all products based on id array
    chosenProductsArray = productsArray.filter((number) =>
      idArrayNumber.includes(number.id)
    );
    showAllPricedProducts(chosenProductsArray);
    clearButton();
  } else {
    document.getElementById("img1").src =
      "assets/images/cart-large-2-svgrepo-com.svg";
    document.getElementById(
      "p1"
    ).innerHTML = `Hello Dear, Your Cart Is Empty, Please Go To Home Page And Add Some
        Products To Your Cart`;
  }
}

// function to show all priced products

function showAllPricedProducts(productsPricedArray) {
  let mainDiv = document.createElement("div");
  mainDiv.className = "main-div";
  let totalPrice = 0;
  for (const element of productsPricedArray) {
    let productDiv = document.createElement("div");
    productDiv.className = "product-div";
    let productNameDiv = document.createElement("div");
    productNameDiv.className = "product-name-div";
    let productName = document.createElement("h3");
    productName.className = "product-name";
    let productImage = document.createElement("img");
    productImage.className = "product-image";
    let productPrice = document.createElement("p");
    productPrice.className = "product-price";
    productName.innerHTML = element.title;
    productImage.src = element.image;
    productPrice.innerHTML = `${element.price}$`;
    let br = document.createElement("br");
    productNameDiv.appendChild(productName);
    productDiv.appendChild(productNameDiv);
    productDiv.appendChild(br);
    productDiv.appendChild(productImage);
    productDiv.appendChild(productPrice);
    mainDiv.appendChild(productDiv);
    totalPrice += Math.round(element.price);
  }
  let totalPriceSection = document.createElement("p");
  totalPriceSection.className = "total-price-section";
  totalPriceSection.innerHTML = `The Total Price Is ${totalPrice}$ Thank You Very Much`;
  document.body.appendChild(mainDiv);
  document.body.appendChild(totalPriceSection);
}

// function to  create clear buttons
function clearButton() {
  let clearDiv = document.createElement("div");
  clearDiv.className = "clear-div";
  let clearButton = document.createElement("button");
  clearButton.innerHTML = "Clear All Products From Your Cart";
  clearDiv.appendChild(clearButton);
  document.body.appendChild(clearDiv);
  clearButton.onclick = function () {
    if (window.confirm("are you sure")) {
      sessionStorage.clear();
      document
        .querySelectorAll(".product-div")
        .forEach((product) => product.remove());
      document.getElementsByClassName("total-price-section")[0].innerHTML =
        "The Total Price Is: 0";
      document.getElementById("img1").src =
        "assets/images/cart-large-2-svgrepo-com.svg";
      document.getElementById(
        "p1"
      ).innerHTML = `Hello Dear, Your Cart Is Empty, Please Go To Home Page And Add Some
        Products To Your Cart`;
      document.getElementsByClassName("clear-div")[0].remove();
    }
  };
}
