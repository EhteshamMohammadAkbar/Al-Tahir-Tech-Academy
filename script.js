let body = document.body;

// Responsive Navigation Start

let menuList = document.getElementById("menuList")
menuList.style.maxHeight = "0px";

function toggleMenu(){
  if (menuList.style.maxHeight == "0px") 
  {
    menuList.style.maxHeight = "300px";
  }

  else{
    menuList.style.maxHeight = "0px"
  }

}

// Responsive Navigation End

// ----------------------

// Dark Mood Start

let toggleBtn = document.getElementById('toggle-btn');
let darkMode = localStorage.getItem('dark-mode');

const enableDarkMode = () => {
    toggleBtn.classList.replace('fa-sun', 'fa-moon');
    body.classList.add('dark');
    localStorage.setItem('dark-mode', 'enabled');
}

const disableDarkMode = () => {
    toggleBtn.classList.replace('fa-moon', 'fa-sun');
    body.classList.remove('dark');
    localStorage.setItem('dark-mode', 'disabled');
}

if (darkMode === 'enabled') {
    enableDarkMode();
}

toggleBtn.onclick = (e) => {
    darkMode = localStorage.getItem('dark-mode');
    if (darkMode === 'disabled') {
        enableDarkMode();
    } else {
        disableDarkMode();
    }
}

window.onscroll = () =>{
   profile.classList.remove('active');
   searchFrom.classList.remove('active');

   if(window.innerWidth < 1200){
      sideBar.classList.remove('active');
      body.classList.remove('active');
   }
}  

// Dark Mood End

// ----------------------------


// Preloader js
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");

  // minimum visible time
  setTimeout(() => {
    preloader.classList.add("hide");

    // animation complete hone ke baad remove
    setTimeout(() => {
      preloader.style.display = "none";
    }, 800);

  }, 3000); // 👈 2 seconds baad hide start hoga
});
// Preloader js




