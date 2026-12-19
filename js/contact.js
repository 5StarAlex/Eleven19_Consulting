(() => {
  const form = document.querySelector('#inquiry-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const submit = form.querySelector('button[type="submit"]');
  const started = form.querySelector('#formStartedAt');
  started.value = String(Date.now());
  const messages = { fullName:'Please enter your full name.', organization:'Please enter your organization.', title:'Please enter your professional title.', email:'Please enter a valid email address.', phone:'Please enter your phone number.', interest:'Please choose an area of interest.', engagementType:'Please choose an engagement type.', timeline:'Please choose an anticipated timeline.', projectDescription:'Please provide at least 20 characters about your project.' };
  const validate = field => {
    const error = form.querySelector(`#${CSS.escape(field.name)}-error`);
    if (!error) return true;
    let valid = field.validity.valid;
    if (field.name === 'projectDescription') valid = field.value.trim().length >= 20;
    field.setAttribute('aria-invalid', String(!valid));
    field.setAttribute('aria-describedby', `${field.name}-error`);
    error.textContent = valid ? '' : messages[field.name];
    return valid;
  };
  form.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('blur', () => validate(field));
    field.addEventListener('input', () => { if (field.getAttribute('aria-invalid') === 'true') validate(field); });
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const fields = [...form.querySelectorAll('[required]')];
    if (!fields.map(validate).every(Boolean)) { status.className='form-status error'; status.textContent='Please review the highlighted fields.'; form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    submit.disabled=true; form.classList.add('is-loading'); status.className='form-status'; status.textContent='Submitting your inquiry…';
    try {
      const body = Object.fromEntries(new FormData(form).entries());
      const response = await fetch('/api/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'Your inquiry could not be submitted.');
      status.className='form-status success'; status.textContent=result.simulated ? 'Development simulation completed. No live email was sent.' : 'Thank you. Your inquiry has been received.';
      form.reset(); started.value=String(Date.now());
    } catch (error) { status.className='form-status error'; status.textContent=error.message || 'Something went wrong. Your information has been preserved; please try again.'; }
    finally { submit.disabled=false; form.classList.remove('is-loading'); }
  });
})();
