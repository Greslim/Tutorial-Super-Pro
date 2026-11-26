/* =====================================================
   MENÚ RESPONSIVE
===================================================== */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

});


/* =====================================================
   CERRAR MENÚ AL SELECCIONAR UNA OPCIÓN
===================================================== */

const menuLinks = document.querySelectorAll("#navbar a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


/* =====================================================
   MODO OSCURO
===================================================== */

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = darkModeBtn.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

        localStorage.setItem("modo", "oscuro");

    } else {

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

        localStorage.setItem("modo", "claro");

    }

});


/* =====================================================
   GUARDAR EL MODO ELEGIDO
===================================================== */

window.addEventListener("load", () => {

    const modo = localStorage.getItem("modo");

    const icon = darkModeBtn.querySelector("i");

    if (modo === "oscuro") {

        document.body.classList.add("dark");

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

    }

});


/* =====================================================
   BARRA DE PROGRESO
===================================================== */

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const porcentaje =
        (scrollTop / documentHeight) * 100;

    document.getElementById("progressBar").style.width =
        porcentaje + "%";

});


/* =====================================================
   BOTÓN VOLVER ARRIBA
===================================================== */

const topBtn = document.getElementById("topBtn");


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});


topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================================
   ANIMACIÓN DE TARJETAS AL APARECER
===================================================== */

const cards =
    document.querySelectorAll(
        ".topic-card, .info-card, .example-card"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(25px)";

    card.style.transition =
        "opacity 0.6s ease, transform 0.6s ease";

    observer.observe(card);

});


/* =====================================================
   EFECTO EN LOS BOTONES DE TEMAS
===================================================== */

const topicCards =
    document.querySelectorAll(".topic-card");


topicCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        const arrow =
            card.querySelector(".arrow");

        arrow.style.transform =
            "translateX(7px)";

    });


    card.addEventListener("mouseleave", () => {

        const arrow =
            card.querySelector(".arrow");

        arrow.style.transform =
            "translateX(0)";

    });

});


/* =====================================================
   MENSAJE EN CONSOLA
===================================================== */

console.log(
    "Tutorial DevMobile cargado correctamente."
);

console.log(
    "HTML + CSS + JavaScript funcionando."
);