function handleMapClick() {
    alert("Clickable area clicked!");
}

let mybutton = document.getElementById("myBtn");
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

function topFunction() {
    
    var currentScroll = document.documentElement.scrollTop || document.body.scrollTop;
  
    var scrollStep = -window.scrollY / (1000 / 30); 
  
    var scrollInterval = setInterval(function(){
      if (window.scrollY === 0) {
        clearInterval(scrollInterval);
      } else {
        window.scrollBy(0, scrollStep);
      }
    },15);
}

let boxes = document.querySelectorAll(".myBox");
let timelineTeam = document.querySelectorAll("#timelineTeam");
let trophyCount = document.querySelectorAll("#trophyCount");
let timelineText = document.querySelectorAll("#timelineText");

for(let i = 0; i < boxes.length; i++){
  boxes[i].addEventListener("click", function(){
    this.classList.toggle("expandedSize");
    timelineTeam[i].classList.toggle("visible");
    trophyCount[i].classList.toggle("visible");
    timelineText[i].classList.toggle("visible");
  });
}
