

const minusBtn = document.querySelector(".minus");
const plusBtn = document.querySelector(".plus");
const quantity = document.querySelector(".quantity");

if (minusBtn && plusBtn && quantity) {
  let count = 1;

  plusBtn.addEventListener("click", () => {
    count++;
    quantity.textContent = count;
  });

  minusBtn.addEventListener("click", () => {
    if (count > 1) {
      count--;
      quantity.textContent = count;
    }
  });
}


const addCartBtn = document.getElementById("add-cart-btn");

if (addCartBtn) {
  addCartBtn.addEventListener("click", () => {
    alert("Product added to cart successfully!");
  });
}


const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Your message has been sent successfully!");

    contactForm.reset();
  });
}



const placeOrder = document.getElementById("place-order");

if (placeOrder) {
  placeOrder.addEventListener("click", function (e) {
    e.preventDefault();

    alert("Your order has been placed successfully!");
  });
}



const compareBtn = document.getElementById("compare-btn");

if (compareBtn) {
  compareBtn.addEventListener("click", () => {
    console.log("Comparison page opened");
  });
}