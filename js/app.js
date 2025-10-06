// menu mobile
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("nav#mainmenu");
if (toggle) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    nav.setAttribute("aria-expanded", String(open));
  });
}

// validação + modal
const form = document.getElementById("formContato");
const modal = document.getElementById("successModal");
const closeBtn = document.getElementById("fecharModal");
const consentError = document.querySelector(".consent-error");

const validators = {
  nome: (v) => v.trim().length >= 2 || "Informe seu nome completo.",
  email: (v) => /\S+@\S+\.\S+/.test(v) || "Informe um e-mail válido.",
  telefone: (v) =>
    /^[0-9()+\-\s]{8,}$/.test(v) || "Informe um telefone válido.",
  assunto: (v) => v.trim().length > 0 || "Selecione o assunto.",
  mensagem: (v) =>
    v.trim().length >= 10 || "A mensagem deve ter ao menos 10 caracteres.",
};

function setError(input, message) {
  const field = input.closest(".field");
  const small = field.querySelector(".error");
  if (message) {
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    small.textContent = message;
  } else {
    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    small.textContent = "";
  }
}

function validateField(input) {
  const fn = validators[input.name];
  if (!fn) return true;
  const res = fn(input.value || "");
  setError(input, res === true ? "" : res);
  return res === true;
}

form.addEventListener("input", (e) => {
  if (e.target.matches("input,select,textarea")) validateField(e.target);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputs = form.querySelectorAll(
    "input[required], select[required], textarea[required]"
  );
  let ok = true;
  inputs.forEach((i) => {
    if (!validateField(i)) ok = false;
  });

  const lgpd = document.getElementById("lgpd");
  if (!lgpd.checked) {
    consentError.textContent =
      "Você precisa aceitar a Política de Privacidade.";
    ok = false;
  } else {
    consentError.textContent = "";
  }

  if (!ok) {
    (form.querySelector(".is-invalid") || lgpd).focus();
    return;
  }

  // 👉 Se tiver backend, faça o fetch() aqui:
  // fetch('/api/contato', { method: 'POST', body: new FormData(form) })

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    alert("Mensagem enviada!");
  }
  form.reset();
});

closeBtn.addEventListener("click", () => modal.close());
