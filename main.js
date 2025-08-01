let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountions3 = document.getElementById('mountions3');
let mountions4 = document.getElementById('mountions4');
let river = document.getElementById('river');
let boat6 = document.getElementById('boat');
let nouvil = document.querySelector('.nouvil');

window.onscroll = function () {
  let value = scrollY;

  stars.style.left = value + 'px';
  moon.style.top = value * 4 + 'px';
  mountions3.style.top = value * 2 + 'px';
  mountions4.style.top = value * 1.5 + 'px';
  river.style.top = value + 'px';
  boat6.style.top = value + 'px';
  boat6.style.left = value * 3 + 'px';
  nouvil.style.fontSize = value + 'px';

  if (value >= 67) {
    nouvil.style.fontSize = 67 + 'px';
    nouvil.style.position = 'fixed';

    if (value >= 252) {
      nouvil.style.display = 'none';
    } else {
      nouvil.style.display = 'block';
    }

    if (value >= 127) {
      document.querySelector('.main').style.background = 'linear-gradient(#376281, #10001f)';
    } else {
      document.querySelector('.main').style.background = 'linear-gradient(#200016, #10001f)';
    }
  }
}
