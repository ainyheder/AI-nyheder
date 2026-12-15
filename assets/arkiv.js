(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const {make}=window.AIMagasin;
  const normal=s=>s.toLocaleLowerCase('da').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const day=new Intl.DateTimeFormat('da-DK',{day:'numeric',month:'short',year:'numeric'});
  const month=new Intl.DateTimeFormat('da-DK',{month:'long',year:'numeric'});
  const count=n=>n.toLocaleString('da-DK');
  const controls=['query','category','month'];
  let rows=[],matches=[],shown=0;
  function append(){
    const first=shown;
    const fragment=document.createDocumentFragment();
    for(const row of matches.slice(shown,shown+20)){
      const item=make('article','hit');
      const time=make('time','',row.dato?day.format(new Date(row.dato)):'');
      time.dateTime=row.dato;
      const detail=make('div','hit-copy');
      const heading=make('h2','');
      const link=make('a','',row.rubrik);
      link.href='/artikel/'+row.id+'.html';
      heading.append(link);
      detail.append(make('span','category',row.kategori),heading,make('p','',row.resume));
      item.append(time,detail);
      if(window.AILyd)item.append(window.AILyd.create(link.pathname,true));
      fragment.append(item);shown++;
    }
    $('hits').append(fragment);
    $('more').hidden=shown>=matches.length;
    if(first)$('hits').children[first]?.querySelector('a').focus({preventScroll:true});
  }
  function render(){
    window.AILyd?.stop();
    const terms=normal($('query').value).split(' ').filter(Boolean);
    const cat=$('category').value,m=$('month').value;
    matches=rows.filter(r=>(!cat||r.kategori===cat)&&(!m||r.dato.startsWith(m))&&terms.every(w=>r.text.includes(w)));
    const params=new URLSearchParams();
    for(const field of controls)if($(field).value)params.set(field,$(field).value);
    history.replaceState(null,'',location.pathname+(params.toString()?'#'+params:''));
    $('clear').hidden=!params.toString();
    $('result').textContent=matches.length?count(matches.length)+(matches.length===1?' historie':' historier')+' · nyeste først':'Ingen historier fundet. Prøv et andet ord eller en anden måned.';
    $('hits').replaceChildren();shown=0;append();
  }
  async function load(){
    try{
      const response=await fetch('/data/arkiv.json',{cache:'no-cache'});
      if(!response.ok)throw Error();
      const data=await response.json();
      rows=data.filter(a=>a&&typeof a.id==='string'&&/^[a-zA-Z0-9_-]+$/.test(a.id)&&a.rubrik&&Number.isFinite(Date.parse(a.dato)))
        .map(row=>({...row,text:normal([row.rubrik,row.resume,row.kategori].join(' '))}));
      if(!rows.length)throw Error();
      const start=rows.at(-1).dato,end=rows[0].dato;
      $('interval').textContent=count(rows.length)+' historier · '+month.format(new Date(start))+' – '+month.format(new Date(end));
      const categories=[...new Set(rows.map(r=>r.kategori))].filter(Boolean).sort((a,b)=>a.localeCompare(b,'da'));
      for(const cat of categories)$('category').add(new Option(cat,cat));
      for(const key of new Set(rows.map(r=>r.dato.slice(0,7))))$('month').add(new Option(month.format(new Date(key+'-01')),key));
      const params=new URLSearchParams(location.hash.slice(1)||location.search);
      for(const field of controls)if(params.has(field))$(field).value=params.get(field).slice(0,160);
      render();
      $('query').oninput=render;
      $('category').onchange=$('month').onchange=render;
      $('clear').onclick=()=>{for(const field of controls)$(field).value='';render();$('query').focus();};
      $('more').onclick=append;
    }catch{
      $('result').textContent='Arkivet kunne ikke hentes. ';
      const retry=make('button','','Prøv igen');retry.onclick=()=>location.reload();$('result').append(retry);
    }
  }
  document.querySelector('form').onsubmit=e=>{e.preventDefault();$('query').blur();};
  load();
})();
