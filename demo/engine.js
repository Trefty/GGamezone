'use strict';
(function(root){
const catalog=[
{id:'orbit',name:'Orbit Foundry',genre:'Strategy',min:[1,1,8,15],recommended:[2,2,16,25]},
{id:'neon',name:'Neon Circuit',genre:'Action',min:[2,2,8,35],recommended:[3,3,16,60]},
{id:'wild',name:'Wildwood Stories',genre:'Adventure',min:[1,1,4,10],recommended:[2,2,8,20]},
{id:'metro',name:'Metro Architect',genre:'Simulation',min:[2,1,16,30],recommended:[3,2,32,50]},
{id:'sky',name:'Skybound Isles',genre:'Adventure',min:[2,2,16,45],recommended:[3,3,32,70]},
{id:'tactics',name:'Pixel Tactics',genre:'Strategy',min:[1,1,4,5],recommended:[1,2,8,10]}];
const labels=['CPU tier','GPU tier','RAM (GB)','Storage (GB)'];
function validate(p){if(!p||![1,2,3].includes(p.cpu)||![1,2,3].includes(p.gpu)||!Number.isInteger(p.ram)||p.ram<2||p.ram>256||!Number.isInteger(p.storage)||p.storage<0||p.storage>100000||!['all','Strategy','Adventure','Action','Simulation'].includes(p.genre))throw new Error('Invalid hardware profile');return p;}
function rank(p, games=catalog){validate(p);const values=[p.cpu,p.gpu,p.ram,p.storage];return games.map(g=>{const gaps=labels.flatMap((label,i)=>values[i]<g.min[i]?[label+': need '+g.min[i]+', have '+values[i]]:[]);const recommended=values.every((v,i)=>v>=g.recommended[i]);const fit=gaps.length===0;const score=(recommended?200:fit?100:0)+(p.genre===g.genre?20:0)-gaps.length;return {...g,fit,recommended,gaps,score};}).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));}
const api={catalog,rank,validate};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.GGamezone=api;
})(typeof globalThis!=='undefined'?globalThis:this);