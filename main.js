const lst_games = ["smash"]
const body = document.querySelector("body")
const gameSect = document.querySelector("#games")

function create(type, txt, parent){
    const ele = document.createElement(type)
    ele.innerText = txt
    parent.appendChild(ele)
    return ele
}

for(let g of lst_games){
    var game = create("article",g,gameSect)
    game.classList.add(g)
    game.addEventListener("click", _=> {document.location.href="./jeux/"+g+".html"})
    var img = create("img","",gameSect)
    img.src = "https://www.smashbros.com/assets_v2/img/sns/en.png?180613"
    
}
