let homeAdd1 = document.getElementById("HomeAdd1")
let homeAdd2 = document.getElementById("HomeAdd2")
let homeAdd3 = document.getElementById("HomeAdd3")
let guestAdd1 = document.getElementById("HomeAdd1")
let guestAdd2 = document.getElementById("HomeAdd2")
let guestAdd3 = document.getElementById("HomeAdd3")

let homeKaCount = 0
let guestKaCount = 0
let homeCountEl = document.getElementById("homeCount")
let guestCountEl = document.getElementById("guestCount")

function homePlusOne(){
    homeKaCount += 1
    homeCountEl.textContent = homeKaCount
}

function homePlusTwo(){
    homeKaCount += 2
    homeCountEl.textContent = homeKaCount
}

function homePlusThree(){
    homeKaCount += 3
    homeCountEl.textContent = homeKaCount
}

function guestPlusOne(){
    guestKaCount += 1
    guestCountEl.textContent = guestKaCount
}

function guestPlusTwo(){
    guestKaCount += 2
    guestCountEl.textContent = guestKaCount
}

function guestPlusThree(){
    guestKaCount += 3
    guestCountEl.textContent = guestKaCount
}