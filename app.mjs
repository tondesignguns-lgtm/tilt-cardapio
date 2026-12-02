import {findItems} from './menu.mjs';
const input=document.querySelector('#search'),clearButton=document.querySelector('#clear-search'),status=document.querySelector('#search-status');
function filter(){
 const query=input.value.trim(),results=findItems(query),ids=new Set(results.map(p=>p.id));
 document.querySelectorAll('[data-menu-item]').forEach(card=>{card.hidden=!!query&&!card.dataset.ids.split(' ').some(id=>ids.has(id));});
 document.querySelectorAll('[data-section]').forEach(section=>{section.hidden=!!query&&![...section.querySelectorAll('[data-menu-item]')].some(item=>!item.hidden);});
 clearButton.hidden=!query;status.hidden=!query;status.textContent=results.length?`${results.length} ${results.length===1?'opção encontrada':'opções encontradas'} em todo o cardápio.`:'Nenhuma opção encontrada.';
 document.querySelector('#empty').hidden=!query||results.length>0;
}
function clearSearch(){input.value='';filter();}
input.addEventListener('input',filter);
clearButton.addEventListener('click',()=>{clearSearch();input.focus();});
document.querySelector('[data-action="clear-search"]').addEventListener('click',()=>{clearSearch();input.focus();});
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',()=>{if(input.value)clearSearch();}));
// Remove only obsolete data from the previous selection-based version.
try{localStorage.removeItem('tilt-selection-v2');localStorage.removeItem('tilt-menu-selection-v1');sessionStorage.removeItem('tilt-table');sessionStorage.removeItem('tilt-menu-table');}catch{}
filter();
