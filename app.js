// GSAP plugins are already loaded via CDN in the HTML file
const gsap = window.gsap; // Declare gsap variable
const ScrollTrigger = window.ScrollTrigger; // Declare ScrollTrigger variable
gsap.registerPlugin(ScrollTrigger);
//theme management
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

//check for saved theme preference or default to "dark"
const currentTheme = localStorage.getItem("theme") || "dark";
body.setAttribute("data-theme", currentTheme);

themeToggle.addEventListener("click", () => {
  const currentTheme = body.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  body.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  //Animate theme toggle
  gsap.to(themeToggle, {
    scale: 0.9,
    duration: 0.2,
    yoyo: true,
    repeat: 1,
    ease: "power2.inOut",
  });
});
// gmail setup for contact page

  (function () {
    emailjs.init("JVDrNT9wJvmRfw56L"); // 👈 replace with your Public Key
  })();

  document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs
      .sendForm("service_ywk0hvf", "template_7dvrye9", this)
      .then(() => {
        alert("Message sent successfully!");
        this.reset();
      })
      .catch((err) => {
        alert("Failed to send. Error: " + JSON.stringify(err));
      });
  });

//mobile menue management
const menueToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menueToggle.addEventListener("click", () => {
  menueToggle.classList.toggle("active");
  mobileMenu.classList.toggle("active");

  //prevent body scroll when menu is open
  if (mobileMenu.classList.contains("active")) {
    body.style.overflow = "hidden";
  } else {
    body.style.overflow = "";
  }
});
 

 
// Loading Animation
function initLoader() {
  const loader = document.querySelector(".loader");
  const loaderText = document.querySelector(".loader-text");
  const loaderProgress = document.querySelector(".loader-progress");

  //animation loader text
  gsap.to(loaderText, {
    opacity: 1,
    duration: 0.7,
    ease: "power2.out",
  });

  //animation progressbar
  gsap.to(loaderProgress, {
    width: "100%",
    duration: 2,
    ease: "power2.inOut",
    onComplete: () => {
      gsap.to(loader, {
        opacity: 0,
        duration: 0.7,
        onComplete: () => {
          loader.style.display = "none";
          initAnimations();
          animateSectionsOnScroll();
        },
      });
    },
  });
}
//initialize loader on page loader
window.addEventListener("load", () => {
  initLoader();

  // ✅ Fix mobile menu not closing on link click
  const mobileLinks = document.querySelectorAll(".mobile-menu a");
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
      menueToggle.classList.remove("active");
      body.style.overflow = "";
    });
  });
})

//custom cursor (only on desktop)
if(window.innerWidth>768){
    const cursor = document.querySelector(".cursor")
    const cursorFollower = document.querySelector(".cursor-follower")

    document.addEventListener("mousemove",(e)=>{
        gsap.to(cursor,{
            x: e.clientX -10,
            y: e.clientY -10,
            duration:0.1
        })
         gsap.to(cursorFollower,{
            x: e.clientX - 20,
            y: e.clientY - 20,
            duration:0.2 
        })
    })
}

//initialize all animations
function initAnimations(){
    //navigation animation
    gsap.to("nav",{
        y:0,
        duration:1,
        ease:"power3.out",

    })
    //hero animation
    const heroTl = gsap.timeline()
    heroTl.to(".hero-title",{
        opacity:1,
        filter:"blur(0px)",
        y:0,
        duration:1.2,
        ease:"power3.out"

    })
    .to(".hero-subtitle",{
        opacity:1,
        filter:"blur(0px)",
        y:0,
        duration:0.8,
        ease:"power3.out"

    },'-=0.5')
    .to(".hero-description",{
        opacity:1,
        filter:"blur(0px)",
        y:0,
        duration:0.8,
        ease:"power3.out"

    },'-=0.2')
    .to(".cta-button",{
        opacity:1,
        filter:"blur(0px)",
        y:0,
        duration:0.8,
        ease:"power3.out"

    },'-=0.2')
}

function animateSectionsOnScroll() {   //code for section animationo
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 60%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 2,
      ease: "power2.out",
    });
  });
}

//about text effects
let allH1= document.querySelectorAll(".about-text h1")

allH1.forEach(function(elem){
   
  var clutter = ""
  let h1text = elem.textContent
  let splittedText = h1text.split("") 
   splittedText.forEach(function(e){
     clutter += `<span>${e}</span>`
   })
   elem.innerHTML=clutter
    
})
 

 

gsap.to(".about-text h1 span",{
  color:"#00aeac",
  stagger:0.1,
  scrollTrigger:{
    trigger:".about-text h1",
    scroller:"body",
     
    start:"top 90%",
    end:"top 10%",
    scrub:1
  }
})