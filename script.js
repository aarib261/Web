function buyNow(productName) {
  alert(`Thanks for your interest in ${productName}!\nWe will contact you shortly.`);
}
function buyNow(productName) {
  document.getElementById("cart-msg").innerText = `${productName} added to cart!`;
  document.getElementById("cart-popup").style.display = "block";
}

function closeCart() {
  document.getElementById("cart-popup").style.display = "none";
}
function filterProducts(category) {
  const menSection = document.getElementById("men");
  const womenSection = document.getElementById("women");

  if (category === "all") {
    menSection.style.display = "block";
    womenSection.style.display = "block";
  } else if (category === "men") {
    menSection.style.display = "block";
    womenSection.style.display = "none";
  } else {
    menSection.style.display = "none";
    womenSection.style.display = "block";
  }
}
function buyNow(productName) {
  const msg = document.getElementById("cart-msg");
  const popup = document.getElementById("cart-popup");

  if (msg && popup) {
    msg.innerText = `${productName} added to cart!`;
    popup.style.display = "block";
  } else {
    alert(`${productName} added to cart!`);
  }
}

function closeCart() {
  const popup = document.getElementById("cart-popup");
  if (popup) {
    popup.style.display = "none";
  }
}
