// Динамізація: годинник, дата, слайд-шоу, форма
var days=["Неділя","Понеділок","Вівторок","Середа","Четвер","П'ятниця","Субота"];
var months=["січня","лютого","березня","квітня","травня","червня","липня","серпня","вересня","жовтня","листопада","грудня"];
function tick(){
  var n=new Date(),c=document.getElementById("clock"),d=document.getElementById("date");
  if(c){c.textContent=n.toLocaleTimeString("uk-UA");}
  if(d){d.textContent=days[n.getDay()]+", "+n.getDate()+" "+months[n.getMonth()]+" "+n.getFullYear();}
}
if(document.getElementById("clock")){tick();setInterval(tick,1000);}
var slide=document.getElementById("slide"),frame=1;
if(slide){setInterval(function(){frame=frame%4+1;slide.src="images/g"+frame+".jpg";},2500);}
var form=document.getElementById("fb");
if(form){form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=form.elements["name"].value.trim(),r=document.getElementById("result");
  if(!name){r.style.color="#b3261e";r.textContent="Введіть ім'я, щоб ми знали, як до вас звертатися.";return;}
  r.style.color="#1b6e3a";r.textContent="Дякую, "+name+"! Відгук прийнято.";form.reset();
});}
