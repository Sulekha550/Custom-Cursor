var main =document.querySelector("#main")
var cursor=document.querySelector(".cursor")
// cursor.style.backgroundColor="green"
// console.log(cursor);

main.addEventListener("mousemove",function(dets){
    cursor.style.left=dets.x+"px"
    cursor.style.top=dets.y+"px"


})