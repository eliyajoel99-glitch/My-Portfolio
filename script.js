const themeToggle= document.querySelector("#themeToggle");
themeToggle.addEventListener("click",function(){
    const darkModeIsOn= document.body.classList.toggle("dark-theme");
    if(darkModeIsOn){
        themeToggle.textContent="Switch to light mode";
    }else{
        themeToggle.textContent="Switch to dark mode";  
    }
});