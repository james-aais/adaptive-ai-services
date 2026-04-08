(function () {
  document.addEventListener('submit', function (e) {
    var form = e.target.closest('.site-form');
    if (!form) return;

    e.preventDefault();

    // Clear previous errors
    form.querySelectorAll('.form-error').forEach(function (el) { el.remove(); });
    form.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(function (f) {
      f.style.borderColor = '';
    });

    var valid = true;

    // Validate required fields
    form.querySelectorAll('[required]').forEach(function (field) {
      var value = field.value.trim();

      if (!value) {
        showError(field, 'This field is required');
        valid = false;
        return;
      }
      if (field.type === 'email') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          showError(field, 'Please enter a valid email address');
          valid = false;
        }
      }
      if (field.type === 'tel' && value) {
        if (!/^[\d\s\-\+\(\)]{7,}$/.test(value)) {
          showError(field, 'Please enter a valid phone number');
          valid = false;
        }
      }
    });

    if (!valid) return;

    // Try to submit to Formspree if action is set and real
    var action = form.getAttribute('action') || '';
    var hasRealAction = action && action.indexOf('YOUR_FORM_ID') === -1 && action.indexOf('http') === 0;

    if (hasRealAction) {
      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }

      fetch(action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (res) {
        if (res.ok) {
          showSuccess(form);
        } else {
          if (btn) { btn.disabled = false; btn.textContent = 'Request Free Consultation'; }
          alert('Something went wrong. Please email us at hello@adaptiveaiservices.com');
        }
      }).catch(function () {
        if (btn) { btn.disabled = false; btn.textContent = 'Request Free Consultation'; }
        alert('Network error. Please email us at hello@adaptiveaiservices.com');
      });
    } else {
      // Demo/local mode — show success without submitting
      showSuccess(form);
    }
  });

  function showSuccess(form) {
    form.style.display = 'none';
    var successEl = document.getElementById('form-success');
    if (successEl) {
      successEl.style.display = 'block';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showError(field, message) {
    var error = document.createElement('div');
    error.className = 'form-error';
    error.textContent = message;
    field.parentElement.appendChild(error);
    field.style.borderColor = 'var(--color-error)';

    field.addEventListener('input', function () {
      field.style.borderColor = '';
      var err = field.parentElement.querySelector('.form-error');
      if (err) err.remove();
    }, { once: true });
  }
})();
