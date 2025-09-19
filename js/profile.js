document.addEventListener('DOMContentLoaded', () => {
  const user = JSON.parse(localStorage.getItem('loggedInUser'));

  if(user){
    document.getElementById('profile-name').value = user.name || '';
    document.getElementById('profile-email').value = user.email || '';
    document.getElementById('profile-img').src = user.photo || 'assets/images/default-profile.png';
  }

  // Salvar nome
  document.getElementById('save-name').addEventListener('click', () => {
    user.name = document.getElementById('profile-name').value.trim();
    localStorage.setItem('loggedInUser', JSON.stringify(user));
    alert('Nome atualizado!');
  });

  // Salvar email
  document.getElementById('save-email').addEventListener('click', () => {
    user.email = document.getElementById('profile-email').value.trim();
    localStorage.setItem('loggedInUser', JSON.stringify(user));
    alert('Email atualizado!');
  });

  // Trocar foto usando arquivo local
  const photoInput = document.getElementById('photo-input');
  const profileImg = document.getElementById('profile-img');

  document.getElementById('change-photo').addEventListener('click', () => {
    photoInput.click();
  });

  photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if(file){
      const reader = new FileReader();
      reader.onload = function(event){
        profileImg.src = event.target.result;
        user.photo = event.target.result;
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        alert('Foto atualizada!');
      }
      reader.readAsDataURL(file);
    }
  });

  // Voltar para index
  document.getElementById('back-home').addEventListener('click', () => {
    window.location.href = 'index.html';
  });
});
