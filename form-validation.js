const validatedForms = document.querySelectorAll("[data-validate-form]");

function setError(form, fieldName, msg) {
  const input = form.elements.namedItem(fieldName);
  const errorEl = form.querySelector(`[data-error="${fieldName}"]`);
  if (errorEl) errorEl.textContent = msg;
  if (input && "setAttribute" in input) {
    input.setAttribute("aria-invalid", msg ? "true" : "false");
  }
}

validatedForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = form.elements.namedItem("fullname");
    const emailInput = form.elements.namedItem("email");
    const phoneInput = form.elements.namedItem("phone");
    const notesInput = form.elements.namedItem("notes");
    const statusEl = form.querySelector("[data-form-status]");

    let isValid = true;

    const nameVal = (nameInput?.value || "").trim();
    if (nameVal.length < 3) {
      setError(form, "fullname", "اكتب الاسم الثلاثي أو الثنائي (3 أحرف على الأقل).");
      isValid = false;
    } else {
      setError(form, "fullname", "");
    }

    const emailVal = (emailInput?.value || "").trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(emailVal)) {
      setError(form, "email", "أدخل بريدًا إلكترونيًا صحيحًا.");
      isValid = false;
    } else {
      setError(form, "email", "");
    }

    if (phoneInput) {
      const phoneVal = (phoneInput.value || "").trim();
      if (!/^[0-9+\-\s]{8,15}$/.test(phoneVal)) {
        setError(form, "phone", "أدخل رقم هاتف صحيح.");
        isValid = false;
      } else {
        setError(form, "phone", "");
      }
    }

    if (notesInput) {
      const notesVal = (notesInput.value || "").trim();
      if (notesVal.length < 8) {
        setError(form, "notes", "اكتب وصفًا مختصرًا لا يقل عن 8 أحرف.");
        isValid = false;
      } else {
        setError(form, "notes", "");
      }
    }

    if (!isValid) {
      if (statusEl) statusEl.textContent = "";
      return;
    }

    if (statusEl) {
      statusEl.textContent = form.dataset.successMessage || "تم الإرسال بنجاح.";
    }
    form.reset();
  });
});