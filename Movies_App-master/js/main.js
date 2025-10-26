// let landingPage = document.querySelector(".home");

// let imageArray = ["home1.jpg" , "home2.jpg" , "home3.jpg"];

// landingPage.style.backgroundImage = 'url("img/home1.jpg)';

// let randomNumber = Math.floor(Math.random() * imageArray.length );

// let randomOption = true;

// function randomizeImgs(){
//   if( randomOption === true){
//     setInterval(() => {

//       let randomNumber = Math.floor(Math.random() * imageArray.length );

//       landingPage.style.backgroundImage = 'url("img/'+  imageArray[randomNumber] +'")';

//     }, 4000);

//   }
// }
// randomizeImgs();


let header = document.querySelector("header");
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-link");
const logo = document.getElementById("logo");

// Hide / Show => menu
menuIcon.addEventListener("click", () => {
  navbar.classList.toggle("max-md:hidden");
});

// Hide menu after click on any link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.add("max-md:hidden");
  });
});

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    // Background header
    header.classList.add("bg-[var(--bg-color)]", "shadow-md");

    // Change logo color
    logo.classList.add("text-black");
    logo.classList.remove("text-[var(--bg-color)]");

    // Change the color of menu icon
    menuIcon.querySelector("i").classList.add("text-black");
    menuIcon.querySelector("i").classList.remove("text-[var(--bg-color)]");

    // Change the color of links
    navLinks.forEach((link) => {
      link.classList.add("text-black");
      link.classList.remove("text-[var(--main-color)]");
    });
  } else {
    // Remove background header
    header.classList.remove("bg-[var(--bg-color)]", "shadow-md");

    // Return the logo color to white
    logo.classList.remove("text-black");
    logo.classList.add("text-[var(--bg-color)]");

    // Return the menu icon color to white
    menuIcon.querySelector("i").classList.remove("text-black");
    menuIcon.querySelector("i").classList.add("text-[var(--bg-color)]");

    // Return the links to red
    navLinks.forEach((link) => {
      link.classList.remove("text-black");
      link.classList.add("text-[var(--main-color)]");
    });
  }
});
