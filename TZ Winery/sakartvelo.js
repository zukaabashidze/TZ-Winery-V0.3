document.addEventListener('DOMContentLoaded', () => {
  const PRODUCTS = [
    {
      id: 1,
      title: 'რქაწითელი',
      desc: 'კლასიკური ქართული თეთრი ღვინო, მსუბუქი და ყვავილოვანი არომატებით.',
      price: 24,
      img: 'archilis_wine_rkatsiteli_2019-min_ckk2-xx_fnc6-hf.png',
      history: 'რქაწითელი — ერთ-ერთი უძველესი ქართული ჯიში. მას ხშირად ასოცირებენ ტრადიციულ ქვევრის მარაგთან და შეიცავს ხილისა და ყვავილების ნოტებს.'
    },
    {
      id: 2,
      title: 'ხვანჭკარა',
      desc: 'ნახევრადტკბილი წითელი ღვინო რაჭის რეგიონიდან.',
      price: 30,
      img: 'xvanwkara.png',
      history: 'ხვანჭკარა არის ცნობილი რაჭული ჯიში, რომელიც გამოირჩევა ნახევრადტკბილი სტილით და მდიდარი ბუკეტით.'
    },
    {
      id: 3,
      title: 'ქინძმარაული',
      desc: 'ტკბილი წითელი ღვინო კახეთიდან, ნოტები და სანელებლები.',
      price: 28,
      img: 'qindzmaruli.png',
      history: 'ქინძმარაული ცნობილია თავისი ნაზი ტკბილობით და შესანიშნავი კომპლემენტით ტოსტებისთვის და დესერტებთან.'
    }
  ];

  function renderProducts(list) {
    const el = document.getElementById('products');
    if (!el) return;
    el.innerHTML = '';
    list.forEach(p => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img src="${p.img}" alt="${p.title}">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <button class="btn-more" data-id="${p.id}">გაიგე მეტი</button>
        <div class="more-info" id="info-${p.id}" style="display:none;padding-top:5px;color:#555">${p.history}</div>
      `;
      el.appendChild(card);
    });

    // "გაიგე მეტი" ღილაკების ჰენდლერი
    document.querySelectorAll('.btn-more').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        const info = document.getElementById('info-' + id);
        if (info) info.style.display = info.style.display === 'none' ? 'block' : 'none';
      });
    });
  }

  renderProducts(PRODUCTS);
});
