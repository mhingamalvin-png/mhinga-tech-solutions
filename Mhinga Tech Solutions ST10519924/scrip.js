//===========================================
//  Mhinga Tech Solutions - scrip.js
///===========================================

//---- 1. NAVBAR: Hide on scroll down, show on scroll up ----
let lastScrollY = window.scrollY;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > lastScrollY && window.scrollY > 100) {
        navbar.computedStyleMap.transform = 'translateX(-50%) translateY(-150%)';
        navbar.style.transition = 'transform 0.4s ease';
    } else {
        navbar.style.transform = 'translateX(-50%) translateY(0)';
        navbar.style.transition = 'transform 0.4s ease';
    }
    lastScrollY = window.scrollY;
});

//----2. ACTIVE NAV LINK: Highlight current page in navbar ----
const navLinks = document.querySelectorAll('.navbar a');
const currentpage = window.location.pathname.split('/').pop();
navLinks.forEach(link => {
    if (link.getAttribute('href') === currentpage) {
     link.style.colour = '#ffda79';
     link.style.fontWeight = 'bold';
     link.style.borderBottom = '2px solid #ffda79';
    }
});

//----3. LOGIN FORM: Basic validation with feedback message----
const loginForm = document.querySelector('.login-container form');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = loginForm.querySelector('input[type="text"]').value.trim();
        const password = loginForm.querySelector('input[type="password"]').value.trim();

        //Remove any existing message
        const existing = loginForm.querySelector('.login-msg');
        if (existing) existing.remove();

        const msg = document.createElement('p');
        msg.className ='login-msg';
        msg.style.marginTop = '10px';
        msg.style.fontWeight = 'bold';

        if (username || password ) {
            msg.textContent = 'Please fill in both fields.';
            msg.style.color = 'red';
        } else if (password.length < 6) {
            msg.textContent = 'Password must be at least 6 characters.';
            msg.style.color = 'orange';
        } else {
            msg.textContent = 'Logging in...';
            msg.style.color = 'green';
        }

        loginForm.appendChild(msg);
    });
}

//----4. PRODUCTS: Add to cart" button feedback ----
const cartButtons = document.querySelectorAll('.card button');

cartButtons.forEach(button => {
    if (btn.textContent.trim() === 'Add to Cart') {
        btn.addEventListener('click', () => {
            btn.textContent = 'Added!';
            btn.style.backgroundColor = '#4ecdc4';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = 'Add to Cart';
                btn.style.backgroundColor = '';
                btn.disabled = false;
            }, 2000);
        });
    }
});

//----5. CONTACT BUTTONS (About page): Smooth scroll or email prompt ----
const contactButtons = document.querySelectorAll('.card .button');

contactButtons.forEach(button => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.card, .container');
        const emailEl = card ? card.querySelector('.p') : null;
        const email = emailEl ? emailEl.textContent.trim() : null;

        if (email && email.includes('@')) {
            window.location.href = `mailto:${email}`;
        }
    });
});

// ----6. SCROLL REVEAL: Fade in cards as you scroll ----
const revealElements = document.querySelectorAll('.card, .about-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            revealObserver.unobserve(entry.target); 
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(element => {
    element.style.opacity = 0;
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    revealObserver.observe(el);
});

//----7. ACCORDION  (for about.html or enquiries.html) ----
const accordions = document.querySelectorAll('.accordion-item');

accordions.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');

    if (header && content) {
        content.style.maxHeight = '0';
        content.style.overflow = 'hidden';
        content.style.transition = 'max-height 0.4s ease';

        header.style.cursor = 'pointer';
        header.style.padding = '15px';
        header.style.background = 'rgba(255, 255, 255, 0.15)';
        header.style.color = '#fffda79';
        header.style.fontWeight = 'bold';
        header.style.borderRadius = '8px';
        header.style.marginBottom = '5px';
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.ItemsAlign = 'center';

        //Add arrow indicator
        const arrow = document.createElement('span');
        arrow.textContent = '▼';
        header.appendChild(arrow);

        header.addEventListener('click', () => {
            const isOpen = content.style.maxHeight !== '0px' && content.style.maxHeight !== '0';

            //Close all others
            accordions.forEach(other => {
                const otherContent = other.querySelector('.accordion-content');
                const otherArrow = other.querySelector('.accordion-header span');
                if (otherContent) otherContent.style.maxHeight = '0';
                if (otherArrow) otherArrow.style.transform = 'rotate(0deg)';
            });

            //Open clicked one
            if (!isOpen) {
                content.style.maxHeight = content.scrollHeight + 'px';
                arrow.style.transform = 'rotate(180deg)';
            }
        });
    }           
});

//----8. DYNAMIC CONTENT LOADING ----
const dynamicGRid = document.getElementById('dynamicProducts');

const services = [
    { name: 'Software Installation', price: 'R199.99', img: '_images/makhense.jpg' , desc: 'Professional software setup and configuration.' },
    { name: 'Consulting Services', price: 'R399.99', img: '_images/langu.jpg' , desc: 'Expert IT consulting for your business needs.' },
    { name: 'Computer Repair', price: 'R299.99', img: '_images/mhinga.jpg' , desc: 'Fast and reliable computer repair services.' },
    { name: 'Network Setup', price: 'R199.99', img: '_images/army.jpg' , desc: 'Complete network installation and configuration.' },
    { name: 'Data Backup', price: 'R199.99', img: '_images/nomsa.jpg' , desc: 'Secure data with our backup solutions.' },
    { name: 'Virus Removal', price: 'R799.99', img: '_images/mohau.jpg' , desc: 'Complete virus removal and system cleanup.' },
    { name: 'IT Hardware' , price: 'R999.99', img: '_images/malvin.jpg' , desc: 'Quality IT hardware supply and installation.' }
];

if (dynamicGRid) {
    //Show loading spinner first
    dynamicGrid.innerHTML = '<p style="color:white; text-align:center; font-size:18px;">Loading services...</p>';

    //Stimulate loading delay then render cards
    setTimeout(() => {
        dynamicGrid.innerHTML = '';

        services.forEach((service, index) => {
            const card = document.createElement('div');
            card.className = 'card';
            card.style.opacity = 0;
            card.style.transform = 'translateY(30px)';
            card.style.transition = `opacity 0.4s ease ${index * 0.1}s, transform 0.4s ease ${index * 0.1}s`;
             
            card.innerHTML = `
                <img src="${service.img}" alt="${service.name}">
                <h1 style="color:aliceblue;">${service.name}</h1>
                <p class="price">${service.price}</p>
                <p style="color:white;padding:0 10px;">${service.desc}</p>
                <p><button>Add to Cart</button></p>
            `;

            dynamicGrid.appendChild(card);

            //Trigger animation
            setTimeout(() => {
                card.style.opacity = 1;
                card.style.transform = 'translateY(0)';
            }, 100 + index * 100);
        });

        //Re-attach "Add to Cart" button listeners for dynamically loaded cards
        const newCartButtons = dynamicGrid.querySelectorAll('.card button');
        newCartButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                btn.textContent = 'Added!';
                btn.style.backgroundColor = '#4ecdc4';
                btn.disabled = true;
                setTimeout(() => {
                    btn.textContent = 'Add to Cart';
                    btn.style.backgroundColor = '';
                    btn.disabled = false;
                }, 2000);
            });
        });
    }, 1200);
}
