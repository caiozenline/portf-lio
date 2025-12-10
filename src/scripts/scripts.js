const mobileBtn = document.querySelector('.btn-mobile');
const navLinks = document.getElementById('nav_links');
const icon = document.querySelector('.btn-mobile i');


mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');

})

ScrollReveal().reveal('#home', {
    origin: 'left',
    duration: 2000,
    distance: '20%' 
});
ScrollReveal().reveal('#trabalhos', {
    origin: 'left',
    duration: 2000,
    distance: '20%' 
});
ScrollReveal().reveal('#carreira', {
    origin: 'top',
    duration: 2000,
    distance: '20%' 
});
ScrollReveal().reveal('#contatos img', {
    origin: 'rigth',
    duration: 2000,
    distance: '20%' 
});

