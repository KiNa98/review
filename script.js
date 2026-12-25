/* Shared behavior for all five static pages and the standalone preview. */
(function(){
  'use strict';
  function initArchive(root, options={}) {
    const controller = new AbortController(), signal=controller.signal;
    const on=(el,event,fn,opts={})=>el&&el.addEventListener(event,fn,{...opts,signal});
    const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
    const header=$('.site-header');
    const setHeaderHeight=()=>document.documentElement.style.setProperty('--header-height',header.offsetHeight+'px');
    setHeaderHeight();
    on(window,'resize',setHeaderHeight);
    const observer=window.ResizeObserver?new ResizeObserver(setHeaderHeight):null;
    observer?.observe(header);
    const navItems=$$('.nav-item:has(.nav-toggle)'); let current=null,menuTimer;
    function closeMenus(except) {
      navItems.forEach(item=>{
        if(item!==except){item.querySelector('.nav-toggle').setAttribute('aria-expanded','false');item.querySelector('.nav-panel').hidden=true;}
      });
      if(!except) current=null;
    }
    function openMenu(item) {
      closeMenus(item);item.querySelector('.nav-toggle').setAttribute('aria-expanded','true');item.querySelector('.nav-panel').hidden=false;current=item;
    }
    navItems.forEach(item=>{
      const btn=item.querySelector('.nav-toggle');
      on(btn,'click',event=>{event.stopPropagation();clearTimeout(menuTimer);current===item?closeMenus():openMenu(item);});
      on(item,'pointerenter',()=>{if(matchMedia('(hover:hover) and (pointer:fine)').matches){clearTimeout(menuTimer);openMenu(item);}});
      on(item,'pointerleave',()=>{if(matchMedia('(hover:hover) and (pointer:fine)').matches){clearTimeout(menuTimer);menuTimer=setTimeout(()=>{if(current===item)closeMenus();},160);}});
      item.querySelectorAll('a').forEach(link=>on(link,'click',()=>closeMenus()));
    });
    on(document,'click',e=>{if(!e.target.closest('.nav-item'))closeMenus();});
    on(document,'keydown',e=>{if(e.key==='Escape'&&current){const btn=current.querySelector('.nav-toggle');closeMenus();btn.focus();}});
    const input=$('#search'),clear=$('#clear-search'),reset=$('#reset-search'),result=$('#result-count'),noResults=$('#no-results');
    const items=$$('.search-item'),groups=$$('.post-group'),sections=$$('.archive-section');
    const allText=new Map(items.map(e=>[e,e.textContent.replace(/\s+/g,' ').toLowerCase()]));
    function filter() {
      if(!input)return;
      const query=input.value.toLowerCase().trim(), tokens=query.split(/\s+/).filter(Boolean);
      clear.hidden=input.value.length===0;let count=0;
      items.forEach(item=>{
        const match=tokens.every(t=>allText.get(item).includes(t));
        item.hidden=!match;
        if(match)count++;
      });
      groups.forEach(g=>{g.hidden=!!query&&!g.querySelector('.search-item:not([hidden])')});
      sections.forEach(s=>{s.hidden=!!query&&!s.querySelector('.search-item:not([hidden])')});
      noResults.hidden=count!==0||!query;
      result.hidden=!query;result.textContent='검색 결과 '+count+'편';
    }
    if(input){
      on(input,'input',filter);
      on(clear,'click',()=>{input.value='';filter();input.focus();});
      on(reset,'click',()=>{input.value='';filter();input.focus();});
    }
    function targetByHash(hash) {
      if(!hash||hash==='#')return null;
      try{return root.querySelector('#'+CSS.escape(decodeURIComponent(hash.slice(1))));}catch(e){return null;}
    }
    function navigate(hash,scroll=true){
      const target=targetByHash(hash);
      if(!target)return false;
      if(target.closest('[hidden]')&&input){input.value='';filter();}
      // Article links scroll to the card without expanding its review body.
      let detail=target.closest('details');
      while(detail){detail.open=true;detail=detail.parentElement?.closest('details');}
      if(scroll)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
      return true;
    }
    function scrollToTop(){window.scrollTo({top:0,behavior:'smooth'});}
    $$('a[href]').forEach(link=>{
      if(link.hasAttribute('data-copy'))return;
      on(link,'click',e=>{
        if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
        const href=link.getAttribute('href');
        if(options.navigateLink&&options.navigateLink(href)){e.preventDefault();closeMenus();return;}
        if(!href?.startsWith('#')||!targetByHash(href))return;
        e.preventDefault();
        if(location.hash!==href)history.pushState(null,'',href);
        navigate(href);closeMenus();
      });
    });
    if(!options.navigateLink){
      on(window,'hashchange',()=>navigate(location.hash));
      on(window,'popstate',()=>navigate(location.hash));
    }
    if(options.initialHash||(!options.navigateLink&&location.hash)){
      const hash=options.initialHash||location.hash;
      navigate(hash,false);requestAnimationFrame(()=>navigate(hash));
    }
    // Review subsections start closed; users can expand or collapse individually or together.
    $$('.editorial-card').forEach(article=>{
      const sections=[...article.querySelectorAll('details.review-section')];
      const btn=article.querySelector('.toggle-sections');
      if(!btn)return;
      const update=()=>{
        const anyOpen=sections.some(d=>d.open);
        btn.setAttribute('aria-expanded',String(anyOpen));
        btn.textContent=anyOpen?'본문 모두 접기':'본문 모두 펼치기';
      };
      on(btn,'click',()=>{const anyOpen=sections.some(d=>d.open);sections.forEach(d=>d.open=!anyOpen);update();});
      sections.forEach(d=>on(d,'toggle',update));
      update();
    });
    // Images are entirely optional. Cards keep their layouts even if files are absent.
    $$('img[data-src]').forEach(img=>{
      const placeholder=img.parentElement.querySelector('.cover-placeholder');
      const attachment=img.closest('.idea-attachment');
      function showImage(){img.hidden=false;if(placeholder)placeholder.hidden=true;if(attachment)attachment.hidden=false;}
      function hideImage(){img.hidden=true;if(placeholder)placeholder.hidden=false;if(attachment)attachment.hidden=true;}
      on(img,'load',showImage);
      on(img,'error',()=>{
        const fallback=img.dataset.fallbackSrc;
        if(fallback&&img.getAttribute('src')!==fallback){img.src=fallback;return;}
        hideImage();
      });
      // Display:none images may remain deferred by lazy loading. Use eager loads for these few local cover files.
      img.loading='eager';img.src=img.dataset.src;
      if(img.complete&&img.naturalWidth>0)showImage();
    });
    const toast=$('#toast');let toastTimer;
    function announce(message){toast.textContent=message;toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,2600);}
    $$('[data-copy]').forEach(link=>on(link,'click',async e=>{
      e.preventDefault();
      const href=link.getAttribute('href');
      const url=options.shareUrl?options.shareUrl(href):new URL(href,location.href).href;
      try{
        if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(url);
        else {
          const el=document.createElement('textarea');el.value=url;el.style.position='fixed';el.style.opacity='0';document.body.appendChild(el);el.select();
          const ok=document.execCommand('copy');el.remove();if(!ok)throw Error('copy unavailable');
        }
        announce('게시글 링크를 복사했습니다.');
      }catch(err){
        if(options.navigateLink)options.navigateLink(href);
        else {
          const u=new URL(href,location.href);
          if(u.pathname!==location.pathname){location.href=u.href;return;}
          history.pushState(null,'',u.hash);
        }
        announce('주소창에 게시글 링크를 표시했습니다.');
      }
    }));
    const back=$('#back-top');
    function scrollState(){back.hidden=window.scrollY<440;}
    on(document,'scroll',scrollState,{passive:true});scrollState();
    on(back,'click',scrollToTop);
    return {navigate,dispose:()=>{controller.abort();observer?.disconnect();clearTimeout(toastTimer);clearTimeout(menuTimer);}};
  }
  window.initArchive=initArchive;
  // The inline standalone preview uses its own page router.
  if(!window.REVIEW_PREVIEW) {
    initArchive(document, {});
  }
})();
