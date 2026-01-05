document.addEventListener('DOMContentLoaded', function () {
  let btn = document.querySelector('#toggle-btn');
  let text = document.querySelector('#more-text');
  if (btn && text) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (text.style.display === 'none') {
        text.style.display = 'block';
        btn.innerText = 'Скрий';
      } else {
        text.style.display = 'none';
        btn.innerText = 'Покажи повече';
      }
    });
  }
});