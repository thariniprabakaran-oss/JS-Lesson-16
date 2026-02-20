function showTime() {
    var date = new Date();
    var h = date.getHours();
    var m = date.getMinutes();
    var s = date.getSeconds();
    var sessino = "AM";

if(h > 12) {
    h = h-12;
    sessino = "PM";
}

h = (h<10) ? "0" + h : h;
m = (m<10) ? "0" + m : m;
s = (s<10) ? "0" + s : s;

var time = h + ":" + m + ":" + s + " " + sessino;
document.getElementById("MyClockDisplay").innerText = time;
setTimeout(showTime, 1000);
}

showTime();