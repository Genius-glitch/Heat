const btnE1=document.querySelector("btn");

btnE1.addEventListener("mouseover",(event)=>{
   const x = (event.pageX - btnE1.offSetLeft);
   const y = (event.pageY - btnE1.offSetTop);

   btnE1.computedStyleMap.setProperty("--xPos", x + "px")
   btnE1.computedStyleMap.setProperty("--yPos", y + "px")
});