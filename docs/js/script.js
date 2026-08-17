const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

const themeBtn = document.getElementById('theme-toggle');

const savedTheme = localStorage.getItem('selected-theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-theme');
  if (themeBtn) {
    const icon = themeBtn.querySelector('i');
    if (icon) icon.classList.replace('fa-moon', 'fa-sun');
  }
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const icon = themeBtn.querySelector('i');

    if (document.body.classList.contains('dark-theme')) {
      localStorage.setItem('selected-theme', 'dark');
      if (icon) icon.classList.replace('fa-moon', 'fa-sun');
    } else {
      localStorage.setItem('selected-theme', 'light');
      if (icon) icon.classList.replace('fa-sun', 'fa-moon');
    }
  });
}

menuOpenButton.addEventListener("click", () => {

    //toggle mobile menu visibility

    document.body.classList.add("show-mobile-menu");

});

//close menu when the close button is clicked

menuCloseButton.addEventListener("click", () => {

    document.body.classList.remove("show-mobile-menu");
    
});

//close menu when the nav link is clicked


navLinks.forEach(link => {
    link.addEventListener("click", () => menuOpenButton.click());
});

// Initializing Swiper

const swiper = new Swiper('.slider-wrapper', {
    direction: 'horizontal',
    loop:true,
    slidesPerView: 1,
    spaceBetween: 30,
    grabCursor : true,

    pagination: {

        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,

    },

    navigation:{

        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    breakpoints: {

        0: {

            slidesPerView:1

        },

        768: {

            slidesPerView:2

        },

        1024: {

            slidesPerView:3

        },

    }

});

function sendMessage() {
  alert('Thank you for your order !');
  document.querySelector('.contact-form').reset();
}

