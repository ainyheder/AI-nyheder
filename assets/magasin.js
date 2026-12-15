/* Delte læserfunktioner. Ingen konti eller eksterne forespørgsler. */
(() => {
  "use strict";
  const paths = {
    gem:'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z',
    hjem:'M3 4h15v14a2 2 0 0 0 4 0V8h-4M3 4v14a2 2 0 0 0 2 2h15M7 8h7M7 12h7M7 16h4',
    modeller:'m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
    vaerktoej:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM17.5 14v7M14 17.5h7',
    soeg:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
    kryds:'M6 6l12 12M18 6 6 18',
    lyn:'M14 2 4 14h7l-1 8 10-12h-7z',
    pil:'M4 12h16m-7-7 7 7-7 7',
    ur:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
    penge:'M12 2v20M17 7c0-4-10-4-10 1 0 5 10 3 10 8 0 5-10 5-10 1',
    tal:'M5 19v-5m7 5V5m7 14V9',
    pause:'M8 5v14M16 5v14', start:'M6 4v16l13-8z'
  };
  const icon = key => `<svg class="mag-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`;
  const make = (tag, cls, text) => {
    const el=document.createElement(tag);
    el.className=cls;
    if(text) el.textContent=text;
    return el;
  };
  const home=document.body.classList.contains('news-home');
  const validPath = value => typeof value==='string' && /^\/artikel\/[a-zA-Z0-9_-]+\.html$/.test(value);
  const key='gemteArtikler';
  const read = () => {
    try {
      const data=JSON.parse(localStorage.getItem(key)||'[]');
      return Array.isArray(data)?data.filter(a=>validPath(a?.path)&&typeof a.title==='string'&&a.title.trim()):[];
    } catch {return [];}
  };
  let saved=read();
  const notice=make('div','mag-notice');
  notice.setAttribute('role','status');
  document.body.append(notice);
  let timer;
  function notify(message){
    (document.querySelector('dialog[open]')||document.body).append(notice);
    notice.textContent=message;
    clearTimeout(timer);
    timer=setTimeout(()=>{notice.textContent='';},2500);
  }
  function panel(title,cls) {
    const dialog=make('dialog','mag-panel '+cls);
    dialog.setAttribute('aria-label',title);
    const top=make('div','mag-top');
    const close=make('button','mag-close');
    close.innerHTML=icon('kryds');
    close.setAttribute('aria-label','Luk '+title.toLowerCase());
    close.addEventListener('click',()=>dialog.close());
    top.append(make('h2','',title),close);
    const content=make('div','mag-content');
    dialog.append(top,content);
    dialog.addEventListener('click',e=>{
      if(e.target!==dialog)return;
      const rect=dialog.getBoundingClientRect();
      if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) dialog.close();
    });
    document.body.append(dialog);
    return {dialog,content};
  }
  const shelf=panel('Gemte artikler','mag-shelf');
  function renderShelf(){
    const {content}=shelf;
    content.replaceChildren();
    if(!saved.length){
      const empty=make('div','mag-empty');
      empty.innerHTML=icon('gem');
      empty.append(make('h3','','Din læseliste er tom'),make('p','','Tryk på bogmærket ved en historie for at gemme den her.'));
      content.append(empty);
    }
    for(const entry of saved){
      const row=make('div','mag-entry');
      const link=make('a','',entry.title);
      link.href=entry.path;
      const remove=make('button','mag-remove');
      remove.setAttribute('aria-label','Fjern '+entry.title);
      remove.innerHTML=icon('kryds');
      remove.addEventListener('click',()=>{
        const index=saved.indexOf(entry);
        if(commit(saved.filter(a=>a.path!==entry.path))){
          const buttons=content.querySelectorAll('button');
          (buttons[index]||buttons[index-1]||shelf.dialog.querySelector('.mag-close')).focus();
        }
      });
      row.append(link,remove);
      content.append(row);
    }
    content.append(make('p','mag-hint','Listen gemmes kun i denne browser.'));
  }
  function sync(){
    const keys=new Set(saved.map(a=>a.path));
    for(const btn of document.querySelectorAll('[data-save-path]')){
      const on=keys.has(btn.dataset.savePath);
      btn.setAttribute('aria-pressed',String(on));
      btn.title=on?'Fjern fra gemte':'Gem til senere';
      btn.setAttribute('aria-label',btn.title+' · '+btn.dataset.saveTitle);
      const caption=btn.querySelector('span');
      if(caption)caption.textContent=on?'Gemt':'Gem';
    }
    for(const btn of document.querySelectorAll('[data-shelf]')){
      btn.classList.toggle('has-saved',saved.length>0);
      btn.setAttribute('aria-label',`Gemte artikler (${saved.length})`);
    }
    if(shelf.dialog.open)renderShelf();
  }
  function commit(list){
    try {localStorage.setItem(key,JSON.stringify(list));}
    catch {notify('Kunne ikke gemme ændringen. Tjek browserens lagerplads og indstillinger.');return false;}
    saved=list;
    sync();
    return true;
  }
  function saveButton(url,title,caption=false){
    const path='/'+String(url||'').replace(/^\//,'');
    if(!validPath(path))return null;
    const btn=make('button','mag-save');
    btn.type='button';
    btn.dataset.savePath=path;
    btn.dataset.saveTitle=title;
    btn.innerHTML=icon('gem')+(caption?'<span></span>':'');
    btn.addEventListener('click',()=>{
      const current=read();
      const on=current.some(a=>a.path===path);
      if(commit(on?current.filter(a=>a.path!==path):[{path,title},...current]))
        notify(on?'Fjernet fra gemte':'Gemt i din læseliste');
    });
    return btn;
  }
  function refresh(){saved=read();sync();}
  window.addEventListener('storage',e=>{if(!e.key||e.key===key)refresh();});
  window.addEventListener('pageshow',refresh);
  function openShelf(){
    refresh();renderShelf();
    shelf.dialog.showModal();
    shelf.dialog.scrollTop=0;
  }
  const nav=make('nav','mag-dock');
  nav.setAttribute('aria-label','Genveje');
  const items=[['hjem','Nyheder','/'],['modeller','Modeller','/modeller.html'],['vaerktoej','Værktøjer','/vaerktoejer.html'],['soeg','Søg','/#soeg'],['gem','Gemte']];
  for(const [name,label,url] of items){
    const item=make(url?'a':'button','');
    item.innerHTML=icon(name);
    item.append(make('span','',label));
    if(url){
      item.href=url;
      if(name!=='soeg' && (location.pathname===url||(home&&name==='hjem')))item.setAttribute('aria-current','page');
      if(home&&name==='soeg')item.addEventListener('click',e=>{
        e.preventDefault();
        const button=document.getElementById('soegeKnap');
        if(button.getAttribute('aria-expanded')!=='true')button.click();
        document.getElementById('soegePanel').scrollIntoView({block:'start',behavior:'instant'});
        document.getElementById('soeg').focus({preventScroll:true});
      });
      if(home&&name==='hjem')item.addEventListener('click',e=>{
        e.preventDefault();
        document.getElementById('nulstil').click();
        document.getElementById('lukSoegning').click();
        const menu=document.getElementById('menuKnap');
        if(menu.getAttribute('aria-expanded')==='true')menu.click();
        window.scrollTo({top:0,behavior:'instant'});
      });
    }else{
      item.dataset.shelf='';
      item.addEventListener('click',openShelf);
    }
    nav.append(item);
  }
  document.body.append(nav);
  const header=document.querySelector('.header-actions');
  if(header){
    const button=make('button','mag-library');
    button.innerHTML=icon('gem');
    button.dataset.shelf='';
    button.title='Gemte artikler';
    button.addEventListener('click',openShelf);
    header.prepend(button);
  }

  // Kun entydige firmanavne og produktnavne fra rubrikken.
  const brands=[
    ['openai','OpenAI',/\b(?:OpenAI|ChatGPT|Codex|DALL·E|Sora)\b|\bGPT-\d/i],
    ['google','Google',/\b(?:Google|Gemini|DeepMind|SynthID|Veo)\b/i],
    ['anthropic','Anthropic',/\b(?:Anthropic|Claude)\b/i],
    ['meta','Meta',/\b(?:Meta|Facebook|Instagram|WhatsApp|Llama)\b/i],
    ['apple','Apple',/\b(?:Apple|Siri|iPhone|iPad|macOS)\b/i],
    ['microsoft','Microsoft',/\b(?:Microsoft|Copilot|Azure|Xbox)\b/i],
    ['perplexity','Perplexity',/\bPerplexity\b/i],['nvidia','Nvidia',/\bNvidia\b/i],
    ['deepseek','DeepSeek',/\bDeepSeek\b/i],['mistral','Mistral',/\bMistral\b/i],
    ['qwen','Qwen',/\bQwen\b/i],['xai','xAI',/\b(?:xAI|Grok)\b/i]
  ];
  function mark(title){
    let best=null,first=Infinity;
    for(const [id,name,re] of brands){
      const pos=title.search(re);
      if(pos>=0&&pos<first){best=[id,name];first=pos;}
    }
    if(!best)return;
    const img=make('img','mag-logo');
    img.src='/assets/maerker/'+best[0]+'.svg';
    img.alt=img.title=best[1];
    img.width=img.height=23;
    return img;
  }
  // Stop bevægelse uden for skærmen, især på lange mobilforsider.
  const monitor=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const entry of entries)entry.target.classList.toggle('mag-offscreen',!entry.isIntersecting);
  }):null;
  function cards(){
    monitor?.disconnect();
    for(const art of document.querySelectorAll('.lead-story,.feature-story,.story-light'))monitor?.observe(art);

    for(const link of document.querySelectorAll('.story-link')){
      const article=link.closest('article');
      if(article.dataset.enhanced)continue;
      article.dataset.enhanced='yes';
      const btn=saveButton(link.getAttribute('href'),link.textContent);
      if(btn)article.append(btn);
      const logo=mark(link.textContent);
      if(logo)article.querySelector('.story-topline').prepend(logo);
    }
    sync();
  }
  function metrics(area) {
    for(const dd of area.querySelectorAll('.article-metrics dd')){
      const value=dd.textContent.trim();
      const percent=value.match(/^(\d+(?:[,.]\d+)?)\s*%$/);
      const number=percent?Number(percent[1].replace(',','.')):NaN;
      const graphic=make('span','mag-metric');
      graphic.setAttribute('aria-hidden','true');
      if(number>=0&&number<=100){
        graphic.classList.add('mag-ring');
        graphic.style.setProperty('--share',number+'%');
      }else{
        const type=/dollar|kroner|euro|kr[.]|[$€]/i.test(value)?'penge':/sekund|minut|timer?|\bms\b|dage|uger|måneder/i.test(value)?'ur':/×|\d+x\b/.test(value)?'lyn':'tal';
        graphic.innerHTML=icon(type);
      }
      dd.classList.toggle('long-number',value.length>12);
      dd.before(graphic);
    }
  }
  function reader(area,a){
    const btn=saveButton(a.side,a.rubrik,true);
    if(btn)area.querySelector('.reader-actions').prepend(btn);
    metrics(area);sync();
  }
  if(document.getElementById('artikeltekst')){
    const area=document.getElementById('artikeltekst');
    const btn=saveButton(location.pathname,area.querySelector('h1')?.textContent,true);
    const back=area.querySelector('.article-back');
    if(btn&&back){
      const bar=make('div','mag-back');
      back.before(bar);bar.append(back,btn);
    }
    metrics(area);
  }
  window.AIMagasin={make,panel,brands,validPath,notify};
  if(home){
    const quick=panel('AI på 30 sekunder','mag-quick');
    const open=document.getElementById('kortFortalt');
    open.innerHTML=icon('lyn')+'AI på 30 sekunder';
    open.addEventListener('click',()=>{quick.dialog.showModal();quick.dialog.scrollTop=0;});
    const motion=document.getElementById('lysKnap');
    const updateMotion=()=>{
      const stopped=document.body.classList.contains('mag-still');
      motion.innerHTML=icon(stopped?'start':'pause');
      motion.title=stopped?'Start lysbevægelse':'Sæt lysbevægelse på pause';
      motion.setAttribute('aria-label',motion.title);
    };
    motion.addEventListener('click',()=>{document.body.classList.toggle('mag-still');updateMotion();});
    updateMotion();
    window.AIMagasin={...window.AIMagasin,cards,reader,brief(stories){
      quick.content.replaceChildren();
      open.hidden=!stories.length;
      motion.hidden=!stories.length;
      stories.slice(0,3).forEach((a,i)=>{
        const link=make('a','mag-brief-link');
        const target=document.querySelectorAll('#udvalgte .story-link')[i];
        link.href=target.href;
        link.append(make('span','mag-index','0'+(i+1)),make('h3','',a.rubrik),make('p','',a.resume_da));
        link.insertAdjacentHTML('beforeend',icon('pil'));
        link.addEventListener('click',e=>{
          if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
          e.preventDefault();quick.dialog.close();
          document.querySelectorAll('#udvalgte .story-link')[i].click();
        });
        quick.content.append(link);
      });
    }};
  }
  sync();
})();
