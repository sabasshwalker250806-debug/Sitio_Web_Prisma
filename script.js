
/* =========================================================
   I.E.P. PRISMA - PUEBLO NUEVO
   FUNCIONES JAVASCRIPT
========================================================= */

// ==================== MENÚ MÓVIL ====================

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        navbar.classList.toggle("active");

        const menuAbierto = navbar.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", menuAbierto);

        menuToggle.setAttribute(
            "aria-label",
            menuAbierto ? "Cerrar menú" : "Abrir menú"
        );

        menuToggle.textContent = menuAbierto ? "✕" : "☰";
    });

    // Cerrar menú al seleccionar una sección

    navbar.querySelectorAll("a").forEach(enlace => {

        enlace.addEventListener("click", () => {

            navbar.classList.remove("active");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");

        });

    });

    // Cerrar menú si se cambia a pantalla grande

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            navbar.classList.remove("active");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");

        }

    });

}

// ==================== AÑO AUTOMÁTICO ====================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ==================== FORMULARIO ====================

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        // Validar los campos obligatorios

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();
            return;

        }

        // Obtener los datos del formulario

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const nivel = document.getElementById("nivel").value;

        // Mostrar mensaje de demostración

        formMessage.textContent =
            `¡Gracias, ${nombre}! Tu consulta sobre ${nivel} ha sido registrada en esta demostración.`;

        formMessage.style.color = "#16803d";
        formMessage.style.fontWeight = "bold";

        // Reiniciar formulario

        contactForm.reset();

    });

}

// ==================== BOTÓN VOLVER AL INICIO ====================

const enlacesInicio = document.querySelectorAll('a[href="#inicio"]');

enlacesInicio.forEach(enlace => {

    enlace.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
