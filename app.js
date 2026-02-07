const li = (document.querySelector("ul li:first-child"))

const newli = document.createElement("li")
newli.innerHTML = 'bonjours les gens'
document.querySelector("ul").appendChild(newli)