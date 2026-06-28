
let examDate = new Date("2026-08-10 08:00:00").getTime();

setInterval(()=>{
let now=new Date().getTime();
let d=examDate-now;

if(d<=0){
document.getElementById("message").innerHTML=
"🎉 අද ඔබගේ විභාග දිනයයි! ඔබට ජය වේවා ❤️";
document.querySelector(".timer").style.display="none";
return;
}

document.getElementById("days").innerHTML=Math.floor(d/(1000*60*60*24));
document.getElementById("hours").innerHTML=Math.floor((d%(1000*60*60*24))/(1000*60*60));
document.getElementById("minutes").innerHTML=Math.floor((d%(1000*60*60))/(1000*60));
document.getElementById("seconds").innerHTML=Math.floor((d%(1000*60))/1000);

},1000);
