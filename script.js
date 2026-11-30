console.log(`Let's start JS`)
let songs,songUL;
let currentSong = new Audio();
let currfolder="love";
async function getSongs(folder) {
    let a = await fetch(folder);
    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response
    let as = div.getElementsByTagName("a")
    let songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) songs.push(element.href.split(`${currfolder}%5C`)[1])
    }
    return songs
}
const playMusic = (track, pause = false) => {
    currentSong.src = `/songs/${currfolder}/`+track
    if (!pause) {
        currentSong.play();
        play.src = "/assets/pause.svg"
    }
    let songInfo = document.querySelector(".songInfo");
    songInfo.innerHTML = decodeURI(track.split("-")[0]);
}
function secondsToMinutesSeconds(totalSeconds) {
    if(isNaN(totalSeconds)) return `00:00`;
    totalSeconds = Math.floor(totalSeconds);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const minutesStr = String(minutes).padStart(2, '0');
    const secondsStr = String(seconds).padStart(2, '0');
    return `${minutesStr}:${secondsStr}`;
}
async function main() {
    songs = await getSongs(`songs/${currfolder}`)
    playMusic(songs[0], true)
    songUL = document.querySelector(".songList").getElementsByTagName("ul")[0]
    songUL.innerHTML=""
    for (const song of songs) {

        songUL.innerHTML = songUL.innerHTML + `
        
        <li class="flex">
                                <img class="invert" src="assets/music.svg" alt="music">
                                <div class="info">
                                    <div class="songName">${song.replaceAll("%20", " ")}</div>
                                    <div class="songArtist">Maaz</div>
                                </div>
                                <div class="playNow flex justify-center items-center">
                                    <span>Play Now</span>
                                    <img class="invert" src="assets/play.svg" alt="play">
                                </div>
                            </li>`
    }
    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", () => {
            playMusic(e.getElementsByTagName("div")[0].firstElementChild.innerHTML)
        })
    })
    play.onclick= () => {
        if (currentSong.paused) {
            currentSong.play();
            play.src = "/assets/pause.svg"
        }
        else {
            currentSong.pause();
            play.src = "/assets/play.svg"
        }
    }
    

    previous.onclick=()=>{
        let index=songs.indexOf(currentSong.src.split(`${currfolder}/`)[1])
        if(index-1>=0)
        playMusic(songs[index-1])
    }
    next.onclick=()=>{
        let index=songs.indexOf(currentSong.src.split(`${currfolder}/`)[1])
        if(index+1<=songs.length-1){
            playMusic(songs[index+1])
        }
    }
}
main()
let songTime = document.querySelector(".songTime");
    currentSong.addEventListener("timeupdate", () => {
        songTime.innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)}/${secondsToMinutesSeconds(currentSong.duration)}`
        document.querySelector(".circle").style.left=(currentSong.currentTime*100)/currentSong.duration+"%"
    })
    document.querySelector(".volume").getElementsByTagName("img")[0].addEventListener("click",()=>{
        if(currentSong.muted){
         currentSong.muted=false
         document.querySelector(".volume").getElementsByTagName("img")[0].src="assets/volume.svg"
         document.querySelector(".volume").getElementsByTagName("img")[0].style.width=18+"px"
        }
        
        else{
         currentSong.muted=true
         document.querySelector(".volume").getElementsByTagName("img")[0].src="assets/unmute.svg"
         document.querySelector(".volume").getElementsByTagName("img")[0].style.width=25+"px"
        }
            
    })
        document.querySelector(".seekbar").addEventListener("click",(e)=>{
        let percent=(e.offsetX/e .target.getBoundingClientRect().width)*100
        document.querySelector(".circle").style.left=percent+"%"
        currentSong.currentTime=currentSong.duration*percent/100
    })
    document.querySelector(".hamburger").addEventListener("click",()=>{
        let left=document.querySelector(".left");
        left.style.left=0+"%"
        left.style.backgroundColor="black"
        
    })
    document.querySelector(".close").addEventListener("click",()=>{
        let left=document.querySelector(".left");
        left.style.left=-200+"%"
    })
Array.from(document.getElementsByClassName("card")).forEach((e)=>{
       e.addEventListener("click",()=>{
       currfolder=e.getElementsByTagName("h2")[0].innerHTML
       play.src="assets/play.svg"
       document.getElementsByClassName("circle")[0].style.left=0+"%"
       main()
       })
    }
)