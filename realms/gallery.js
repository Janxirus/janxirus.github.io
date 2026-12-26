(() => {
  const rows = window.JANXIRUS_REALMS, $ = id => document.getElementById(id);
  const chips = $('chips');
  if (!rows || !chips) return;
  const viewer = $('viewer'), box = $('ba'), range = $('ba-r'), compare = $('cmp');
  const img = $('screen'), vanilla = $('ba-a'), motion = $('theme-motion');
  const tabs = [...viewer.querySelectorAll('.vtab')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const src = path => window.JX_PREVIEW_IMAGES?.[path] || path;
  const labels = {
    en: ['Real textures from the resource pack. Try Compare with vanilla.', 'Drag the handle to compare vanilla with Menu Realms.', 'Pause rotation', 'Play rotation', 'Inventory', 'Chest', 'Furnace'],
    sv: ['Riktiga texturer från resurspaketet. Prova att jämföra med originalet.', 'Dra handtaget för att jämföra originalet med Menu Realms.', 'Pausa rotationen', 'Starta rotationen', 'Inventarium', 'Kista', 'Ugn'],
    ar: ['رسومات فعلية من حزمة الموارد. جرّب المقارنة بالشكل الأصلي.', 'اسحب المقبض لمقارنة الشكل الأصلي مع Menu Realms.', 'أوقف التبديل التلقائي', 'شغّل التبديل التلقائي', 'المخزون', 'الصندوق', 'الفرن']
  };
  let cur = 0, kind = 'inv', comparing = false, auto = false, inView = false, anim;
  let interacting = false;
  const text = () => labels[document.documentElement.lang] || labels.en;
  const kinds = ['inv','chest','furnace'];
  function label() {
    const l=text();
    $('vhint').textContent=l[comparing ? 1 : 0];
    motion.hidden=reduced.matches;
    motion.textContent=l[auto ? 2 : 3];
    motion.setAttribute('aria-pressed',String(auto));
  }
  function stop() { if (auto) {auto=false;label()} }
  function draw(index, follow) {
    cur=index;
    const row=rows[index], screenName=text()[4+kinds.indexOf(kind)];
    [...chips.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===cur)));
    viewer.style.setProperty('--accent',row.color);
    $('tname').textContent=row.name;
    $('vget').href=row.url;
    box.style.setProperty('--h',kind==='chest'?'222':'166');
    vanilla.src=src('realms/vanilla/'+kind+'.png');
    img.src=src('realms/'+row.slug+'/'+kind+'.png');
    img.alt=row.name+' / '+screenName;
    vanilla.alt='Vanilla Minecraft / '+screenName;
    if(follow){
      const b=chips.children[cur];
      if(innerWidth>860){
        if(b.offsetTop<chips.scrollTop) chips.scrollTop=b.offsetTop-4;
        else if(b.offsetTop+b.offsetHeight>chips.scrollTop+chips.clientHeight) chips.scrollTop=b.offsetTop+b.offsetHeight-chips.clientHeight+4;
      } else {
        const c=chips.getBoundingClientRect(), br=b.getBoundingClientRect();
        if(br.left<c.left+6) chips.scrollBy({left:br.left-c.left-6});
        if(br.right>c.right-12) chips.scrollBy({left:br.right-c.right+12});
      }
    }
    if(!reduced.matches) {
      anim?.cancel();
      anim=img.animate([{transform:'scale(.965)',filter:'brightness(1.35) saturate(.65)'},{transform:'scale(1)',filter:'none'}],{duration:270,easing:'ease-out'});
    }
  }
  rows.forEach((r,i)=>{
    const b=document.createElement('button'), dot=document.createElement('i');
    b.type='button'; b.className='chip'; b.id='theme-'+r.slug; b.dataset.realm=r.slug;
    b.style.setProperty('--c',r.color); dot.setAttribute('aria-hidden','true');
    b.append(dot,document.createTextNode(r.name)); b.addEventListener('click',()=>{stop();draw(i,false)});
    chips.append(b);
  });
  tabs.forEach((t,i)=>{
    t.addEventListener('click',()=>{
      stop();kind=t.dataset.kind;
      tabs.forEach(x=>{x.setAttribute('aria-selected',String(x===t));x.tabIndex=x===t?0:-1});
      box.parentElement.setAttribute('aria-labelledby',t.id);draw(cur,false);
    });
    t.tabIndex=i===0?0:-1;
    t.addEventListener('keydown',e=>{
      const delta=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
      if(!delta)return; e.preventDefault();
      const next=tabs[(i+delta+tabs.length)%tabs.length];next.focus();next.click();
    });
  });
  compare.addEventListener('click',()=>{
    stop();comparing=!comparing;compare.setAttribute('aria-pressed',String(comparing));
    box.classList.toggle('on',comparing);range.tabIndex=comparing?0:-1;range.disabled=!comparing;
    box.style.setProperty('--p',comparing?range.value+'%':'0%');label();
  });
  range.addEventListener('input',()=>box.style.setProperty('--p',range.value+'%'));
  motion.addEventListener('click',()=>{auto=!auto;label()});
  viewer.addEventListener('pointerenter',()=>interacting=true);
  viewer.addEventListener('pointerleave',()=>interacting=false);
  chips.addEventListener('pointerdown',stop);
  chips.addEventListener('focusin',stop);
  chips.addEventListener('wheel',stop,{passive:true});
  new IntersectionObserver(([e])=>inView=e.isIntersecting).observe(viewer);
  new MutationObserver(()=>{label();draw(cur,false)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  reduced.addEventListener('change',()=>{if(reduced.matches) stop();label()});
  setInterval(()=>{if(auto&&!comparing&&inView&&!interacting&&!document.hidden)draw((cur+1)%rows.length,true)},2600);
  $('realm-catalog-jump')?.addEventListener('click',()=>{
    stop();
    const catalog=$('realm-catalog');
    if(catalog){catalog.focus({preventScroll:true});catalog.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});}
  });
  label();draw(0,false);
})();
