document.addEventListener('DOMContentLoaded', () => {

  const forms = document.querySelectorAll('.form');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  // Alterna entre Login e Cadastro
  const toggleForms = (showForm) => {
    forms.forEach(f => f.classList.remove('active'));
    document.getElementById(showForm).classList.add('active');
  };

  document.querySelectorAll('[data-show-form]').forEach(el => {
    el.addEventListener('click', () => toggleForms(el.dataset.showForm));
  });

  // Cadastro
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = registerForm.querySelector('input[name="name"]').value.trim();
    const email = registerForm.querySelector('input[name="email"]').value.trim();
    const password = registerForm.querySelector('input[name="password"]').value.trim();

    if (!name || !email || !password) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    // Salva usuário no localStorage
    const newUser = { name, email, password };
    localStorage.setItem('registeredUser', JSON.stringify(newUser));

    alert('Cadastro realizado com sucesso! Faça login agora.');
    toggleForms('login-form');
  });

  // Login
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginForm.querySelector('input[name="email"]').value.trim();
    const password = loginForm.querySelector('input[name="password"]').value.trim();

    const registeredUser = JSON.parse(localStorage.getItem('registeredUser'));

    if (!registeredUser || registeredUser.email !== email || registeredUser.password !== password) {
      alert('E-mail ou senha inválidos.');
      return;
    }

    // Salva sessão como loggedInUser
    const loggedInUser = { 
      name: registeredUser.name, 
      email: registeredUser.email, 
      photo: registeredUser.photo || '' 
    };
    localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));

    alert(`Bem-vindo(a), ${registeredUser.name}!`);
    window.location.href = 'index.html';
  });

});
