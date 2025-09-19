$(document).ready(function () {
  const $icns = $('#icns');
  $icns.hide(); // inicia escondido
  let menuOpen = false;

  // Toggle do menu
  $('.con').click(function () {
    if (menuOpen) {
      $('.top-bar').removeClass('top-transform');
      $('.middle-bar').removeClass('middle-transform');
      $('.bottom-bar').removeClass('bottom-transform');
      $icns.slideUp(300);
    } else {
      $('.top-bar').addClass('top-transform');
      $('.middle-bar').addClass('middle-transform');
      $('.bottom-bar').addClass('bottom-transform');
      $icns.slideDown(300);
    }
    menuOpen = !menuOpen;
  });

  // Atualiza menu com usuário logado
  function updateMenu() {
    const loggedUser = JSON.parse(localStorage.getItem('loggedInUser'));

    $('#perfil').remove();
    $('#desconectar').remove();

    if (loggedUser) {
      $('#login').hide();

      const foto = loggedUser.photo && loggedUser.photo.trim() !== ''
        ? loggedUser.photo
        : 'assets/images/profile.png';

      $icns.prepend(`
        <div class="icn" id="perfil" title="Perfil">
          <img src="${foto}" alt="perfil">
        </div>
      `);

      $icns.append(`
        <div class="icn" id="desconectar" title="Sair">
          <div class="glyphicon glyphicon-log-out midicon"></div>
        </div>
      `);
    } else {
      $('#login').show();
    }
  }

  updateMenu();

  // Clique em Perfil
  $(document).on('click', '#perfil', function () {
    window.location.href = 'profile.html';
  });

  // Clique em Login
  $('#login').click(function () {
    window.location.href = 'login.html';
  });

  // Clique em Desconectar
  $(document).on('click', '#desconectar', function () {
    localStorage.removeItem('loggedInUser');
    updateMenu();
    alert('Você foi desconectado.');
    window.location.href = 'login.html';
  });

  // Função para alterar fonte apenas dentro do <main>, evitando botões, menu, player, rodapé e logo
  function alterarFonte(delta) {
    $('#main-content, main').find('*').each(function () {
      const $el = $(this);

      // Ignora botões e ícones
      if ($el.is('button') || $el.find('button').length > 0) return;
      if ($el.find('.control-btn').length > 0) return;
      if ($el.closest('header, footer, .music-player, .col, .logo').length > 0) return;

      const size = parseInt($el.css('font-size')) || 16;
      $el.css('font-size', (size + delta) + 'px');
    });
  }

  // Aumenta fonte
  $('#increase-font').click(function () {
    alterarFonte(2);
  });

  // Diminui fonte
  $('#decrease-font').click(function () {
    alterarFonte(-2);
  });

  // Alterna contraste
  $('#contrast').click(function () {
    $('body').toggleClass('contrast');
  });
});
