/* Shared helpers for the practice pages: quiz games, hand sims, equity lab. */
var P=(function(){
'use strict';
var RANKS='AKQJT98765432',SUIT={s:'\u2660',h:'\u2665',d:'\u2666',c:'\u2663'},KEY='pokerPractice.v1';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function rnd(n){return Math.floor(Math.random()*n)}
function pick(a){return a[rnd(a.length)]}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function combos(h){return h.length===2?6:h[2]==='s'?4:12}
function handAt(r,c){return r===c?RANKS[r]+RANKS[c]:r<c?RANKS[r]+RANKS[c]+'s':RANKS[c]+RANKS[r]+'o'}
var ALL=[];for(var r=0;r<13;r++)for(var c=0;c<13;c++)ALL.push(handAt(r,c));
function top(v){return Math.max.apply(null,v)}
/* storage */
var D;try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}
D=Object.assign({n:0,ok:0,topic:{},miss:[],speed:0,paint:{},surv:0,hands:0,sf:{n:0,ok:0,loss:0},pko:{n:0,ok:0,loss:0},bub:{n:0,ok:0,loss:0},guess:{n:0,err:0}},D||{});
function save(){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}}
function count(ok){D.n++;if(ok)D.ok++;save()}
/* cards */
function card(x){var s=x[1];return '<div class="c '+(s==='c'?'c_':s)+'"><b>'+(x[0]==='T'?'10':x[0])+'</b><i>'+SUIT[s]+'</i></div>'}
function deal(h,board){
  var used=(board||'').split(' '),out=[],S='shdc'.split('');
  S.forEach(function(a){S.forEach(function(b){
    if(h.length===2?a>=b:h[2]==='s'?a!==b:a===b)return;
    var x=h[0]+a,y=h[1]+b;if(used.indexOf(x)<0&&used.indexOf(y)<0)out.push([x,y])})});
  return out.length?pick(out):null;
}
function felt(cards,board,label){return '<div class="felt">'+(board?'<div class="lbl">Board</div><div class="cards">'+board.split(' ').map(card).join('')+'</div>':'')+(cards?'<div class="lbl">'+esc(label||'Your hand')+'</div><div class="cards hero">'+cards.map(card).join('')+'</div>':'')+'</div>'}
/* range grid for a spot */
function col(s,i){return s.a[i]==='fold'?'var(--fold)':s.c[i]}
function grid(s,me){
  return '<div class="grid">'+ALL.map(function(k){var v=s.h[k];return '<div class="cell'+(k===me?' me':'')+'" title="'+k+(v?': '+s.l.map(function(l,i){return v[i]?l+' '+v[i]+'%':''}).filter(Boolean).join(', '):'')+'">'+(v?s.a.map(function(a,i){return v[i]?'<i style="width:'+v[i]+'%;background:'+col(s,i)+'"></i>':''}).join(''):'')+'<span>'+k+'</span></div>'}).join('')+'</div>';
}
function key(s){return '<div class="key">'+s.l.map(function(l,i){return '<span><i style="background:'+col(s,i)+'"></i>'+esc(l)+'</span>'}).join('')+'</div>'}
function bar(s,v){return '<div class="fbar">'+s.a.map(function(a,i){return v[i]?'<i style="width:'+v[i]+'%;background:'+col(s,i)+'"></i>':''}).join('')+'</div><div class="flist">'+s.a.map(function(a,i){return v[i]?'<span style="--c:'+col(s,i)+'">'+esc(s.l[i])+' '+v[i]+'%</span>':''}).join('')+'</div>'}
function freqText(s,v){return s.l.map(function(l,i){return [v[i],l]}).filter(function(x){return x[0]}).sort(function(a,b){return b[0]-a[0]}).map(function(x){return x[1]+' '+x[0]+'%'}).join(', ')}
function grade(v,i){var f=v[i],m=top(v);if(f>=m-.5||f>=60)return['best',1,'Best'];if(f>=15)return['cor',.75,'Correct'];if(f>=1)return['inacc',.25,'Inaccuracy'];return['mist',0,'Mistake']}
function near(s,h){ /* does a neighbouring hand play differently? */
  var r=RANKS.indexOf(h[0]),k=RANKS.indexOf(h[1]);if(h[2]==='o'){var t=r;r=k;k=t}
  var v=s.h[h],m=v.indexOf(top(v));
  return [[0,1],[1,0],[0,-1],[-1,0]].some(function(d){var a=r+d[0],b=k+d[1];if(a<0||b<0||a>12||b>12)return false;var n=s.h[handAt(a,b)];return n&&top(n)>0&&n.indexOf(top(n))!==m});
}
function share(s,f){var T=0,A=0;for(var h in s.h){var w=combos(h)*(s.w&&s.w[h]!=null?s.w[h]:1);T+=w;A+=w*f(s.h[h])/100}return 100*A/T}
function title(s){return s.t.replace(/ \(\d+%\)/,'')}
var spots=null;
function load(){return fetch('spots.json').then(function(r){return r.json()}).then(function(j){spots={};j.forEach(function(s){spots[s.id]=s});P.list=j;P.byId=spots;return j})}
function fail(el){el.innerHTML='<div class="panel placeholder">Could not load the charts. Check your connection and reload.</div>'}
function modes(el,items,cur){el.innerHTML=items.map(function(x){return '<a href="#'+x[0]+'"'+(x[0]===cur?' aria-current="true"':'')+'>'+x[1]+'</a>'}).join('')}
return{esc:esc,rnd:rnd,pick:pick,shuffle:shuffle,combos:combos,ALL:ALL,RANKS:RANKS,SUIT:SUIT,top:top,D:D,save:save,count:count,card:card,deal:deal,felt:felt,grid:grid,key:key,bar:bar,freqText:freqText,grade:grade,near:near,share:share,title:title,load:load,fail:fail,modes:modes,list:[],byId:{}};
})();
