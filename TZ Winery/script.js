document.addEventListener('DOMContentLoaded', () => {
  const PRODUCTS = [
    {
      id: 1,
      title: 'რქაწითელი',
      desc: 'კლასიკური ქართული თეთრი ღვინო, მსუბუქი და ყვავილოვანი არომატებით.',
      price: 24,
      cat: 'თეთრი',
      img: 'archilis_wine_rkatsiteli_2019-min_ckk2-xx_fnc6-hf.png',
      history: 'რქაწითელი — ერთ-ერთი უძველესი ქართული ჯიში. მას ხშირად ასოცირებენ ტრადიციულ ქვევრის მარაგთან და შეიცავს ხილისა და ყვავილების ნოტებს.'
    },
    {
      id: 2,
      title: 'ხვანჭკარა',
      desc: 'ნახევრადტკბილი წითელი ღვინო რაჭის რეგიონიდან.',
      price: 30,
      cat: 'წითელი',
      img: 'xvanwkara.png',
      history: 'ხვანჭკარა არის ცნობილი რაჭული ჯიში, რომელიც გამოირჩევა ნახევრადტკბილი სტილით და მდიდარი ბუკეტით.'
    },
    {
      id: 3,
      title: 'ქინძმარაული',
      desc: 'ტკბილი წითელი ღვინო კახეთიდან, ნოტები და სანელებლები.',
      price: 28,
      cat: 'წითელი',
      img: 'qindzmaruli.png',
      history: 'ქინძმარაული ცნობილია თავისი ნაზი ტკბილობით და შესანიშნავი კომპლემენტით ტოსტებისთვის და დესერტებთან.'
    },
    {
      id: 4,
      title: 'მუკუზანი',
      desc: 'მტკიცე, მშრალი წითელი ღვინო კახეთიდან.',
      price: 35,
      cat: 'წითელი',
      img: 'მუკუზანი_v5Xqtji.png',
      history: 'მუკუზანი არის კახური კლასიკა — დიდი ტანში, მუხის და წითელი ხილის ნოტებით; შესანიშნავია შემწვარი ხორცისთვის.'
    },
    {
      id: 5,
      title: 'საფერავი',
      desc: 'მუქი, კონცენტრირებული წითელი ღვინო ღრმა არომატით.',
      price: 32,
      cat: 'წითელი',
      img: 'georgian_royal_wine_saperavi_fgew-yh.png',
      history: 'საფერავი არის ყველაზე ცნობილი ქართული ჯიში, ხშირად გამოიყენება რეზერვის და ხანგრძლივი დაძველების ღვინოებისთვის.'
    },
    {
    id: 6,
    title: 'ციცქა',
    desc: 'მსუბუქი, ხალისიანი თეთრი ღვინო, ხილისა და ციტრუსის არომატებით.',
    price: 26,
    cat: 'თეთრი',
    img: 'kitesa_tsitska_202222.png',
    history: 'ციცქა — იმერეთის რეგიონში გავრცელებული ჯიშია. ხშირად ცქრიალა ღვინოებისთვისაც იყენებენ და გამოირჩევა თავისი მარგალიტოვანი მჟავიანობით.'
  },
  {
    id: 7,
    title: 'ცოლიკოური',
    desc: 'სუფთა და ელეგანტური თეთრი ღვინო, მსუბუქი ტანინებითა და ხანგრძლივი დაბოლოებით.',
    price: 28,
    cat: 'თეთრი',
    img: 'tsoliouri_kisi_1200x630.jpg',
    history: 'ცოლიკოური — დასავლეთ საქართველოს ერთ-ერთი წამყვანი ვაზის ჯიშია. იგი განსაკუთრებულად პოპულარულია იმერეთში და ხშირად ციცქასთან ერთად ქორწინდება ცქრიალა ღვინოების შესაქმნელად.'
  },
  {
    id: 8,
    title: 'ნაფარეული',
    desc: 'საფერავზე დაყენებული წითელი ღვინო, მრგვალი და სასიამოვნო სიტკბოთი.',
    price: 32,
    cat: 'წითელი',
    img: 'SRCSjG8EKjiCItt4nC8V1qph59oJPJ7zmAec5etL.jpg',
    history: 'ნაფარეული — კახეთის რეგიონში, ნაფარეულის მიკროზონაში დამზადებული ღვინო. მას ახასიათებს მდიდარი სხეული, ხანგრძლივი დაბოლოება და ნაზი ტანინები.'
  },
  {
    id: 9,
    title: 'ოჯალეში',
    desc: 'რბილი და ჰარმონიული წითელი ღვინო, ჟოლოსა და ტყის ხილის ტონებით.',
    price: 35,
    cat: 'წითელი',
    img: 'ojaleshi_teliani_64567.jpg',
    history: 'ოჯალეში — სამეგრელოს საამაყო ჯიშია. ტკბილი არომატების გამო ხშირად ითვლება საამაყო სუფრის ღვინოდ და საქართველოს ფარგლებს გარეთაც დიდ ინტერესს იწვევს.'
  },
  ];

  const state = { products: PRODUCTS, cart: {} };

  function renderProducts(list) {
    const el = document.getElementById('products');
    if (!el) return;
    el.innerHTML = '';
    list.forEach(p => {
      const c = document.createElement('div');
      c.className = 'card';
      c.innerHTML = `
        <img src="${p.img}" alt="${p.title}">
        <h3>${p.title}</h3>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div class="price">${p.price}₾</div>
          <div>
            <button class="chip" onclick="openModal(${p.id})">დეტალები</button>
            <button class="btn" style="margin-left:8px" onclick="addToCart(${p.id})">კალათაში</button>
          </div>
        </div>
      `;
      el.appendChild(c);
    });
  }

  function renderFilters() {
    const el = document.getElementById('filters');
    if (!el) return;
    const cats = ['ყველა', ...new Set(PRODUCTS.map(p => p.cat))];
    el.innerHTML = '';
    cats.forEach(c => {
      const b = document.createElement('button');
      b.className = 'chip';
      b.textContent = c;
      b.onclick = () => filterBy(c);
      el.appendChild(b);
    });
  }

  function filterBy(cat) {
    document.querySelectorAll('#filters .chip').forEach(x => x.classList.remove('active'));
    Array.from(document.querySelectorAll('#filters .chip')).find(x => x.textContent === cat)?.classList.add('active');
    const list = cat === 'ყველა' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
    renderProducts(list);
  }

  window.openModal = function (id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const modal = document.getElementById('modal');
    if (!modal) return;
    document.getElementById('modal-img').src = p.img;
    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-desc').textContent = p.desc;
    const mh = document.getElementById('modal-history');
    if (mh) mh.textContent = p.history || '';
    document.getElementById('modal-price').textContent = p.price + '₾';
    document.getElementById('modal-add').onclick = () => { addToCart(id); closeModal(); };
    modal.classList.add('open');
  };

  window.closeModal = function () {
    const modal = document.getElementById('modal');
    if (modal) modal.classList.remove('open');
  };

  window.addToCart = function (id) {
    state.cart[id] = (state.cart[id] || 0) + 1;
    updateCartUI();
  };

  function updateCartUI() {
    const items = document.getElementById('cart-items');
    if (!items) return;
    items.innerHTML = '';
    let sum = 0;
    Object.keys(state.cart).forEach(k => {
      const p = PRODUCTS.find(x => x.id == k);
      const qty = state.cart[k];
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.justifyContent = 'space-between';
      row.style.marginBottom = '8px';
      row.innerHTML = `<div>${p.title} x ${qty}</div><div>${p.price * qty}₾</div>`;
      items.appendChild(row);
      sum += p.price * qty;
    });
    const total = document.getElementById('cart-total');
    if (total) total.textContent = sum + '₾';
    const count = document.getElementById('cart-count');
    if (count) count.textContent = Object.values(state.cart).reduce((a, b) => a + b, 0);
  }

  const openCartBtn = document.getElementById('open-cart');
  if (openCartBtn) {
    openCartBtn.addEventListener('click', () => {
      const d = document.getElementById('cart-drawer');
      if (!d) return;
      d.style.display = d.style.display === 'none' ? 'block' : 'none';
      updateCartUI();
    });
  }

  const checkoutBtn = document.getElementById('checkout');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const totalEl = document.getElementById('cart-total');
      const total = totalEl ? totalEl.textContent : '0₾';
      alert('შეკვეთა მიღებულია (დემო). ჯამი: ' + total);
      state.cart = {};
      updateCartUI();
      const d = document.getElementById('cart-drawer');
      if (d) d.style.display = 'none';
    });
  }

  const searchEl = document.getElementById('search');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      renderProducts(PRODUCTS.filter(p => p.title.toLowerCase().includes(q) || (p.desc && p.desc.toLowerCase().includes(q))));
    });
  }

  function renderFeatured() {
    const el = document.getElementById('featured-list');
    if (!el) return;
    el.innerHTML = '';
    PRODUCTS.slice(0, 3).forEach(p => {
      const row = document.createElement('div');
      row.style.display = 'flex';
      row.style.justifyContent = 'space-between';
      row.style.alignItems = 'center';
      row.style.padding = '6px 0';
      row.innerHTML = `<div>${p.title}</div><div class="price">${p.price}₾</div>`;
      el.appendChild(row);
    });
  }

  const ageYes = document.getElementById('age-yes');
  const ageNo = document.getElementById('age-no');
  if (ageYes) ageYes.addEventListener('click', () => { const a = document.getElementById('age'); if (a) a.style.display = 'none'; });
  if (ageNo) ageNo.addEventListener('click', () => { window.location.href = 'about:blank'; });

  const modalEl = document.getElementById('modal');
  if (modalEl) {
    modalEl.addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
  }

  function renderHistory() {
    const container = document.getElementById('history-list');
    if (!container) return;
    container.innerHTML = '';
    PRODUCTS.forEach(wine => {
      const card = document.createElement('div');
      card.className = 'history-card';
      card.innerHTML = `<h2>${wine.title}</h2><p>${wine.history || 'ისტორია მიუწოდებელია.'}</p>`;
      container.appendChild(card);
    });
  }

  renderFilters();
  renderProducts(PRODUCTS);
  renderFeatured();
  updateCartUI();
  renderHistory();
});

