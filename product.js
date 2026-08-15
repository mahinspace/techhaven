/* TechHaven — Single product page (WooCommerce-style) */
(function () {
  'use strict';

  var PAGE = document.getElementById('productPage');
  if (!PAGE) return;

  var U = function (seed, w, h) {
    return 'https://images.unsplash.com/' + seed + '?w=' + (w || 1000) + '&h=' + (h || 1200) + '&q=80&auto=format&fit=crop';
  };

  /* ---------------- product data (mirrors shop.html) ---------------- */
  var PRODUCTS = {
    'Pulse Aura Wireless Headphones': {
      category: 'Audio & Headphones',
      price: 129,
      oldPrice: null,
      rating: 4.8,
      reviewsCount: 214,
      badge: 'Best Seller',
      sku: 'TH-AU-101',
      short: 'Immersive wireless sound with adaptive noise cancelling, plush memory-foam earcups and up to 40 hours of battery life.',
      extra: 'Designed for all-day comfort, the Pulse Aura pairs rich, balanced audio with a transparent hearing mode and multi-device switching so you can move effortlessly between laptop, phone and tablet.',
      desc: [
        'Engineered around custom 40mm drivers with a tuned acoustic chamber, Pulse Aura delivers deep bass, warm mids and crisp highs. Hybrid active noise cancelling uses dual microphones to quiet the world around you, while transparency mode lets voices and announcements back in when you need them.',
        'With fast-charge USB-C you get 8 hours of playback from a 10-minute charge, and the foldable aluminium frame slips neatly into the included travel case.'
      ],
      highlights: [
        'Hybrid active noise cancelling (ANC)',
        '40-hour battery with USB-C fast charge',
        'Bluetooth 5.3 + multipoint pairing',
        'Memory-foam earcups for all-day comfort',
        'Built-in mic with clear call quality'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1570551758059-cc26feb9c1c1'),
      gallery: [
        U('photo-1570551758059-cc26feb9c1c1'),
        U('photo-1550009158-9ebf69173e03'),
        U('photo-1505740420928-5e560c06d30e')
      ],
      reviews: [
        { name: 'Sarah Mitchell', date: 'Jul 28, 2026', stars: 5, verified: true, text: 'Sound quality is outstanding and the ANC blocks out my noisy commute completely. Battery life is genuinely as advertised.' },
        { name: 'David Chen', date: 'Jul 15, 2026', stars: 5, verified: true, text: 'Comfortable for hours of wear, great bass response. The multipoint switching between my MacBook and phone just works.' }
      ]
    },
    'Nova Book 14 Ultra Slim': {
      category: 'Laptop & Computers',
      price: 899,
      oldPrice: null,
      rating: 4.7,
      reviewsCount: 156,
      badge: null,
      sku: 'TH-LP-102',
      short: 'A featherweight 14-inch laptop with a vivid display, all-day battery and snappy Intel Core performance for work and play.',
      extra: 'Weighing just 1.2 kg, Nova Book 14 fits in any bag while the 2.5K matte screen keeps you comfortable through the longest workdays.',
      desc: [
        'The Nova Book 14 Ultra Slim pairs a 13th-gen Intel Core processor with 16GB of fast RAM and a 512GB NVMe SSD, so everyday multitasking feels effortless. Its 2.5K IPS panel covers 100% sRGB for accurate colour.',
        'An all-metal unibody, a full-size backlit keyboard and a huge trackpad round out a laptop built for the road.'
      ],
      highlights: [
        '13th-gen Intel Core i5 processor',
        '16GB RAM + 512GB NVMe SSD',
        '14-inch 2.5K 100% sRGB display',
        'Up to 16 hours of battery life',
        'Weighs just 1.2 kg'
      ],
      warranty: '3-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1588508065123-287b28e013da'),
      gallery: [
        U('photo-1588508065123-287b28e013da'),
        U('photo-1496181133206-80ce9b88a853'),
        U('photo-1544244015-0df4b3ffc6b0')
      ],
      reviews: [
        { name: 'Lena Rodriguez', date: 'Aug 02, 2026', stars: 5, verified: true, text: 'Incredibly light and the screen is gorgeous. Handles photo editing and 20 browser tabs without breaking a sweat.' },
        { name: 'Marcus Webb', date: 'Jul 20, 2026', stars: 4, verified: true, text: 'Great value for the price. Battery easily lasts my whole work day.' }
      ]
    },
    'Chrono Lux Smartwatch': {
      category: 'Smart Gadgets',
      price: 119,
      oldPrice: 149,
      rating: 4.6,
      reviewsCount: 342,
      badge: '-20%',
      sku: 'TH-SW-103',
      short: 'A premium AMOLED smartwatch with GPS, heart-rate and sleep tracking, 100+ sport modes and 10-day battery life.',
      extra: 'The Chrono Lux marries a polished stainless case with a bright always-on AMOLED display and health insights that actually make sense.',
      desc: [
        'Track heart rate, SpO2, sleep stages and stress around the clock. Built-in GPS maps outdoor runs, while 100+ sport modes cover everything from swimming to strength training.',
        'Notifications, music controls and contactless payments keep you connected on your wrist, and the 10-day battery means fewer charge stops.'
      ],
      highlights: [
        '1.43-inch AMOLED always-on display',
        'Built-in GPS + 100+ sport modes',
        '24/7 heart rate, SpO2 & sleep tracking',
        'Up to 10-day battery life',
        '5 ATM water resistance'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1579586337278-3befd40fd17a'),
      gallery: [
        U('photo-1579586337278-3befd40fd17a'),
        U('photo-1546435770-a3e426bf472b'),
        U('photo-1523275335684-37898b6baf30')
      ],
      reviews: [
        { name: 'Aisha Khan', date: 'Aug 05, 2026', stars: 5, verified: true, text: 'The screen is stunning and the sleep tracking feels accurate. Battery genuinely lasts over a week.' },
        { name: 'Nina Petrova', date: 'Jul 12, 2026', stars: 4, verified: true, text: 'Great watch for the price. Wristbands are comfortable and the app is easy to use.' }
      ]
    },
    'BassDrop Earbuds Pro': {
      category: 'Audio & Headphones',
      price: 59,
      oldPrice: null,
      rating: 4.9,
      reviewsCount: 428,
      badge: null,
      sku: 'TH-AU-104',
      short: 'Punchy, custom-tuned sound in a pocket-sized case with ANC, wireless charging and 30 hours of total playtime.',
      extra: 'BassDrop Pro delivers surprising depth for their size — 11mm drivers, hybrid ANC and crystal-clear calls.',
      desc: [
        'Custom 11mm drivers push out bold, defined bass without drowning the mids. Hybrid ANC mutes the rumble of trains and offices while a six-mic array keeps calls clear.',
        'Quick-pair Bluetooth 5.3, wireless charging case and IPX5 water resistance make them the perfect daily companion.'
      ],
      highlights: [
        '11mm custom drivers with deep bass',
        'Hybrid ANC + transparency mode',
        '30 hours total playtime (case included)',
        'Wireless + USB-C charging case',
        'IPX5 sweat & water resistance'
      ],
      warranty: '1-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1590658268037-6bf12165a8df'),
      gallery: [
        U('photo-1590658268037-6bf12165a8df'),
        U('photo-1570551758059-cc26feb9c1c1'),
        U('photo-1550009158-9ebf69173e03')
      ],
      reviews: [
        { name: 'Omar Haddad', date: 'Aug 01, 2026', stars: 5, verified: true, text: 'Bass is addictive and the ANC is shockingly good at this price. Best earbuds I have owned.' },
        { name: 'Julia Kim', date: 'Jul 22, 2026', stars: 5, verified: true, text: 'Fit is perfect for smaller ears and call quality is great in noisy places.' }
      ]
    },
    'Echo Active Over-Ear': {
      category: 'Audio & Headphones',
      price: 159,
      oldPrice: null,
      rating: 4.8,
      reviewsCount: 187,
      badge: 'Featured',
      sku: 'TH-AU-105',
      short: 'Sweat-proof over-ear headphones tuned for the gym and the trail, with secure fit, powerful sound and long battery.',
      extra: 'Built to move: Echo Active keeps your music locked in with a flexible headband, breathable earcups and an IP55 rating.',
      desc: [
        'High-output 40mm drivers deliver motivational energy, while the IP55 build shrugs off sweat, rain and dust. Ambient mode keeps you aware on the road.',
        'With 45 hours of battery and rapid charging, Echo Active is ready for back-to-back sessions all week.'
      ],
      highlights: [
        'IP55 sweat, rain & dust resistance',
        '45-hour battery life',
        'Secure-fit flex headband',
        'Ambient awareness mode',
        'Built-in voice assistant support'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1498049794561-7780e7231661'),
      gallery: [
        U('photo-1498049794561-7780e7231661'),
        U('photo-1505740420928-5e560c06d30e'),
        U('photo-1550009158-9ebf69173e03')
      ],
      reviews: [
        { name: 'Eric Thompson', date: 'Jul 30, 2026', stars: 5, verified: true, text: 'Stays put on every exercise and the sound is punchy. Sweat hasn\'t bothered them at all.' },
        { name: 'Priya Nair', date: 'Jul 10, 2026', stars: 4, verified: true, text: 'Comfortable for long gym sessions and the battery is genuinely endless.' }
      ]
    },
    'Orbit Pro Smart Speaker': {
      category: 'Smart Gadgets',
      price: 79,
      oldPrice: null,
      rating: 4.9,
      reviewsCount: 263,
      badge: null,
      sku: 'TH-SG-106',
      short: '360° room-filling sound with deep bass, multi-room grouping and a built-in far-field microphone array.',
      extra: 'Orbit Pro adapts its sound to the room and answers your voice commands from across the room.',
      desc: [
        'A down-firing subwoofer and two full-range drivers produce rich 360° audio, while adaptive EQ tunes the sound to your room in seconds.',
        'Group multiple Orbit speakers for whole-home audio, cast from any app and let the built-in assistant run your morning routine hands-free.'
      ],
      highlights: [
        '360° immersive room-filling sound',
        'Adaptive room-tuning EQ',
        'Multi-room grouping & casting',
        'Far-field voice assistant',
        'Wi-Fi + Bluetooth 5.3'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1529359744902-86b2ab9edaea'),
      gallery: [
        U('photo-1529359744902-86b2ab9edaea'),
        U('photo-1520860100614-a714deb4805f'),
        U('photo-1608043152269-423dbba4e7e1')
      ],
      reviews: [
        { name: 'Leo Alvarez', date: 'Aug 03, 2026', stars: 5, verified: true, text: 'Sound fills my whole living room. Voice pick-up is impressive even with music blasting.' },
        { name: 'Sarah Mitchell', date: 'Jul 18, 2026', stars: 5, verified: true, text: 'Setup took two minutes and the multi-room feature works flawlessly.' }
      ]
    },
    'Prime One Mechanical Keyboard': {
      category: 'Accessories & Gear',
      price: 149,
      oldPrice: null,
      rating: 4.7,
      reviewsCount: 198,
      badge: null,
      sku: 'TH-AC-107',
      short: 'A premium gasket-mounted mechanical keyboard with hot-swap switches, tri-mode connectivity and PBT keycaps.',
      extra: 'Built for typists and gamers alike — creamy acoustics, all-day comfort and fully customizable RGB.',
      desc: [
        'The gasket-mounted design gives Prime One a soft, satisfying typing feel, while factory-lubed switches and stabs keep every keystroke buttery.',
        'Switch between USB-C, Bluetooth and 2.4GHz on the fly, and remap keys with the companion software for macros, layers and lighting.'
      ],
      highlights: [
        'Gasket-mounted with lubed switches',
        'Hot-swappable switches',
        'Tri-mode: USB-C / BT / 2.4GHz',
        'Double-shot PBT keycaps',
        'Customizable RGB + software macros'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1541140532154-b024d705b90a'),
      gallery: [
        U('photo-1541140532154-b024d705b90a'),
        U('photo-1550009158-9ebf69173e03'),
        U('photo-1593344484962-796055d4a3a4')
      ],
      reviews: [
        { name: 'David Chen', date: 'Jul 27, 2026', stars: 5, verified: true, text: 'Typing feel is incredible out of the box. The lubed switches are a huge time saver.' },
        { name: 'Marcus Webb', date: 'Jul 08, 2026', stars: 4, verified: true, text: 'Excellent build quality and the tri-mode switching is seamless.' }
      ]
    },
    'Aero X Gaming Laptop': {
      category: 'Laptop & Computers',
      price: 1299,
      oldPrice: null,
      rating: 4.8,
      reviewsCount: 121,
      badge: null,
      sku: 'TH-LP-108',
      short: 'A 16-inch powerhouse with a 240Hz display, RTX graphics and advanced cooling for max-frame esports and AAA titles.',
      extra: 'Aero X keeps its cool under pressure with a vapour-chamber cooler and an AI-boosted GPU that pushes frame rates higher.',
      desc: [
        'Driven by an unlocked Core i9 and GeForce RTX graphics, Aero X crushes 1440p gaming while the 240Hz QHD panel keeps motion buttery-smooth.',
        'A vapour-chamber cooling system and dual fans deliver sustained performance, and the 100W fast charge tops the 90Wh battery in under an hour.'
      ],
      highlights: [
        'Intel Core i9 + GeForce RTX GPU',
        '16-inch 240Hz QHD display',
        'Vapour-chamber cooling system',
        '32GB DDR5 RAM + 1TB SSD',
        '100W USB-C fast charging'
      ],
      warranty: '3-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1496181133206-80ce9b88a853'),
      gallery: [
        U('photo-1496181133206-80ce9b88a853'),
        U('photo-1588508065123-287b28e013da'),
        U('photo-1526170375885-4d8ecf77b99f')
      ],
      reviews: [
        { name: 'Eric Thompson', date: 'Aug 04, 2026', stars: 5, verified: true, text: 'Frame rates are insane at 1440p and it stays cool even after hours of gaming. Screen is gorgeous.' },
        { name: 'Omar Haddad', date: 'Jul 25, 2026', stars: 5, verified: true, text: 'Overkill for work, perfect for gaming. The 240Hz display is a joy.' }
      ]
    },
    'Studio Max Wireless Headphones': {
      category: 'Audio & Headphones',
      price: 199,
      oldPrice: 235,
      rating: 4.9,
      reviewsCount: 309,
      badge: '-15%',
      sku: 'TH-AU-109',
      short: 'Studio-grade over-ears with lossless wireless audio, adaptive ANC and a luxe, feather-light design.',
      extra: 'For the audiophile: studio-tuned drivers, hi-res lossless over Bluetooth and transparency that sounds natural.',
      desc: [
        'Studio Max reproduces your mixes with reference-grade accuracy thanks to custom 45mm drivers and support for lossless hi-res codecs over Bluetooth.',
        'Adaptive ANC automatically adjusts to your surroundings, and the knit headband distributes weight so sessions can last for hours.'
      ],
      highlights: [
        'Lossless hi-res wireless audio',
        'Adaptive ANC + natural transparency',
        'Custom 45mm studio-tuned drivers',
        'Up to 50-hour battery life',
        'Feather-light knit headband'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1550009158-9ebf69173e03'),
      gallery: [
        U('photo-1550009158-9ebf69173e03'),
        U('photo-1498049794561-7780e7231661'),
        U('photo-1505740420928-5e560c06d30e')
      ],
      reviews: [
        { name: 'Lena Rodriguez', date: 'Aug 06, 2026', stars: 5, verified: true, text: 'The detail in these is unreal for wireless. Best audio purchase I have made.' },
        { name: 'Nina Petrova', date: 'Jul 29, 2026', stars: 5, verified: true, text: 'Comfortable enough for all-day listening and the ANC is best in class.' }
      ]
    },
    'Vertex Fitness Tracker': {
      category: 'Smart Gadgets',
      price: 89,
      oldPrice: null,
      rating: 4.5,
      reviewsCount: 276,
      badge: null,
      sku: 'TH-SG-110',
      short: 'A slim 24/7 fitness tracker with heart-rate, GPS-connected workouts, workout coaching and two weeks of battery.',
      extra: 'Vertex tracks steps, calories, sleep and 30+ workout modes with a bright always-on display.',
      desc: [
        'With a slim 10mm profile and 2-week battery, Vertex is designed to be worn non-stop. Heart-rate and SpO2 sensors feed a rich activity dashboard in the app.',
        'Automatic workout detection, guided breathing and smartphone notifications keep your day on track.'
      ],
      highlights: [
        '24/7 heart-rate & SpO2 tracking',
        '2-week battery life',
        '30+ workout modes + auto-detection',
        'Bright always-on display',
        '5 ATM water resistance'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1523275335684-37898b6baf30'),
      gallery: [
        U('photo-1523275335684-37898b6baf30'),
        U('photo-1546435770-a3e426bf472b'),
        U('photo-1579586337278-3befd40fd17a')
      ],
      reviews: [
        { name: 'Julia Kim', date: 'Jul 21, 2026', stars: 5, verified: true, text: 'Slim, light and the battery really does last two weeks. Exactly what I wanted.' },
        { name: 'Priya Nair', date: 'Jul 05, 2026', stars: 4, verified: true, text: 'Accurate step and heart tracking. App could use more polish but overall excellent.' }
      ]
    },
    'Swift Wireless Mouse': {
      category: 'Accessories & Gear',
      price: 39,
      oldPrice: null,
      rating: 4.6,
      reviewsCount: 501,
      badge: null,
      sku: 'TH-AC-111',
      short: 'An ultra-light wireless mouse with an 8K sensor, long battery life and silent clicks for work and play.',
      extra: 'At just 63g with a sculpted shape, Swift disappears into your hand while the 1000Hz polling keeps it razor sharp.',
      desc: [
        'The Swift pairs a high-precision optical sensor with a lightweight honeycomb shell, gliding across any surface with 4-level DPI up to 8000.',
        'A single charge lasts up to 8 weeks, and tri-mode connectivity lets you hop between two devices instantly.'
      ],
      highlights: [
        'Ultra-light 63g honeycomb shell',
        '8K DPI optical sensor',
        'Up to 8-week battery life',
        'Tri-mode: BT / USB / 2.4GHz',
        'Silent-switch clicks'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1593344484962-796055d4a3a4'),
      gallery: [
        U('photo-1593344484962-796055d4a3a4'),
        U('photo-1527864550417-7fd91fc51a46'),
        U('photo-1541140532154-b024d705b90a')
      ],
      reviews: [
        { name: 'Leo Alvarez', date: 'Jul 31, 2026', stars: 5, verified: true, text: 'So light I forget it is there. Battery life is superb and clicks are truly silent.' },
        { name: 'Aisha Khan', date: 'Jul 14, 2026', stars: 4, verified: true, text: 'Great for the office. Precision is excellent and it is genuinely quiet.' }
      ]
    },
    'Nova Pro Bluetooth Speaker': {
      category: 'Smart Gadgets',
      price: 99,
      oldPrice: null,
      rating: 4.7,
      reviewsCount: 331,
      badge: null,
      sku: 'TH-SG-112',
      short: 'Portable 360° sound with deep bass, 24-hour battery and an IP67 build that survives poolside and trailside.',
      extra: 'Rugged, floatable and ready for anything — Nova Pro pumps room-filling audio from a can-sized body.',
      desc: [
        'Two passive radiators and a 20W driver deliver balanced, punchy 360° audio, while EQ presets let you tune the sound to the moment.',
        'The IP67-rated shell is dust-tight and submersible, floats if dropped in water, and the strap clips onto bags, bikes and cooler lids.'
      ],
      highlights: [
        '360° sound with deep bass',
        '24-hour battery life',
        'IP67 waterproof & dustproof',
        'Floats + carabiner strap',
        'Stereo pairing with a second unit'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1608043152269-423dbba4e7e1'),
      gallery: [
        U('photo-1608043152269-423dbba4e7e1'),
        U('photo-1529359744902-86b2ab9edaea'),
        U('photo-1520860100614-a714deb4805f')
      ],
      reviews: [
        { name: 'Marcus Webb', date: 'Aug 05, 2026', stars: 5, verified: true, text: 'Took it camping and to the pool. Survived both easily and sounds fantastic outdoors.' },
        { name: 'David Chen', date: 'Jul 19, 2026', stars: 4, verified: true, text: 'Great portability and volume. Battery easily lasts a full day of listening.' }
      ]
    },
    'StreamCam 4K Webcam': {
      category: 'Accessories & Gear',
      price: 69,
      oldPrice: null,
      rating: 4.7,
      reviewsCount: 98,
      badge: 'New',
      sku: 'TH-AG-110',
      short: 'A crisp 4K webcam with autofocus, dual mics and plug-and-play setup for studio-quality video calls and streaming.',
      extra: 'The StreamCam frames you perfectly in any light, with AI-driven autofocus that keeps you sharp whether you lean in or step back.',
      desc: [
        'Stream in true 4K at 30fps or 1080p at 60fps with the StreamCam\u2019s premium glass lens. Dual omnidirectional mics pick up your voice clearly while suppressing background noise, and the mount works on laptops, monitors and tripods.',
        'Plug-and-play over USB-C with no driver install, it is the simplest way to upgrade any video call to broadcast quality.'
      ],
      highlights: [
        '4K video at 30fps / 1080p at 60fps',
        'AI-powered autofocus and auto exposure',
        'Dual noise-reducing microphones',
        'Fits laptops, monitors and tripods',
        'USB-C plug-and-play, no drivers'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1558618666-fcd25c85cd64'),
      gallery: [
        U('photo-1558618666-fcd25c85cd64'),
        U('photo-1526406915894-7bcd65f60845'),
        U('photo-1541140532154-b024d705b90a')
      ],
      reviews: [
        { name: 'Leo Alvarez', date: 'Aug 04, 2026', stars: 5, verified: true, text: 'Picture is razor sharp and the autofocus tracks me perfectly during calls.' },
        { name: 'Sarah Mitchell', date: 'Jul 16, 2026', stars: 4, verified: true, text: 'Huge upgrade over my laptop camera. Audio is clear and setup took seconds.' }
      ]
    },
    'PrimeClick Gaming Mouse': {
      category: 'Accessories & Gear',
      price: 34,
      oldPrice: null,
      rating: 4.5,
      reviewsCount: 132,
      badge: null,
      sku: 'TH-AG-111',
      short: 'An ultralight gaming mouse with a 16K DPI sensor, optical switches and a 68g featherweight shell for winning aim.',
      extra: 'Built for FPS and MOBA players, the PrimeClick delivers lightning-fast clicks and glides smoothly on any pad.',
      desc: [
        'The PrimeClick pairs a 16,000 DPI optical sensor with a 68g honeycomb shell and PTFE feet for effortless flicks. Optical switches register clicks in under 0.2ms and survive 60 million presses.',
        'Customisable RGB, six programmable buttons and onboard memory keep your settings wherever you go.'
      ],
      highlights: [
        '16,000 DPI optical sensor',
        'Only 68g \u2014 ultralight honeycomb shell',
        'Optical switches rated for 60M clicks',
        '6 programmable buttons + onboard memory',
        'Customisable RGB lighting'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1527864550417-7fd91fc51a46'),
      gallery: [
        U('photo-1527864550417-7fd91fc51a46'),
        U('photo-1593344484962-796055d4a3a4'),
        U('photo-1527443224154-c4a3942d3acf')
      ],
      reviews: [
        { name: 'David Chen', date: 'Jul 30, 2026', stars: 5, verified: true, text: 'Feels featherlight and the sensor is perfectly accurate in fast games.' },
        { name: 'Nina Petrova', date: 'Jul 12, 2026', stars: 4, verified: true, text: 'Great grip and snappy switches. Software could be simpler but the mouse is superb.' }
      ]
    },
    'VisionCrisp 4K Monitor': {
      category: 'Laptop & Computers',
      price: 299,
      oldPrice: null,
      rating: 4.8,
      reviewsCount: 178,
      badge: 'Featured',
      sku: 'TH-LP-104',
      short: 'A 27-inch 4K IPS monitor with 98% DCI-P3 colour, HDR400 and a 60Hz panel perfect for creators and multitaskers.',
      extra: 'Crisp text, rich colour and slim bezels make the VisionCrisp an all-rounder for work, media and creative projects.',
      desc: [
        'The VisionCrisp delivers true 4K resolution (3840\u00d72160) across a 27-inch IPS panel with 98% DCI-P3 coverage, factory calibration and HDR400 support for vivid contrast.',
        'With HDMI 2.1, DisplayPort and a USB-C port that powers and charges your laptop, plus built-in dual speakers and a height-adjustable stand, it is ready for anything.'
      ],
      highlights: [
        '27-inch 4K UHD IPS display',
        '98% DCI-P3, factory colour calibrated',
        'HDR400 with 350-nit brightness',
        'USB-C with 65W laptop charging',
        'Height-adjustable stand, VESA ready'
      ],
      warranty: '3-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1547082299-de196ea013d6'),
      gallery: [
        U('photo-1547082299-de196ea013d6'),
        U('photo-1527443224154-c4a3942d3acf'),
        U('photo-1517336714731-489689fd1ca8')
      ],
      reviews: [
        { name: 'Eric Thompson', date: 'Aug 02, 2026', stars: 5, verified: true, text: 'Colour is fantastic straight out of the box and the USB-C dock is so convenient.' },
        { name: 'Julia Kim', date: 'Jul 24, 2026', stars: 5, verified: true, text: 'Plenty of screen space and the text is razor sharp. Great value at this price.' }
      ]
    },
    'SlatePad Pro Tablet': {
      category: 'Smart Gadgets',
      price: 449,
      oldPrice: null,
      rating: 4.7,
      reviewsCount: 121,
      badge: null,
      sku: 'TH-SG-105',
      short: 'An 11-inch Pro tablet with a 120Hz display, stylus support and desktop-class performance for work and play.',
      extra: 'Sketch, stream and get real work done anywhere with the SlatePad Pro and its pressure-sensitive stylus.',
      desc: [
        'The SlatePad Pro pairs an 11-inch 120Hz display with a powerful octa-core chip and 8GB of RAM. With 128GB of storage, Wi-Fi 6 and a sharp camera, it handles notes, art and entertainment with ease.',
        'The low-latency stylus with palm rejection makes sketching and annotating feel natural, while the 7,600mAh battery keeps you going for two days.'
      ],
      highlights: [
        '11-inch 120Hz 2K display',
        'Octa-core processor + 8GB RAM',
        'Low-latency stylus with palm rejection',
        '128GB storage, Wi-Fi 6',
        '7,600mAh battery \u2014 up to 2 days of use'
      ],
      warranty: '2-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1544244015-0df4b3ffc6b0'),
      gallery: [
        U('photo-1544244015-0df4b3ffc6b0'),
        U('photo-1561154464-82e9adf32764'),
        U('photo-1542751110-97427bbecf20')
      ],
      reviews: [
        { name: 'Omar Haddad', date: 'Aug 06, 2026', stars: 5, verified: true, text: 'The 120Hz screen is buttery and the stylus feels just like a pen.' },
        { name: 'Priya Nair', date: 'Jul 18, 2026', stars: 4, verified: true, text: 'Fast, light and the battery genuinely lasts two days of mixed use.' }
      ]
    },
    'RetroCam 35mm Film Camera': {
      category: 'Smart Gadgets',
      price: 129,
      oldPrice: null,
      rating: 4.6,
      reviewsCount: 87,
      badge: null,
      sku: 'TH-SG-106',
      short: 'A stylish 35mm film camera with zone focusing, flash and vintage charm for analog photography on the go.',
      extra: 'Shoot genuine 35mm film with a retro design, sharp fixed lens and built-in flash for effortless analog vibes.',
      desc: [
        'The RetroCam brings the joy of film photography back with a precision 31mm f/11 fixed lens, four shooting modes and a built-in flash for low-light snaps. Its lightweight body slips into any pocket.',
        'Zone focusing makes it beginner-friendly \u2014 set the distance and shoot. Every roll delivers warm, authentic analogue tones you cannot get from a phone.'
      ],
      highlights: [
        '31mm f/11 fixed lens on 35mm film',
        'Built-in flash + 4 shooting modes',
        'Lightweight, pocketable design',
        'Zone focusing for easy shooting',
        'Compatible with all 35mm film stocks'
      ],
      warranty: '1-Year TechHaven Warranty',
      availability: 'In Stock',
      img: U('photo-1526170375885-4d8ecf77b99f'),
      gallery: [
        U('photo-1526170375885-4d8ecf77b99f'),
        U('photo-1516035069371-29a1b244cc32'),
        U('photo-1520390138845-fd2d229dd553')
      ],
      reviews: [
        { name: 'Aisha Khan', date: 'Aug 05, 2026', stars: 5, verified: true, text: 'So much fun to shoot with. Photos come out with a gorgeous warm film look.' },
        { name: 'Leo Alvarez', date: 'Jul 27, 2026', stars: 4, verified: true, text: 'Great starter film camera. Build feels solid and the flash really helps indoors.' }
      ]
    }
  };

  var FALLBACK_IMG = 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1000&h=1200&q=80&auto=format&fit=crop';

  var money = function (n) { return '$' + n.toFixed(2); };

  var q = function (name) {
    var m = location.search.match(new RegExp('[?&]' + name + '=([^&]*)'));
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  };

  var productName = q('product') || '';
  var product = PRODUCTS[productName];

  /* ---------------- render ---------------- */
  function renderNotFound() {
    PAGE.innerHTML =
      '<div class="container" style="text-align:center;padding:80px 0">' +
        '<h1 style="font-size:34px;margin-bottom:12px">Product not found</h1>' +
        '<p style="color:var(--body);margin-bottom:24px">We couldn\u2019t find the product you were looking for.</p>' +
        '<a class="btn btn-dark" href="shop.html">Back to Shop</a>' +
      '</div>';
    if (document.title) document.title = 'Product not found — TechHaven';
  }

  function render() {
    document.title = productName + ' — TechHaven';
    document.querySelector('meta[name="description"]').setAttribute('content', product.short);

    var oldPrice = product.oldPrice
      ? '<span class="old">' + money(product.oldPrice) + '</span>'
      : '';
    var badge = product.badge
      ? '<span class="badge ' + (product.badge.indexOf('%') !== -1 ? 'badge-sale' : 'badge-dark') + '">' + product.badge + '</span>'
      : '';

    /* breadcrumb */
    document.getElementById('crumbHome').setAttribute('href', 'index.html');
    document.getElementById('crumbCat').textContent = product.category;
    document.getElementById('crumbCat').setAttribute('href', 'shop.html');
    document.getElementById('crumbProd').textContent = productName;

    /* gallery */
    var main = document.getElementById('galleryMainImg');
    main.src = product.img;
    main.alt = productName;
    var thumbs = document.getElementById('galleryThumbs');
    var thumbHtml = '';
    product.gallery.forEach(function (src, i) {
      thumbHtml +=
        '<button type="button" class="gallery-thumb' + (i === 0 ? ' active' : '') + '" data-src="' + src + '" aria-label="View image ' + (i + 1) + '">' +
          '<img src="' + src + '" alt="' + productName + ' view ' + (i + 1) + '" loading="lazy" />' +
        '</button>';
    });
    thumbs.innerHTML = thumbHtml;

    /* info */
    document.getElementById('pCategory').textContent = product.category;
    document.getElementById('pTitle').textContent = productName;
    document.getElementById('pRating').innerHTML =
      '<span class="stars">\u2605\u2605\u2605\u2605\u2605 <span>' + product.rating + '</span></span>' +
      '<span class="divider"></span>' +
      '<a href="#reviews">' + product.reviewsCount + ' verified reviews</a>';
    document.getElementById('pPrice').innerHTML =
      oldPrice +
      '<span class="price">' + money(product.price) + '</span>' +
      (product.oldPrice ? '<span class="save-badge">Save ' + money(product.oldPrice - product.price) + '</span>' : '');
    document.getElementById('pShort').textContent = product.short;
    document.getElementById('pExtra').textContent = product.extra;

    var meta = document.getElementById('pMeta');
    meta.innerHTML =
      '<div class="pm"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 8v5M12 15.5v.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span><b>Availability:</b> ' + product.availability + '</span></div>' +
      '<div class="pm"><svg viewBox="0 0 24 24"><path d="M20 7H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zM3 10h18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span><b>SKU:</b> ' + product.sku + '</span></div>' +
      '<div class="pm"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zM9.5 12l2 2 3.5-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Warranty:</b> ' + product.warranty + '</span></div>' +
      '<div class="pm"><svg viewBox="0 0 24 24"><path d="M4 4h16v13H4zM4 17h16l-3 4H7l-3-4zM8 7h8M8 10h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Category:</b> <a href="shop.html">' + product.category + '</a></span></div>';

    /* tabs */
    var descPanel = document.getElementById('tabDescBody');
    descPanel.innerHTML =
      '<p>' + product.desc[0] + '</p>' +
      '<p>' + product.desc[1] + '</p>' +
      '<h3>Key features</h3>' +
      '<ul>' + product.highlights.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul>';

    var revPanel = document.getElementById('tabReviewsBody');
    revPanel.innerHTML = renderReviews();
  }

  function renderReviews() {
    var verified = '<span class="review-verified">Verified Buyer</span>';
    var html =
      '<div class="review-summary">' +
        '<div class="review-score">' +
          '<strong>' + product.rating + '</strong>' +
          '<div class="stars">\u2605\u2605\u2605\u2605\u2605</div>' +
          '<span>' + product.reviewsCount + ' verified reviews</span>' +
        '</div>' +
        '<div class="review-bars">' + reviewBars() + '</div>' +
      '</div>';
    product.reviews.forEach(function (r) {
      var stars = '';
      for (var i = 0; i < 5; i++) stars += i < r.stars ? '\u2605' : '\u2606';
      html +=
        '<div class="review-card">' +
          '<div class="rv-avatar">' + r.name.charAt(0) + '</div>' +
          '<div>' +
            '<h4>' + r.name + '</h4>' +
            '<div class="rv-stars">' + stars + '<span class="rv-date">' + r.date + '</span></div>' +
            (r.verified ? verified : '') +
            '<p>' + r.text + '</p>' +
          '</div>' +
        '</div>';
    });
    return html;
  }

  function reviewBars() {
    var counts = [Math.round(product.reviewsCount * 0.78), Math.round(product.reviewsCount * 0.15), Math.round(product.reviewsCount * 0.05), 2, 1];
    var html = '';
    for (var i = 5; i >= 1; i--) {
      var n = counts[5 - i];
      var pct = product.reviewsCount ? Math.round((n / product.reviewsCount) * 100) : 0;
      html +=
        '<div class="review-bar">' +
          '<span>' + i + ' \u2605</span>' +
          '<div class="bar-track"><span class="bar-fill" style="width:' + pct + '%"></span></div>' +
          '<span>' + n + '</span>' +
        '</div>';
    }
    return html;
  }

  /* ---------------- related ---------------- */
  function renderRelated() {
    var wrap = document.getElementById('relatedGrid');
    var list = [];
    var keys = Object.keys(PRODUCTS);
    keys.forEach(function (k) {
      if (k === productName) return;
      list.push({ name: k, data: PRODUCTS[k] });
    });
    list.sort(function (a, b) {
      var sa = a.data.category === product.category ? 1 : 0;
      var sb = b.data.category === product.category ? 1 : 0;
      if (sa !== sb) return sb - sa;
      return b.data.rating - a.data.rating;
    });
    var picks = list.slice(0, 3);
    var html = '';
    picks.forEach(function (p) {
      var oldPrice = p.data.oldPrice ? '<span class="old">' + money(p.data.oldPrice) + '</span> ' : '';
      html +=
        '<article class="product-card" data-category="' + p.data.category + '" data-price="' + p.data.price + '" data-rating="' + p.data.rating + '">' +
          '<div class="product-img">' +
            '<a href="product.html?product=' + encodeURIComponent(p.name) + '" aria-label="View ' + p.name + '">' +
              '<img src="' + p.data.img + '" alt="' + p.name + '" loading="lazy" width="800" height="650" />' +
            '</a>' +
            (p.data.badge ? '<span class="badge ' + (p.data.badge.indexOf('%') !== -1 ? 'badge-sale' : 'badge-dark') + '">' + p.data.badge + '</span>' : '') +
            '<button class="wishlist" aria-label="Add to wishlist">' +
              '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>' +
            '</button>' +
            '<button class="add-to-cart" data-product="' + p.name + '">Add to Cart' +
              '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</button>' +
          '</div>' +
          '<span class="product-cat">' + p.data.category + '</span>' +
          '<h3 class="product-name"><a href="product.html?product=' + encodeURIComponent(p.name) + '">' + p.name + '</a></h3>' +
          '<div class="product-meta">' +
            '<div class="stars" aria-label="Rated ' + p.data.rating + ' out of 5">\u2605\u2605\u2605\u2605\u2605 <span>' + p.data.rating + '</span></div>' +
            '<strong class="price">' + oldPrice + money(p.data.price) + '</strong>' +
          '</div>' +
        '</article>';
    });
    wrap.innerHTML = html;
  }

  /* ---------------- interactions ---------------- */
  function initGallery() {
    var main = document.getElementById('galleryMainImg');
    var thumbsWrap = document.getElementById('galleryThumbs');
    var lightbox = document.getElementById('lightbox');
    var lbImg = document.getElementById('lightboxImg');
    var idx = 0;

    var setImg = function (i) {
      idx = (i + product.gallery.length) % product.gallery.length;
      main.src = product.gallery[idx];
      var thumbs = thumbsWrap.querySelectorAll('.gallery-thumb');
      thumbs.forEach(function (t, j) { t.classList.toggle('active', j === idx); });
    };

    thumbsWrap.addEventListener('click', function (e) {
      var t = e.target.closest('.gallery-thumb');
      if (!t) return;
      var src = t.getAttribute('data-src');
      idx = product.gallery.indexOf(src);
      main.src = src;
      thumbsWrap.querySelectorAll('.gallery-thumb').forEach(function (x) { x.classList.remove('active'); });
      t.classList.add('active');
    });

    var openLightbox = function () {
      if (!lightbox) return;
      lbImg.src = product.gallery[idx];
      lightbox.classList.add('open');
      document.body.classList.add('locked');
    };
    var closeLightbox = function () {
      if (!lightbox) return;
      lightbox.classList.remove('open');
      document.body.classList.remove('locked');
    };

    document.getElementById('galleryZoom').addEventListener('click', openLightbox);
    document.getElementById('galleryMain').addEventListener('click', openLightbox);
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.getElementById('lbPrev').addEventListener('click', function () { setImg(idx - 1); lbImg.src = product.gallery[idx]; });
    document.getElementById('lbNext').addEventListener('click', function () { setImg(idx + 1); lbImg.src = product.gallery[idx]; });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') { setImg(idx - 1); lbImg.src = product.gallery[idx]; }
      if (e.key === 'ArrowRight') { setImg(idx + 1); lbImg.src = product.gallery[idx]; }
    });
  }

  function initBuy() {
    var qtyEl = document.getElementById('pQty');
    var totalEl = document.getElementById('pSubtotal');
    var minus = document.getElementById('qtyMinus');
    var plus = document.getElementById('qtyPlus');
    var addBtn = document.getElementById('pAddToCart');
    var qty = 1;

    var update = function () {
      qtyEl.textContent = qty;
      if (totalEl) totalEl.textContent = money(product.price * qty);
    };
    minus.addEventListener('click', function () {
      if (qty > 1) qty--;
      update();
    });
    plus.addEventListener('click', function () {
      qty++;
      update();
    });
    addBtn.addEventListener('click', function () {
      var fn = window.addToCartItem || window.addToCart;
      for (var i = 0; i < qty; i++) {
        if (fn) fn(productName, product.price, product.img);
      }
      if (typeof window.Auth !== 'undefined') Auth.toast(productName + ' added to cart.', 'success');
    });
    update();
  }

  function initTabs() {
    var navs = document.querySelectorAll('.p-tabs-nav button');
    var panels = document.querySelectorAll('.p-tab-panel');
    navs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        navs.forEach(function (b) { b.classList.remove('active'); });
        panels.forEach(function (p) { p.classList.remove('active'); });
        btn.classList.add('active');
        var panel = document.getElementById(btn.getAttribute('data-tab'));
        if (panel) panel.classList.add('active');
        if (btn.getAttribute('data-tab') === 'tabReviewsBody' && !document.getElementById('tabReviewsBody').innerHTML) {
          document.getElementById('tabReviewsBody').innerHTML = renderReviews();
        }
      });
    });
  }

  function initRelated() {
    renderRelated();
    document.querySelectorAll('.related-section .product-card .add-to-cart').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.product-card');
        var name = btn.getAttribute('data-product');
        var priceEl = card.querySelector('.price');
        var price = 0;
        if (priceEl) {
          var match = priceEl.textContent.replace(/,/g, '').match(/\$?([\d.]+)/g);
          if (match && match.length) price = parseFloat(match[match.length - 1].replace('$', '')) || 0;
        }
        var imgEl = card.querySelector('img');
        var img = imgEl ? imgEl.src : FALLBACK_IMG;
        var fn = window.addToCartItem || window.addToCart;
        if (fn) fn(name, price, img, btn);
      });
    });
    document.querySelectorAll('.related-section .wishlist').forEach(function (b) {
      b.addEventListener('click', function () { b.classList.toggle('active'); });
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    if (!product) {
      renderNotFound();
      return;
    }
    render();
    initGallery();
    initBuy();
    initTabs();
    initRelated();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
