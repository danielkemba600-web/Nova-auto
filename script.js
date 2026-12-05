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

document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('.service-details');
    if (!button) return;

    event.preventDefault();
    event.stopPropagation();

    let details = button.parentElement.querySelector('.service-extra');

    if (!details) {
        details = document.createElement('p');
        details.className = 'service-extra';
        details.textContent = button.dataset.detail;
        button.before(details);
    } else {
        details.hidden = !details.hidden;
    }

    button.textContent = details.hidden ? 'Voir plus' : 'Voir moins';
}, true);

const contactForm = document.querySelector('#contact-whatsapp');

if (contactForm) {
    contactForm.onsubmit = (event) => {
        event.preventDefault();

        const [name, email, phone, message] = contactForm.querySelectorAll('input:not([type="submit"]), textarea');
        const text = `Bonjour Nova Auto, je m'appelle ${name.value}. Mon email : ${email.value}. Mon téléphone : ${phone.value}. Message : ${message.value}`;
        const whatsappUrl = `https://wa.me/243980019343?text=${encodeURIComponent(text)}`;

        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    };
}

document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const discoverButton = event.target.closest('.vehicules-slider .swiper-slide a.boutton, .featured-slider .swiper-slide a.boutton');
    if (!discoverButton) return;

    event.preventDefault();
    event.stopPropagation();

    const card = discoverButton.closest('.swiper-slide');
    const title = card.querySelector('h3')?.textContent.trim() || 'V\u00e9hicule';
    const image = card.querySelector('img');
    const price = card.querySelector('.price')?.textContent.trim() || '';
    const details = card.querySelector('.contenus p');
    const specs = details ? details.cloneNode(true) : null;
    specs?.querySelectorAll('span').forEach(span => span.remove());

    let modal = document.querySelector('.vehicule-modal');

    if (!modal) {
        modal = document.createElement('div');
        modal.className = 'vehicule-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'vehicule-modal-title');
        modal.innerHTML = `
            <div class="vehicule-modal-contenu">
                <button class="vehicule-modal-fermer" type="button" aria-label="Fermer">&times;</button>
                <img class="vehicule-modal-image" src="" alt="">
                <div class="vehicule-modal-infos">
                    <h2 id="vehicule-modal-title"></h2>
                    <p class="vehicule-modal-prix"></p>
                    <div class="vehicule-modal-details"></div>
                    <a class="boutton vehicule-modal-contact" href="" target="_blank" rel="noopener noreferrer">Demander via WhatsApp</a>
                </div>
            </div>`;
        document.body.append(modal);

        const closeModal = () => modal.classList.remove('active');
        modal.querySelector('.vehicule-modal-fermer').addEventListener('click', closeModal);
        modal.addEventListener('click', event => {
            if (event.target === modal) closeModal();
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') closeModal();
        });
    }

    const modalImage = modal.querySelector('.vehicule-modal-image');
    modalImage.src = image?.currentSrc || image?.src || '';
    modalImage.alt = title;
    modal.querySelector('#vehicule-modal-title').textContent = title;
    modal.querySelector('.vehicule-modal-prix').textContent = price;

    const modalDetails = modal.querySelector('.vehicule-modal-details');
    modalDetails.replaceChildren();
    if (specs && specs.textContent.trim()) {
        modalDetails.append(specs);
    } else {
        const message = document.createElement('p');
        message.textContent = 'Contactez notre \u00e9quipe pour obtenir les caract\u00e9ristiques d\u00e9taill\u00e9es de ce v\u00e9hicule.';
        modalDetails.append(message);
    }

    modal.querySelector('.vehicule-modal-contact').href = discoverButton.href;
    modal.classList.add('active');
}, true);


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
       delay: 4500,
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
       delay: 4500,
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
