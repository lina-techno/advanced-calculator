'use strict';
const FACT={pi:Math.PI,e:Math.E};
function calculate(src,degrees=true){
 let s=src.replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-').replaceAll('π','pi').replaceAll('√','sqrt').replaceAll('²','^2').replace(/\s+/g,'');
 const tokens=s.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[a-z]+|[()+\-*/^%!]/gi)||[];
 if(!s||tokens.join('')!==s)throw Error('Expression invalide');let i=0;
 const peek=()=>tokens[i], take=()=>tokens[i++];const rad=x=>degrees?x*Math.PI/180:x;
 const F={sin:x=>Math.sin(rad(x)),cos:x=>Math.cos(rad(x)),tan:x=>Math.tan(rad(x)),ln:Math.log,log:Math.log10,sqrt:Math.sqrt,abs:Math.abs,exp:Math.exp};
 function atom(){let t=take();if(t==='('){let n=add();if(take()!==')')throw Error('Parenthèse manquante');return n}if(Object.hasOwn(FACT,t))return FACT[t];if(Object.hasOwn(F,t)){if(take()!=='(')throw Error('Parenthèse attendue');let n=add();if(take()!==')')throw Error('Parenthèse manquante');return F[t](n)}if(t&&/^\d|^\./.test(t))return Number(t);throw Error('Nombre attendu')}
 function post(){let n=atom();while(['%','!'].includes(peek())){let t=take();if(t==='%')n/=100;else{if(n<0||n>170||!Number.isInteger(n))throw Error('Factorielle invalide');let x=1;for(let j=2;j<=n;j++)x*=j;n=x}}return n}
 function power(){let n=post();if(peek()==='^'){take();n=Math.pow(n,unary())}return n}
 function unary(){if(peek()==='+'){take();return unary()}if(peek()==='-'){take();return -unary()}return power()}
 function mul(){let n=unary();while(['*','/'].includes(peek())){let t=take(),r=unary();n=t==='*'?n*r:n/r}return n}
 function add(){let n=mul();while(['+','-'].includes(peek())){let t=take(),r=mul();n=t==='+'?n+r:n-r}return n}
 let n=add();if(i!==tokens.length||!Number.isFinite(n))throw Error('Résultat non défini');return Number(n.toPrecision(12))
}
if(typeof module!=='undefined')module.exports={calculate};
const $=id=>document.getElementById(id);let exp='',last='0',degrees=true,mem=0;let history=JSON.parse(localStorage.getItem('calc-history')||'[]');
function update(){ $('expr').textContent=exp||'0';$('result').textContent=last;$('history').replaceChildren(...history.map(h=>{const li=document.createElement('li');const b=document.createElement('button');b.className='small';b.textContent=h;b.onclick=()=>{exp=h.split(' = ').at(-1);last=exp;update()};li.append(b);return li}));if(!history.length){let li=document.createElement('li');li.className='empty';li.textContent='Aucun calcul pour le moment.';$('history').append(li)}}
function press(key){try{if(key==='AC'){exp='';last='0'}else if(key==='DEL'){exp=exp.slice(0,-1)}else if(key==='='){let r=calculate(exp,degrees);history.unshift(exp+' = '+r);history=history.slice(0,12);localStorage.setItem('calc-history',JSON.stringify(history));exp=String(r);last=String(r)}else if(key==='DEG'){degrees=!degrees;$('angle').textContent=degrees?'DEG':'RAD'}else if(key==='MC'){mem=0}else if(key==='MR'){exp+=String(mem)}else if(key==='M+'){mem+=calculate(exp,degrees)}else if(key==='M-'){mem-=calculate(exp,degrees)}else {if(exp.length<100)exp+=key} $('status').textContent='';if(exp&&key!=='='){try{last=String(calculate(exp,degrees))}catch{}}}catch(e){$('status').textContent=e.message}update()}
document.querySelectorAll('[data-key]').forEach(b=>b.addEventListener('click',()=>press(b.dataset.key)));$('clearhistory').onclick=()=>{history=[];localStorage.removeItem('calc-history');update()};document.addEventListener('keydown',e=>{if(e.target.matches('button,input,select'))return;let k=e.key;if(k==='Enter')k='=';else if(k==='Backspace')k='DEL';else if(k==='Escape')k='AC';if(/^[0-9.+*/()%^-]$/.test(k)||['=','DEL','AC'].includes(k)){e.preventDefault();press(k)}});update();
