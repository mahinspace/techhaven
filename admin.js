/* ============================================================
   TechHaven — Admin Dashboard
   Product upload + order management
   ============================================================ */
(function () {
  'use strict';

  /* ------------------------------------------------------------
     Data
     ------------------------------------------------------------ */
  var CATEGORIES = {
    'Audio & Headphones': ['Over-Ear Headphones', 'In-Ear & Earbuds', 'Speakers', 'Soundbars', 'Audio Accessories'],
    'Laptop & Computers': ['Laptops', 'Desktops', 'Monitors', 'Keyboards & Mice', 'Components'],
    'Smart Gadgets': ['Smartwatches', 'Smart Speakers', 'Tablets', 'Cameras', 'Smart Home'],
    'Accessories & Gear': ['Chargers & Cables', 'Stands & Mounts', 'Cases & Covers', 'Storage', 'Wearables']
  };

  var AVATARS = {
    sarah: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=72&h=72&q=75&auto=format&fit=crop',
    david: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=72&h=72&q=75&auto=format&fit=crop',
    lena: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=72&h=72&q=75&auto=format&fit=crop',
    marcus: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=72&h=72&q=75&auto=format&fit=crop',
    aisha: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=72&h=72&q=75&auto=format&fit=crop',
    nina: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=72&h=72&q=75&auto=format&fit=crop',
    omar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=72&h=72&q=75&auto=format&fit=crop',
    julia: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=72&h=72&q=75&auto=format&fit=crop',
    eric: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=72&h=72&q=75&auto=format&fit=crop',
    priya: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=72&h=72&q=75&auto=format&fit=crop',
    leo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=72&h=72&q=75&auto=format&fit=crop'
  };

  function img(seed, w, h) {
    return 'https://images.unsplash.com/' + seed + '?w=' + w + '&h=' + h + '&q=75&auto=format&fit=crop';
  }

  var seedProducts = [
    {
      id: 'P-1001', name: 'Pulse Aura Wireless Headphones', sku: 'TH-PA-100',
      category: 'Audio & Headphones', subcategory: 'Over-Ear Headphones',
      desc: 'Premium over-ear wireless headphones with active noise cancellation, 40-hour battery and plush memory-foam ear cushions.',
      images: [img('photo-1570551758059-cc26feb9c1c1', 300, 300), img('photo-1505740420928-5e560c06d30e', 300, 300)],
      price: 129.0, discount: null, stock: 42, status: 'published',
      variants: [{ name: 'Color', options: ['Black', 'Sand'] }], createdAt: daysAgo(30).iso
    },
    {
      id: 'P-1002', name: 'Nova Book 14 Ultra Slim', sku: 'TH-NB-14',
      category: 'Laptop & Computers', subcategory: 'Laptops',
      desc: 'Featherlight 14" ultrabook with a 2.8K display, all-day battery and a backlit keyboard.',
      images: [img('photo-1588508065123-287b28e013da', 300, 300)],
      price: 899.0, discount: 849.0, stock: 9, status: 'published',
      variants: [{ name: 'Configuration', options: ['8GB / 512GB', '16GB / 1TB'] }], createdAt: daysAgo(21).iso
    },
    {
      id: 'P-1003', name: 'Chrono Lux Smartwatch', sku: 'TH-CL-200',
      category: 'Smart Gadgets', subcategory: 'Smartwatches',
      desc: 'Sleek smartwatch with heart-rate tracking, GPS, week-long battery and a bright AMOLED display.',
      images: [img('photo-1579586337278-3befd40fd17a', 300, 300), img('photo-1551816230-ef5deaed4a26', 300, 300)],
      price: 149.0, discount: 119.0, stock: 4, status: 'published',
      variants: [{ name: 'Size', options: ['40mm', '44mm'] }, { name: 'Color', options: ['Midnight', 'Gold'] }], createdAt: daysAgo(14).iso
    },
    {
      id: 'P-1004', name: 'BassDrop Earbuds Pro', sku: 'TH-BD-300',
      category: 'Audio & Headphones', subcategory: 'In-Ear & Earbuds',
      desc: 'True wireless earbuds with rich bass, wireless charging case and crystal-clear call mics.',
      images: [img('photo-1590658268037-6bf12165a8df', 300, 300)],
      price: 59.0, discount: null, stock: 0, status: 'draft',
      variants: [{ name: 'Color', options: ['White', 'Black'] }], createdAt: daysAgo(5).iso
    }
  ];

  var orderSpecs = [
    { n: 0, days: 0, cust: 'Sarah Mitchell', av: 'sarah', email: 'sarah.m@example.com', status: 'pending', payment: 'Credit Card', items: [['Pulse Aura Wireless Headphones', 'Black', 1, 129.0], ['BassDrop Earbuds Pro', 'White', 2, 59.0]] },
    { n: 1, days: 0, cust: 'David Chen', av: 'david', email: 'david.c@example.com', status: 'processing', payment: 'PayPal', items: [['Nova Book 14 Ultra Slim', '16GB / 1TB', 1, 849.0]] },
    { n: 2, days: 1, cust: 'Lena Rodriguez', av: 'lena', email: 'lena.r@example.com', status: 'shipped', payment: 'Apple Pay', items: [['Chrono Lux Smartwatch', '44mm · Gold', 1, 119.0], ['BassDrop Earbuds Pro', 'Black', 1, 59.0]] },
    { n: 3, days: 1, cust: 'Marcus Lee', av: 'marcus', email: 'marcus.l@example.com', status: 'delivered', payment: 'Credit Card', items: [['Pulse Aura Wireless Headphones', 'Sand', 1, 129.0]] },
    { n: 4, days: 2, cust: 'Aisha Patel', av: 'aisha', email: 'aisha.p@example.com', status: 'pending', payment: 'Cash on Delivery', items: [['BassDrop Earbuds Pro', 'White', 1, 59.0], ['BassDrop Earbuds Pro', 'Black', 1, 59.0]] },
    { n: 5, days: 3, cust: 'Tom Becker', av: 'eric', email: 'tom.b@example.com', status: 'cancelled', payment: 'Credit Card', items: [['Nova Book 14 Ultra Slim', '8GB / 512GB', 1, 899.0]] },
    { n: 6, days: 4, cust: 'Nina Rossi', av: 'nina', email: 'nina.r@example.com', status: 'delivered', payment: 'PayPal', items: [['Chrono Lux Smartwatch', '40mm · Midnight', 1, 149.0]] },
    { n: 7, days: 5, cust: 'Omar Farouk', av: 'omar', email: 'omar.f@example.com', status: 'processing', payment: 'Credit Card', items: [['Pulse Aura Wireless Headphones', 'Black', 2, 129.0]] },
    { n: 8, days: 6, cust: 'Julia Kim', av: 'julia', email: 'julia.k@example.com', status: 'shipped', payment: 'Apple Pay', items: [['BassDrop Earbuds Pro', 'Black', 1, 59.0], ['Chrono Lux Smartwatch', '44mm · Gold', 1, 119.0]] },
    { n: 9, days: 7, cust: 'Eric Vance', av: 'eric', email: 'eric.v@example.com', status: 'delivered', payment: 'Credit Card', items: [['Pulse Aura Wireless Headphones', 'Sand', 1, 129.0], ['BassDrop Earbuds Pro', 'White', 1, 59.0]] },
    { n: 10, days: 8, cust: 'Priya Sharma', av: 'priya', email: 'priya.s@example.com', status: 'cancelled', payment: 'Cash on Delivery', items: [['Chrono Lux Smartwatch', '40mm · Gold', 1, 149.0]] },
    { n: 11, days: 9, cust: 'Leo Grant', av: 'leo', email: 'leo.g@example.com', status: 'delivered', payment: 'PayPal', items: [['Nova Book 14 Ultra Slim', '16GB / 1TB', 1, 849.0], ['BassDrop Earbuds Pro', 'Black', 1, 59.0]] }
  ];

  var orders = orderSpecs.map(function (s) {
    var subtotal = s.items.reduce(function (acc, it) { return acc + it[2] * it[3]; }, 0);
    var shipping = subtotal >= 75 ? 0 : 9.99;
    var items = s.items.map(function (it) {
      return { name: it[0], variant: it[1], qty: it[2], price: it[3] };
    });
    return {
      id: '#TH-' + (1042 + s.n),
      customer: s.cust,
      email: s.email,
      avatar: AVATARS[s.av],
      dateISO: daysAgo(s.days).iso,
      dateLabel: daysAgo(s.days).label,
      status: s.status,
      payment: s.payment,
      subtotal: subtotal,
      shipping: shipping,
      total: Math.round((subtotal + shipping) * 100) / 100,
      items: items,
      address: {
        line: (1042 + s.n) + ' Innovation Ave, Apt ' + (10 + s.n),
        city: s.n % 2 ? 'Brooklyn, NY' : 'Austin, TX',
        zip: s.n % 2 ? '11201' : '73301',
        country: 'United States'
      }
    };
  });

  var products = seedProducts.slice();

  /* Live customer orders (placed via the store checkout) merged into the admin list */
  function initialsAvatar(name) {
    var ini = String(name || '?').trim().split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase();
    return 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" rx="40" fill="#FFB23E"/><text x="40" y="49" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="#1A1A24">' + ini + '</text></svg>'
    );
  }

  function liveToAdminOrder(o, users) {
    var u = users.filter(function (x) { return x.id === o.userId; })[0];
    var name = u ? u.name : 'Guest Customer';
    var email = u ? u.email : '';
    var items = (o.items || []).map(function (it) {
      return { name: it.name, variant: '', qty: it.qty, price: it.price, img: it.img };
    });
    var subtotal = items.reduce(function (a, it) { return a + (it.price || 0) * (it.qty || 0); }, 0);
    var total = parseFloat(String(o.total || '0').replace(/[^0-9.\-]/g, '')) || subtotal;
    var shipping = Math.max(0, Math.round((total - subtotal) * 100) / 100);
    var d = new Date(o.date || Date.now());
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    return {
      id: o.number || ('TH-' + d.getTime()),
      customer: name,
      email: email,
      avatar: initialsAvatar(name),
      dateISO: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()),
      dateLabel: d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      status: o.status || 'pending',
      payment: o.payment || 'Cash on Delivery',
      subtotal: Math.round(subtotal * 100) / 100,
      shipping: shipping,
      total: total,
      items: items,
      address: {
        line: (o.shipping && o.shipping.address) ? o.shipping.address : name + '\u2019s address',
        city: (o.shipping && o.shipping.city) ? o.shipping.city : '\u2014',
        zip: (o.shipping && o.shipping.zip) ? o.shipping.zip : '\u2014',
        country: 'United States'
      },
      _live: true,
      _number: o.number
    };
  }

  function loadLiveOrders() {
    if (!(window.Auth && window.Auth.getOrders && window.Auth.getUsers)) return;
    var users = window.Auth.getUsers();
    var live = window.Auth.getOrders().map(function (o) { return liveToAdminOrder(o, users); });
    orders = live.concat(orders.filter(function (o) { return !o._live; }));
  }

  var state = {
    activeTab: 'dashboard',
    orderStatus: 'all',
    formImages: [],
    editingId: null
  };

  /* ------------------------------------------------------------
     Utilities
     ------------------------------------------------------------ */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function money(n) {
    return '$' + Number(n || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function daysAgo(n) {
    var d = new Date();
    d.setDate(d.getDate() - n);
    var iso = d.toISOString().slice(0, 10);
    var label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return { iso: iso, label: label };
  }

  function dayLabel(iso) {
    var parts = iso.split('-');
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function weekdayShort(offset) {
    var d = new Date();
    d.setDate(d.getDate() - offset);
    return d.toLocaleDateString('en-US', { weekday: 'short' });
  }

  var STATUS_META = {
    pending: { label: 'Pending', cls: 'pending' },
    processing: { label: 'Processing', cls: 'processing' },
    shipped: { label: 'Shipped', cls: 'shipped' },
    delivered: { label: 'Delivered', cls: 'delivered' },
    cancelled: { label: 'Cancelled', cls: 'cancelled' }
  };
  var STATUS_COLORS = {
    pending: 'var(--accent)',
    processing: 'var(--blue)',
    shipped: 'var(--purple)',
    delivered: 'var(--green)',
    cancelled: 'var(--red)'
  };

  function stockMeta(n) {
    if (n <= 0) return { label: 'Out of stock', cls: 'stock-out' };
    if (n < 10) return { label: 'Low · ' + n, cls: 'stock-low' };
    return { label: 'In stock', cls: 'stock-ok' };
  }

  /* ------------------------------------------------------------
     Toasts
     ------------------------------------------------------------ */
  function toast(msg, type) {
    var icons = {
      success: '<path d="M4 12l5 5L20 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
      error: '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
      info: '<path d="M12 8v4M12 16h.01" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
    };
    var el = document.createElement('div');
    el.className = 'toast ' + (type || 'info');
    el.innerHTML =
      '<span class="toast-icon"><svg viewBox="0 0 24 24">' + icons[type || 'info'] + '</svg></span>' +
      '<span>' + esc(msg) + '</span>';
    $('#toastContainer').appendChild(el);
    requestAnimationFrame(function () { el.classList.add('show'); });
    setTimeout(function () {
      el.classList.remove('show');
      setTimeout(function () { el.remove(); }, 400);
    }, 3200);
  }

  /* ------------------------------------------------------------
     Loading skeletons + empty states
     ------------------------------------------------------------ */
  function skeletonRows(tbody, rows, cols) {
    var html = '';
    for (var r = 0; r < rows; r++) {
      html += '<tr><td colspan="' + cols + '">' +
        '<div class="skeleton-row">' +
        '<span class="skeleton-box" style="width:40px;height:40px;"></span>' +
        '<span class="skeleton-box" style="flex:1;height:14px;"></span>' +
        '<span class="skeleton-box" style="width:90px;height:14px;"></span>' +
        '<span class="skeleton-box" style="width:70px;height:24px;border-radius:999px;"></span>' +
        '</div></td></tr>';
    }
    tbody.innerHTML = html;
  }

  function emptyStateHTML(iconSvg, title, text, btn) {
    return '<div class="card"><div class="empty-state">' +
      '<div class="empty-icon"><svg viewBox="0 0 24 24">' + iconSvg + '</svg></div>' +
      '<h3>' + title + '</h3>' +
      '<p>' + text + '</p>' +
      (btn ? btn : '') +
      '</div></div>';
  }

  var ICON_EMPTY_BOX = '<path d="M4 7h16l-4 12H8L4 7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';
  var ICON_EMPTY_ORDERS = '<path d="M6 7h12l-1 13H7L6 7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 10V6a3 3 0 0 1 6 0v4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';

  /* ------------------------------------------------------------
     Tabs / navigation
     ------------------------------------------------------------ */
  function switchTab(tab) {
    state.activeTab = tab;
    $$('.nav-link').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-tab') === tab); });
    $$('.tab-panel').forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-tab') === tab); });

    var titles = { dashboard: ['Dashboard', 'Store overview'], products: ['Products', 'Upload and manage your catalog'], orders: ['Orders', 'Manage and track customer orders'] };
    var t = titles[tab];
    $('.topbar-title').firstChild.nodeValue = t[0];
    $('#topbarCrumb').textContent = t[1];

    closeMobileSidebar();
    if (tab === 'dashboard') renderDashboard();
    if (tab === 'products') renderProducts();
    if (tab === 'orders') renderOrders();
  }

  function openSidebar() {
    $('#adminSidebar').classList.add('open');
    $('#sidebarBackdrop').classList.add('show');
  }
  function closeMobileSidebar() {
    $('#adminSidebar').classList.remove('open');
    $('#sidebarBackdrop').classList.remove('show');
  }
  function toggleSidebar() {
    if (window.innerWidth <= 992) {
      $('#adminSidebar').classList.contains('open') ? closeMobileSidebar() : openSidebar();
    } else {
      $('#adminLayout').classList.toggle('sidebar-collapsed');
    }
  }

  function closeDropdowns() {
    $('#userDropdown').classList.remove('open');
    $('#notificationsPanel').classList.remove('open');
  }

  /* ------------------------------------------------------------
     Dashboard
     ------------------------------------------------------------ */
  function renderDashboard() {
    var valid = orders.filter(function (o) { return o.status !== 'cancelled'; });
    var totalSales = valid.reduce(function (a, o) { return a + o.total; }, 0);
    var pending = orders.filter(function (o) { return o.status === 'pending'; }).length;
    var last7 = orders.filter(function (o) {
      var d = new Date(o.dateISO + 'T00:00:00');
      var cutoff = new Date(); cutoff.setDate(cutoff.getDate() - 7);
      return o.status !== 'cancelled' && d >= cutoff;
    }).reduce(function (a, o) { return a + o.total; }, 0);

    $('#statsGrid').innerHTML =
      statCard('navy', '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>', money(totalSales), 'Total Sales', 'positive', '+' + money(last7) + ' in last 7 days') +
      statCard('blue', '<path d="M6 7h12l-1 13H7L6 7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 10V6a3 3 0 0 1 6 0v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>', orders.length, 'Total Orders', 'neutral', 'Across all statuses') +
      statCard('accent', '<path d="M12 2a10 10 0 0 1 10 10c0 2.7-1 5.2-2.8 7M6 12a10 10 0 0 0 10 10c2.7 0 5.2-1 7-2.8" fill="none" stroke="currentColor" stroke-width="1.8"/>', pending, 'Pending Orders', 'warn', pending ? 'Awaiting fulfillment' : 'All caught up') +
      statCard('purple', '<path d="M4 7h16l-4 12H8L4 7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>', products.length, 'Products', 'neutral', products.filter(function (p) { return p.status === 'published'; }).length + ' published');

    renderSalesChart();
    renderStatusBreakdown();

    var recent = orders.slice().sort(function (a, b) { return b.dateISO.localeCompare(a.dateISO); }).slice(0, 5);
    var ro = $('#recentOrdersTable tbody');
    if (!recent.length) {
      ro.innerHTML = '<tr><td colspan="5"><div class="empty-state"><p style="margin:0;">No orders yet.</p></div></td></tr>';
    } else {
      ro.innerHTML = recent.map(function (o) {
        return '<tr style="cursor:pointer" onclick="openOrder(\'' + o.id + '\')">' +
          '<td class="mono">' + o.id + '</td>' +
          '<td><div class="cell-customer"><img src="' + o.avatar + '" alt=""><div><div class="cc-name">' + esc(o.customer) + '</div></div></div></td>' +
          '<td class="cell-date">' + o.dateLabel + '</td>' +
          '<td class="cell-price">' + money(o.total) + '</td>' +
          '<td><span class="badge ' + STATUS_META[o.status].cls + '">' + STATUS_META[o.status].label + '</span></td>' +
          '</tr>';
      }).join('');
    }

    var low = products.filter(function (p) { return p.stock < 10; }).slice(0, 5);
    var lt = $('#lowStockTable tbody');
    if (!low.length) {
      lt.innerHTML = '<tr><td colspan="3"><div class="empty-state"><p style="margin:0;">No low stock alerts.</p></div></td></tr>';
    } else {
      lt.innerHTML = low.map(function (p) {
        var sm = stockMeta(p.stock);
        return '<tr>' +
          '<td><div class="cell-product"><img src="' + p.images[0] + '" alt=""><div><div class="cp-name">' + esc(p.name) + '</div><div class="cp-sku">' + esc(p.sku) + '</div></div></div></td>' +
          '<td class="cell-price">' + p.stock + '</td>' +
          '<td><span class="badge ' + sm.cls + '">' + sm.label + '</span></td>' +
          '</tr>';
      }).join('');
    }
  }

  function statCard(iconCls, iconSvg, value, label, trendCls, trendText) {
    return '<article class="stat-card">' +
      '<div class="stat-icon ' + iconCls + '"><svg viewBox="0 0 24 24">' + iconSvg + '</svg></div>' +
      '<div class="stat-info">' +
      '<span class="stat-value">' + value + '</span>' +
      '<span class="stat-label">' + label + '</span>' +
      '<span class="stat-trend ' + trendCls + '">' + trendText + '</span>' +
      '</div></article>';
  }

  function renderSalesChart() {
    var days = [];
    for (var i = 6; i >= 0; i--) {
      days.push({ iso: daysAgo(i).iso, label: weekdayShort(i), total: 0 });
    }
    orders.forEach(function (o) {
      if (o.status === 'cancelled') return;
      var hit = days.find(function (d) { return d.iso === o.dateISO; });
      if (hit) hit.total += o.total;
    });
    var max = Math.max.apply(null, days.map(function (d) { return d.total; }).concat([1]));
    $('#salesChart').innerHTML = days.map(function (d, idx) {
      var pct = Math.max(4, Math.round((d.total / max) * 100));
      return '<div class="bar-col">' +
        '<span class="bar-value">' + (d.total ? money(d.total).replace('.00', '') : '') + '</span>' +
        '<div class="bar' + (idx === 6 ? ' highlight' : '') + '" style="height:' + pct + '%"></div>' +
        '<span class="bar-label">' + d.label + '</span>' +
        '</div>';
    }).join('');
  }

  function renderStatusBreakdown() {
    var counts = { pending: 0, processing: 0, shipped: 0, delivered: 0, cancelled: 0 };
    orders.forEach(function (o) { counts[o.status]++; });
    var max = Math.max.apply(null, ['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(function (k) { return counts[k]; }).concat([1]));
    $('#statusBreakdown').innerHTML = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(function (k) {
      var pct = Math.round((counts[k] / max) * 100);
      return '<div class="status-row">' +
        '<span class="status-name">' + STATUS_META[k].label + '</span>' +
        '<div class="status-track"><span style="width:' + (counts[k] ? pct : 0) + '%;background:' + STATUS_COLORS[k] + '"></span></div>' +
        '<span class="status-count">' + counts[k] + '</span>' +
        '</div>';
    }).join('');
  }

  /* ------------------------------------------------------------
     Products
     ------------------------------------------------------------ */
  function getFilteredProducts() {
    var q = ($('#productsSearch').value || '').trim().toLowerCase();
    var cat = $('#productsCategoryFilter').value;
    var st = $('#productsStatusFilter').value;
    return products.filter(function (p) {
      var okQ = !q || p.name.toLowerCase().indexOf(q) > -1 || p.sku.toLowerCase().indexOf(q) > -1;
      var okC = !cat || p.category === cat;
      var okS = !st || p.status === st;
      return okQ && okC && okS;
    });
  }

  function renderProducts() {
    var list = getFilteredProducts();
    var tbody = $('#productsTable tbody');
    var tableCard = $('#productsTable').closest('.card');
    var stateBox = $('#productsState');

    if (state.activeTab !== 'products') {
      if (!list.length) { stateBox.innerHTML = ''; tableCard.style.display = 'none'; return; }
      tableCard.style.display = '';
      stateBox.innerHTML = '';
      return;
    }

    if (!list.length) {
      tableCard.style.display = 'none';
      stateBox.innerHTML = emptyStateHTML(
        ICON_EMPTY_BOX, 'No products found',
        'Try adjusting your search or filters, or add your first product.',
        '<button class="btn btn-dark" onclick="document.getElementById(\'addProductBtn\').click()">Add Product</button>'
      );
      return;
    }

    tableCard.style.display = '';
    stateBox.innerHTML = '';
    tbody.innerHTML = list.map(function (p) {
      var sm = stockMeta(p.stock);
      var priceHTML = money(p.price);
      if (p.discount != null && p.discount < p.price) {
        priceHTML = money(p.discount) + '<span class="old">' + money(p.price) + '</span>';
      }
      var varText = p.variants && p.variants.length
        ? p.variants.map(function (v) { return esc(v.name) + ' ×' + v.options.length; }).join(' · ')
        : '<span style="color:var(--body)">—</span>';
      return '<tr>' +
        '<td><div class="cell-product"><img src="' + esc(p.images[0]) + '" alt=""><div><div class="cp-name">' + esc(p.name) + '</div><div class="cp-sku">' + esc(p.sku) + '</div></div></div></td>' +
        '<td><span style="color:var(--heading);font-weight:500;">' + esc(p.category) + '</span><br><span style="font-size:12px;color:var(--body);">' + esc(p.subcategory) + '</span></td>' +
        '<td class="cell-price">' + priceHTML + '</td>' +
        '<td><span class="badge ' + sm.cls + '">' + sm.label + '</span></td>' +
        '<td><span class="badge ' + (p.status === 'published' ? 'published' : 'draft') + '">' + (p.status === 'published' ? 'Published' : 'Draft') + '</span></td>' +
        '<td style="font-size:13px;color:var(--heading);">' + varText + '</td>' +
        '<td><div class="table-actions">' +
        '<button class="icon-action edit" title="Edit" onclick="openProduct(\'' + p.id + '\')"><svg viewBox="0 0 24 24"><path d="M12 20h9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></button>' +
        '<button class="icon-action delete" title="Delete" onclick="deleteProduct(\'' + p.id + '\')"><svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14H6L5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '</div></td>' +
        '</tr>';
    }).join('');
  }

  /* ---- Product modal ---- */
  function populateCategorySelects() {
    var opts = Object.keys(CATEGORIES).map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + '</option>'; }).join('');
    $('#productsCategoryFilter').innerHTML = '<option value="">All Categories</option>' + opts;
    $('#prodCategory').innerHTML = '<option value="">Select Category</option>' + opts;
  }

  function setSubcategories(cat) {
    var sel = $('#prodSubcategory');
    if (!cat || !CATEGORIES[cat]) {
      sel.innerHTML = '<option value="">Select a category first</option>';
      sel.disabled = true;
      return;
    }
    sel.innerHTML = CATEGORIES[cat].map(function (s) { return '<option value="' + esc(s) + '">' + esc(s) + '</option>'; }).join('');
    sel.disabled = false;
  }

  function openProductModal(id) {
    state.editingId = id || null;
    state.formImages = [];
    var form = $('#productForm');
    form.reset();
    $$('.status-option').forEach(function (o) { o.classList.remove('selected'); });
    clearErrors();

    if (id) {
      var p = products.find(function (x) { return x.id === id; });
      if (!p) return;
      $('#productModalTitle').textContent = 'Edit Product';
      $('#productSubmitBtn').textContent = 'Update Product';
      $('#prodName').value = p.name;
      $('#prodDesc').value = p.desc;
      $('#prodCategory').value = p.category;
      setSubcategories(p.category);
      $('#prodSubcategory').value = p.subcategory;
      $('#prodPrice').value = p.price;
      $('#prodDiscount').value = p.discount == null ? '' : p.discount;
      $('#prodStock').value = p.stock;
      $('#prodSku').value = p.sku;
      state.formImages = p.images.slice();
      $$('#productForm input[name="prodStatus"]').forEach(function (r) {
        if (r.value === p.status) r.checked = true;
      });
      var stOpt = $('#productForm input[name="prodStatus"]:checked').parentNode;
      stOpt.classList.add('selected');
      renderVariantGroups(p.variants || []);
    } else {
      $('#productModalTitle').textContent = 'Add Product';
      $('#productSubmitBtn').textContent = 'Save Product';
      $('#prodCategory').value = '';
      setSubcategories('');
      $$('#productForm input[name="prodStatus"]')[0].checked = true;
      $('#productForm input[name="prodStatus"]:checked').parentNode.classList.add('selected');
      renderVariantGroups([]);
    }
    renderImagePreview();
    $('#productModal').classList.add('open');
    document.body.classList.add('locked');
    setTimeout(function () { $('#prodName').focus(); }, 120);
  }

  function closeProductModal() {
    $('#productModal').classList.remove('open');
    document.body.classList.remove('locked');
  }

  function clearErrors() {
    $$('.field-error').forEach(function (e) { e.textContent = ''; });
    $$('.form-control.invalid').forEach(function (c) { c.classList.remove('invalid'); });
  }

  function setError(fieldId, msg) {
    var ctl = $('#' + fieldId);
    if (ctl) ctl.classList.add('invalid');
    var err = $('[data-for="' + fieldId + '"]');
    if (err) err.textContent = msg;
  }

  function validateProductForm() {
    var name = $('#prodName').value.trim();
    var desc = $('#prodDesc').value.trim();
    var cat = $('#prodCategory').value;
    var sub = $('#prodSubcategory').value;
    var price = parseFloat($('#prodPrice').value);
    var discountStr = $('#prodDiscount').value.trim();
    var discount = discountStr === '' ? null : parseFloat(discountStr);
    var stock = parseInt($('#prodStock').value, 10);
    var sku = $('#prodSku').value.trim();
    var ok = true;

    if (!name || name.length < 2) { setError('prodName', 'Product name is required.'); ok = false; }
    if (!desc || desc.length < 10) { setError('prodDesc', 'Please provide a description (min 10 characters).'); ok = false; }
    if (!cat) { setError('prodCategory', 'Please select a category.'); ok = false; }
    if (!sub) { setError('prodSubcategory', 'Please select a subcategory.'); ok = false; }

    if (isNaN(price) || price <= 0) { setError('prodPrice', 'Enter a valid price greater than 0.'); ok = false; }

    if (discount !== null) {
      if (isNaN(discount) || discount < 0) { setError('prodDiscount', 'Discount cannot be negative.'); ok = false; }
      else if (discount >= price) { setError('prodDiscount', 'Discount must be lower than the price.'); ok = false; }
    }

    if (isNaN(stock) || stock < 0 || !Number.isInteger(stock)) { setError('prodStock', 'Stock must be a whole number of 0 or more.'); ok = false; }

    if (!sku) { setError('prodSku', 'SKU / product code is required.'); ok = false; }
    else {
      var dup = products.find(function (p) { return p.sku.toLowerCase() === sku.toLowerCase() && p.id !== state.editingId; });
      if (dup) { setError('prodSku', 'This SKU already exists: ' + dup.sku); ok = false; }
    }

    if (!state.formImages.length) { setError('images', 'Please upload at least one product image.'); ok = false; }

    return ok;
  }

  function saveProduct(e) {
    e.preventDefault();
    clearErrors();
    if (!validateProductForm()) {
      toast('Please fix the highlighted fields.', 'error');
      var first = $('#productForm .form-control.invalid');
      if (first) first.focus();
      return;
    }

    var status = $('#productForm input[name="prodStatus"]:checked').value;
    var data = {
      name: $('#prodName').value.trim(),
      desc: $('#prodDesc').value.trim(),
      category: $('#prodCategory').value,
      subcategory: $('#prodSubcategory').value,
      price: parseFloat($('#prodPrice').value),
      discount: $('#prodDiscount').value.trim() === '' ? null : parseFloat($('#prodDiscount').value),
      stock: parseInt($('#prodStock').value, 10),
      sku: $('#prodSku').value.trim(),
      status: status,
      variants: readVariants(),
      images: state.formImages.slice()
    };

    var btn = $('#productSubmitBtn');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Saving…';

    setTimeout(function () {
      if (state.editingId) {
        var idx = products.findIndex(function (p) { return p.id === state.editingId; });
        products[idx] = Object.assign({}, products[idx], data);
        toast('Product updated and saved as ' + (status === 'published' ? 'Published' : 'Draft') + '.', 'success');
      } else {
        data.id = 'P-' + (Date.now() + Math.floor(Math.random() * 1000));
        data.createdAt = new Date().toISOString().slice(0, 10);
        products.unshift(data);
        toast('Product ' + (status === 'published' ? 'published' : 'saved as draft') + ' — ' + data.name, 'success');
      }
      btn.disabled = false;
      btn.textContent = state.editingId ? 'Update Product' : 'Save Product';
      closeProductModal();
      updateNavCounts();
      renderProducts();
      if (state.activeTab === 'dashboard') renderDashboard();
      if (status === 'published') toast('Product is now live on the store.', 'info');
    }, 650);
  }

  /* ---- Images ---- */
  function readFiles(files) {
    var imgs = Array.prototype.slice.call(files).filter(function (f) { return f.type.indexOf('image/') === 0; });
    imgs.forEach(function (f) {
      var reader = new FileReader();
      reader.onload = function (ev) { state.formImages.push(ev.target.result); renderImagePreview(); };
      reader.readAsDataURL(f);
    });
  }

  function renderImagePreview() {
    var box = $('#imagePreview');
    box.innerHTML = state.formImages.map(function (src, i) {
      return '<div class="image-thumb">' +
        '<img src="' + src + '" alt="Product image ' + (i + 1) + '">' +
        '<button type="button" class="thumb-remove" title="Remove" onclick="removeImage(' + i + ')"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
        (i === 0 ? '<span class="thumb-main">Main</span>' : '') +
        '</div>';
    }).join('');
  }

  function removeImage(i) {
    state.formImages.splice(i, 1);
    renderImagePreview();
  }

  /* ---- Variants ---- */
  function renderVariantGroups(groups) {
    var box = $('#variantGroups');
    box.innerHTML = '';
    (groups || []).forEach(function (g) { box.appendChild(createVariantGroup(g)); });
  }

  function createVariantGroup(data) {
    var wrap = document.createElement('div');
    wrap.className = 'variant-group';
    var name = (data && data.name) || '';
    var options = (data && data.options) || [];

    var head = document.createElement('div');
    head.className = 'variant-head';
    head.innerHTML =
      '<input class="form-control variant-name" placeholder="Variant (e.g. Size)" value="' + esc(name) + '">' +
      '<button type="button" class="icon-action" title="Remove variant"><svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14H6L5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
    head.querySelector('.icon-action').addEventListener('click', function () { wrap.remove(); });
    wrap.appendChild(head);

    var optRow = document.createElement('div');
    optRow.className = 'variant-options';
    var chips = document.createElement('div');
    chips.className = 'variant-chips';
    function addChip(val) {
      val = val.trim();
      if (!val) return;
      var exists = Array.prototype.some.call(chips.querySelectorAll('.variant-chip'), function (c) {
        return c.getAttribute('data-v') === val;
      });
      if (exists) return;
      var chip = document.createElement('span');
      chip.className = 'variant-chip';
      chip.setAttribute('data-v', val);
      chip.innerHTML = esc(val) + '<button type="button" aria-label="Remove ' + esc(val) + '">×</button>';
      chip.querySelector('button').addEventListener('click', function () { chip.remove(); });
      chips.appendChild(chip);
    }
    options.forEach(addChip);

    var input = document.createElement('input');
    input.className = 'variant-option-input';
    input.placeholder = 'Type option & press Enter';
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ',') {
        ev.preventDefault();
        addChip(input.value);
        input.value = '';
      }
    });
    input.addEventListener('blur', function () {
      if (input.value.trim()) { addChip(input.value); input.value = ''; }
    });

    optRow.appendChild(chips);
    optRow.appendChild(input);
    wrap.appendChild(optRow);
    return wrap;
  }

  function readVariants() {
    return $$('#variantGroups .variant-group').map(function (g) {
      var name = $('.variant-name', g).value.trim();
      var options = $$('.variant-chip', g).map(function (c) { return c.getAttribute('data-v'); });
      if (!name && !options.length) return null;
      return { name: name || 'Variant', options: options };
    }).filter(Boolean);
  }

  /* ---- Product actions (exposed to inline handlers) ---- */
  function deleteProduct(id) {
    var p = products.find(function (x) { return x.id === id; });
    if (!p) return;
    if (!window.confirm('Delete "' + p.name + '"? This cannot be undone.')) return;
    products = products.filter(function (x) { return x.id !== id; });
    updateNavCounts();
    renderProducts();
    if (state.activeTab === 'dashboard') renderDashboard();
    toast('Product deleted.', 'success');
  }

  /* ------------------------------------------------------------
     Orders
     ------------------------------------------------------------ */
  function getFilteredOrders() {
    var q = ($('#ordersSearch').value || '').trim().toLowerCase();
    var list = orders.slice();
    if (state.orderStatus !== 'all') list = list.filter(function (o) { return o.status === state.orderStatus; });
    if (q) {
      list = list.filter(function (o) {
        return o.id.toLowerCase().indexOf(q) > -1 ||
          o.customer.toLowerCase().indexOf(q) > -1 ||
          o.email.toLowerCase().indexOf(q) > -1;
      });
    }
    var sort = $('#ordersSort').value;
    list.sort(function (a, b) {
      switch (sort) {
        case 'date-asc': return a.dateISO.localeCompare(b.dateISO);
        case 'total-desc': return b.total - a.total;
        case 'total-asc': return a.total - b.total;
        case 'name-asc': return a.customer.localeCompare(b.customer);
        case 'name-desc': return b.customer.localeCompare(a.customer);
        default: return b.dateISO.localeCompare(a.dateISO);
      }
    });
    return list;
  }

  function renderOrders() {
    var list = getFilteredOrders();
    var tbody = $('#ordersTable tbody');
    var tableCard = $('#ordersTable').closest('.card');
    var stateBox = $('#ordersState');

    if (state.activeTab !== 'orders') {
      if (!list.length) { stateBox.innerHTML = ''; tableCard.style.display = 'none'; return; }
      tableCard.style.display = '';
      stateBox.innerHTML = '';
      return;
    }

    if (!list.length) {
      tableCard.style.display = 'none';
      var emptyText = state.orderStatus !== 'all'
        ? 'No orders with the “' + STATUS_META[state.orderStatus].label + '” status.'
        : 'No orders match your search.';
      stateBox.innerHTML = emptyStateHTML(ICON_EMPTY_ORDERS, 'No orders found', emptyText, '');
      return;
    }

    tableCard.style.display = '';
    stateBox.innerHTML = '';
    tbody.innerHTML = list.map(function (o) {
      return '<tr>' +
        '<td class="mono">' + o.id + '</td>' +
        '<td><div class="cell-customer"><img src="' + o.avatar + '" alt=""><div><div class="cc-name">' + esc(o.customer) + '</div><div class="cc-email">' + esc(o.email) + '</div></div></div></td>' +
        '<td class="cell-date">' + o.dateLabel + '</td>' +
        '<td class="cell-price">' + money(o.total) + '</td>' +
        '<td><select class="status-select" data-order="' + o.id + '" aria-label="Update status for ' + o.id + '">' +
        Object.keys(STATUS_META).map(function (s) {
          return '<option value="' + s + '"' + (o.status === s ? ' selected' : '') + '>' + STATUS_META[s].label + '</option>';
        }).join('') +
        '</select></td>' +
        '<td style="color:var(--heading);white-space:nowrap;">' + esc(o.payment) + '</td>' +
        '<td><div class="table-actions">' +
        '<button class="icon-action view" title="View details" onclick="openOrder(\'' + o.id + '\')"><svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>' +
        '</div></td>' +
        '</tr>';
    }).join('');
  }

  function openOrder(id) {
    var o = orders.find(function (x) { return x.id === id; });
    if (!o) return;
    var itemsHtml = o.items.map(function (it) {
      return '<div class="order-item">' +
        '<img src="' + (it.img || firstProductImage(it.name)) + '" alt="">' +
        '<div class="oi-info"><div class="oi-name">' + esc(it.name) + '</div>' +
        (it.variant ? '<div class="oi-variant">' + esc(it.variant) + '</div>' : '') +
        '<div class="oi-qty">Qty: ' + it.qty + '</div></div>' +
        '<div class="oi-price">' + money(it.price * it.qty) + '</div>' +
        '</div>';
    }).join('');

    $('#orderModalBody').innerHTML =
      '<div class="order-hero">' +
      '<div><div class="oh-id">' + o.id + '</div><div class="oh-date">Placed ' + o.dateLabel + '</div></div>' +
      '<select class="status-select" data-order="' + o.id + '" aria-label="Update order status">' +
      Object.keys(STATUS_META).map(function (s) {
        return '<option value="' + s + '"' + (o.status === s ? ' selected' : '') + '>' + STATUS_META[s].label + '</option>';
      }).join('') +
      '</select></div>' +

      '<div class="order-meta-grid">' +
      metaBox('Customer', '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>', o.customer, o.email) +
      metaBox('Shipping Address', '<svg viewBox="0 0 24 24"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>', o.address.line, o.address.city + ', ' + o.address.zip + ' · ' + o.address.country) +
      metaBox('Payment Method', '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>', o.payment, 'Charge to ' + o.email) +
      metaBox('Status', '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>', STATUS_META[o.status].label, o.status === 'delivered' ? 'Completed successfully' : 'In fulfillment flow') +
      '</div>' +

      '<div class="order-items">' +
      '<div class="order-items-head">Items (' + o.items.length + ')</div>' +
      itemsHtml +
      '</div>' +

      '<div class="order-totals">' +
      '<div class="order-total-row"><span>Subtotal</span><strong>' + money(o.subtotal) + '</strong></div>' +
      '<div class="order-total-row"><span>Shipping</span><strong>' + (o.shipping === 0 ? 'Free' : money(o.shipping)) + '</strong></div>' +
      '<div class="order-total-row grand"><span>Total</span><strong>' + money(o.total) + '</strong></div>' +
      '</div>';

    $('#orderModal').classList.add('open');
    document.body.classList.add('locked');
  }

  function closeOrderModal() {
    $('#orderModal').classList.remove('open');
    document.body.classList.remove('locked');
  }

  function metaBox(title, icon, value, sub) {
    return '<div class="order-meta-box"><h4>' + icon + ' ' + title + '</h4>' +
      '<div class="om-value">' + esc(value) + '</div>' +
      (sub ? '<div class="om-sub">' + esc(sub) + '</div>' : '') +
      '</div>';
  }

  function firstProductImage(name) {
    var match = products.find(function (p) { return p.name.toLowerCase() === name.toLowerCase(); });
    if (match && match.images.length) return match.images[0];
    return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="#EFEDE6" rx="10"/><path d="M22 34h36l-8 24H30l-8-24z" fill="none" stroke="#1A1A24" stroke-width="2" stroke-linejoin="round"/></svg>');
  }

  function updateOrderStatus(id, status) {
    var o = orders.find(function (x) { return x.id === id; });
    if (!o || o.status === status) return;
    o.status = status;
    if (o._live && window.Auth && window.Auth.updateOrderStatus) {
      window.Auth.updateOrderStatus(o._number, status);
    }
    updateNavCounts();
    renderOrders();
    if (state.activeTab === 'dashboard') renderDashboard();

    var modal = $('#orderModal');
    if (modal.classList.contains('open')) {
      $$('.order-meta-box', modal).forEach(function (box) {
        if (box.querySelector('h4') && box.querySelector('h4').textContent.indexOf('Status') > -1) {
          var val = $('.om-value', box);
          if (val) val.textContent = STATUS_META[status].label;
        }
      });
    }
    toast(o.id + ' marked as ' + STATUS_META[status].label + '.', 'success');
  }

  function exportOrdersCSV() {
    var list = getFilteredOrders();
    if (!list.length) { toast('No orders to export.', 'info'); return; }
    var rows = [['Order ID', 'Customer', 'Email', 'Date', 'Total', 'Status', 'Payment']];
    list.forEach(function (o) {
      rows.push([o.id, o.customer, o.email, o.dateLabel, o.total.toFixed(2), o.status, o.payment]);
    });
    var csv = rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(',');
    }).join('\r\n');
    var blob = new Blob([csv], { type: 'text/csv' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'techhaven-orders.csv';
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Exported ' + list.length + ' order(s) to CSV.', 'success');
  }

  /* ------------------------------------------------------------
     Notifications
     ------------------------------------------------------------ */
  function renderNotifications() {
    var active = orders.filter(function (o) { return o.status === 'pending' || o.status === 'processing'; });
    $('#notificationBadge').textContent = active.length;
    var list = $('#notificationsList');
    if (!active.length) {
      list.innerHTML = '<div class="notif-empty">You\'re all caught up.</div>';
      return;
    }
    list.innerHTML = active.slice(0, 5).map(function (o) {
      return '<div class="notif-item" style="cursor:pointer" onclick="document.getElementById(\'notificationsPanel\').classList.remove(\'open\');openOrder(\'' + o.id + '\')">' +
        '<span class="notif-dot"></span>' +
        '<div><strong>' + o.id + '</strong> from ' + esc(o.customer) + '<span>' + STATUS_META[o.status].label + ' · ' + money(o.total) + '</span></div>' +
        '</div>';
    }).join('');
  }

  /* ------------------------------------------------------------
     Nav counts
     ------------------------------------------------------------ */
  function updateNavCounts() {
    $('#navProductsCount').textContent = products.length;
    $('#navOrdersCount').textContent = orders.length;
    renderNotifications();
  }

  /* ------------------------------------------------------------
     Initial load with loading state
     ------------------------------------------------------------ */
  function initialLoad() {
    skeletonRows($('#recentOrdersTable tbody'), 4, 5);
    skeletonRows($('#lowStockTable tbody'), 3, 3);
    skeletonRows($('#productsTable tbody'), 4, 7);
    skeletonRows($('#ordersTable tbody'), 5, 7);

    loadLiveOrders();
    updateNavCounts();
    populateCategorySelects();

    setTimeout(function () {
      renderDashboard();
      renderProducts();
      renderOrders();
    }, 550);
  }

  /* ------------------------------------------------------------
     Event wiring
     ------------------------------------------------------------ */
  function wireEvents() {
    $$('.nav-link').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        switchTab(a.getAttribute('data-tab'));
      });
    });

    $('#sidebarToggle').addEventListener('click', toggleSidebar);
    $('#sidebarBackdrop').addEventListener('click', closeMobileSidebar);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMobileSidebar(); });

    $('#userBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      var d = $('#userDropdown');
      var isOpen = d.classList.contains('open');
      closeDropdowns();
      if (!isOpen) d.classList.add('open');
    });
    $('#notificationsBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      var p = $('#notificationsPanel');
      var isOpen = p.classList.contains('open');
      closeDropdowns();
      if (!isOpen) p.classList.add('open');
    });
    document.addEventListener('click', closeDropdowns);
    $('#logoutBtn').addEventListener('click', function () {
      if (window.Auth && window.Auth.logout) {
        window.Auth.logout();
      } else {
        toast('Logged out (demo).', 'info');
      }
      closeDropdowns();
    });

    $('#refreshDashboard').addEventListener('click', function () {
      var btn = this;
      btn.disabled = true;
      var old = btn.innerHTML;
      btn.innerHTML = '<span class="spinner"></span> Refreshing…';
      setTimeout(function () {
        loadLiveOrders();
        updateNavCounts();
        renderDashboard();
        btn.disabled = false;
        btn.innerHTML = old;
        toast('Dashboard refreshed.', 'success');
      }, 700);
    });

    // Global search syncs with active tab
    $('#globalSearch').addEventListener('input', function () {
      var val = this.value;
      if (state.activeTab === 'products') {
        $('#productsSearch').value = val;
        renderProducts();
      } else if (state.activeTab === 'orders') {
        $('#ordersSearch').value = val;
        renderOrders();
      }
    });

    // Products toolbar
    $('#productsSearch').addEventListener('input', renderProducts);
    $('#productsCategoryFilter').addEventListener('change', renderProducts);
    $('#productsStatusFilter').addEventListener('change', renderProducts);

    // Add product
    $('#addProductBtn').addEventListener('click', function () { openProductModal(); });
    $('#productModalClose').addEventListener('click', closeProductModal);
    $('#productModalCancel').addEventListener('click', closeProductModal);
    $('#productModal').addEventListener('click', function (e) { if (e.target === this) closeProductModal(); });
    $('#productForm').addEventListener('submit', saveProduct);

    // Live clear errors as user types
    $$('#productForm .form-control').forEach(function (c) {
      var ev = c.tagName === 'SELECT' ? 'change' : 'input';
      c.addEventListener(ev, function () {
        c.classList.remove('invalid');
        var err = $('[data-for="' + c.id + '"]');
        if (err) err.textContent = '';
      });
    });

    // Category -> subcategory
    $('#prodCategory').addEventListener('change', function () {
      setSubcategories(this.value);
      var err = $('[data-for="prodSubcategory"]');
      if (err) err.textContent = '';
    });

    // Status radios highlight
    $$('#productForm input[name="prodStatus"]').forEach(function (r) {
      r.addEventListener('change', function () {
        $$('.status-option').forEach(function (o) { o.classList.remove('selected'); });
        r.parentNode.classList.add('selected');
      });
    });

    // Dropzone
    var dz = $('#dropZone');
    var fileInput = $('#imageInput');
    dz.addEventListener('click', function () { fileInput.click(); });
    dz.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } });
    ['dragenter', 'dragover'].forEach(function (ev) {
      dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add('dragover'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove('dragover'); });
    });
    dz.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files.length) readFiles(e.dataTransfer.files);
    });
    fileInput.addEventListener('change', function () {
      if (this.files.length) readFiles(this.files);
      this.value = '';
    });

    // Variants
    $('#addVariantBtn').addEventListener('click', function () {
      $('#variantGroups').appendChild(createVariantGroup({}));
      var last = $('#variantGroups .variant-group:last-child');
      if (last) setTimeout(function () { $('.variant-name', last).focus(); }, 50);
    });

    // Orders toolbar
    $('#ordersSearch').addEventListener('input', renderOrders);
    $('#ordersSort').addEventListener('change', renderOrders);
    $('#orderStatusChips').addEventListener('click', function (e) {
      var chip = e.target.closest('.status-chip');
      if (!chip) return;
      state.orderStatus = chip.getAttribute('data-status');
      $$('.status-chip', this).forEach(function (c) { c.classList.toggle('active', c === chip); });
      renderOrders();
    });
    $('#exportOrdersBtn').addEventListener('click', exportOrdersCSV);

    // Order status changes (table + modal)
    document.addEventListener('change', function (e) {
      if (e.target.classList.contains('status-select') && e.target.getAttribute('data-order')) {
        var id = e.target.getAttribute('data-order');
        var val = e.target.value;
        // sync both selects if modal open
        $$('[data-order="' + id + '"]').forEach(function (s) { if (s !== e.target) s.value = val; });
        updateOrderStatus(id, val);
      }
    });

    // Order modal close
    $('#orderModalClose').addEventListener('click', closeOrderModal);
    $('#orderModal').addEventListener('click', function (e) { if (e.target === this) closeOrderModal(); });
  }

  /* Expose for inline onclick handlers */
  window.openProduct = openProductModal;
  window.deleteProduct = deleteProduct;
  window.openOrder = openOrder;
  window.removeImage = removeImage;

  document.addEventListener('DOMContentLoaded', function () {
    wireEvents();
    initialLoad();
  });
})();