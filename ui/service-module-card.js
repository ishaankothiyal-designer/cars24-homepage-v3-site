const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const className=(base,extra)=>escape([base,extra].filter(Boolean).join(' '));

/** Renderer callbacks accept trusted application markup; title, subtitle and action text remain escaped.
 * chevron/bannerTop/bannerBottom mirror the Figma "section module" component's optional slots
 * (398:48388 — description, Icon Button, banner shell top and banner shell bottom are each
 * annotated "Can be turned off/on"); all three default to absent, so existing callers are unaffected. */
export function renderServiceModuleCard({id='',titleId=id?`${id}-title`:'',title='',subtitle='',showTitle=true,showSubtitle=true,items=[],renderItem,renderBody,headingEnd,action,chevron,bannerTop,bannerBottom,classes={}}={}){
 const titleVisible=showTitle&&String(title??'').length>0,subtitleVisible=showSubtitle&&String(subtitle??'').length>0;
 const decoration=typeof headingEnd==='function'?String(headingEnd()??''):'';
 const heading=titleVisible||subtitleVisible||decoration?`<div class="${className('service-module-card-heading',classes.heading)}"><div>${titleVisible?`<h2${titleId?` id="${escape(titleId)}"`:''}>${escape(title)}</h2>`:''}${subtitleVisible?`<p>${escape(subtitle)}</p>`:''}</div>${decoration}</div>`:'';
 const renderer=typeof renderItem==='function'?renderItem:item=>`<div class="service-module-card-item">${escape(item&&typeof item==='object'?item.label:item)}</div>`;
 const gridExtra=[classes.grid,classes.gridColumns?`service-module-card-grid-${classes.gridColumns}`:''].filter(Boolean).join(' ');
 const body=typeof renderBody==='function'?`<div class="${className('service-module-card-body',classes.body)}">${String(renderBody()??'')}</div>`:`<div class="${className('service-module-card-grid',gridExtra)}">${(Array.isArray(items)?items:[]).slice(0,6).map((item,index)=>String(renderer(item,index)??'')).join('')}</div>`;
 const bannerTopHtml=typeof bannerTop==='function'?`<div class="${className('service-module-card-banner-top',classes.bannerTop)}">${String(bannerTop()??'')}</div>`:'';
 const bannerBottomHtml=typeof bannerBottom==='function'?`<div class="${className('service-module-card-banner-bottom',classes.bannerBottom)}">${String(bannerBottom()??'')}</div>`:'';
 const footer=action&&action.visible!==false?`<div class="${className('service-module-card-footer',classes.footer)}"><button type="button" class="${className('service-module-card-action',classes.action)}"${action.action?` data-action="${escape(action.action)}"`:''} data-value="${escape(action.value??'')}"${action.disabled?' disabled aria-disabled="true"':''}>${escape(action.label)}</button></div>`:'';
 const chevronHtml=chevron&&chevron.visible!==false?`<button type="button" class="${className('service-module-card-chevron',classes.chevron)}"${chevron.action?` data-action="${escape(chevron.action)}"`:''} data-value="${escape(chevron.value??'')}" aria-label="${escape(chevron.ariaLabel||title||'More')}"></button>`:'';
 const label=titleVisible&&titleId?` aria-labelledby="${escape(titleId)}"`:title?` aria-label="${escape(title)}"`:'';
 return `<section class="${className('service-module-card',classes.root)}"${id?` id="${escape(id)}"`:''}${label}>${heading}${bannerTopHtml}${body}${bannerBottomHtml}${footer}${chevronHtml}</section>`;
}
