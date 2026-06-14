let startTime = 0;
let elapsedTime = 0;
let interval;
let running = false;

let lapCount = 0;
let lapTimes = [];

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function format(ms){

const milli = ms % 1000;
const sec = Math.floor(ms/1000)%60;
const min = Math.floor(ms/60000)%60;
const hr = Math.floor(ms/3600000);

return `${String(hr).padStart(2,'0')}:${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}.${String(milli).padStart(3,'0')}`;
}

function update(){

elapsedTime = Date.now()-startTime;
display.textContent = format(elapsedTime);

}

startBtn.onclick=()=>{

if(running) return;

startTime = Date.now()-elapsedTime;

interval=setInterval(update,10);

running=true;

};

pauseBtn.onclick=()=>{

clearInterval(interval);
running=false;

};

resetBtn.onclick=()=>{

clearInterval(interval);

running=false;
elapsedTime=0;
lapCount=0;
lapTimes=[];

display.textContent="00:00:00.000";

laps.innerHTML=`
<tr>
<td colspan="2" class="empty">
No laps recorded yet
</td>
</tr>
`;

updateStats();

};

lapBtn.onclick=()=>{

if(!running) return;

lapCount++;

lapTimes.push(elapsedTime);

if(lapCount===1)
laps.innerHTML='';

const row=document.createElement('tr');

row.innerHTML=`
<td>${lapCount}</td>
<td>${format(elapsedTime)}</td>
`;

laps.prepend(row);

updateStats();

};

function updateStats(){

if(lapTimes.length===0){

fastest.textContent='--';
slowest.textContent='--';
totalLaps.textContent='0';

return;
}

fastest.textContent=format(Math.min(...lapTimes));
slowest.textContent=format(Math.max(...lapTimes));
totalLaps.textContent=lapTimes.length;

}

setInterval(()=>{

currentDate.textContent=
new Date().toLocaleString();

},1000);