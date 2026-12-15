/* En enkelt afspiller ad gangen, også ved hurtig bladring i læseren. */
(() => {
  'use strict';
  const engine=window.speechSynthesis;
  if(!engine||!window.SpeechSynthesisUtterance)return;
  const speaker='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg>';
  let active=null;
  function stop(){
    if(!active)return;
    const player=active;
    active=null;
    player.reset();
    engine.cancel();
  }
  function sentences(article){
    const text=[];
    for(const node of article.querySelectorAll('h1,.manchet,.reader-deck,.article-section h2,.article-section p,.reader-callout:not(details),:scope > h2,:scope > p:not(.note),:scope > .boks:not(details)')){
      if(node.querySelector('.kilde')||node.closest('.more-stories'))continue;
      const copy=node.cloneNode(true);
      copy.querySelectorAll('.section-index,[aria-hidden=true],button').forEach(el=>el.remove());
      copy.querySelectorAll('br,strong,h2,li').forEach(el=>el.after(' '));
      const line=copy.textContent.trim().replace(/\s+/g,' ');
      if(!line)continue;
      for(let part of line.split(/(?<=[.!?])\s+(?=[A-ZÆØÅ0-9])/u)){
        while(part.length>200){
          const end=part.lastIndexOf(' ',190);
          const cut=end>50?end:190;
          text.push(part.slice(0,cut));part=part.slice(cut).trimStart();
        }
        if(part)text.push(part);
      }
    }
    return text;
  }
  function create(source,short=false){
    const bar=document.createElement('div');
    bar.className='listen';
    bar.innerHTML='<button type="button" class="listen-play">'+speaker+'<span></span></button><button type="button" class="listen-stop" hidden>Stop</button><small role="status"></small>';
    const label=bar.querySelector('span'),play=bar.firstChild,end=bar.querySelector('.listen-stop'),note=bar.lastChild;
    const initial=short?'Lyt':'Læs højt';
    let index=0,parts=[],paused=false,utterance=null,controller=null;
    label.textContent=initial;
    const player={reset(){
      controller?.abort();controller=null;
      utterance=null;paused=false;index=0;parts=[];
      label.textContent=initial;end.hidden=true;note.textContent='';play.disabled=false;
    }};
    function failed(message){
      if(active!==player)return;
      stop();note.textContent=message;
    }
    function next(){
      if(active!==player||paused)return;
      if(index===parts.length){stop();return;}
      const voice=engine.getVoices().filter(v=>/^da(-|_|$)/i.test(v.lang)).sort((a,b)=>Number(b.localService)-Number(a.localService))[0];
      const u=new SpeechSynthesisUtterance(parts[index]);
      u.lang='da-DK';
      if(voice)u.voice=voice;
      u.onend=()=>{if(utterance===u){index++;next();}};
      u.onerror=()=>{if(utterance===u)failed('Oplæsning mislykkedes. Tjek den danske stemme på enheden.');};
      utterance=u;
      engine.speak(u);
    }
    play.onclick=async()=>{
      if(active===player){
        paused=!paused;
        if(paused){utterance=null;engine.cancel();label.textContent='Fortsæt';}
        else{label.textContent='Pause';next();}
        return;
      }
      stop();active=player;end.hidden=false;
      try{
        let article=source;
        if(typeof source==='string'){
          label.textContent='Henter…';play.disabled=true;
          controller=new AbortController();
          const responseSignal=controller.signal;
          const response=await fetch(source,{signal:responseSignal});
          if(!response.ok)throw Error();
          const template=document.createElement('template');
          template.innerHTML=await response.text();
          if(active!==player||controller?.signal!==responseSignal)return;
          article=template.content.querySelector('main');
        }
        parts=sentences(article);
        if(!parts.length)throw Error();
        play.disabled=false;label.textContent='Pause';next();
      }catch(error){if(error.name!=='AbortError')failed('Artiklen kunne ikke læses op. Prøv igen.');}
    };
    end.onclick=stop;
    return bar;
  }
  function attach(area){
    stop();
    const meta=area.querySelector('.story-meta,.kicker');
    if(!meta)return;
    const bar=create(area);
    if(area.id==='artikeltekst')area.querySelector('.mag-back')?.append(bar);
    else meta.after(bar);
  }
  window.AILyd={attach,stop,create};
  const page=document.getElementById('artikeltekst');
  if(page)attach(page);
  window.addEventListener('pagehide',stop);
})();
