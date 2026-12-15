/* Udgavens emner, illustrationer og læserens egne valg. */
(() => {
  'use strict';
  const {make,panel,brands,validPath}=window.AIMagasin;
  const themes=[
    ['video','Video og billeder',/video|billede|animation|sora\b|veo\b/i],
    ['lyd','Tale og musik',/lyd|talegenkend|samtale|stemme|transcri|spotify|musik/i],
    ['robot','Robotter',/robot|humanoid/i],
    ['kode','Programmering',/\bkode|codex|github|programmer|software|udviklere/i],
    ['agenter','AI-agenter',/agent|copilot|skydive/i],
    ['sikkerhed','Sikkerhed',/cyber|sikker|sikrere|angreb|hack|sårbar|misbrug/i],
    ['chip','Chips og datacentre',/chip|datacentr|datacenter|gpu\b|nvidia/i],
    ['data','Data og rettigheder',/data(?!cent)|samtykke|ophavsret|privatliv|rettighed|ai-træning/i]
  ];
  const categories=['Lanceringer','Hverdags-AI','Penge & marked','Forskning','Politik & jura','Samfund & etik'];
  const groups=[['Virksomheder og modeller',brands],['Emner',themes],['Kategorier',categories.map(c=>[c,c])]];
  const title=a=>a.rubrik||a.titel||'';
  const matches=(a,terms)=>terms.filter(([, ,re])=>re.test(title(a))).map(([id])=>id);
  const topics=a=>[...matches(a,brands),...matches(a,themes),a.kategori].filter(Boolean);
  const path=a=>'/'+String(a.side||'').replace(/^\//,'');
  const palettes={
    'Lanceringer':['lysring','silke','hvirvel'], 'Hverdags-AI':['spiral','silke','solvind'],
    'Politik & jura':['soejler','netvaerk','soejler'], 'Samfund & etik':['netvaerk','planet','spiral'],
    'Penge & marked':['marked','solvind','marked'], Forskning:['atom','planet','hvirvel']
  };
  function artwork(a,card=false){
    let hash=0;
    for(const c of title(a))hash=(Math.imul(hash,31)+c.charCodeAt(0))>>>0;
    const pool=palettes[a.kategori]||['lysring','hvirvel','planet'];
    const topic=matches(a,themes)[0];
    const motif=({lyd:'signal',chip:'chip',robot:'chip',video:'silke',sikkerhed:'netvaerk',kode:'chip',agenter:'lysring'})[topic]||pool[hash%pool.length];
    const src='/assets/lys/'+motif;
    const img=make('img',card?'story-light':'top reader-image topic-art');
    img.alt='';img.decoding='async';
    if(card)img.loading='lazy';
    img.style.filter='hue-rotate('+((hash%81)-40)+'deg)';
    if(hash&256)img.style.transform='scaleX(-1)';
    img.sizes=card?'auto, (max-width:650px) 100vw, (max-width:960px) 46vw, 460px':'(max-width:650px) 100vw, 400px';
    img.srcset=src+'.webp 896w, '+src+'-1600.webp 1600w';
    img.src=src+'.webp';
    return img;
  }
  function illustrate(area,a){
    const intro=area.querySelector('.article-intro,.reader-intro');
    const original=intro.querySelector('img');
    if(!original)intro.prepend(artwork(a));
    else original.addEventListener('error',()=>intro.prepend(artwork(a)),{once:true});
  }
  function related(area,current,stories,open){
    const tags=topics(current);
    const words=new Set(title(current).toLowerCase().match(/[\p{L}0-9]{5,}/gu)||[]);
    const ranked=stories.filter(a=>a.link!==current.link&&validPath(path(a))&&path(a)!==path(current))
      .map(a=>{
        const same=topics(a).filter(t=>tags.includes(t));
        const score=same.reduce((s,t)=>s+(themes.some(([id])=>id===t)?5:t===a.kategori?3:2),0);
        const overlap=(title(a).toLowerCase().match(/[\p{L}0-9]{5,}/gu)||[]).some(w=>words.has(w));
        return {a,score:score && overlap?score+1:score};
      }).filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,3);
    if(!ranked.length)return;
    const box=make('section','more-stories');
    box.append(make('h2','', 'Læs også'));
    for(const {a} of ranked){
      const link=make('a','',title(a));
      link.href=path(a);
      link.append(make('span','','→'));
      if(open)link.addEventListener('click',e=>{
        if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
        e.preventDefault();open(a);
      });
      box.append(link);
    }
    const cta=area.querySelector('.cta');
    if(cta)cta.before(box);else area.append(box);
  }
  function browse(area,current,sequence,go){
    area.ontouchstart=area.ontouchend=area.ontouchcancel=null;
    const i=sequence.indexOf(current);
    if(i<0||sequence.length<2)return;
    const bar=make('nav','story-pager');
    bar.setAttribute('aria-label','Bladr mellem artikler');
    for(const step of [-1,1]){
      const target=sequence[i+step];
      const button=make('button','',step<0?'← Forrige':'Næste →');
      button.disabled=!target;
      if(target){
        button.title=title(target);
        button.addEventListener('click',()=>go(target));
      }
      bar.append(button);
    }
    bar.firstChild.after(make('span','',String(i+1)+' / '+sequence.length));
    area.append(bar);
    let touch=null;
    area.ontouchstart=e=>{
      const p=e.touches[0];
      touch=e.touches.length===1 && p.clientX>32 && p.clientX<innerWidth-32 &&
        !e.target.closest('button,a,summary,input,video') ? p:null;
    };
    area.ontouchcancel=()=>{touch=null;};
    area.ontouchend=e=>{
      if(!touch)return;
      const start=touch;touch=null;
      const p=e.changedTouches[0],dx=p.clientX-start.clientX,dy=p.clientY-start.clientY;
      if(Math.abs(dx)<Math.max(72,innerWidth*.18)||Math.abs(dx)<Math.abs(dy)*2||window.getSelection()?.toString())return;
      const next=sequence[i+(dx<0?1:-1)];
      if(next)go(next);
    };
  }
  const page=document.getElementById('artikeltekst');
  if(page){
    illustrate(page,{rubrik:page.querySelector('h1').textContent,kategori:page.querySelector('.kicker').textContent.split(' · ')[0]});
    // Direkte links viser hele artiklen også uden netadgang til det aktuelle feed.
    fetch('/data/articles.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(data=>{
      if(!Array.isArray(data?.artikler))return;
      const stories=data.artikler.filter(a=>a?.publicering?.status==='godkendt'&&a.rubrik&&validPath(path(a)));
      const current=stories.find(a=>path(a)===location.pathname);
      if(!current)return;
      related(page,current,stories);
      browse(page,current,stories,a=>location.assign(path(a)));
    }).catch(()=>{});
    return;
  }
  // Sammenlign artikel-id'er i to udgaver. Første besøg har ingen historik.
  function sinceLastVisit(stories){
    const ids=stories.map(path).filter(validPath);
    if(!ids.length)return new Set();
    try{
      const previous=JSON.parse(localStorage.getItem('sidsteUdgave')||'null');
      localStorage.setItem('sidsteUdgave',JSON.stringify(ids));
      if(Array.isArray(previous)&&previous.some(validPath))
        return new Set(ids.filter(id=>!previous.includes(id)));
    }catch{}
    return new Set();
  }
  function init(stories,select,personalize){
    const fresh=sinceLastVisit(stories);
    const lookup=new Map(stories.map(a=>[a,new Set(topics(a))]));
    const bar=make('div','discover');
    document.getElementById('nyhedsliste').before(bar);
    function control(text,click){
      const button=make('button','',text);
      button.addEventListener('click',click);bar.append(button);return button;
    }
    if(fresh.size){
      const button=control('Nyt siden sidst · '+fresh.size,()=>select('Nyt siden sidst',a=>fresh.has(path(a))));
      button.className='discover-new';
    }
    const prefs=panel('Mine interesser','preferences');
    const trends=panel('AI-trends','trends');
    const options=new Map(groups.flatMap(([,items])=>items.map(([id,label])=>[id,label])));
    let saved=[],priority=true;
    try{
      const ids=JSON.parse(localStorage.getItem('mineInteresser')||'[]');
      if(Array.isArray(ids))saved=ids.filter(id=>options.has(id));
      priority=localStorage.getItem('personligForside')!=='fra';
    }catch{}
    const matchesSaved=a=>saved.some(id=>lookup.get(a)?.has(id));
    const apply=()=>personalize(priority&&saved.length?matchesSaved:null);
    apply();
    const priorityLabel=make('label','priority-setting');
    const toggle=make('input','');
    toggle.type='checkbox';
    priorityLabel.append(toggle,'Vis mine interesser først på forsiden');
    const prefButton=control('Mine interesser',()=>{
      for(const b of prefs.content.querySelectorAll('button[data-topic]'))
        b.setAttribute('aria-pressed',String(saved.includes(b.dataset.topic)));
      toggle.checked=priority;
      prefs.dialog.showModal();prefs.dialog.scrollTop=0;
    });
    prefButton.setAttribute('aria-haspopup','dialog');
    const trendButton=control('AI-trends',()=>{trends.dialog.showModal();trends.dialog.scrollTop=0;});
    trendButton.setAttribute('aria-haspopup','dialog');
    trendButton.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 18l7-7 4 4 9-10m-7 0h7v7"/></svg>');
    const count=()=>{prefButton.textContent='Mine interesser'+(saved.length?' · '+saved.length:'');};
    count();
    prefs.content.append(make('p','','Vælg det, du vil følge. Dine valg gemmes kun i denne browser.'),priorityLabel);
    trends.content.append(make('p','', 'Antal historier i denne udgave. Navne og produkter tælles én gang pr. overskrift. Vælg en række for at læse historierne.'));
    const matchesId=id=>a=>lookup.get(a)?.has(id);
    for(const [group,items] of groups){
      prefs.content.append(make('h3','',group));
      const chips=make('div','choice-list');
      prefs.content.append(chips);
      for(const [id,label] of items){
        const chip=make('button','',label);
        chip.dataset.topic=id;
        chip.addEventListener('click',()=>chip.setAttribute('aria-pressed',String(chip.getAttribute('aria-pressed')!=='true')));
        chips.append(chip);
      }
      const top=items.map(([id,label])=>({id,label,n:stories.filter(matchesId(id)).length}))
        .filter(item=>item.n).sort((a,b)=>b.n-a.n).slice(0,5);
      if(!top.length)continue;
      trends.content.append(make('h3','',group));
      for(const {id,label,n} of top){
        const b=make('button','trend');
        b.style.setProperty('--extent',100*n/top[0].n+'%');
        b.append(make('span','',label),make('strong','',String(n)));
        b.addEventListener('click',()=>{trends.dialog.close();select(label,matchesId(id));});
        trends.content.append(b);
      }
    }
    const actions=make('div','pref-actions');
    const reset=make('button','','Fravælg alle');
    reset.onclick=()=>prefs.content.querySelectorAll('[data-topic]').forEach(b=>b.setAttribute('aria-pressed','false'));
    const show=make('button','','Gem og vis');
    const only=make('button','','Kun valgte');
    only.title='Gem og vis kun de valgte emner';
    function save(filter){
      saved=[...prefs.content.querySelectorAll('[aria-pressed=true]')].map(b=>b.dataset.topic);
      priority=toggle.checked;
      count();prefs.dialog.close();
      try{
        localStorage.setItem('mineInteresser',JSON.stringify(saved));
        localStorage.setItem('personligForside',priority?'til':'fra');
      }
      catch{window.AIMagasin.notify('Valgene gælder kun, så længe siden er åben.');}
      apply();
      if(filter&&saved.length)select('Mine interesser',matchesSaved);
      else select('',null);
    }
    show.onclick=()=>save(false);
    only.onclick=()=>save(true);
    actions.append(reset,only,show);prefs.content.append(actions);
  }
  window.AIOverblik={init,artwork,illustrate,related,browse};
})();
