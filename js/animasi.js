// Animasi Navbar
const menunavbar1 = document.getElementById('list-navbar1');
const menunavbar2 = document.getElementById('list-navbar2');
const menunavbar3 = document.getElementById('list-navbar3');
const menunavbar4 = document.getElementById('list-navbar4');
const menunavbar5 = document.getElementById('list-navbar5');

const menuarrayall = [menunavbar1,menunavbar2,menunavbar3,menunavbar4,menunavbar5];


menuarrayall.forEach((item) => {
    if (item) {
        item.addEventListener('click', function() {
            item.classList.remove('active');
        })
    }
})


let current = window.location.pathname.split('/').pop();


menuarrayall.forEach((item) => {
    if (item) {
        const link = item.getAttribute('href');

        if (link === current) {
            item.classList.add('active');
        }
    }
});

// Animasi Bars Mobile4
const button = document.querySelector('.button-bars');
const menu = document.querySelector('.Menu-navbar');

button.addEventListener('click', () => {
    menu.classList.toggle('active');
});
