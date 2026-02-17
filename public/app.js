
import { signup, saveOrder } from "../firebase.js";
import { getAuth, signInWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const auth = getAuth();

// ======================
// CART SYSTEM
// ======================
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartCount = document.getElementById("cartCount");

function updateCartUI() {
  cartCount.textContent = cart.length;
  localStorage.setItem("cart", JSON.stringify(cart));
}

document.querySelectorAll(".addToCart").forEach(button => {
  button.addEventListener("click", () => {
    const item = {
      name: button.dataset.name,
      price: Number(button.dataset.price)
    };
    cart.push(item);
    updateCartUI();
    alert(`${item.name} added to cart`);
  });
});

updateCartUI();

// ======================
// SIGNUP
// ======================
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    try {
      await signup(email, password);
      alert("Account created successfully 🎉");
      signupForm.reset();
    } catch (error) {
      alert(error.message);
    }
  });
}

// ======================
// LOGIN
// ======================
export async function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// ======================
// CHECKOUT → FIRESTORE
// ======================
async function checkout() {
  if (cart.length === 0) return alert("Cart is empty");

  const order = {
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price, 0),
    createdAt: new Date()
  };

  try {
    await saveOrder(order);
    alert("Order saved successfully!");
    cart = [];
    updateCartUI();
  } catch (err) {
    alert(err.message);
  }
}

window.checkout = checkout;
