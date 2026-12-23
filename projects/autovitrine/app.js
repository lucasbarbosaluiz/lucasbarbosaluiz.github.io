'use strict';
const $ = id => document.getElementById(id);
const money = value => value.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
const km = value => value.toLocaleString('pt-BR')+' km';
const read = key => { try { const data=JSON.parse(localStorage.getItem(key)); return Array.isArray(data)?data.filter(id=>Catalog.vehicles.some(v=>v.id===id)):[]; } catch {return [];} };
let favorites = read('autovitrine-favorites');
let interests = read('autovitrine-interests');
let favoritesOnly = false;
let activeVehicle;
function persist(key, data) {
  try { localStorage.setItem(key,JSON.stringify(data)); return true; }
  catch { $('notice').textContent='Armazenamento local indisponível. As alterações durarão somente nesta sessão.'; return false; }
}
function render() {
  const visible = Catalog.select({query:$('search').value,type:$('type').value,budget:$('budget').value,sort:$('sort').value,favoritesOnly,favorites});
  $('cards').replaceChildren(); $('fav-count').textContent=favorites.length;
  $('results').textContent=visible.length+' '+(visible.length===1?'veículo encontrado':'veículos encontrados');
  $('empty').hidden=visible.length>0;
  for (const v of visible) {
    const card=$('card-template').content.cloneNode(true);
    const info={type:v.type,make:v.make,name:v.name,trim:v.trim,year:v.year,km:km(v.km),gear:v.gear,price:money(v.price)};
    Object.entries(info).forEach(([className,value])=>card.querySelector('.'+className).textContent=value);
    const heart=card.querySelector('.heart'); const saved=favorites.includes(v.id);
    heart.textContent=saved?'♥':'♡';heart.setAttribute('aria-pressed',String(saved));heart.setAttribute('aria-label',(saved?'Remover favorito ':'Favoritar ')+v.name);
    heart.addEventListener('click',()=>{favorites=saved?favorites.filter(id=>id!==v.id):[...favorites,v.id];persist('autovitrine-favorites',favorites);render();});
    card.querySelector('.details').addEventListener('click',()=>openDetails(v));
    $('cards').append(card);
  }
}
function openDetails(v){
  activeVehicle=v;$('detail-title').textContent=v.make+' '+v.name;$('detail-price').textContent=money(v.price);$('specs').replaceChildren();
  for(const [label,value] of Object.entries({Versão:v.trim,Carroceria:v.type,Ano:v.year,Quilometragem:km(v.km),Câmbio:v.gear})){
    const dt=document.createElement('dt');dt.textContent=label;const dd=document.createElement('dd');dd.textContent=value;$('specs').append(dt,dd);
  }
  $('detail-status').textContent=interests.includes(v.id)?'Interesse já registrado neste navegador.':'';
  $('interest').disabled=interests.includes(v.id);$('details').showModal();
}
$('interest').addEventListener('click',()=>{if(!activeVehicle)return;interests=[...new Set([...interests,activeVehicle.id])];const saved=persist('autovitrine-interests',interests);$('detail-status').textContent=saved?'Interesse registrado apenas neste navegador.':'Interesse registrado somente nesta sessão.';$('interest').disabled=true;});
$('close').addEventListener('click',()=>$('details').close());
$('favorites').addEventListener('click',()=>{favoritesOnly=!favoritesOnly;$('favorites').setAttribute('aria-pressed',String(favoritesOnly));render();});
$('clear').addEventListener('click',()=>{$('search').value='';$('type').value='all';$('budget').value='all';$('sort').value='recommended';favoritesOnly=false;$('favorites').setAttribute('aria-pressed','false');render();});
$('search').addEventListener('input',render);for(const id of ['type','budget','sort'])$(id).addEventListener('change',render);
$('total').textContent=Catalog.vehicles.length;render();
