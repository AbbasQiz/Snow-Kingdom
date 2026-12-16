/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    if(!navMenu) return
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== SWIPER INIT (all sliders) ===============*/
document.addEventListener('DOMContentLoaded', function () {
    // Hero Swiper (for hero section only)
    if(document.querySelector('.hero-swiper')) {
        new Swiper('.hero-swiper', {
            loop: true,
            speed: 800,
            effect: 'slide',
            autoplay: {
                delay: 3500,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.custom-slider-pagination',
                clickable: true,
            },
            slidesPerView: 1,
        });
    }

    // Home Swiper (if used elsewhere)
    if(document.querySelector('.home-swiper')) {
        new Swiper(".home-swiper", {
            spaceBetween: 30,
            loop: true,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
        });
    }

    // New Swiper (if used elsewhere)
    if(document.querySelector('.new-swiper')) {
        new Swiper(".new-swiper", {
            centeredSlides: true,
            slidesPerView: "auto",
            loop: true,
            spaceBetween: 16,
        });
    }
});

/*=============== SMOOTH SCROLL TO SECTIONS ===============*/
/* Line up a section's heading just under the navbar, skipping the
   section's own top padding so there's no big empty gap. */
function scrollToSection(target, behavior){
    const header = document.getElementById('header')
    const offset = header ? header.getBoundingClientRect().bottom + 16 : 0
    const anchor = target.querySelector('h1, h2, h3') || target
    const top = target.id === 'hero' ? 0 : anchor.getBoundingClientRect().top + window.pageYOffset - offset
    window.scrollTo({ top: top, behavior: behavior })
}

/* Same-page links (#gallery) scroll in place instead of navigating,
   and leave the URL clean. */
document.addEventListener('click', function(e){
    const link = e.target.closest('a[href*="#"]')
    if(!link || link.hasAttribute('data-open-modal') || link.target === '_blank') return

    const url = new URL(link.getAttribute('href'), window.location.href)
    if(url.pathname !== window.location.pathname) return

    const target = url.hash && document.getElementById(url.hash.slice(1))
    if(!target) return

    e.preventDefault()
    scrollToSection(target, 'smooth')
    if(navMenu) navMenu.classList.remove('show-menu')
})

/* Arriving from another page (e.g. blogs → index.html#gallery): read the
   hash now, before the page's hash remover clears it on load, then line
   the section up the same way once everything has loaded. */
const arrivalTarget = window.location.hash && document.getElementById(window.location.hash.slice(1))
if(arrivalTarget && !['privacy', 'terms'].includes(arrivalTarget.id)){
    // Line up straight away, and once more after load only if the visitor
    // hasn't started scrolling. Never pull the page out from under them.
    let userScrolled = false
    const markScrolled = () => { userScrolled = true }
    ;['wheel', 'touchstart', 'keydown'].forEach(ev =>
        window.addEventListener(ev, markScrolled, { passive: true, once: true }))
    requestAnimationFrame(() => scrollToSection(arrivalTarget, 'instant'))
    window.addEventListener('load', () => {
        if(!userScrolled) scrollToSection(arrivalTarget, 'instant')
    })
}

/*=============== SCROLL EFFECTS (one throttled handler) ===============*/
const header = document.getElementById('header'),
      scrollUpBtn = document.getElementById('scroll-up'),
      sections = Array.from(document.querySelectorAll('section[id]'))
          .map(section => ({
              section,
              links: document.querySelectorAll(
                  '.nav__menu a[href*="#' + section.id + '"], .mobile-bottom-nav a[href*="#' + section.id + '"]')
          }))
          .filter(item => item.links.length)

let ticking = false

function onScroll(){
    const y = window.pageYOffset

    if(header) header.classList.toggle('scroll-header', y >= 50)
    if(scrollUpBtn) scrollUpBtn.classList.toggle('show-scroll', y >= 460)

    sections.forEach(({ section, links }) => {
        const top = section.offsetTop - 80
        const active = y > top && y <= top + section.offsetHeight
        links.forEach(link => link.classList.toggle('active-link', active))
    })

    ticking = false
}

onScroll()
window.addEventListener('scroll', () => {
    if(!ticking){
        ticking = true
        requestAnimationFrame(onScroll)
    }
}, { passive: true })

/*=============== SCROLL UP BUTTON ===============*/
/* Smooth scroll to the top on a real tap. A touch that lands on the button
   mid-flick (the page was still scrolling a moment ago) is ignored, so the
   page never jumps to the top by accident while you scroll past it. */
(function(){
    const btn = document.getElementById('scroll-up')
    if(!btn) return
    let lastScroll = 0
    window.addEventListener('scroll', () => { lastScroll = performance.now() }, { passive: true })
    btn.addEventListener('click', e => {
        e.preventDefault()
        if(performance.now() - lastScroll < 180) return
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })
})()

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '24px',
    duration: 700,
    delay: 0,
    easing: 'cubic-bezier(.22,.61,.36,1)',
    viewFactor: 0.15,
    cleanup: true
})

sr.reveal(`.home-swiper`)
sr.reveal(`.category__data, .footer__content`,{interval: 60})
sr.reveal(`.about__media`,{origin: 'left'})
sr.reveal(`.about__body`,{origin: 'right'})