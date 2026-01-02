/* Grid images Slider section
--------------------------------------*/

class Mobilemenu {
  constructor() {
    this.secondMenuOpen();
    this.secondMenuClose();
    this.thirdMenuToggle();
  }

  secondMenuOpen = () => {
    let secondMenu = document.querySelectorAll('.in-second-level .mobile-nav-link');
    if (secondMenu.length > 0) {
      secondMenu.forEach(item => {
        item.addEventListener("click", e => {
          item.parentElement.classList.add('is-second-open');
        })
      });
    }
  }
  secondMenuClose = () => {
    let backSecondMenu = document.querySelectorAll('.inner-head-back a');
    if (backSecondMenu.length > 0) {
      backSecondMenu.forEach(item => {
        item.addEventListener("click", e => {
          item.closest('li.in-second-level').classList.remove('is-second-open');
        })
      });
    }
  }
  thirdMenuToggle = () => {
    let thirdMenu = document.querySelectorAll('.in-third-level>a');
    if (thirdMenu.length > 0) {
      thirdMenu.forEach(item => {
        item.addEventListener("click", e => {
          item.parentElement.classList.toggle('is-third-open');
        })
      });
    }
  }
}

new Mobilemenu(document.querySelector('.drawer__inner'));
