
let currentQuote=0;
let bride='';
const quotes=[
`Love is patient and kind.<br>Marriage is built on trust.<br>God stands at the center.<br>Faith strengthens our bond.<br>Prayer guides our hearts.<br>Commitment defines us.<br>Forever is our promise.`,
`Marriage is sacred.<br>Love is divine.<br>God joins our souls.<br>Respect builds our home.<br>Trust protects us.<br>Faith unites us.<br>We walk together.`,
`Two hearts become one.<br>God blesses our union.<br>Love grows daily.<br>Marriage is holy.<br>Prayer sustains us.<br>Promises are eternal.<br>We are one.`
];

function goToPage(n){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.getElementById('page'+n).classList.add('active')}
function nextQuote(){if(currentQuote<quotes.length){document.getElementById('quoteBox').innerHTML=quotes[currentQuote++]}else{goToPage(3)}}
function lockPage(){document.getElementById('lockPopup').style.display='block'}
function unlock(){if(document.getElementById('lockPass').value==='7'){document.getElementById('lockPopup').style.display='none'}}
function saveBride(){
 bride=document.getElementById('brideName').value||'Mamatha';
 document.getElementById('certificateText').innerHTML=`
 This holy marriage is declared before God.<br>
 Groom Name: Chiruguri Akhil.<br>
 Bride Name: ${bride}.<br>
 Groom Father: Chiruguri Ismail.<br>
 Groom Mother: Chiruguri Guravamma.<br>
 Bride Father: Godi Srinuvaasarao.<br>
 Bride Mother: Godi Avvamma.<br>
 Groom Birth Place: Nallagarlapadu.<br>
 Bride Place: Razole.<br>
 This union is blessed by Jesus Christ.<br>
 Marriage is built on love.<br>
 Marriage is built on faith.<br>
 Marriage is built on prayer.<br>
 Marriage is built on trust.<br>
 God is the foundation.<br>
 God is the witness.<br>
 God is the protector.<br>
 This app stands as proof.<br>
 Our promises are eternal.<br>
 Our bond is sacred.<br>
 Our hearts are united.<br>
 Our lives are joined.<br>
 Our future is one.<br>
 Forever begins now.
 `;
 goToPage(5);
}
function emojiRain(e){for(let i=0;i<25;i++){let s=document.createElement('span');s.innerText=e;s.style.position='fixed';s.style.left=Math.random()*100+'%';s.style.top='0';document.body.appendChild(s);s.animate([{top:'0px'},{top:'100vh'}],{duration:2000});setTimeout(()=>s.remove(),2000)}}
for(let i=0;i<20;i++){let f=document.createElement('span');f.innerText='🌸';f.style.left=Math.random()*100+'%';f.style.animationDuration=10+Math.random()*10+'s';document.querySelector('.flowers').appendChild(f)}
