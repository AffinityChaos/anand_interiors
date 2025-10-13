const topHeader = document.getElementById('top-header');
const bottomHeader = document.getElementById('bottom-header');
const submenu = document.querySelector('.submenu');
const sub = document.querySelector('.sub');
const toggleBtn = document.querySelector('.hamburger');
const navbar = document.querySelector('.navbar');
// sub.addEventListener('mouseenter',()=>{
//     submenu.style.display = 'block';
// })
// sub.addEventListener('mouseleave',()=>{
//     submenu.style.display = "none";
// })
// .submenu.addEventListener('mouseover',()=>{
//     submenu.style.display = 'block';

// })
// submenu.addEventListener('mouseleave',()=>{
//     submenu.style.display = "none";
// })
document.addEventListener('scroll',()=>{
    if (window.scrollY>0){
        topHeader.style.display= "";
        bottomHeader.classList.add('fix');
    }else{
        bottomHeader.classList.remove('fix');
        topHeader.style.display = "flex";
    }
})


// get all the navlinks

const navLinks = document.querySelectorAll('.navbar li a');
navLinks.forEach((link)=>{
    link.addEventListener('click',()=>{
        navLinks.forEach((nav)=>{nav.classList.remove('active-links')})
        link.classList.add('active-links');
    })
})

document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll('.navbar li a');
    const currentPage = window.location.pathname.split("/").pop(); // Get the current page name

    // Set active class based on stored value or current URL
    navLinks.forEach((link) => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active-links");
        }
        
        link.addEventListener("click", function () {
            localStorage.setItem("activeLink", link.getAttribute("href")); // Store active link
        });
    });
});




$(document).ready(function(){
    $('.hamburger').on('click', function() {
        if ($('.navbar').css('left') === '0px') {
            $('.navbar').css('left', '-60%');
            $('body').removeClass('no-scroll');
        } else {
            $('.navbar').css('left', '0');
            $('body').addClass('no-scroll');
        }
    });
    $('.cross').on('click', function(){
        $('.navbar').css('left', "100%");
    })
    
});
