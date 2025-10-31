const botones = document.querySelectorAll('.menu-btn');
const submenus = document.querySelectorAll('.submenu');

botones.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    submenus.forEach((submenu, i) => {
      if (i === index) {
        submenu.classList.toggle('activo');
      } else {
        submenu.classList.remove('activo');
      }
    });
  });
});
