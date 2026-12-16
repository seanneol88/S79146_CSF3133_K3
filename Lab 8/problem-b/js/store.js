/* ==========================================================================
   ADDITIONAL LAB EXERCISE 8 - PROBLEM B, PART 2
   TechZone Gadget Store - js/store.js

   The page's own behaviour, built on Bootstrap's bundle:

     1. a cart in memory, with the counter badge in the navbar
     2. the cart modal, listing every line and the total
     3. a toast confirming each item added
     4. the contact form, using Bootstrap's validation classes
     5. the year in the footer

   Loaded with <script src> at the end of <body>, after bootstrap.bundle.min.js,
   so both window.bootstrap and the DOM are ready.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------- */
  function money(value) {
    return "RM " + value.toFixed(2);
  }

  /* ------------------------------------------------------------------------
     1. The cart
     One array of { name, price, qty }; everything on screen is derived from it.
     --------------------------------------------------------------------- */
  var cart = [];

  var countEl = document.getElementById("cartCount");
  var itemsEl = document.getElementById("cartItems");
  var totalEl = document.getElementById("cartTotal");

  function cartCount() {
    return cart.reduce(function (sum, line) {
      return sum + line.qty;
    }, 0);
  }

  function cartTotal() {
    return cart.reduce(function (sum, line) {
      return sum + line.price * line.qty;
    }, 0);
  }

  /* Redraw the badge, the modal list and the total from the array */
  function renderCart() {
    if (countEl) {
      countEl.textContent = cartCount();
    }

    if (totalEl) {
      totalEl.textContent = money(cartTotal());
    }

    if (!itemsEl) {
      return;
    }

    itemsEl.textContent = "";

    if (!cart.length) {
      var empty = document.createElement("p");
      empty.className = "cart-empty mb-0";
      empty.textContent = "Your cart is empty.";
      itemsEl.appendChild(empty);
      return;
    }

    cart.forEach(function (line) {
      var row = document.createElement("div");
      row.className = "cart-line";

      var label = document.createElement("span");
      label.textContent = line.name + " \u00d7 " + line.qty;

      var price = document.createElement("span");
      price.textContent = money(line.price * line.qty);

      row.appendChild(label);
      row.appendChild(price);
      itemsEl.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------------
     2. Adding an item
     --------------------------------------------------------------------- */
  function addToCart(name, price) {
    var existing = cart.filter(function (line) {
      return line.name === name;
    })[0];

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name: name, price: price, qty: 1 });
    }

    renderCart();
    showToast(name);
  }

  document.querySelectorAll(".add-to-cart").forEach(function (button) {
    button.addEventListener("click", function () {
      addToCart(button.getAttribute("data-name"), parseFloat(button.getAttribute("data-price")));
    });
  });

  /* ------------------------------------------------------------------------
     3. The toast
     Built as DOM nodes rather than innerHTML so the product name can never be
     treated as markup. It removes itself once Bootstrap has hidden it.
     --------------------------------------------------------------------- */
  var toastArea = document.getElementById("toastArea");

  function showToast(name) {
    if (!toastArea || !window.bootstrap) {
      return;
    }

    var toastEl = document.createElement("div");
    toastEl.className = "toast align-items-center border-0";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    toastEl.setAttribute("aria-atomic", "true");

    var row = document.createElement("div");
    row.className = "d-flex";

    var body = document.createElement("div");
    body.className = "toast-body";
    body.textContent = name + " added to your cart.";

    var close = document.createElement("button");
    close.type = "button";
    close.className = "btn-close btn-close-white me-2 m-auto";
    close.setAttribute("data-bs-dismiss", "toast");
    close.setAttribute("aria-label", "Close");

    row.appendChild(body);
    row.appendChild(close);
    toastEl.appendChild(row);
    toastArea.appendChild(toastEl);

    toastEl.addEventListener("hidden.bs.toast", function () {
      toastEl.remove();
    });

    new window.bootstrap.Toast(toastEl, { delay: 2600 }).show();
  }

  /* Emptying the cart */
  var clearButton = document.getElementById("clearCart");

  if (clearButton) {
    clearButton.addEventListener("click", function () {
      cart = [];
      renderCart();
    });
  }

  renderCart();

  /* ------------------------------------------------------------------------
     4. Contact form
     --------------------------------------------------------------------- */
  var form = document.getElementById("contactForm");
  var success = document.getElementById("formSuccess");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (form.checkValidity()) {
        form.reset();
        form.classList.remove("was-validated");
        if (success) {
          success.classList.remove("d-none");
          success.focus();
        }
      } else {
        if (success) {
          success.classList.add("d-none");
        }
        form.classList.add("was-validated");
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Footer year
     --------------------------------------------------------------------- */
  var yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
