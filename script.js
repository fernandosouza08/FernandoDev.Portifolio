// Portfólio Fernando Souza — interações simples
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var alvo = document.querySelector(link.getAttribute('href'));
    if (alvo) { e.preventDefault(); alvo.scrollIntoView({ behavior: 'smooth' }); }
  });
});
