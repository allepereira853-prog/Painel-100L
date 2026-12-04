

// ── Exibe mensagem de erro em um campo ──
function showError(inputId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(inputId + '-error');
  if (input)  input.classList.add('input-error');
  if (error)  error.textContent = message;
}

// ── Limpa mensagem de erro de um campo ──
function clearError(inputId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(inputId + '-error');
  if (input)  input.classList.remove('input-error');
  if (error)  error.textContent = '';
}

// ── Valida o formulário e retorna true se tudo ok ──
function validateForm() {
  let valid = true;
  clearError('email');
  clearError('password');

  const emailVal    = document.getElementById('email').value.trim();
  const passwordVal = document.getElementById('password').value;

  // Validação de email
  if (!emailVal) {
    showError('email', 'Por favor, informe seu e-mail.');
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    showError('email', 'Informe um e-mail válido.');
    valid = false;
  }

  // Validação de senha
  if (!passwordVal) {
    showError('password', 'Por favor, informe sua senha.');
    valid = false;
  } else if (passwordVal.length < 6) {
    showError('password', 'A senha deve ter pelo menos 6 caracteres.');
    valid = false;
  }

  return valid;
}

// ── Lida com o submit do formulário ──
function handleLogin(event) {
  event.preventDefault();

  if (!validateForm()) return;

  const btn = document.querySelector('.btn-login');

  btn.textContent   = 'Entrando…';
  btn.style.opacity = '0.75';
  btn.disabled      = true;

  // Simula chamada ao servidor (substituir por fetch/axios real)
  setTimeout(function () {
    btn.textContent   = 'Entrar';
    btn.style.opacity = '1';
    btn.disabled      = false;
  }, 2000);
}
function button() {
  const button = document.getElementById(onclick);
  document.getElementById(loginForm).addEventListener(submit, function(e) { // impede o recarregamento padrão da página

    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
 // Aqui você normalmente validaria as credenciais
    // (com uma chamada para seu backend, por exemplo)

   
  })

  function irParaPagina() {
    window.location.href = "home.html";
  }}