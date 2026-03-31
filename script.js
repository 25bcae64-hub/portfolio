// --- Scroll Animations (Intersection Observer) ---
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});


// --- REAL Form Submission Handling (Backend Connected) ---
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener("submit", async function(e) {
        e.preventDefault();

        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        // Loading State
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;

        try {
            const res = await fetch("https://portfolio-0ioa.onrender.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, message })
            });

            const data = await res.json();

            // Success State
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Sent';
            btn.style.backgroundColor = '#00f0ff';
            btn.style.color = '#0a0f1c';

            formStatus.innerHTML = '<span style="color: #00f0ff;">Message sent successfully 🚀</span>';

            contactForm.reset();

        } catch (err) {
            // Error State
            btn.innerHTML = 'Error ❌';
            formStatus.innerHTML = '<span style="color: red;">Failed to send message</span>';
        }

        // Reset Button after 3 sec
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            btn.style = '';
            formStatus.innerHTML = '';
        }, 3000);
    });
}