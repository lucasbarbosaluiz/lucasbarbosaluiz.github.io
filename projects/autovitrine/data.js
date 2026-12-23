const Catalog = (() => {
  // Valores e especificações ilustrativos, não são anúncios reais.
  const vehicles = [
    {id:'gol',make:'Volkswagen',name:'Gol',trim:'1.6 MSI',type:'Hatch',year:2020,km:64000,gear:'Manual',price:52900},
    {id:'onix',make:'Chevrolet',name:'Onix',trim:'1.0 Turbo LT',type:'Hatch',year:2022,km:42000,gear:'Automático',price:72900},
    {id:'renegade',make:'Jeep',name:'Renegade',trim:'1.3 Turbo',type:'SUV',year:2023,km:31000,gear:'Automático',price:99900},
    {id:'ka',make:'Ford',name:'Ka',trim:'1.0 SE',type:'Hatch',year:2019,km:78000,gear:'Manual',price:47900},
    {id:'sandero',make:'Renault',name:'Sandero',trim:'1.0 Zen',type:'Hatch',year:2021,km:51000,gear:'Manual',price:54900},
    {id:'virtus',make:'Volkswagen',name:'Virtus',trim:'1.6 MSI',type:'Sedã',year:2021,km:56000,gear:'Automático',price:76900}
  ];
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function select({ query='',type='all',budget='all',sort='recommended',favoritesOnly=false,favorites=[] } = {}) {
    const list = vehicles.filter(v => norm(v.make+' '+v.name+' '+v.trim).includes(norm(query.trim())) &&
      (type==='all'||v.type===type) && (budget==='all'||v.price<=Number(budget)) && (!favoritesOnly||favorites.includes(v.id)));
    if(sort==='priceAsc') list.sort((a,b)=>a.price-b.price);
    if(sort==='priceDesc') list.sort((a,b)=>b.price-a.price);
    if(sort==='yearDesc') list.sort((a,b)=>b.year-a.year);
    return list;
  }
  return {vehicles,select};
})();
if(typeof module!=='undefined') module.exports=Catalog;
