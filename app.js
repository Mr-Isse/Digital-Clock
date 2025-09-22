
function displayClock(){
    const now=new Date();
    const Hours= now.getHours();
    const Minutes= String(now.getMinutes()).padStart(2,'0');
    const Second= String(now.getSeconds()).padStart(2,'0');
    const ampm= Hours>12 ? 'PM' : 'AM'
    document.querySelector('.hours-minutes').textContent=`${String((Hours)).padStart(2,'0')} : ${Minutes} : ${Second} :`
    document.querySelector(".time-ampm").textContent=ampm;


    const option={
        weakDay: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }
    document.querySelector(".Date").textContent=now.toLocaleDateString(undefined,option)
}

displayClock();

setInterval(displayClock,1000)