const seed = [
  {id:101,title:'Impressora não responde',requester:'Marina A.',category:'Hardware',priority:'Alta',status:'Aberto'},
  {id:102,title:'Erro ao acessar o sistema',requester:'Rafael M.',category:'Acesso',priority:'Alta',status:'Em andamento'},
  {id:103,title:'Instalação de aplicativo',requester:'Camila R.',category:'Software',priority:'Baixa',status:'Resolvido'},
  {id:104,title:'Conexão instável',requester:'Bruno L.',category:'Rede',priority:'Média',status:'Aberto'},
  {id:105,title:'Atualização de estação',requester:'Joana P.',category:'Software',priority:'Média',status:'Em andamento'},
  {id:106,title:'Troca de teclado',requester:'Diego S.',category:'Hardware',priority:'Baixa',status:'Resolvido'}
];
const key = 'deskflow-state-v1';
function initialState() { return { tickets: seed.map(ticket => ({...ticket})), nextId: 107, activity: [{text:'Base de demonstração carregada',date:new Date().toISOString()}] }; }
let state = initialState();
try { const saved = JSON.parse(localStorage.getItem(key)); if (saved && Array.isArray(saved.tickets) && Array.isArray(saved.activity) && Number.isInteger(saved.nextId)) state = saved; } catch { /* use seed */ }
const $ = selector => document.querySelector(selector);
const dialog = $('#ticket-dialog');
const form = $('#ticket-form');
let editingId = null;
function save() { try {localStorage.setItem(key,JSON.stringify(state));return true;} catch {return false;} }
function log(text) {state.activity.unshift({text,date:new Date().toISOString()});state.activity=state.activity.slice(0,20);}
function element(tag,text,className) {const node=document.createElement(tag);node.textContent=text;if(className)node.className=className;return node;}
function filteredTickets() {
  const query = $('#search').value.trim().toLowerCase();
  const status = $('#status-filter').value;
  const priority = $('#priority-filter').value;
  return state.tickets.filter(ticket => `${ticket.id} ${ticket.title} ${ticket.requester}`.toLowerCase().includes(query) && (status==='all'||ticket.status===status) && (priority==='all'||ticket.priority===priority));
}
function render() {
  const count = status => state.tickets.filter(ticket=>ticket.status===status).length;
  $('#total').textContent=state.tickets.length;$('#open').textContent=count('Aberto');$('#progress').textContent=count('Em andamento');$('#resolved').textContent=count('Resolvido');$('#rate').textContent=`${state.tickets.length?Math.round(count('Resolvido')/state.tickets.length*100):0}% do total`;
  const bars=$('#bars');bars.replaceChildren();
  for(const category of ['Hardware','Software','Rede','Acesso']) {
    const n=state.tickets.filter(ticket=>ticket.category===category).length;
    const row=element('div','');const label=element('div','','bar-label');label.append(element('span',category),element('b',String(n)));
    const track=element('div','','track');const fill=element('div','','fill');fill.style.width=`${state.tickets.length?n/state.tickets.length*100:0}%`;track.append(fill);row.append(label,track);bars.append(row);
  }
  const activity=$('#activity-list');activity.replaceChildren();
  state.activity.slice(0,4).forEach(item=>{const li=element('li',item.text);li.append(element('small',new Date(item.date).toLocaleString('pt-BR')));activity.append(li);});
  const tickets=filteredTickets();$('#results').textContent=`${tickets.length} chamado(s) encontrado(s)`;
  const tbody=$('#ticket-rows');tbody.replaceChildren();
  for(const ticket of tickets){
    const tr=document.createElement('tr');const title=element('td','');title.append(element('small',`#${ticket.id}`),element('b',ticket.title));tr.append(title,element('td',ticket.requester),element('td',ticket.category));
    for(const value of [ticket.priority,ticket.status]){const td=element('td','');const pill=element('span',value,'pill');pill.dataset.value=value;td.append(pill);tr.append(td);}
    const td=element('td','');const button=element('button','Editar','close');button.dataset.id=ticket.id;button.setAttribute('aria-label',`Editar chamado ${ticket.id}`);td.append(button);tr.append(td);tbody.append(tr);
  }
  if(!tickets.length){const tr=element('tr','');const td=element('td','Nenhum chamado encontrado.');td.colSpan=6;tr.append(td);tbody.append(tr);}
}
function openForm(ticket) {editingId=ticket?.id??null;form.reset();form.querySelector('.status').textContent='';$('#dialog-title').textContent=ticket?`Editar chamado #${ticket.id}`:'Novo chamado';$('#delete-ticket').hidden=!ticket;if(ticket)for(const field of ['title','requester','category','priority','status'])form.elements[field].value=ticket[field];dialog.showModal();}
$('#new-ticket').addEventListener('click',()=>openForm());$('#close-dialog').addEventListener('click',()=>dialog.close());
$('#ticket-rows').addEventListener('click',event=>{const button=event.target.closest('[data-id]');if(button)openForm(state.tickets.find(ticket=>ticket.id===Number(button.dataset.id)));});
form.addEventListener('submit',event=>{event.preventDefault();const data=Object.fromEntries(new FormData(form));data.title=data.title.trim();data.requester=data.requester.trim();if(!data.title||!data.requester){form.querySelector('.status').textContent='Preencha todos os campos.';return;}if(editingId===null){const id=state.nextId++;state.tickets.unshift({id,...data});log(`Chamado #${id} criado`);}else{const ticket=state.tickets.find(ticket=>ticket.id===editingId);Object.assign(ticket,data);log(`Chamado #${editingId} atualizado`);}const persisted=save();dialog.close();render();if(!persisted)$('#results').textContent+=' · Alteração não persistida.';});
$('#delete-ticket').addEventListener('click',()=>{if(editingId===null||!confirm('Excluir este chamado?'))return;state.tickets=state.tickets.filter(ticket=>ticket.id!==editingId);log(`Chamado #${editingId} excluído`);const persisted=save();dialog.close();render();if(!persisted)$('#results').textContent+=' · Alteração não persistida.';});
$('#search').addEventListener('input',render);$('#status-filter').addEventListener('change',render);$('#priority-filter').addEventListener('change',render);
$('#reset').addEventListener('click',()=>{if(!confirm('Restaurar os dados iniciais? As alterações locais serão removidas.'))return;state=initialState();const persisted=save();$('#search').value='';$('#status-filter').value='all';$('#priority-filter').value='all';render();if(!persisted)$('#results').textContent+=' · Alteração não persistida.';});
$('#export').addEventListener('click',()=>{
  // Escape quotes and neutralize formula-like values before CSV export.
  const csvCell=value=>{let text=String(value);if(/^[\s]*[=+@-]/.test(text)||/^[\t\r\n]/.test(text))text="'"+text;return '"'+text.replaceAll('"','""')+'"';};
  const rows=[['ID','Título','Solicitante','Categoria','Prioridade','Status'],...filteredTickets().map(t=>[t.id,t.title,t.requester,t.category,t.priority,t.status])];
  const blob=new Blob(['\uFEFF'+rows.map(row=>row.map(csvCell).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='deskflow-chamados.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
render();
