// Typing Effect

const typing = document.getElementById("typing");

const texts = [
  "AI Engineer",
  "Python Developer",
  "Machine Learning Enthusiast",
  "Deep Learning Explorer"
];

let index = 0;
let charIndex = 0;

function typeEffect() {

  if(charIndex < texts[index].length){

    typing.textContent += texts[index].charAt(charIndex);
    charIndex++;

    setTimeout(typeEffect,100);

  }

  else{

    setTimeout(eraseEffect,1500);

  }

}

function eraseEffect(){

  if(charIndex > 0){

    typing.textContent =
    texts[index].substring(0,charIndex-1);

    charIndex--;

    setTimeout(eraseEffect,50);

  }

  else{

    index++;

    if(index >= texts.length){
      index = 0;
    }

    setTimeout(typeEffect,500);

  }

}

typeEffect();


// Reveal Animation

window.addEventListener("scroll", reveal);

function reveal(){

  const reveals =
  document.querySelectorAll(".reveal");

  for(let i=0;i<reveals.length;i++){

    const windowHeight = window.innerHeight;

    const revealTop =
    reveals[i].getBoundingClientRect().top;

    const revealPoint = 100;

    if(revealTop < windowHeight - revealPoint){

      reveals[i].classList.add("active");

    }

  }

}

reveal();