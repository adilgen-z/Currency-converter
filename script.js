//Here we selected every elements and src.
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector(".btn");
let firstAudio = new Audio();
let secondAudio = new Audio();
firstAudio.src = `storage/ReelAudio-12642.mp3`;
secondAudio.src = `storage/uwu.mp3`;
//this is the func for the api fetching + changing elements i.e flag and the currency.
function selectedArea(){
for(let select of dropdowns){
for(currCode in countryList){
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if(select.name === "from" && currCode === "INR"){
newOption.selected = "selected";
    }else if(select.name === "to" && currCode === "USD"){
        newOption.selected = "selected"; 
    }
    select.append(newOption);
}
select.addEventListener("change", (event)=>{
updateFlag(event.target);
});
 }
const updateFlag = (elem) => {
let currCode = elem.value;
let countryCode = countryList[currCode];
let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
let img = elem.parentElement.querySelector("img");
img.src = newSrc;
};
}
selectedArea();
//this is the audio func to stop the audio and reset it.
function stopAllAudio() {
    firstAudio.pause();
    firstAudio.currentTime = 0;
    secondAudio.pause();
    secondAudio.currentTime = 0;
}
//this is the func for the button features which contains the sound effect feature on typing.
function buttonArea(){

btn.addEventListener("click", async (evt) => {
evt.preventDefault();
let amount = document.querySelector(".amount input");
let amtVal = amount.value;


if(amtVal === "" || amtVal < 1){
       
    
   alert("Hmm ham too chutiye ha na. Sahi number daal BSDK.")
   return;
}
else if(amtVal <= 100){
  stopAllAudio();
    firstAudio.play();
}
else if(amtVal > 100){
  
    stopAllAudio();
    secondAudio.play();
  
}

let fromCurr = document.querySelector(".from select").value;
let toCurr = document.querySelector(".to select").value;
const apiKey = "de121fdc32374acd112a1bf7";
const url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${fromCurr}`;
let response = await fetch(url);
let data = await response.json();
let rate = data.conversion_rates[toCurr];
let finalAmount = amtVal * rate;    
document.querySelector(".msg").innerText =
`${amtVal} ${fromCurr} = ${finalAmount} ${toCurr}`;

});
}
buttonArea();