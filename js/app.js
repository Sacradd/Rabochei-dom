document.addEventListener('DOMContentLoaded', function() {
  const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

  smoothScrollLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  const modal = document.getElementById('imageModal');
  if (!modal) {
    return;
  }

  const modalGallery = modal.querySelector('.modal__gallery');
  const modalClose = modal.querySelector('.modal__close');
  const modalBackdrop = modal.querySelector('.modal__backdrop');
  const moreButtons = document.querySelectorAll('.btn--more');

  function openModal(images, conditions) {
    modalGallery.innerHTML = '';
    modalGallery.className = 'modal__gallery modal__gallery--' + images.length;

    images.forEach(function(imagePath, index) {
      const itemContainer = document.createElement('div');
      itemContainer.className = 'modal__item';

      const img = document.createElement('img');
      img.src = imagePath;
      img.alt = 'Изображение';
      img.loading = 'lazy';

      itemContainer.appendChild(img);

      if (conditions && conditions[index]) {
        const itemText = document.createElement('div');
        itemText.className = 'modal__item-text';
        itemText.textContent = conditions[index];
        itemContainer.appendChild(itemText);
      }

      modalGallery.appendChild(itemContainer);
    });

    modal.classList.add('modal--active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('modal--active');
    document.body.style.overflow = '';
    setTimeout(function() {
      modalGallery.innerHTML = '';
    }, 300);
  }

  moreButtons.forEach(function(button) {
    button.addEventListener('click', function() {
      const images = JSON.parse(this.getAttribute('data-images'));
      const conditionsAttr = this.getAttribute('data-conditions');
      const conditions = conditionsAttr ? JSON.parse(conditionsAttr) : null;
      openModal(images, conditions);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('modal--active')) {
      closeModal();
    }
  });

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="tel:"]');
    if (link && typeof ym === 'function') {
      ym(108433639, 'reachGoal', 'call_button_click');
    }
  });

  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      var consent = contactForm.querySelector('input[name="pd_consent"]');
      if (!consent || !consent.checked) {
        e.preventDefault();
        alert('Для отправки заявки необходимо дать согласие на обработку персональных данных.');
        return;
      }
      e.preventDefault();
      alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
      contactForm.reset();
    });
  }
});
