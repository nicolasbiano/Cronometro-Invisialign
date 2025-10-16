const outHours = document.querySelector(".hours")
const outMinutes = document.querySelector(".minutes")
const outSeconds = document.querySelector(".seconds")

const btnStart = document.querySelector(".btnstart")
const btnPause = document.querySelector(".btnpause")
const btnReset = document.querySelector(".btnreset")

let seconds = "00"
let minutes = "00"
let hours = "00"
let interval;

btnStart.addEventListener("click", play)
btnPause.addEventListener("click", pause)
btnReset.addEventListener("click", reset)

function reset(){
    pause()
    clearInterval(interval)
    seconds = "00"
    minutes = "00"
    hours = "00"
    outSeconds.innerHTML = seconds
    outMinutes.innerHTML = minutes
    outHours.innerHTML = hours
}

function pause(){
    clearInterval(interval)
}

function play(){
    pause()
    interval = setInterval(()=>{
        seconds++
        outSeconds.innerHTML = "0" + seconds

        if(seconds > 9){
            outSeconds.innerHTML = seconds
        }

        if(seconds > 59){
            minutes++
            outMinutes.innerHTML = "0" + minutes
            seconds = 0
            outSeconds.innerHTML = seconds
        }

        if(minutes > 9){
            outMinutes.innerHTML = minutes
        }

        if(minutes > 59){
            hours++
            outHours.innerHTML = "0" + hours
            minutes = 0
            outMinutes.innerHTML= minutes
        }

        if(hours > 59){
            outHours.innerHTML = hours
        }
        
    },1000)
}