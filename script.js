// دکمه شروع بازدید

document.getElementById("scrollBtn").onclick=function(){

window.scrollTo({

top:700,

behavior:"smooth"

});

};




// Counter

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

const update=()=>{

const target=+counter.getAttribute("data-target");

const count=+counter.innerText;

const speed=50;

const inc=target/speed;

if(count<target){

counter.innerText=Math.ceil(count+inc);

setTimeout(update,30);

}else{

counter.innerText=target;

}

};

update();

});

/*====================

Loading

====================*/

window.addEventListener("load",function(){

setTimeout(function(){

document.getElementById("loader").style.opacity="0";

document.getElementById("loader").style.visibility="hidden";

},1200);

});



/*====================

Dark Mode

====================*/

const themeBtn=document.getElementById("themeBtn");

themeBtn.onclick=function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerHTML="☀";

}else{

themeBtn.innerHTML="🌙";

}

};



/*====================

Back To Top

====================*/

const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

};

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};



/*====================

Scroll Animation

====================*/

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll("section").forEach(section=>{

section.style.opacity="0";

section.style.transform="translateY(80px)";

section.style.transition=".8s";

observer.observe(section);

});