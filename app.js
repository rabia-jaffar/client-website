// ✅ Firebase Config
var firebaseConfig = {
  apiKey: "AIzaSyA8W_90JV_CJV6cN54LaWDpEn798w7EueE",
  authDomain: "final-website-718d8.firebaseapp.com",
  databaseURL: "https://final-website-718d8-default-rtdb.firebaseio.com/",
  projectId: "final-website-718d8",
  storageBucket: "final-website-718d8.appspot.com",
  messagingSenderId: "552240977818",
  appId: "1:552240977818:web:71b2fb259e36175b50cc23"
};
firebase.initializeApp(firebaseConfig);
var db = firebase.database();

// ✅ Toggle Navbar
function toggleMenu() {
  var navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('show');
}

// ✅ Add to Cart Function
function addToCart(itemString) {
  var parts = itemString.split(",");
  var name = parts[0].trim();
  var price = parseInt(parts[1]);
  var cartRef = db.ref("cart/" + name);

  cartRef.once("value", function(snapshot) {
    if (snapshot.exists()) {
      var qty = snapshot.val().quantity + 1;
      cartRef.update({ quantity: qty });
    } else {
      cartRef.set({
        name: name,
        price: price,
        quantity: 1
      });
    }
  });

  alert(name + " added to cart!");
  loadCart();
}

// ✅ Load Cart
function loadCart() {
  var cartItemsDiv = document.getElementById("cartItems");
  var totalText = document.getElementById("cartTotal");
  var cartCount = document.getElementById("cartCount");

  db.ref("cart").on("value", function(snapshot) {
    var totalPrice = 0;
    var totalQty = 0;
    cartItemsDiv.innerHTML = "";

    snapshot.forEach(function(child) {
      var item = child.val();
      var itemDiv = document.createElement("div");
      itemDiv.innerHTML = `
        <p><b>${item.name}</b> - Rs.${item.price} x ${item.quantity}
        <button onclick="changeQty('${item.name}', 1)">+</button>
        <button onclick="changeQty('${item.name}', -1)">-</button>
        <button onclick="removeItem('${item.name}')">🗑</button></p>
      `;
      cartItemsDiv.appendChild(itemDiv);

      totalPrice += item.price * item.quantity;
      totalQty += item.quantity;
    });

    totalText.innerHTML = "Total Items: " + totalQty + " | Total Price: Rs." + totalPrice;
    cartCount.innerText = totalQty;
  });
}

// ✅ Change Quantity
function changeQty(name, change) {
  var itemRef = db.ref("cart/" + name);
  itemRef.once("value", function(snapshot) {
    if (snapshot.exists()) {
      var qty = snapshot.val().quantity + change;
      if (qty <= 0) {
        itemRef.remove();
      } else {
        itemRef.update({ quantity: qty });
      }
    }
  });
}

// ✅ Remove Item
function removeItem(name) {
  db.ref("cart/" + name).remove();
}

// ✅ Load Cart (Updated for display)
function loadCart() {
  var cartItemsDiv = document.getElementById("cartItems");
  var totalText = document.getElementById("cartTotal");
  var cartCount = document.getElementById("cartCount");

  db.ref("cart").on("value", function(snapshot) {
    var totalPrice = 0;
    var totalQty = 0;
    cartItemsDiv.innerHTML = "";

    if (!snapshot.exists()) {
      cartItemsDiv.innerHTML = "<p>Your cart is empty 🛒</p>";
      totalText.innerHTML = "";
      if (cartCount) cartCount.innerText = 0;
      return;
    }

    snapshot.forEach(function(child) {
      var item = child.val();
      var div = document.createElement("div");
      div.style.borderBottom = "1px solid #ccc";
      div.style.marginBottom = "8px";
      div.style.paddingBottom = "5px";

      div.innerHTML = `
        <p>
          <b>${item.name}</b><br>
          Rs.${item.price} × ${item.quantity} =
          <b>Rs.${item.price * item.quantity}</b><br>
          <button onclick="changeQty('${item.name}', 1)">+</button>
          <button onclick="changeQty('${item.name}', -1)">-</button>
          <button onclick="removeItem('${item.name}')">🗑</button>
        </p>
      `;

      cartItemsDiv.appendChild(div);
      totalPrice += item.price * item.quantity;
      totalQty += item.quantity;
    });

    totalText.innerHTML = "Total Rs: " + totalPrice;
    if (cartCount) cartCount.innerText = totalQty;
  });
}
