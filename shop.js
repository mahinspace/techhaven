/* TechHaven — Shop page filters, sort and search */
(function () {
  'use strict';

  var grid = document.getElementById('shopGrid');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.product-card'));
  var resultCount = document.getElementById('resultCount');
  var emptyMsg = document.getElementById('shopEmpty');
  var clearBtn = document.getElementById('clearFilters');
  var sortSelect = document.getElementById('sortSelect');
  var priceRange = document.getElementById('priceMax');
  var priceLabel = document.getElementById('priceMaxLabel');
  var toolbarSearch = document.getElementById('shopSearchInput');
  var filterToggle = document.getElementById('filterToggle');
  var filterPanel = document.getElementById('filterPanel');

  var catChecks = Array.prototype.slice.call(document.querySelectorAll('input[data-filter="category"]'));
  var ratingRadios = Array.prototype.slice.call(document.querySelectorAll('input[name="rating"]'));

  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };

  var getPrice = function (card) { return parseFloat(card.getAttribute('data-price')) || 0; };
  var getRating = function (card) { return parseFloat(card.getAttribute('data-rating')) || 0; };

  var state = {
    cats: {},
    priceMax: priceRange ? parseFloat(priceRange.value) : 1300,
    minRating: 0,
    sort: sortSelect ? sortSelect.value : 'featured',
    q: ''
  };

  var apply = function () {
    var visible = cards.filter(function (card) {
      var cat = card.getAttribute('data-category') || '';
      if (state.cats[cat]) return false;
      if (getPrice(card) > state.priceMax) return false;
      if (getRating(card) < state.minRating) return false;
      if (state.q && card.textContent.toLowerCase().indexOf(state.q) === -1) return false;
      return true;
    });

    visible.sort(function (a, b) {
      var na = (a.querySelector('.product-name') || {}).textContent || '';
      var nb = (b.querySelector('.product-name') || {}).textContent || '';
      switch (state.sort) {
        case 'price-asc': return getPrice(a) - getPrice(b);
        case 'price-desc': return getPrice(b) - getPrice(a);
        case 'rating': return getRating(b) - getRating(a);
        case 'name': return na.localeCompare(nb);
        default: return 0;
      }
    });

    cards.forEach(function (c) { c.classList.add('hidden'); });
    visible.forEach(function (c) { c.classList.remove('hidden'); });
    visible.forEach(function (c) { grid.appendChild(c); });

    if (resultCount) {
      resultCount.innerHTML = 'Showing <strong>' + visible.length + '</strong> of ' + cards.length + ' products';
    }
    if (emptyMsg) emptyMsg.classList.toggle('hidden', visible.length > 0);
  };

  catChecks.forEach(function (c) {
    c.addEventListener('change', function () {
      state.cats[c.value] = c.checked;
      apply();
    });
  });

  ratingRadios.forEach(function (r) {
    r.addEventListener('change', function () {
      if (r.checked) state.minRating = parseFloat(r.value) || 0;
      apply();
    });
  });

  if (priceRange) {
    priceRange.addEventListener('input', function () {
      state.priceMax = parseFloat(priceRange.value);
      if (priceLabel) priceLabel.textContent = money(state.priceMax);
      apply();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value;
      apply();
    });
  }

  if (toolbarSearch) {
    toolbarSearch.addEventListener('input', function () {
      state.q = toolbarSearch.value.trim().toLowerCase();
      apply();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      catChecks.forEach(function (c) { c.checked = false; state.cats[c.value] = false; });
      ratingRadios.forEach(function (r) { r.checked = false; });
      state.minRating = 0;
      if (ratingRadios.length) ratingRadios[0].checked = true;
      if (priceRange) {
        priceRange.value = priceRange.max;
        state.priceMax = parseFloat(priceRange.max);
      }
      if (priceLabel) priceLabel.textContent = money(state.priceMax);
      if (toolbarSearch) toolbarSearch.value = '';
      state.q = '';
      if (sortSelect) sortSelect.value = 'featured';
      state.sort = 'featured';
      apply();
    });
  }

  if (filterToggle && filterPanel) {
    filterToggle.addEventListener('click', function () {
      var open = filterPanel.classList.toggle('open');
      filterToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* Collapsible filter groups (desktop) */
  document.querySelectorAll('.filter-group h3').forEach(function (head) {
    head.addEventListener('click', function () {
      var group = head.parentElement;
      if (group) group.classList.toggle('closed');
    });
  });

  /* Category counts */
  var counts = {};
  cards.forEach(function (card) {
    var cat = card.getAttribute('data-category') || '';
    counts[cat] = (counts[cat] || 0) + 1;
  });
  catChecks.forEach(function (c) {
    var option = c.closest('.filter-option');
    var countEl = option ? option.querySelector('.count') : null;
    if (countEl && counts[c.value] != null) countEl.textContent = '(' + counts[c.value] + ')';
  });

  apply();
})();
