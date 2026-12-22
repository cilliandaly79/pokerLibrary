/* Shared app shell: sidebar navigation, spot search (Ctrl+K), theme toggle,
   tidy drill settings and "continue where you left off" tracking.
   build.py turns this file into shell.js, filling in NAV quiz counts. */
(function(){
'use strict';
var NAV=[{"label":"","items":[{"t":"Home","u":"index.html","i":"home"},{"t":"Daily spots","u":"daily.html","i":"cal"}]},{"label":"Learn","groups":[{"label":"Preflop","items":[{"t":"Preflop fundamentals","u":"preflop.html#notes"},{"t":"Defending the blinds","u":"blinds.html","qk":"blindsQuiz.v1","qn":4,"sub":true},{"t":"Playing in position","u":"position.html","qk":"positionQuiz.v1","qn":4,"sub":true},{"t":"Facing 3-bets","u":"facing-3bets.html","qk":"f3bQuiz.v1","qn":4,"sub":true}]},{"label":"Postflop","items":[{"t":"The flop","u":"flop.html","qk":"flopQuiz.v1","qn":5,"sub":true},{"t":"The turn","u":"turn.html","qk":"turnQuiz.v1","qn":4,"sub":true},{"t":"The river","u":"river.html","qk":"riverQuiz.v1","qn":3,"sub":true},{"t":"3-bet pots","u":"3bet-pots.html","qk":"tbpQuiz.v1","qn":3,"sub":true},{"t":"Multiway pots","u":"multiway.html","qk":"mwQuiz.v1","qn":3,"sub":true}]},{"label":"Tournaments","items":[{"t":"ICM","u":"icm.html","qk":"icmQuiz.v1","qn":5,"sub":true},{"t":"Bounties (PKO)","u":"pko.html","qk":"pkoQuiz.v1","qn":7,"sub":true}]}]},{"label":"Practice","items":[{"t":"Preflop trainer","u":"preflop.html","i":"target"},{"t":"Postflop trainer","u":"postflop.html","i":"target"},{"t":"Quiz games","u":"quizzes.html","i":"quiz"},{"t":"Hand sims","u":"sims.html","i":"play"},{"t":"Equity lab","u":"equity.html","i":"pie"},{"t":"Bounty lab","u":"bounty.html","i":"coin"}]},{"label":"Library","items":[{"t":"Preflop charts","u":"preflop.html#charts","i":"grid"},{"t":"Postflop charts","u":"postflop.html#charts","i":"grid"},{"t":"Preflop leaks","u":"preflop.html#leaks","i":"book"},{"t":"Postflop leaks","u":"postflop.html#leaks","i":"book"}]}];
var d=document,root=d.documentElement,LS=window.localStorage;
function get(k,def){try{var v=LS.getItem(k);return v?JSON.parse(v):def}catch(e){return def}}
function set(k,v){try{LS.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var page=(location.pathname.split('/').pop()||'index.html');if(page.indexOf('.')<0)page='index.html';
root.classList.add('has-shell');

var ICON={
 home:'<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
 quiz:'<path d="M9 9a3 3 0 1 1 4.2 2.7c-.8.4-1.2 1-1.2 1.8M12 17v.01"/><circle cx="12" cy="12" r="9"/>',
 play:'<path d="M7 4.5v15l12-7.5z"/>',
 pie:'<path d="M12 3v9h9a9 9 0 1 1-9-9z"/><path d="M16 3.9A9 9 0 0 1 20.1 8H16z"/>',
 coin:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
 chev:'<path d="m9 6 6 6-6 6"/>',
 panel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'
};
function svg(n){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+ICON[n]+'</svg>'}

function quizPct(it){if(!it.qk||!it.qn)return null;var done=get(it.qk,{}),s=0;for(var k in done)s+=done[k]>0?1:0;return Math.min(1,s/it.qn)}
function ring(p){if(p==null)return '';var a=Math.round(p*100);return '<span class="sh-ring'+(a>=100?' full':'')+'" style="--p:'+a+'" title="'+a+'% of quizzes done"></span>'}

function isActive(u){var b=u.split('#')[0];return b===page&&(u.indexOf('#')<0||location.hash===u.slice(u.indexOf('#')))}
function linkHTML(it){
  var on=it.u.split('#')[0]===page&&(it.u.indexOf('#')<0?!all.some(function(x){return x!==it&&x.u.split('#')[0]===page&&x.u.indexOf('#')>0&&isActive(x.u)}):isActive(it.u));
  return '<a class="sh-link'+(on?' on':'')+'" href="'+it.u+'"'+(on?' aria-current="page"':'')+'>'+(it.i?svg(it.i):'<span class="sh-dot"></span>')+'<span class="sh-t">'+esc(it.t)+'</span>'+ring(quizPct(it))+'</a>'+(on&&it.sub?'<div class="sh-sub" id="sh-sub"></div>':'');
}
function build(){
  var h='<div class="sh-head"><a class="sh-brand" href="./"><span class="sh-suits"><b>&spades;</b><b class="r">&hearts;</b><b class="r">&diams;</b><b>&clubs;</b></span><span>Poker training</span></a><button type="button" class="sh-hide" id="sh-hide" aria-label="Hide sidebar" title="Hide sidebar ( [ )">'+svg('panel')+'</button></div>';
  h+='<button class="sh-search" type="button" data-open-search>'+svg('search')+'<span>Find a spot</span><kbd>Ctrl K</kbd></button>';
  h+='<nav class="sh-nav" aria-label="Site">';
  NAV.forEach(function(g){
    h+=g.label?'<p class="sh-label">'+esc(g.label)+'</p>':'';
    if(g.groups){g.groups.forEach(function(sg){h+='<p class="sh-sublabel">'+esc(sg.label)+'</p>'+sg.items.map(linkHTML).join('')})}
    else h+=g.items.map(linkHTML).join('');
  });
  h+='</nav><div class="sh-foot"><button type="button" class="sh-theme" id="sh-theme"></button><span>Progress is saved in this browser.</span></div>';
  return h;
}
// NAV comes as [{label,items:[...]}] where a group may also have groups:[{label,items}]
function flatItems(){var o=[];NAV.forEach(function(g){(g.items||[]).forEach(function(x){o.push(x)});(g.groups||[]).forEach(function(sg){sg.items.forEach(function(x){o.push(x)})})});return o}
NAV.forEach(function(g){if(g.groups){g.items=[];}});
// ---------- mount ----------
var side=d.createElement('aside');side.className='sh-side';side.id='sh-side';
var top=d.createElement('div');top.className='sh-top';
top.innerHTML='<button type="button" class="sh-ib" id="sh-menu" aria-label="Open menu" aria-expanded="false">'+svg('menu')+'</button><a class="sh-brand" href="./"><span class="sh-suits"><b>&spades;</b><b class="r">&hearts;</b><b class="r">&diams;</b><b>&clubs;</b></span><span>Poker training</span></a><button type="button" class="sh-ib" data-open-search aria-label="Find a spot">'+svg('search')+'</button>';
var scrim=d.createElement('div');scrim.className='sh-scrim';
d.body.insertBefore(scrim,d.body.firstChild);d.body.insertBefore(side,d.body.firstChild);d.body.insertBefore(top,d.body.firstChild);
var all=flatItems();
side.innerHTML=build();

// lesson sub-links for the current page, from its own lesson bar
function fillSub(){
  var box=d.getElementById('sh-sub'),ln=d.querySelector('.lnav');if(!box||!ln)return;
  var links=[].slice.call(ln.querySelectorAll('a[href^="#"]'));
  box.innerHTML=links.map(function(a){return '<a href="'+a.getAttribute('href')+'">'+esc(a.textContent.replace(/^\s*\d+\s*·\s*/,''))+'</a>'}).join('');
  var subs=[].slice.call(box.querySelectorAll('a'));
  var targets=subs.map(function(a){return d.getElementById(a.getAttribute('href').slice(1))});
  function spy(){var y=innerHeight*0.3,cur=-1;targets.forEach(function(t,i){if(t&&t.getBoundingClientRect().top<y)cur=i});subs.forEach(function(a,i){a.classList.toggle('on',i===cur)})}
  addEventListener('scroll',spy,{passive:true});spy();
}
fillSub();

// hide / show the docked sidebar (wide screens), remembered between visits
var pop=d.createElement('button');pop.type='button';pop.className='sh-pop';pop.setAttribute('aria-label','Show sidebar');pop.title='Show sidebar ( [ )';pop.innerHTML=svg('panel');
d.body.appendChild(pop);
function dock(show){root.classList.toggle('sh-collapsed',!show);try{LS.setItem('pokerSide',show?'open':'closed')}catch(e){}}
try{if(LS.getItem('pokerSide')==='closed')root.classList.add('sh-collapsed')}catch(e){}
requestAnimationFrame(function(){requestAnimationFrame(function(){root.classList.add('sh-anim')})});
pop.onclick=function(){dock(true)};
side.addEventListener('click',function(e){if(e.target.closest('#sh-hide')){if(matchMedia('(min-width:1000px)').matches)dock(false);else drawer(false)}});
addEventListener('keydown',function(e){if(e.key==='['&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea,select')&&matchMedia('(min-width:1000px)').matches){dock(root.classList.contains('sh-collapsed'))}});

// floating search button, bottom right of every page
var fab=d.createElement('button');fab.type='button';fab.className='sh-fab';fab.setAttribute('data-open-search','');fab.setAttribute('aria-label','Search spots, charts and lessons');fab.title='Search (/ or Ctrl K)';fab.innerHTML=svg('search')+'<span>Search</span>';
d.body.appendChild(fab);

// menu drawer (small screens)
var menuBtn=d.getElementById('sh-menu');
function drawer(open){root.classList.toggle('sh-open',open);menuBtn.setAttribute('aria-expanded',open)}
menuBtn.onclick=function(){drawer(!root.classList.contains('sh-open'))};
scrim.onclick=function(){drawer(false)};
side.addEventListener('click',function(e){if(e.target.closest('a'))drawer(false)});

// theme
function curTheme(){return root.dataset.theme||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}
function wireTheme(){
  var b=d.getElementById('sh-theme');if(!b)return;
  function paint(){var dk=curTheme()==='dark';b.innerHTML=svg(dk?'sun':'moon')+'<span>'+(dk?'Light mode':'Dark mode')+'</span>'}
  b.onclick=function(){root.dataset.theme=curTheme()==='dark'?'light':'dark';try{LS.setItem('pokerTheme',root.dataset.theme)}catch(e){}paint()};
  paint();
}
wireTheme();

// active state follows hash changes on trainer pages
addEventListener('hashchange',function(){[].forEach.call(side.querySelectorAll('.sh-link'),function(a){var u=a.getAttribute('href');var on=false;if(u.split('#')[0]===page){if(u.indexOf('#')>0)on=isActive(u);else on=!all.some(function(x){return x.u.split('#')[0]===page&&x.u.indexOf('#')>0&&isActive(x.u)})}a.classList.toggle('on',on)});trackLast()});

// remember where the person was, for "Continue" on the home page
function trackLast(){
  if(page==='index.html')return;
  var it=null;all.forEach(function(x){if(x.u.split('#')[0]===page&&(!it||isActive(x.u)))it=x});
  if(!it)return;
  set('pokerLast',{u:page+(location.hash&&/^#(charts|leaks|notes|trainer|l\d|calc|drill|mix|paint|speed|review|quiz-\w+|hand|survival|short|shortcharts|sim|guess|value|range|bubble)$/.test(location.hash)?location.hash:''),t:it.t,at:Date.now()});
}
trackLast();

// ---------- drill settings: fold the long filter list into one panel ----------
var setup=d.querySelector('#v-trainer .setup');
if(setup){
  var det=d.createElement('details');det.className='sh-setup';
  det.innerHTML='<summary><span class="sh-st">Drill settings</span><span class="sh-sum" id="sh-sum"></span><span class="sh-edit">Edit</span></summary>';
  setup.parentNode.insertBefore(det,setup);det.appendChild(setup);
  var sum=function(){
    var parts=[].map.call(setup.querySelectorAll('.fgroup'),function(g){
      var bs=g.querySelectorAll('.seg button'),on=g.querySelectorAll('.seg button[aria-pressed=true]');
      if(!bs.length)return '';
      var n=g.querySelector('h3').textContent;
      if(on.length===bs.length)return n+': all';
      if(on.length===1)return n+': '+on[0].textContent;
      if(!on.length)return n+': none';
      return n+': '+on.length+' of '+bs.length;
    }).filter(Boolean);
    d.getElementById('sh-sum').textContent=parts.join(' · ');
  };
  sum();new MutationObserver(sum).observe(setup,{subtree:true,attributes:true,attributeFilter:['aria-pressed'],childList:true});
}

// ---------- search palette ----------
var pal=null,IDX=null,selI=0,res=[];
function loadIdx(cb){if(IDX)return cb();fetch('search.json').then(function(r){return r.json()}).then(function(j){IDX=j;cb()}).catch(function(){IDX=[];cb()})}
function openSearch(){
  if(!pal){
    pal=d.createElement('div');pal.className='sh-pal';pal.setAttribute('role','dialog');pal.setAttribute('aria-modal','true');pal.setAttribute('aria-label','Find a spot');
    pal.innerHTML='<div class="sh-pbox"><div class="sh-pin">'+svg('search')+'<input id="sh-q" type="search" autocomplete="off" placeholder="Search spots, charts and lessons… e.g. BTN 20bb, K T 4, squeeze"><kbd>Esc</kbd></div><div class="sh-chips" id="sh-chips"></div><ul class="sh-res" id="sh-res" role="listbox"></ul></div>';
    d.body.appendChild(pal);
    pal.addEventListener('click',function(e){if(e.target===pal)closeSearch();var c=e.target.closest('[data-k]');if(c){kind=c.dataset.k===kind?'':c.dataset.k;chips();run()}});
    var q=d.getElementById('sh-q');
    q.addEventListener('input',function(){selI=0;run()});
    q.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'){selI=Math.min(res.length-1,selI+1);paint();e.preventDefault()}
      else if(e.key==='ArrowUp'){selI=Math.max(0,selI-1);paint();e.preventDefault()}
      else if(e.key==='Enter'&&res[selI]){go(res[selI].u)}
      else if(e.key==='Escape'){closeSearch()}
      e.stopPropagation();
    });
  }
  pal.classList.add('on');root.classList.add('sh-modal');
  var q=d.getElementById('sh-q');q.value='';selI=0;chips();setTimeout(function(){q.focus()},10);
  loadIdx(run);
}
var kind='';
var KINDS=[['lesson','Lessons'],['game','Games and sims'],['drill','Preflop drills'],['post','Postflop spots'],['chart','Charts']];
function chips(){d.getElementById('sh-chips').innerHTML=KINDS.map(function(k){return '<button type="button" data-k="'+k[0]+'" aria-pressed="'+(kind===k[0])+'">'+k[1]+'</button>'}).join('')}
function closeSearch(){if(pal){pal.classList.remove('on');root.classList.remove('sh-modal')}}
function go(u){closeSearch();var b=u.split('#')[0];if(b===page){if(u.indexOf('#')<0){if(location.hash)history.pushState(null,'',location.pathname);scrollTo(0,0)}else location.hash=u.slice(u.indexOf('#'))}else location.href=u}
function norm(s){return s.toLowerCase().replace(/[♠♥♦♣]/g,' ').replace(/[^a-z0-9%+ ]+/g,' ')}
function run(){
  if(!IDX)return;
  var q=norm(d.getElementById('sh-q').value).split(/\s+/).filter(Boolean);
  res=IDX.filter(function(x){if(kind&&x.k!==kind)return false;var hay=x.n||(x.n=norm(x.t+' '+(x.s||'')+' '+(x.x||'')));return q.every(function(w){return hay.indexOf(w)>=0})});
  if(!q.length&&!kind)res=res.filter(function(x){return x.k==='lesson'});
  res=res.slice(0,60);paint();
}
var KL={lesson:'Lesson',game:'Practice',drill:'Drill',post:'Postflop',chart:'Chart'};
function paint(){
  var ul=d.getElementById('sh-res');
  ul.innerHTML=res.length?res.map(function(x,i){return '<li role="option" aria-selected="'+(i===selI)+'"><a href="'+x.u+'"><span class="sh-k k-'+x.k+'">'+KL[x.k]+'</span><span class="sh-rt">'+esc(x.t)+(x.s?'<small>'+esc(x.s)+'</small>':'')+'</span>'+svg('chev')+'</a></li>'}).join(''):'<li class="sh-none">No matches. Try a position (BTN), a stack (20bb) or a board (K T 4).</li>';
  var s=ul.querySelector('[aria-selected=true]');if(s)s.scrollIntoView({block:'nearest'});
  [].forEach.call(ul.querySelectorAll('a'),function(a){a.onclick=function(e){e.preventDefault();go(a.getAttribute('href'))}});
}
d.addEventListener('click',function(e){if(e.target.closest('[data-open-search]')){e.preventDefault();drawer(false);openSearch()}});
addEventListener('keydown',function(e){
  if((e.key==='k'||e.key==='K')&&(e.ctrlKey||e.metaKey)){e.preventDefault();openSearch();return}
  if(e.key==='/'&&!e.target.closest('input,textarea,select')&&!(pal&&pal.classList.contains('on'))){e.preventDefault();openSearch();return}
  if(e.key==='Escape'){closeSearch();drawer(false)}
},true);
})();
