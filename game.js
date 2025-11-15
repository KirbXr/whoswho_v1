const body = document.querySelector("body")
const charaSect = document.querySelector("#characters")
const consigne = document.querySelector("h1")
const resetButton = document.querySelector("#reset")
const guessButton = document.querySelector("#guess")
const soloButton = document.querySelector("#solo")

function create(type, txt, parent){
    const ele = document.createElement(type)
    ele.innerText = txt
    parent.appendChild(ele)
    return ele
}

const url = "https://smashbrosapi.com/api/v1"
const url_chara = url+"/ultimate/characters"
const listChara = ["mario","donkey_kong","link","samus","dark_samus","yoshi","kirby","fox","pikachu","luigi","ness","captain_falcon","jigglypuff","peach","daisy","bowser","ice_climbers","sheik","zelda","dr_mario","pichu","falco","marth","lucina","young_link","ganondorf","mewtwo","roy","chrom","mr_game_and_watch","meta_knight","pit","dark_pit","zero_suit_samus","wario","snake","ike","pokemon_trainer","diddy_kong","lucas","sonic","king_dedede","lucario","rob",'toon_link',"wolf","villager","mega_man","wii_fit_trainer","rosalina_and_luma","little_mac","greninja","palutena","pac_man","robin","shulk","bowser_jr","duck_hunt",'ryu',"ken","cloud","corrin","bayonetta","inkling","ridley","simon","richter","king_k_rool","isabelle","incineroar","piranha_plant","joker","dq_hero","banjo_and_kazooie","terry","byleth","minmin","steve","sephiroth","pyra","kazuya","sora"]
const solo = false

var chosen = false
for(let c of listChara){
    const img = create("img","",charaSect)
    img.src = "https://www.smashbros.com/assets_v2/img/fighter/"+ c + "/main.png"
    img.classList.add('px30')
    img.addEventListener("click", _=>{
        if(!chosen){
        img.classList.toggle("chosen")
        chosen = true
        consigne.innerHTML = "Personnage choisi, bon jeu !"
        }
        else {
            img.classList.toggle("hidden")
        }
    })
}
var imgs = document.querySelectorAll(".px30")
resetButton.addEventListener("click",_=> {
    for(img of imgs){
        img.classList.remove("chosen")
        img.classList.remove("hidden")
    }
    chosen = false
    consigne.innerHTML = "Choisi ton personnage"
})
guessButton.addEventListener("click",_=>{
    for(img of imgs){
        img.classList.add("guessing")
    }
})

guesses = document.querySelectorAll(".guessing")
for(i of guesses){
    i.addEventListener("click",_=> {
        i.style.backgroungColor = "gold"
        i.classList.remove("hidden")
        for(img of guesses){
            img.classList.remove("guessing")
        }
    })
}

fetch("./characters.json").then(response => {
    charaList = response.json()
    console.log(charaList)
})