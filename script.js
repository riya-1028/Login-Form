// ===============================
// SHOW / HIDE PASSWORD
// ===============================

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {

    if(password.type === "password"){

        password.type = "text";

        togglePassword.classList.remove("ri-eye-line");
        togglePassword.classList.add("ri-eye-off-line");

    }else{

        password.type = "password";

        togglePassword.classList.remove("ri-eye-off-line");
        togglePassword.classList.add("ri-eye-line");

    }

});


// ===============================
// MOUSE GLOW
// ===============================

const glow = document.getElementById("cursorGlow");

document.addEventListener("mousemove",(e)=>{

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});


// ===============================
// DARK / LIGHT MODE
// ===============================

const theme = document.getElementById("theme");

let dark = true;



    if(dark){

        document.body.style.background =
        "linear-gradient(135deg,#eef2ff,#d9f3ff,#ffffff)";

        document.body.style.color="#222";

        theme.innerHTML='<i class="ri-sun-line"></i>';

        dark=false;

    }else{

        document.body.style.background=
        "linear-gradient(135deg,#14002b,#22115f,#332b91,#5824b5)";

        theme.innerHTML='<i class="ri-moon-line"></i>';

        dark=true;

    }



// ===============================
// LOGIN BUTTON EFFECT
// ===============================

const btn=document.querySelector(".loginBtn");

btn.addEventListener("mouseenter",()=>{

    btn.style.transform="translateY(-6px) scale(1.02)";

});

btn.addEventListener("mouseleave",()=>{

    btn.style.transform="translateY(0px)";

});


// ===============================
// FLOATING PARTICLES
// ===============================

for(let i=0;i<25;i++){

    const particle=document.createElement("span");

    particle.classList.add("particle");

    particle.style.left=Math.random()*100+"vw";

    particle.style.animationDuration=
    (5+Math.random()*8)+"s";

    particle.style.animationDelay=
    Math.random()*5+"s";

    particle.style.opacity=Math.random();

    document.body.appendChild(particle);

}


// ===============================
// ENTRY ANIMATION
// ===============================

window.onload=()=>{

    const container=document.querySelector(".container");

    container.animate(

        [

            {
                opacity:0,
                transform:"translateY(80px) scale(.9)"
            },

            {
                opacity:1,
                transform:"translateY(0) scale(1)"
            }

        ],

        {

            duration:900,
            easing:"ease-out"

        }

    );

};