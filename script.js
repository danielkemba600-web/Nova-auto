let menu = document.querySelector('#le-menus');
let navigation = document.querySelector('.navigation');

menu.onclick = () =>{
    menu.classList.toggle('fa-times');
    navigation.classList.toggle('active');
} 

document.querySelector('#connexion-boutton').onclick = () =>{
    document.querySelector('.dormulaire-conteneur').classList.toggle('active');
}

document.querySelector('#fermeture-dormulaire').onclick = () =>{
    document.querySelector('.dormulaire-conteneur').classList.remove('active');
}


window.onscroll = () =>{ 

    if (window.scrollY > 0) {
        document.querySelector('.header').classList.add('active');
    } else {
        document.querySelector('.header').classList.remove('active');
    }

    menu.classList.remove('fa-times');
    navigation.classList.remove('active');
}


window.onload = () =>{

    if (window.scrollY > 0) {
        document.querySelector('.header').classList.add('active');
    } else {
        document.querySelector('.header').classList.remove('active');
    }

}

document.querySelectorAll('.acceuil').forEach(section => {
    section.onmousemove = (e) => {
        document.querySelectorAll('.acceuil-parallax').forEach(elm => {
            let speed = elm.getAttribute('data-speed');

            let x = (window.innerWidth - e.pageX * speed) / 90;
            let y = (window.innerHeight - e.pageY * speed) / 90;

            elm.style.transform = `translateX(${y}px) translateY(${x}px)`;
        });
    };

    section.onmouseleave = () => {
        document.querySelectorAll('.acceuil-parallax').forEach(elm => {
            elm.style.transform = `translateX(0px) translateY(0px)`;
        });
    };
});

var swiper = new Swiper (".vehicules-slider", {
    slidesPerView: 1, 
    spaceBetween: 20,
    loop: true,
    grabCursor: true,
    centeredSlides: true,
    autoplay: {
       delay: 2500,
       disableOnInteraction: false,
    }, 
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2, 
        },
        991: {
            slidesPerView: 3, 
        },
    },
})


var swiper = new Swiper (".featured-slider", {
    slidesPerView: 1, 
    spaceBetween: 20,
    loop: true,
    grabCursor: true,
    centeredSlides: true,
    autoplay: {
       delay: 2500,
       disableOnInteraction: false,
    }, 
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        0: {
            slidesPerView: 1, 
        },
        768: {
            slidesPerView: 2, 
        },
        991: {
            slidesPerView: 3,
        },
    },
})




var swiper = new Swiper (".review-slider", {
    slidesPerView: 1, 
    spaceBetween: 20,
    loop: true,
    grabCursor: true,
    centeredSlides: true,
    autoplay: {
       delay: 9500,
       disableOnInteraction: false,
    }, 
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        0: {
            slidesPerView: 1, 
        },
        768: {
            slidesPerView: 2, 
        },
        991: {
            slidesPerView: 3, 
        },
    },
})