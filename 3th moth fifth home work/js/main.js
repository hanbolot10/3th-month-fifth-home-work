
const timer = document.getElementById("timer");
const message = document.getElementById("birthdayMessage");


const now = new Date()
const deadline = new Date(2026, 1, 13);

const day = document.getElementById("day");
const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");


const formtNam = (num) => {
    return num > 9 
    ? num
    : `0${num}`
}   


setInterval(() => {
    const now = new Date()
    const deadline = new Date(2026, 2, 13);

    const diff = deadline.getTime() - now.getTime();

    
    if (diff <= 0) {
        timer.style.display = "none";
        message.textContent = "🎉 С днём рождения! 🎂";
        return;
    }


    day.textContent = formtNam( Math.floor((deadline.getTime() - now.getTime()) / 1000 / 60 / 60 / 24))
    hour.textContent = formtNam(Math.floor(((deadline.getTime() - now.getTime()) / 1000 / 60 / 60) % 24))
    minute.textContent = formtNam(Math.floor(((deadline.getTime() - now.getTime()) / 1000 / 60) % 60))
    second.textContent =  formtNam(Math.floor(((deadline.getTime() - now.getTime()) / 1000) % 60)) 
}, 1000)


console.log(document.getElementById("day"));
console.log(document.getElementById("hour"));
console.log(document.getElementById("minute"));
console.log(document.getElementById("second"));
console.log(document.getElementById("birthdayMessage"));
console.log(document.getElementById("timer"));