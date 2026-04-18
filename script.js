const data = {
  dogs: [
    { name: "Golden Retriever", price: 15000, img: "dog1.jpg" },
    { name: "German Shepherd", price: 18000, img: "dog2.jpg" },
    { name: "pomeranian", price: 14000, img: "dog3.jpg" },
    { name: "labrador", price: 12000, img: "dog4.jpg" }
  ],
  cats: [
    { name: "Persian Cat", price: 12000, img: "cat1.jpg" },
    { name: "Siamese Cat", price: 10000, img: "cat2.jpg" },
    { name: "Maine Coon", price: 18000, img: "cat3.jpg" },
    { name: "Bengal Cat", price: 15000, img: "cat4.jpg" }
  ],
  birds: [
    { name: "Parrot", price: 3000, img: "bird1.jpg" },
    { name: "Love Bird", price: 2500, img: "bird2.jpg" },
    { name: "Cockatiel", price: 4000, img: "bird3.jpg" },
    { name: "Canary", price: 3500, img: "bird4.jpg" }
  ],
  fishes: [
    { name: "Gold Fish", price: 500, img: "fish1.jpg" },
    { name: "flowerhone Fish", price: 800, img: "fish2.jpg" },
    { name: "angle Fish", price: 300, img: "fish3.jpg" },
    { name: "guppy Fish", price: 2000, img: "fish4.jpg" }
  ],
  food: [
    { name: "Dog Food", price: 1200, img: "food1.jpg" },
    { name: "Cat Food", price: 1000, img: "food2.jpg" },
    { name: "Bird Food", price: 400, img: "food3.jpg" },
    { name: "Fish Food", price: 250, img: "food4.jpg" }
  ],
  accessories: [
    { name: "Pet Collar", price: 300, img: "acc1.jpg" },
    { name: "Pet Toy", price: 500, img: "acc2.jpg" },
    { name: "Pet Bed", price: 1500, img: "acc3.jpg" },
    { name: "Pet Bowl", price: 400, img: "acc4.jpg" }
  ]
};

let cart = [];

/* SECTION */
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec =>
    sec.classList.add("hidden")
  );
  document.getElementById(id).classList.remove("hidden");
}

/* HOME NAV */
function openHome(type) {
  if (type === "pets") showPetItems("dogs");
  if (type === "food") showProductItems("food");
  if (type === "accessories") showProductItems("accessories");
}

/* PETS */
function showPetItems(type) {
  const box = document.getElementById("petItems");
  box.innerHTML = "";
  data[type].forEach((item, i) => {
    box.innerHTML += `
      <div class="card">
        <img src="${item.img}">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
        <button onclick="addToCart('${type}', ${i})">Add to Cart</button>
      </div>`;
  });
  showSection("pets");
}

/* PRODUCTS */
function showProductItems(type) {
  const box = document.getElementById("productItems");
  box.innerHTML = "";
  data[type].forEach((item, i) => {
    box.innerHTML += `
      <div class="card">
        <img src="${item.img}">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
        <button onclick="addToCart('${type}', ${i})">Add to Cart</button>
      </div>`;
  });
  showSection("products");
}

/* CART */
function addToCart(type, index) {
  cart.push(data[type][index]);
  document.getElementById("cartCount").textContent = cart.length;
}

function showCart() {
  const box = document.getElementById("cartItems");
  box.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    box.innerHTML = "<p>Your cart is empty</p>";
  } else {
    cart.forEach((item, i) => {
      total += item.price;
      box.innerHTML += `
        <div class="card">
          <img src="${item.img}">
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
          <button onclick="removeFromCart(${i})">Remove</button>
        </div>`;
    });
  }

  document.getElementById("totalPrice").textContent = total;
  showSection("cart");
}

function removeFromCart(i) {
  cart.splice(i, 1);
  document.getElementById("cartCount").textContent = cart.length;
  showCart();
}

/* DEFAULT */
showSection("home");
