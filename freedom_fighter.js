let picture = document.getElementsByClassName("mandela");
let favorites = document.getElementById("favorites");

picture.addEventListener("click",function(){
    favorites.appendChild(picture);
    picture.style.borderColour = "green"
})