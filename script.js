/* TechHaven — interactions */
(function () {
  'use strict';

  var header = document.getElementById('siteHeader');
  var menuToggle = document.getElementById('menuToggle');
  var siteNav = document.getElementById('siteNav');
  var searchToggle = document.getElementById('searchToggle');
  var searchBar = document.getElementById('searchBar');
  var backToTop = document.getElementById('backToTop');

  /* ---- Sticky header shadow + back-to-top visibility ---- */
  var onScroll = function () {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 10);
    if (backToTop) backToTop.classList.toggle('visible', y > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav toggle ---- */
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('open');
      menuToggle.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Mobile dropdown (Pages) ---- */
  var dropdownToggles = document.querySelectorAll('.dropdown-toggle');
  dropdownToggles.forEach(function (toggle) {
    toggle.addEventListener('click', function (e) {
      if (window.innerWidth > 900) return;
      e.preventDefault();
      var parent = toggle.closest('.has-dropdown');
      if (parent) parent.classList.toggle('open');
    });
  });

  /* ---- Search toggle ---- */
  if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', function () {
      var open = searchBar.classList.toggle('open');
      searchToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var input = searchBar.querySelector('input');
        if (input) input.focus();
      }
    });
  }

  /* ---- Search: filter product cards ---- */
  var searchInput = document.getElementById('productSearch');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var q = searchInput.value.trim().toLowerCase();
      var cards = document.querySelectorAll('.product-card');
      var best = document.getElementById('products');
      var feat = document.getElementById('featured');
      var views = document.querySelectorAll('.view-all');
      var matchedAny = false;

      if (!q) {
        cards.forEach(function (c) { c.style.display = ''; });
        if (best) best.style.display = '';
        if (feat) feat.style.display = '';
        views.forEach(function (v) { v.style.display = ''; });
        return;
      }

      cards.forEach(function (card) {
        var text = card.textContent.toLowerCase();
        var match = text.indexOf(q) !== -1;
        card.style.display = match ? '' : 'none';
        if (match) matchedAny = true;
      });

      views.forEach(function (v) { v.style.display = 'none'; });

      var bestCards = best ? best.querySelectorAll('.product-card') : [];
      var featCards = feat ? feat.querySelectorAll('.product-card') : [];
      var bestMatch = Array.prototype.some.call(bestCards, function (c) { return c.style.display !== 'none'; });
      var featMatch = Array.prototype.some.call(featCards, function (c) { return c.style.display !== 'none'; });

      if (best) best.style.display = bestMatch ? '' : 'none';
      if (feat) feat.style.display = featMatch ? '' : 'none';

      var emptyMsg = document.getElementById('noResults');
      if (!emptyMsg) {
        emptyMsg = document.createElement('p');
        emptyMsg.id = 'noResults';
        emptyMsg.style.cssText = 'text-align:center;color:var(--body);padding:40px 0 0;grid-column:1/-1;font-size:18px;';
        if (feat) feat.querySelector('.container').appendChild(emptyMsg);
      }
      emptyMsg.textContent = matchedAny ? '' : 'No products found for "' + q + '".';
      emptyMsg.style.display = matchedAny ? 'none' : 'block';
    });
  }

  /* ---- Newsletter form (demo submit) ---- */
  var newsletterForm = document.getElementById('newsletterForm');
  var formNote = document.getElementById('formNote');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('newsletterEmail');
      var valid = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
      if (!valid) {
        if (formNote) {
          formNote.textContent = 'Please enter a valid email address.';
          formNote.className = 'form-note err';
        }
        return;
      }
      if (formNote) {
        formNote.textContent = 'Thanks! You are on the list. Check your inbox to confirm.';
        formNote.className = 'form-note ok';
      }
      newsletterForm.reset();
    });
  }

  /* ---- Wishlist toggle ---- */
  document.querySelectorAll('.wishlist').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.classList.toggle('active');
    });
  });

  /* ================= CART SYSTEM ================= */
  var cart = []; // { name, price, img }
  var cartCount = document.querySelector('.cart-count');
  var cartCountLabel = document.getElementById('cartCountLabel');
  var drawerItems = document.getElementById('drawerItems');
  var drawerSubtotal = document.getElementById('drawerSubtotal');
  var cartDrawer = document.getElementById('cartDrawer');
  var drawerOverlay = document.getElementById('drawerOverlay');
  var drawerClose = document.getElementById('drawerClose');
  var drawerCheckout = document.getElementById('drawerCheckout');
  var checkoutOverlay = document.getElementById('checkoutOverlay');
  var checkoutClose = document.getElementById('checkoutClose');
  var successModal = document.getElementById('successModal');
  var successClose = document.getElementById('successClose');

  var money = function (n) { return '$' + n.toFixed(2); };

  var cartQty = function () {
    return cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
  };
  var cartSubtotal = function () {
    return cart.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
  };

  var updateNavCounter = function () {
    var n = cartQty();
    if (cartCount) cartCount.textContent = n;
    if (cartCountLabel) cartCountLabel.textContent = n ? '(' + n + ')' : '';
  };

  var renderDrawer = function () {
    if (!drawerItems) return;
    if (!cart.length) {
      drawerItems.innerHTML =
        '<div class="drawer-empty">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 10V6a3 3 0 0 1 6 0v4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' +
          '<p>Your cart is empty.</p>' +
          '<a href="#products" class="btn btn-outline">Start Shopping</a>' +
        '</div>';
    } else {
      var html = '';
      cart.forEach(function (item, i) {
        html +=
          '<div class="cart-item">' +
            '<img src="' + item.img + '" alt="' + item.name + '" loading="lazy" />' +
            '<div class="cart-item-info">' +
              '<div class="cart-item-name">' + item.name + '</div>' +
              '<div class="cart-item-price">' + money(item.price) + '</div>' +
              '<div class="qty-control">' +
                '<button data-act="minus" data-idx="' + i + '" aria-label="Decrease quantity">&minus;</button>' +
                '<span class="qty">' + item.qty + '</span>' +
                '<button data-act="plus" data-idx="' + i + '" aria-label="Increase quantity">+</button>' +
              '</div>' +
            '</div>' +
            '<div class="cart-item-actions">' +
              '<strong class="cart-item-line">' + money(item.price * item.qty) + '</strong>' +
              '<button class="remove-item" data-idx="' + i + '" aria-label="Remove ' + item.name + '">' +
                '<svg viewBox="0 0 24 24"><path d="M4 6h16M9 6V4h6v2m-9 0l1 14h8l1-14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
              '</button>' +
            '</div>' +
          '</div>';
      });
      drawerItems.innerHTML = html;
    }
    if (drawerSubtotal) drawerSubtotal.textContent = money(cartSubtotal());
  };

  var openDrawer = function () {
    if (!cartDrawer) return;
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    if (drawerOverlay) drawerOverlay.classList.add('open');
    document.body.classList.add('locked');
  };
  var closeDrawer = function () {
    if (!cartDrawer) return;
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    if (drawerOverlay) drawerOverlay.classList.remove('open');
    if (!checkoutOverlay.classList.contains('open')) document.body.classList.remove('locked');
  };

  var addToCart = function (name, price, img, btn) {
    var existing = cart.filter(function (i) { return i.name === name; })[0];
    if (existing) existing.qty += 1;
    else cart.push({ name: name, price: price, img: img, qty: 1 });
    updateNavCounter();
    renderDrawer();
    if (btn) {
      btn.classList.add('added');
      btn.textContent = 'Added \u2713';
      var _this = btn;
      setTimeout(function () {
        _this.classList.remove('added');
        _this.textContent = 'Add to Cart';
        var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 16 16');
        svg.setAttribute('aria-hidden', 'true');
        svg.innerHTML = '<path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>';
        _this.appendChild(svg);
      }, 1400);
    }
  };

  document.querySelectorAll('.add-to-cart').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.product-card');
      var name = btn.getAttribute('data-product') || 'Product';
      var priceEl = card.querySelector('.price');
      var price = 0;
      if (priceEl) {
        var match = priceEl.textContent.replace(/,/g, '').match(/\$?([\d.]+)/g);
        if (match && match.length) price = parseFloat(match[match.length - 1].replace('$', '')) || 0;
      }
      var imgEl = card.querySelector('img');
      var img = imgEl ? imgEl.src : '';
      addToCart(name, price, img, btn);
    });
  });

  /* Expose for product page / dynamically rendered cards */
  window.addToCartItem = addToCart;

  if (drawerItems) {
    drawerItems.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t) return;
      var idx = parseInt(t.getAttribute('data-idx'), 10);
      var act = t.getAttribute('data-act');
      if (isNaN(idx) || !cart[idx]) return;
      if (act === 'minus') {
        cart[idx].qty -= 1;
        if (cart[idx].qty < 1) cart[idx].qty = 1;
      } else if (act === 'plus') {
        cart[idx].qty += 1;
      } else if (t.classList.contains('remove-item')) {
        cart.splice(idx, 1);
      }
      updateNavCounter();
      renderDrawer();
    });
  }

  var cartBtn = document.querySelector('.cart-btn');
  if (cartBtn) cartBtn.addEventListener('click', function () {
    if (cartDrawer.classList.contains('open')) closeDrawer();
    else openDrawer();
  });
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDrawer();
      closeCheckout();
      closeSuccess();
    }
  });

  /* ================= CHECKOUT FLOW ================= */
  var stepShipping = document.getElementById('stepShipping');
  var stepReview = document.getElementById('stepReview');
  var shippingForm = document.getElementById('shippingForm');
  var shippingError = document.getElementById('shippingError');
  var stepLabel1 = document.getElementById('stepLabel1');
  var stepLabel2 = document.getElementById('stepLabel2');
  var reviewItems = document.getElementById('reviewItems');
  var reviewSubtotal = document.getElementById('reviewSubtotal');
  var reviewTotal = document.getElementById('reviewTotal');
  var reviewShipInfo = document.getElementById('reviewShipInfo');
  var placeOrder = document.getElementById('placeOrder');
  var orderNumber = document.getElementById('orderNumber');

  var goToStep = function (n) {
    if (n === 1) {
      stepShipping.classList.add('active');
      stepReview.classList.remove('active');
      stepLabel1.classList.add('active');
      stepLabel2.classList.remove('active');
    } else {
      stepShipping.classList.remove('active');
      stepReview.classList.add('active');
      stepLabel1.classList.remove('active');
      stepLabel2.classList.add('active');
      renderReview();
    }
  };

  var renderReview = function () {
    if (!reviewItems) return;
    var html = '';
    cart.forEach(function (item) {
      html +=
        '<div class="review-item">' +
          '<div class="ri-left">' +
            '<img src="' + item.img + '" alt="' + item.name + '" loading="lazy" />' +
            '<div><span class="ri-name">' + item.name + '</span><div class="ri-qty">Qty: ' + item.qty + '</div></div>' +
          '</div>' +
          '<span class="ri-price">' + money(item.price * item.qty) + '</span>' +
        '</div>';
    });
    reviewItems.innerHTML = html || '<p class="drawer-note">No items yet.</p>';
    var sub = cartSubtotal();
    if (reviewSubtotal) reviewSubtotal.textContent = money(sub);
    if (reviewTotal) reviewTotal.textContent = money(sub);
  };

  var openCheckout = function () {
    if (!checkoutOverlay) return;
    if (!cart.length) return;
    if (window.Auth && !window.Auth.currentUser()) {
      var page = (location.pathname.split('/').pop() || 'index.html') + location.search;
      if (window.Auth.toast) window.Auth.toast('Please sign in to check out.', 'error');
      setTimeout(function () {
        location.href = 'auth.html?mode=signin&redirect=' + encodeURIComponent(page);
      }, 700);
      return;
    }
    closeDrawer();
    checkoutOverlay.classList.add('open');
    checkoutOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    goToStep(1);
    resetPaymentToDefault();
    setTimeout(function () {
      var first = shippingForm.querySelector('input');
      if (first) first.focus();
    }, 120);
  };
  var closeCheckout = function () {
    if (!checkoutOverlay) return;
    checkoutOverlay.classList.remove('open');
    checkoutOverlay.setAttribute('aria-hidden', 'true');
    if (!cartDrawer.classList.contains('open') && !successModal.classList.contains('open')) {
      document.body.classList.remove('locked');
    }
  };

  if (drawerCheckout) drawerCheckout.addEventListener('click', openCheckout);
  if (checkoutClose) checkoutClose.addEventListener('click', closeCheckout);

  if (shippingForm) {
    shippingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var inputs = shippingForm.querySelectorAll('input');
      var valid = true;
      inputs.forEach(function (inp) {
        var ok = inp.value.trim().length > 0 && (!inp.type || inp.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim()));
        inp.classList.toggle('invalid', !ok);
        if (!ok) valid = false;
      });
      if (!valid) {
        if (shippingError) shippingError.textContent = 'Please fill in all fields correctly.';
        return;
      }
      if (shippingError) shippingError.textContent = '';
      var f = function (n) {
        var el = shippingForm.querySelector('[name="' + n + '"]');
        return el ? el.value.trim() : '';
      };
      if (reviewShipInfo) {
        reviewShipInfo.innerHTML =
          '<strong>Shipping to:</strong> ' + f('name') + ' &middot; ' + f('address') + ', ' + f('city') + ' ' + f('zip');
      }
      goToStep(2);
    });
  }

  if (placeOrder) {
    placeOrder.addEventListener('click', function () {
      if (!cart.length) return;
      if (!validatePayment()) return;
      var num = 'TH-' + Date.now().toString().slice(-8);
      if (orderNumber) orderNumber.textContent = num;
      var payLabel = getPaymentLabel();
      var u = window.Auth && window.Auth.currentUser();
      var sf = document.getElementById('shippingForm');
      var g = function (n) {
        var el = sf ? sf.querySelector('[name="' + n + '"]') : null;
        return el ? el.value.trim() : '';
      };
      if (u && window.Auth.addOrder) {
        window.Auth.addOrder({
          number: num,
          userId: u.id,
          date: new Date().toISOString(),
          total: money(cartSubtotal()),
          payment: payLabel,
          status: 'pending',
          shipping: {
            name: g('name'),
            address: g('address'),
            city: g('city'),
            zip: g('zip')
          },
          items: cart.map(function (item) {
            return { name: item.name, price: item.price, img: item.img, qty: item.qty };
          })
        });
      }
      var successText = successModal ? successModal.querySelector('.success-card p') : null;
      if (successText) successText.innerHTML = getSuccessText(num);
      cart = [];
      updateNavCounter();
      renderDrawer();
      renderReview();
      checkoutOverlay.classList.remove('open');
      checkoutOverlay.setAttribute('aria-hidden', 'true');
      successModal.classList.add('open');
      successModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('locked');
    });
  }

  /* ================= CHECKOUT PAYMENT METHODS ================= */
  var payStepReview = document.getElementById('stepReview');
  var paymentState = { type: 'cod', last4: '' };
  var resetPaymentToDefault = function () {};

  var luhnCheck = function (digits) {
    var sum = 0, dbl = false;
    for (var i = digits.length - 1; i >= 0; i--) {
      var d = parseInt(digits.charAt(i), 10);
      if (dbl) { d *= 2; if (d > 9) d -= 9; }
      sum += d; dbl = !dbl;
    }
    return sum % 10 === 0;
  };

  var paymentOptionsHtml =
    '<h4>Payment Method</h4>' +
    '<div class="payment-options">' +
      '<label class="payment-option selected" for="payCod">' +
        '<input type="radio" name="payment" id="payCod" value="cod" checked />' +
        '<span class="p-radio"></span>' +
        '<span class="p-label">' +
          '<strong>Cash on Delivery <span class="p-reco">Recommended</span></strong>' +
          '<span>Pay with cash when your order arrives at your door.</span>' +
        '</span>' +
        '<svg class="p-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h3l4 4v2h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '</label>' +
      '<label class="payment-option" for="payCard">' +
        '<input type="radio" name="payment" id="payCard" value="card" />' +
        '<span class="p-radio"></span>' +
        '<span class="p-label">' +
          '<strong>Credit / Debit Card</strong>' +
          '<span>Visa, Mastercard, Amex — secure encrypted checkout.</span>' +
        '</span>' +
        '<svg class="p-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 10h18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>' +
      '</label>' +
      '<div class="card-fields" id="cardFields">' +
        '<input type="text" id="cardName" placeholder="Name on card" class="full" autocomplete="cc-name" />' +
        '<input type="text" id="cardNumber" placeholder="Card number" class="full" autocomplete="cc-number" inputmode="numeric" />' +
        '<input type="text" id="cardExpiry" placeholder="MM / YY" autocomplete="cc-exp" />' +
        '<input type="text" id="cardCvc" placeholder="CVC" autocomplete="cc-csc" inputmode="numeric" />' +
      '</div>' +
      '<label class="payment-option" for="payPaypal">' +
        '<input type="radio" name="payment" id="payPaypal" value="paypal" />' +
        '<span class="p-radio"></span>' +
        '<span class="p-label"><strong>PayPal</strong><span>You\'ll be redirected to PayPal to complete payment.</span></span>' +
      '</label>' +
      '<label class="payment-option" for="payApple">' +
        '<input type="radio" name="payment" id="payApple" value="applepay" />' +
        '<span class="p-radio"></span>' +
        '<span class="p-label"><strong>Apple Pay</strong><span>Pay securely with Face ID or Touch ID.</span></span>' +
      '</label>' +
    '</div>' +
    '<p class="payment-error" id="paymentError"></p>' +
    '<p class="payment-note" id="paymentNote"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zM9.5 12l2 2 3.5-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span id="paymentNoteText"></span></p>';

  var updatePaymentLabel = function () {
    if (!placeOrder) return;
    var total = money(cartSubtotal());
    if (paymentState.type === 'cod') placeOrder.textContent = 'Place Order \u2014 Pay ' + total + ' on Delivery';
    else if (paymentState.type === 'card') placeOrder.textContent = 'Pay ' + total + ' & Place Order';
    else if (paymentState.type === 'paypal') placeOrder.textContent = 'Continue with PayPal';
    else placeOrder.textContent = 'Pay with Apple Pay';
  };

  var selectPayment = function (value) {
    if (!payStepReview) return;
    payStepReview.querySelectorAll('.payment-option').forEach(function (o) {
      var r = o.querySelector('input[name="payment"]');
      o.classList.toggle('selected', r && r.value === value);
    });
    var cardFields = document.getElementById('cardFields');
    if (cardFields) cardFields.classList.toggle('open', value === 'card');
    var note = document.getElementById('paymentNote');
    var noteText = document.getElementById('paymentNoteText');
    if (note && noteText) {
      if (value === 'cod') {
        note.classList.add('show');
        noteText.textContent = 'No payment now — you pay cash when your order arrives.';
      } else {
        note.classList.remove('show');
        noteText.textContent = '';
      }
    }
    paymentState.type = value;
    updatePaymentLabel();
  };

  var initPaymentBlock = function () {
    if (!payStepReview || !placeOrder || payStepReview.querySelector('.payment-block')) return;
    var block = document.createElement('div');
    block.className = 'payment-block';
    block.innerHTML = paymentOptionsHtml;
    placeOrder.parentNode.insertBefore(block, placeOrder);

    payStepReview.querySelectorAll('input[name="payment"]').forEach(function (r) {
      r.addEventListener('change', function () { selectPayment(r.value); });
    });

    var cardNumber = document.getElementById('cardNumber');
    if (cardNumber) cardNumber.addEventListener('input', function () {
      cardNumber.value = cardNumber.value.replace(/[^\d]/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').slice(0, 19);
    });
    var cardExpiry = document.getElementById('cardExpiry');
    if (cardExpiry) cardExpiry.addEventListener('input', function () {
      var v = cardExpiry.value.replace(/[^\d]/g, '').slice(0, 4);
      cardExpiry.value = v.length > 2 ? v.slice(0, 2) + ' / ' + v.slice(2) : v;
    });
    var cardCvc = document.getElementById('cardCvc');
    if (cardCvc) cardCvc.addEventListener('input', function () {
      cardCvc.value = cardCvc.value.replace(/[^\d]/g, '').slice(0, 4);
    });

    resetPaymentToDefault = function () { selectPayment('cod'); };
  };

  var validatePayment = function () {
    if (paymentState.type !== 'card') return true;
    var name = document.getElementById('cardName');
    var num = document.getElementById('cardNumber');
    var exp = document.getElementById('cardExpiry');
    var cvc = document.getElementById('cardCvc');
    var errEl = document.getElementById('paymentError');
    var fail = function (msg) { if (errEl) errEl.textContent = msg; return false; };
    if (errEl) errEl.textContent = '';
    if (!name || !name.value.trim()) return fail('Please enter the name on your card.');
    var digits = num ? num.value.replace(/[^\d]/g, '') : '';
    if (digits.length < 13 || digits.length > 19) return fail('Please enter a valid card number.');
    if (!luhnCheck(digits)) return fail('Please enter a valid card number.');
    var m = exp ? exp.value.match(/^\s*(\d{2})\s*\/\s*(\d{2})\s*$/) : null;
    if (!m) return fail('Please enter a valid expiry date (MM / YY).');
    var mm = parseInt(m[1], 10), yy = parseInt(m[2], 10);
    var now = new Date();
    var yyyy = now.getFullYear() % 100;
    if (mm < 1 || mm > 12) return fail('Please enter a valid expiry date (MM / YY).');
    if (yy < yyyy || (yy === yyyy && mm < now.getMonth() + 1)) return fail('Your card has expired.');
    var cvcDigits = cvc ? cvc.value.replace(/[^\d]/g, '') : '';
    if (cvcDigits.length < 3 || cvcDigits.length > 4) return fail('Please enter a valid CVC.');
    paymentState.last4 = digits.slice(-4);
    return true;
  };

  var getPaymentLabel = function () {
    if (paymentState.type === 'cod') return 'Cash on Delivery';
    if (paymentState.type === 'card') return 'Card ending in ' + paymentState.last4;
    if (paymentState.type === 'paypal') return 'PayPal';
    return 'Apple Pay';
  };

  var getSuccessText = function (num) {
    var total = money(cartSubtotal());
    var line = '';
    if (paymentState.type === 'cod') line = ' You will pay <strong>' + total + '</strong> cash on delivery.';
    else if (paymentState.type === 'card') line = ' Payment of <strong>' + total + '</strong> was charged to card ending in <strong>' + paymentState.last4 + '</strong>.';
    else if (paymentState.type === 'paypal') line = ' Paid securely with <strong>PayPal</strong>.';
    else line = ' Paid securely with <strong>Apple Pay</strong>.';
    return 'Thank you for shopping with TechHaven. Your order <strong>' + num + '</strong> has been confirmed and is on its way.' + line;
  };

  initPaymentBlock();

  var closeSuccess = function () {
    if (!successModal) return;
    successModal.classList.remove('open');
    successModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
  };
  if (successClose) successClose.addEventListener('click', function () {
    closeSuccess();
    if (document.getElementById('home')) window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  updateNavCounter();
  renderDrawer();

  /* ---- Link every product card on the site to the single product page ---- */
  function linkProductCards() {
    document.querySelectorAll('.product-card').forEach(function (card) {
      var titleEl = card.querySelector('.product-name');
      if (!titleEl) return;
      var name = (titleEl.textContent || '').trim();
      if (!name) return;
      var url = 'product.html?product=' + encodeURIComponent(name);
      var img = card.querySelector('.product-img img');
      if (img && !img.closest('a')) {
        var a = document.createElement('a');
        a.href = url;
        a.setAttribute('aria-label', 'View ' + name);
        a.style.display = 'block';
        img.parentNode.insertBefore(a, img);
        a.appendChild(img);
      }
      if (!titleEl.querySelector('a')) {
        var a2 = document.createElement('a');
        a2.href = url;
        a2.textContent = name;
        titleEl.innerHTML = '';
        titleEl.appendChild(a2);
      }
    });
  }
  linkProductCards();

  /* ---- Mobile testimonial carousel dots ---- */
  var track = document.getElementById('testimonialTrack');
  var dotsWrap = document.getElementById('carouselDots');
  if (track && dotsWrap) {
    var slides = track.children;
    var dots = [];
    for (var i = 0; i < slides.length; i++) {
      (function (idx) {
        var dot = document.createElement('button');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', 'Go to testimonial ' + (idx + 1));
        dot.addEventListener('click', function () {
          slides[idx].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        });
        dots.push(dot);
        dotsWrap.appendChild(dot);
      })(i);
    }

    var syncDots = function () {
      var mid = track.offsetLeft + track.offsetWidth / 2;
      var active = 0;
      Array.prototype.forEach.call(slides, function (s, i) {
        var c = s.offsetLeft + s.offsetWidth / 2;
        if (Math.abs(c - mid) < Math.abs(slides[active].offsetLeft + slides[active].offsetWidth / 2 - mid)) active = i;
      });
      dots.forEach(function (d, i) { d.classList.toggle('active', i === active); });
    };

    if (window.innerWidth <= 768) syncDots();
    track.addEventListener('scroll', function () {
      if (window.innerWidth <= 768) syncDots();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth <= 768) syncDots();
    });
  }

  /* ---- Back to top ---- */
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- Scroll reveal ---- */
  var revealEls = document.querySelectorAll('.category-card, .product-card, .blog-card, .testimonial-card, .section-head');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---- Active nav link on scroll ---- */
  var navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
  var sections = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    var sec = document.getElementById(id);
    if (sec) sections.push({ id: id, el: sec, link: link });
  });
  var spy = function () {
    var y = (window.scrollY || 0) + 120;
    var current = null;
    sections.forEach(function (s) {
      if (s.el.offsetTop <= y) current = s;
    });
    sections.forEach(function (s) {
      s.link.classList.toggle('active', current && s.id === current.id);
    });
  };
  if (sections.length) {
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }
})();
