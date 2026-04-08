(function () {
  // Accordion toggle
  document.addEventListener('click', function (e) {
    var header = e.target.closest('.accordion-header');
    if (!header) return;

    var item = header.parentElement;
    var isOpen = item.classList.contains('open');

    // Close all accordion items in the same parent
    var siblings = item.parentElement.querySelectorAll('.accordion-item');
    for (var i = 0; i < siblings.length; i++) {
      siblings[i].classList.remove('open');
    }

    // Toggle the clicked one
    if (!isOpen) {
      item.classList.add('open');
    }
  });

  // Category tab filter
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.tab-btn');
    if (!btn) return;

    var tabsContainer = btn.parentElement;
    var category = btn.getAttribute('data-category');

    // Update active tab
    var allBtns = tabsContainer.querySelectorAll('.tab-btn');
    for (var i = 0; i < allBtns.length; i++) {
      allBtns[i].classList.remove('active');
    }
    btn.classList.add('active');

    // Filter items
    var items = document.querySelectorAll('.accordion-item[data-category]');
    for (var i = 0; i < items.length; i++) {
      if (category === 'all' || items[i].getAttribute('data-category') === category) {
        items[i].style.display = '';
      } else {
        items[i].style.display = 'none';
      }
    }
  });
})();
