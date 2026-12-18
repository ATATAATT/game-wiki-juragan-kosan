import { encodeAdMarkup } from './ad-tags.mjs'

export type VendorLoaderOptions = {
  slotName: string
  label: string
  tag: string
  media?: string
  width?: number
  height?: number
  rail?: string
}

function escapeHtmlAttr(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
}

/**
 * Generates a non-blocking, IntersectionObserver-driven lazy ad loader for V3.
 *
 * Key V3 ad-loader safeguards over V2:
 * - Zero eager `<iframe>` in static HTML (passes static SEO & performance gates, never blocks LCP).
 * - Zero main-document `document.write()` (legacy `atOptions` tags mount in isolated same-origin iframes).
 * - Transparent iframe canvas (`background: transparent`) prevents blinding white flashes in dark mode
 *   when creatives are loading, unfilled, or blocked.
 * - Fixed width/height is reserved inside matched media queries so CLS stays 0.
 * - Responsive desktop/mobile pairs (`728x90` vs `320x50`) only mount on matching viewports and never overflow.
 */
export function vendorMarkupLoader(options: VendorLoaderOptions) {
  const { slotName, label, tag, media = '', width = 0, height = 0, rail = '' } = options
  const usesAtOptions = /\batOptions\s*=/i.test(tag)
  const escapedLabel = escapeHtmlAttr(label)
  const safeSlot = JSON.stringify(slotName)
  const safeLabel = JSON.stringify(escapedLabel)
  const encodedTag = encodeAdMarkup(tag)
  const mediaExpr = media ? `window.matchMedia(${JSON.stringify(media)}).matches` : 'true'
  const railClass = rail ? ` ad-slot--rail ad-slot--rail-${rail}` : ''
  const fluidClass = !width && !rail ? ' ad-slot--fluid' : ''
  const isRail = Boolean(rail)

  return `(function(){`
    + `var s=document.currentScript;if(!s||!s.parentNode)return;`
    + `var anchor=s.previousElementSibling;if(!anchor||anchor.getAttribute("data-ad-anchor")!==${safeSlot})return;`
    + `var mounted=false,slotEl=null;`
    + `function fits(){return ${mediaExpr};}`
    + `function syncVisibility(){if(slotEl){slotEl.hidden=!fits();}else if(anchor){anchor.hidden=!fits();}}`
    + `function mount(){`
    + `if(mounted||!fits())return;mounted=true;`
    + `var aside=document.createElement("aside");`
    + `aside.className="ad-slot ad-slot--"+${safeSlot}+${JSON.stringify(railClass + fluidClass)};`
    + `aside.setAttribute("data-ad-slot",${safeSlot});`
    + `aside.setAttribute("aria-label",${safeLabel});`
    + `var lbl=document.createElement("span");lbl.className="ad-slot__label";lbl.textContent=${JSON.stringify(label)};aside.appendChild(lbl);`
    + `var box=document.createElement("div");box.className="ad-slot__creative";`
    + (width ? `box.style.width="${width}px";box.style.maxWidth="100%";` : `box.style.width="100%";`)
    + (height ? `box.style.minHeight="${height}px";` : ``)
    + `aside.appendChild(box);`
    + (usesAtOptions
      ? `var f=document.createElement("iframe");`
        + `f.title=${JSON.stringify(label)};f.setAttribute("scrolling","no");f.setAttribute("frameborder","0");f.setAttribute("allowtransparency","true");`
        + `f.style.border="0";f.style.display="block";f.style.overflow="hidden";f.style.background="transparent";`
        + (width ? `f.width="${width}";f.style.width="${width}px";` : `f.style.width="100%";`)
        + (height ? `f.height="${height}";f.style.height="${height}px";` : ``)
        + `box.appendChild(f);anchor.replaceWith(aside);slotEl=aside;`
        + `var doc=f.contentDocument;if(doc){doc.open();doc.write("<!doctype html><html><head><meta charset=\\"utf-8\\"></head><body style=\\"margin:0;padding:0;overflow:hidden;background:transparent\\">"+${encodedTag}+"</body></html>");doc.close();}`
      : `var tpl=document.createElement("template");tpl.innerHTML=${encodedTag};`
        + `Array.from(tpl.content.childNodes).forEach(function(node){`
        + `if(node.nodeName==="SCRIPT"){var sc=document.createElement("script");Array.from(node.attributes).forEach(function(a){sc.setAttribute(a.name,a.value);});sc.textContent=node.textContent||"";box.appendChild(sc);}else{box.appendChild(node);}`
        + `});`
        + `anchor.replaceWith(aside);slotEl=aside;`)
    + `}`
    + `var io=null;`
    + `function arm(){`
    + `syncVisibility();`
    + `if(mounted||!fits())return;`
    + `if("IntersectionObserver" in window){`
    + `io=new IntersectionObserver(function(entries){if(entries.some(function(e){return e.isIntersecting;})){if(io){io.disconnect();io=null;}mount();}},{rootMargin:${JSON.stringify(isRail ? '600px 0px' : '280px 0px')}});`
    + `io.observe(anchor);`
    + `}else{`
    + `var once=function(){window.removeEventListener("scroll",once);window.removeEventListener("pointerdown",once);window.removeEventListener("touchstart",once);mount();};`
    + `window.addEventListener("scroll",once,{passive:true,once:true});`
    + `window.addEventListener("pointerdown",once,{passive:true,once:true});`
    + `window.addEventListener("touchstart",once,{passive:true,once:true});`
    + `}`
    + `}`
    + `window.addEventListener("resize",function(){if(!mounted){if(fits()&&!io)arm();else syncVisibility();}else{syncVisibility();}},{passive:true});`
    + `if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",arm,{once:true});}else{arm();}`
    + `})();`
}
