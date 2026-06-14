const defaultQuestions=[
{q:'Capital of France?',opts:['Paris','Rome','Berlin','Madrid'],correct:'Paris'},
{q:'2+2=?',opts:['3','4','5','6'],correct:'4'},
{q:'HTML stands for?',opts:['Hyper Text Markup Language','Home Tool','Hyperlink','None'],correct:'Hyper Text Markup Language'},
{q:'CSS is used for?',opts:['Styling','Database','Server','OS'],correct:'Styling'},
{q:'JS is?',opts:['Programming Language','Browser','Database','Network'],correct:'Programming Language'}
];

let questions=JSON.parse(localStorage.getItem('customQuestions')||'null')||defaultQuestions;

document.querySelectorAll('.nav-item').forEach(item=>{
item.onclick=()=>{
document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));
item.classList.add('active');
document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));
document.getElementById(item.dataset.page).classList.remove('hidden');
};
});

function loadQuiz(){
const c=document.getElementById('questionContainer');
c.innerHTML='';
questions.slice(0,5).forEach((q,i)=>{
const div=document.createElement('div');
div.className='question-block';
div.innerHTML=`<h3>${i+1}. ${q.q}</h3>`;
q.opts.forEach(opt=>{
div.innerHTML += `<label><input type="radio" name="q${i}" value="${opt}"> ${opt}</label>`;
});
c.appendChild(div);
});
}
loadQuiz();

submitQuiz.onclick=()=>{
let score=0;
questions.slice(0,5).forEach((q,i)=>{
const sel=document.querySelector(`input[name="q${i}"]:checked`);
if(sel && sel.value===q.correct) score++;
});
result.innerHTML=`<h2>Score: ${score}/5</h2>`;

let lb=JSON.parse(localStorage.getItem('leaderboard')||'[]');
lb.push(score); lb.sort((a,b)=>b-a);
localStorage.setItem('leaderboard',JSON.stringify(lb));

let hist=JSON.parse(localStorage.getItem('history')||'[]');
hist.push({score,date:new Date().toLocaleString()});
localStorage.setItem('history',JSON.stringify(hist));
renderLists();
};

saveQuestion.onclick=()=>{
questions.push({
q:q.value,
opts:[a.value,b.value,c.value,d.value],
correct:correct.value
});
localStorage.setItem('customQuestions',JSON.stringify(questions));
alert('Question Saved');
};

function renderLists(){
leaderboardList.innerHTML='';
(JSON.parse(localStorage.getItem('leaderboard')||'[]')).forEach(x=>{
leaderboardList.innerHTML+=`<li>Score: ${x}</li>`;
});
historyList.innerHTML='';
(JSON.parse(localStorage.getItem('history')||'[]')).forEach(x=>{
historyList.innerHTML+=`<li>${x.score} - ${x.date}</li>`;
});
}
renderLists();

themeBtn.onclick=()=>document.body.classList.toggle('light');
