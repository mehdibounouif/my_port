
/*worknav-filter-menu----------------------------*/
$(document).on('click','.portfolio-filter li',function(){
  $(this).addClass('portfolio-filter-active').siblings().removeClass('portfolio-filter-active')
});

/*portfolio-filter---------------------------------*/
$(document).ready(function(){
  $('.list').click(function(){
      const value = $(this).attr('data-filter');
      if(value == 'all'){
          $('.portfolio-box').show('1000');
      }
      else{
          $('.portfolio-box').not('.'+value).hide('1000');
          $('.portfolio-box').filter('.'+value).show('1000');
      }
  });
});


const header = document.querySelector("header");

window.addEventListener ("scroll", function() {
	header.classList.toggle ("sticky", window.scrollY > 0);
});

let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let selectField = document.getElementById('selectField');
let list = document.getElementById('list');

menu.onclick = () => {
	menu.classList.toggle('bx-x');
	navbar.classList.toggle('active');
};

window.onscroll = () => {
	menu.classList.remove('bx-x');
	navbar.classList.remove('active');
};

const sr = ScrollReveal ({
	distance: '25px',
	duration: 2500,
	reset: true
})

sr.reveal('.home-text',{delay:190, origin:'bottom'})

sr.reveal('home_section,.about_section,.services_section,.portfolio_section,languages_section ,.contact_section',{delay:200, origin:'bottom'})



/***********  styling links on scroll ***********/

const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll("header ul li");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute("id");
    }
  });

  navLi.forEach((li) => {
    li.classList.remove("active");
    if (li.classList.contains(current)) {
      li.classList.add("active");
    }
  });
});	

let selectField = document.getElementById('selectField');
let list = document.getElementById('list');
let arrowIcon = document.getElementById('arrowIcon');

selectField.onclick = function(){
  list.classList.toggle('hide');
  arrowIcon.classList.toggle('rotate');
}


