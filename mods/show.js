/* Packhold & Stowhold: pick a mod, a menu and a part of it. Texts and pictures come from data.js. */
(function(){
  const root=document.getElementById('ps');if(!root||typeof PS_SHOW==='undefined')return;
  const at={mod:'packhold',group:0,item:2,dot:-1},$=k=>root.querySelector('.ps-'+k);
  const t=(s,name)=>{const d=PS_LANG[document.documentElement.lang];return ((d&&d[s])||s).replace('{}',name)};
  const btn=(on,text,attrs)=>`<button type="button" aria-pressed="${on}" ${attrs}>${text}</button>`;
  root.innerHTML='<div class="ps-mods"></div><div class="ps-lab"><div class="ps-chips" role="group"></div><div class="ps-view"><div class="ps-tabs" role="group"></div><div class="ps-pic"></div><div class="ps-say" aria-live="polite"></div></div></div><div class="ps-btns"></div><p class="ps-note"></p><h3 class="ps-h"></h3><div class="ps-feats"></div>';
  function draw(){
    const mod=PS_SHOW[at.mod],group=mod.groups[at.group],item=group.items[at.item],dots=item.dots?mod.dots:[],d=dots[at.dot];
    root.parentNode.parentNode.style.setProperty('--ps',mod.color);
    $('chips').setAttribute('aria-label',t('What to look at'));$('tabs').setAttribute('aria-label',t('Kind of menu'));
    $('mods').innerHTML=Object.entries(PS_SHOW).map(([k,m])=>`<button type="button" class="ps-mod" style="--c:${m.color}" data-mod="${k}" aria-pressed="${k===at.mod}"><img src="mods/${m.pic}" alt="" loading="lazy"><span><b>${m.name}</b><small>${t(m.say)}</small></span></button>`).join('');
    $('tabs').innerHTML=mod.groups.map((g,i)=>btn(i===at.group,t(g.name),`data-g="${i}"`)).join('');
    $('chips').innerHTML=group.items.map((x,i)=>btn(i===at.item,x.name,`data-i="${i}"`)).join('');
    $('pic').style.setProperty('--r2',item.w+'/'+item.h);
    $('pic').innerHTML=`<img src="mods/${item.file}" width="${item.w}" height="${item.h}" alt="${t('The {} menu in the game',item.name)}" loading="lazy">`+dots.map(([x,y,n],i)=>`<button type="button" data-d="${i}" style="left:${x}%;top:${y}%" aria-label="${t(n)}" aria-pressed="${i===at.dot}"></button>`).join('');
    $('say').innerHTML=`<div><h3>${d?t(d[2]):item.name}</h3><p>${t(d?d[3]:item.say)}</p></div>`+(!d&&item.world?`<img src="mods/${item.world}" alt="${t('The {} in the world',item.name)}" loading="lazy">`:'');
    $('btns').innerHTML=`<a class="btn" href="${mod.guide}">${t('Open the full guide')}</a><a class="btn ghost" href="${mod.curse}" target="_blank" rel="noopener">${t('Get {} on CurseForge',mod.name)}</a>`;
    $('note').textContent=t('Every picture is from the game and shows the newest version, which comes to CurseForge soon.');
    $('h').textContent=t('What {} does',mod.name);
    $('feats').innerHTML=mod.feats.map(([p,h,s])=>`<div class="ps-feat"><img src="mods/${p}" alt="" loading="lazy"><div><h3>${t(h)}</h3><p>${t(s)}</p></div></div>`).join('');
  }
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const {mod,g,i,d}=b.dataset,c=$('chips'),x=c.scrollLeft,y=c.scrollTop;
    if(mod)Object.assign(at,{mod,group:0,item:2,dot:-1});
    else if(g)Object.assign(at,{group:+g,item:0,dot:-1});
    else if(i)Object.assign(at,{item:+i,dot:-1});
    else if(d)at.dot=at.dot===+d?-1:+d;
    draw();if(window.sfx)sfx('tick');
    if(!mod&&!g){c.scrollLeft=x;c.scrollTop=y}else c.scrollLeft=c.scrollTop=0;
    const same=mod?`[data-mod="${mod}"]`:g?`[data-g="${g}"]`:i?`[data-i="${i}"]`:`[data-d="${d}"]`;
    root.querySelector(same).focus({preventScroll:true});
  });
  new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  draw();
})();
