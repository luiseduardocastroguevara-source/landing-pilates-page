const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {

  reveals.forEach((element) => {

    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add("active");
    }

  });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

  header.classList.toggle(
    "scrolled",
    window.scrollY > 50
  );

});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    target.scrollIntoView({
      behavior: "smooth"
    });

    navbar.classList.remove("active");

  });

});

window.addEventListener("scroll", () => {

  const scrollY = window.scrollY;

  document.querySelector(".shape1").style.transform =
    `translateY(${scrollY * 0.2}px)`;

  document.querySelector(".shape2").style.transform =
    `translateY(-${scrollY * 0.15}px)`;

  document.querySelector(".shape3").style.transform =
    `translateY(${scrollY * 0.1}px)`;

});

const galleryImages = document.querySelectorAll(".gallery-item");

window.addEventListener("scroll", () => {

  galleryImages.forEach((img) => {

    const rect = img.getBoundingClientRect();

    const visible = 1 - Math.abs(rect.top / window.innerHeight);

    img.style.opacity = visible;

  });

});

const wspNombre = document.getElementById("wsp-nombre");
const wspPlan = document.getElementById("wsp-plan");
const wspBtn = document.getElementById("wsp-btn");

function actualizarWsp(){
  const nombre = wspNombre.value.trim() || "[Tu nombre]";
  const plan = wspPlan.value || "información general";
  const mensaje = `Hola, soy ${nombre} y quiero inscribirme en Pilates Trujillo. Me interesa: ${plan}`;
  const url = `https://wa.me/51963499142?text=${encodeURIComponent(mensaje)}`;
  wspBtn.href = url;
}

if(wspNombre){
  wspNombre.addEventListener("input", actualizarWsp);
}

if(wspPlan){
  wspPlan.addEventListener("change", actualizarWsp);
}

if(wspBtn){
  wspBtn.addEventListener("mouseenter", () => {
    wspBtn.style.transform = "translateY(-5px) scale(1.03)";
  });
  wspBtn.addEventListener("mouseleave", () => {
    wspBtn.style.transform = "";
  });
}
