const form = document.querySelector("#lead-form");

if (form) {
  const field = (name) => form.elements.namedItem(name);
  const errorNodes = new Map(
    [
      "company",
      "contact",
      "email",
      "phone",
      "website",
      "country",
      "product",
      "volume",
      "services",
      "thirdParty",
      "comments",
      "privacy",
    ].map((name) => [name, document.getElementById(`${name}-error`)]),
  );
  const warning = document.querySelector("#volume-warning");
  const success = document.querySelector("#success-message");
  const comments = field("comments");
  const remaining = document.querySelector("#comments-remaining");
  const maxComments = 500;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^\+\d{1,4}(?:[ -]?\d){6,14}$/;
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  const scrollBehavior = prefersReducedMotion ? "auto" : "smooth";
  let preserveSuccessOnReset = false;

  function setError(name, message, controls) {
    const errorNode = errorNodes.get(name);
    errorNode.textContent = message;

    for (const control of controls) {
      control.dataset.invalid = message ? "true" : "false";
      if (message) {
        control.setAttribute("aria-invalid", "true");
      } else {
        control.removeAttribute("aria-invalid");
      }
    }

    return message.length > 0;
  }

  function validateCompany() {
    const control = field("company");
    const value = control.value.trim();
    const message = value.length >= 2 ? "" : "El nombre de la empresa debe tener al menos 2 caracteres";
    return setError("company", message, [control]) ? control : null;
  }

  function validateContact() {
    const control = field("contact");
    const words = control.value.trim().split(/\s+/).filter(Boolean);
    const message = words.length >= 2 ? "" : "Ingresa nombre y apellido del contacto";
    return setError("contact", message, [control]) ? control : null;
  }

  function validateEmail() {
    const control = field("email");
    const message = emailPattern.test(control.value.trim())
      ? ""
      : "Ingresa un email corporativo válido (ejemplo: <nombre@empresa.com>)";
    return setError("email", message, [control]) ? control : null;
  }

  function validatePhone() {
    const control = field("phone");
    const message = phonePattern.test(control.value.trim())
      ? ""
      : "El teléfono debe incluir código de país (ejemplo: +1 213 555 0147)";
    return setError("phone", message, [control]) ? control : null;
  }

  function validateWebsite() {
    const control = field("website");
    const value = control.value.trim();
    let valid = value.length === 0;

    if (value) {
      try {
        const url = new URL(value);
        valid = url.protocol === "http:" || url.protocol === "https:";
      } catch {
        valid = false;
      }
    }

    const message = valid ? "" : "Si incluyes sitio web, debe ser una URL válida";
    return setError("website", message, [control]) ? control : null;
  }

  function validateSelect(name, message) {
    const control = field(name);
    const invalid = control.value === "";
    return setError(name, invalid ? message : "", [control]) ? control : null;
  }

  function validateVolume() {
    const invalidControl = validateSelect("volume", "Selecciona el volumen mensual estimado");
    warning.hidden = field("volume").value !== "0-100";
    return invalidControl;
  }

  function validateServices() {
    const controls = [...form.querySelectorAll('input[name="services"]')];
    const invalid = !controls.some((control) => control.checked);
    const invalidGroup = setError(
      "services",
      invalid ? "Selecciona al menos un servicio de interés" : "",
      controls,
    );
    document.querySelector("#services-group").dataset.invalid = invalidGroup ? "true" : "false";
    return invalidGroup ? controls[0] : null;
  }

  function validateThirdParty() {
    const controls = [...form.querySelectorAll('input[name="thirdParty"]')];
    const invalid = !controls.some((control) => control.checked);
    const invalidGroup = setError(
      "thirdParty",
      invalid ? "Indica si actualmente trabajas con otro proveedor logístico" : "",
      controls,
    );
    document.querySelector("#third-party-group").dataset.invalid = invalidGroup ? "true" : "false";
    return invalidGroup ? controls[0] : null;
  }

  function validateComments() {
    const invalid = comments.value.length > maxComments;
    const left = Math.max(0, maxComments - comments.value.length);
    const message = invalid
      ? `Los comentarios no pueden exceder 500 caracteres (quedan ${left})`
      : "";
    remaining.textContent = String(left);
    return setError("comments", message, [comments]) ? comments : null;
  }

  function validatePrivacy() {
    const control = field("privacy");
    const message = control.checked ? "" : "Debes aceptar la política de privacidad para continuar";
    return setError("privacy", message, [control]) ? control : null;
  }

  const validators = [
    validateCompany,
    validateContact,
    validateEmail,
    validatePhone,
    validateWebsite,
    () => validateSelect("country", "Selecciona el país de operación principal"),
    () => validateSelect("product", "Selecciona el tipo de producto que manejas"),
    validateVolume,
    validateServices,
    validateThirdParty,
    validateComments,
    validatePrivacy,
  ];

  const validatorsByName = new Map([
    ["company", validateCompany],
    ["contact", validateContact],
    ["email", validateEmail],
    ["phone", validatePhone],
    ["website", validateWebsite],
    ["country", () => validateSelect("country", "Selecciona el país de operación principal")],
    ["product", () => validateSelect("product", "Selecciona el tipo de producto que manejas")],
    ["volume", validateVolume],
    ["services", validateServices],
    ["thirdParty", validateThirdParty],
    ["comments", validateComments],
    ["privacy", validatePrivacy],
  ]);

  form.addEventListener("input", (event) => {
    const name = event.target.name;
    validatorsByName.get(name)?.();
  });

  form.addEventListener("change", (event) => {
    const name = event.target.name;
    validatorsByName.get(name)?.();
  });

  form.addEventListener("focusout", (event) => {
    const name = event.target.name;
    validatorsByName.get(name)?.();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const firstInvalid = validators.map((validate) => validate()).find(Boolean);

    if (firstInvalid) {
      firstInvalid.focus();
      firstInvalid.scrollIntoView({ behavior: scrollBehavior, block: "center" });
      return;
    }

    preserveSuccessOnReset = true;
    form.reset();
    success.hidden = false;
    success.scrollIntoView({ behavior: scrollBehavior, block: "center" });
  });

  form.addEventListener("reset", () => {
    const keepSuccess = preserveSuccessOnReset;
    preserveSuccessOnReset = false;

    requestAnimationFrame(() => {
      for (const [name, errorNode] of errorNodes) {
        errorNode.textContent = "";
        const controls = name === "services"
          ? [...form.querySelectorAll('input[name="services"]')]
          : name === "thirdParty"
            ? [...form.querySelectorAll('input[name="thirdParty"]')]
            : [field(name)];

        for (const control of controls) {
          control.dataset.invalid = "false";
          control.removeAttribute("aria-invalid");
        }
      }

      document.querySelector("#services-group").dataset.invalid = "false";
      document.querySelector("#third-party-group").dataset.invalid = "false";
      warning.hidden = true;
      success.hidden = !keepSuccess;
      remaining.textContent = String(maxComments);
    });
  });
}