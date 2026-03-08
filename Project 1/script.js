let searchbox = document.getElementById("search-box");
let cards = document.querySelectorAll(".card");

searchbox.addEventListener("input", function(){
    let searchtext = searchbox.value.toLowerCase();
    cards.forEach(function(card){
        card.querySelector("h2")
        let title = card.querySelector("h2").textContent.toLowerCase();
        if (title.includes(searchtext)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }
    });
});