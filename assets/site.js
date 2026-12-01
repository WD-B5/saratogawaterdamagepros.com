(function(){var t=document.getElementById("mob-toggle"),d=document.getElementById("mob-drawer"),c=document.getElementById("drawer-close");if(!t||!d)return;
function open(){d.hidden=false;t.setAttribute("aria-expanded","true");document.documentElement.style.overflow="hidden";}
function close(){d.hidden=true;t.setAttribute("aria-expanded","false");document.documentElement.style.overflow="";}
t.addEventListener("click",open);c.addEventListener("click",close);
d.addEventListener("click",function(e){if(e.target.tagName==="A")close();});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!d.hidden)close();});})();