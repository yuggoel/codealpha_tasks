const filters = document.querySelectorAll(".filter")
const cards = document.querySelectorAll(".card")
filters.forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelector(".active").classList.remove("active")
    btn.classList.add("active")
    const filter = btn.dataset.filter
    cards.forEach(card=>{
      if(filter==="all" || card.classList.contains(filter)){
        card.style.display = "" // Use default grid item display
      } else {
        card.style.display = "none"
      }
    })
  })
})