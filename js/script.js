document.addEventListener("DOMContentLoaded", () => {

const yesBtn = document.getElementById("yesBtn")
const noBtn = document.getElementById("noBtn")
const celebration = document.getElementById("celebration")
const nameSpan = document.getElementById("name")
const typewriter = document.getElementById("typewriter")

const notesContainer = document.getElementById("notes")
const canvas = document.getElementById("confettiCanvas")
const ctx = canvas.getContext("2d")
const petalsContainer = document.getElementById("petals")

const buttonsArea = document.getElementById("buttonsArea")

const urlParams = new URLSearchParams(window.location.search)
const name = urlParams.get("name") || "beautiful"
nameSpan.textContent = name


function placeNoButton(){

const yesRect = yesBtn.getBoundingClientRect()
const areaRect = buttonsArea.getBoundingClientRect()

noBtn.style.left = `${yesRect.left - areaRect.left}px`
noBtn.style.top = `${yesRect.top - areaRect.top + 60}px`

}

/* wait for layout to finish */
requestAnimationFrame(placeNoButton)


function moveNoButton(){

const area = buttonsArea.getBoundingClientRect()

const maxX = area.width - noBtn.offsetWidth
const maxY = area.height - noBtn.offsetHeight

const x = Math.random() * maxX
const y = Math.random() * maxY

noBtn.style.left = `${x}px`
noBtn.style.top = `${y}px`

}

noBtn.addEventListener("mouseover", moveNoButton)
noBtn.addEventListener("click", moveNoButton)
noBtn.addEventListener("touchstart", moveNoButton)


yesBtn.addEventListener("click", () => {

celebration.classList.remove("hidden")

const message = `I'm the luckiest because you chose me, ${name}. I can't wait to make more beautiful memories with you.`

let i = 0
typewriter.textContent = ""

const interval = setInterval(()=>{

if(i < message.length){
typewriter.textContent += message[i]
i++
}else{
clearInterval(interval)
}

},50)

startConfetti()
launchPetals()

})


const sweetNotes=[
"You're my favorite person",
"You make my world brighter",
"I smile because of you",
"My heart chose you",
"You are my happiness"
]

let notesInterval

function spawnNote(){

const note=document.createElement("div")
note.className="note"

note.textContent=sweetNotes[Math.floor(Math.random()*sweetNotes.length)]

note.style.left=Math.random()*100+"vw"
note.style.animationDuration=(Math.random()*6+10)+"s"

notesContainer.appendChild(note)

setTimeout(()=>{
note.remove()
},16000)

}

function startNotes(){
notesInterval=setInterval(spawnNote,3000)
}

function stopNotes(){
clearInterval(notesInterval)
}

document.addEventListener("visibilitychange",()=>{

if(document.hidden){
stopNotes()
}else{
startNotes()
}

})

startNotes()


function resizeCanvas(){
canvas.width=window.innerWidth
canvas.height=window.innerHeight
}

resizeCanvas()

window.addEventListener("resize",resizeCanvas)

let particles=[]

function startConfetti(){

particles=[]

const particleCount=100

for(let i=0;i<particleCount;i++){

particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height-canvas.height,
size:Math.random()*6+4,
speed:Math.random()*3+2,
color:["#e91e63","#f06292","#ff80ab","#ec407a"][Math.floor(Math.random()*4)],
tilt:Math.random()*10
})

}

animateConfetti()

}

function animateConfetti(){

ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach(p=>{

p.y+=p.speed
p.tilt+=0.05

ctx.beginPath()
ctx.lineWidth=p.size
ctx.strokeStyle=p.color
ctx.moveTo(p.x+p.tilt,p.y)
ctx.lineTo(p.x,p.y+p.tilt)
ctx.stroke()

})

particles=particles.filter(p=>p.y<canvas.height)

if(particles.length>0){
requestAnimationFrame(animateConfetti)
}

}


function launchPetals(){

for(let i=0;i<40;i++){

const petal=document.createElement("div")

petal.style.position="absolute"
petal.style.width="18px"
petal.style.height="18px"

petal.style.background=`hsl(${Math.random()*30+330},90%,60%)`

petal.style.clipPath="polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"

petal.style.left=Math.random()*100+"vw"
petal.style.top="-10vh"

petal.style.animation=`fall ${Math.random()*8+8}s linear forwards`

petalsContainer.appendChild(petal)

setTimeout(()=>{
petal.remove()
},15000)

}

}

})