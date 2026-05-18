const babeczki = document.querySelector(".babeczki");
const kawy = document.querySelector(".kawy");

function zmiana(x){ 
    if(x==1){
        babeczki.style.display = "block";
        kawy.style.display = "none";
    }
    if(x==2){
        babeczki.style.display = "none";
        kawy.style.display = "block";
    }}
     const burger = document.querySelector('.burger');
    const navKontent = document.querySelector('.nav_kontent');

    burger.addEventListener('click', () => {
        navKontent.classList.toggle('active');
    });
