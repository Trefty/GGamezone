'use strict';
const $=id=>document.getElementById(id);
const defaults={cpu:2,gpu:2,ram:16,storage:100,genre:'all',compatible:false,favoritesOnly:false};
const key='ggamezone-demo-v1';
function load(){try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}}
let saved=load(),favorites=new Set(Array.isArray(saved.favorites)?saved.favorites.filter(x=>GGamezone.catalog.some(g=>g.id===x)):[]);
let theme=saved.theme==='light'?'light':'dark';
function persist(p){try{localStorage.setItem(key,JSON.stringify({profile:p,favorites:[...favorites],theme}));}catch{/* storage can be disabled */}}
function profile(){return {cpu:Number($('cpu').value),gpu:Number($('gpu').value),ram:Number($('ram').value),storage:Number($('storage').value),genre:$('genre').value,compatible:$('compatible').checked,favoritesOnly:$('favoritesOnly').checked};}
function fill(p){for(const k of Object.keys(defaults)){if(typeof defaults[k]==='boolean')$(k).checked=!!p[k];else $(k).value=p[k];}}
function el(tag,txt,cls){const node=document.createElement(tag);node.textContent=txt;if(cls)node.className=cls;return node;}
function render(){const p=profile();let games;try{games=GGamezone.rank(p);}catch(e){$('summary').textContent=e.message;$('results').replaceChildren();return;}persist(p);const count=games.filter(g=>g.fit).length;games=games.filter(g=>(!p.compatible||g.fit)&&(!p.favoritesOnly||favorites.has(g.id)));$('summary').textContent=count+' of '+GGamezone.catalog.length+' demo titles meet minimum requirements · '+games.length+' shown';$('results').replaceChildren();for(const g of games){const card=el('article','','game');card.append(el('h3',g.name),el('p',g.genre),el('div',g.recommended?'Recommended requirements met':g.fit?'Minimum requirements met':'Below minimum requirements','status'));card.append(el('p',g.gaps.length?g.gaps.join(' · '):'All minimum requirements are satisfied.'));if(p.genre===g.genre)card.append(el('p','Matches your preferred genre.'));const btn=el('button',favorites.has(g.id)?'Remove favorite':'Save favorite');btn.type='button';btn.setAttribute('aria-pressed',String(favorites.has(g.id)));btn.addEventListener('click',()=>{if(favorites.has(g.id))favorites.delete(g.id);else favorites.add(g.id);render();});card.append(btn);$('results').append(card);}}
try{GGamezone.validate(saved.profile);fill({...defaults,...saved.profile});}catch{fill(defaults);}
document.documentElement.dataset.theme=theme;
$('theme').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;persist(profile());});
$('profile').addEventListener('submit',e=>{e.preventDefault();render();});
$('reset').addEventListener('click',()=>{favorites.clear();theme='dark';document.documentElement.dataset.theme=theme;fill(defaults);try{localStorage.removeItem(key);}catch{}render();});
render();