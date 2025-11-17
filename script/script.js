
(function () {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  const cards = Array.from(document.querySelectorAll('.card'));

  // helper: lấy text an toàn từ selector trong card
  function getText(card, selector) {
    const el = card.querySelector(selector);
    return el ? el.textContent.toLowerCase() : '';
  }

  searchInput.addEventListener('input', function () {
    const keyword = this.value.toLowerCase().trim();

    cards.forEach(card => {
      const title = getText(card, 'h3');
      const desc  = getText(card, '.desc'); // nếu không có .desc sẽ trả '' an toàn

      if (keyword === '' || title.includes(keyword) || desc.includes(keyword)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
})();