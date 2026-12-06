const form = document.querySelector('.palpite form');

form.addEventListener('submit', function (evento) {
  evento.preventDefault(); // impede o recarregamento
  alert('Palpite enviado! Obrigado, ' + form.nome.value + '.');
  form.reset();
});