(function(){
  var t=document.getElementById("mob-toggle"),d=document.getElementById("mob-drawer"),o=document.getElementById("mob-overlay"),c=document.getElementById("drawer-close");
  function openMenu(){d.classList.add("open");o.classList.add("visible");t.setAttribute("aria-expanded","true");t.setAttribute("aria-label","Close navigation menu");document.documentElement.style.overflow="hidden";}
  function closeMenu(){d.classList.remove("open");o.classList.remove("visible");t.setAttribute("aria-expanded","false");t.setAttribute("aria-label","Open navigation menu");document.documentElement.style.overflow="";}
  if(t&&d&&o){
    t.addEventListener("click",function(){if(t.getAttribute("aria-expanded")==="true"){closeMenu();}else{openMenu();}});
    if(c){c.addEventListener("click",closeMenu);}
    o.addEventListener("click",closeMenu);
    var links=d.querySelectorAll("a");
    for(var i=0;i<links.length;i++){links[i].addEventListener("click",closeMenu);}
    document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeMenu();}});
    window.addEventListener("resize",function(){if(window.innerWidth>768){closeMenu();}});
  }
  var qs=document.querySelectorAll(".faq-q");
  function toggle(btn){
    var item=btn.closest(".faq-item"),ans=document.getElementById(btn.getAttribute("aria-controls"));
    var isOpen=item.classList.contains("open");
    if(isOpen){item.classList.remove("open");btn.setAttribute("aria-expanded","false");ans.style.maxHeight="0px";}
    else{item.classList.add("open");btn.setAttribute("aria-expanded","true");ans.style.maxHeight=ans.scrollHeight+"px";}
  }
  for(var j=0;j<qs.length;j++){(function(b){b.addEventListener("click",function(){toggle(b);});})(qs[j]);}
  window.addEventListener("resize",function(){
    var open=document.querySelectorAll(".faq-item.open .faq-a");
    for(var k=0;k<open.length;k++){open[k].style.maxHeight=open[k].scrollHeight+"px";}
  });
})();
