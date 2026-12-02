const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const className=(base,extra)=>escape([base,extra].filter(Boolean).join(' '));

/** Renderer callbacks accept trusted application markup; title, subtitle and action text remain escaped. */
export function renderServiceModuleCard({id='',titleId=id?`${id}-title`:'',title='',subtitle='',showTitle=true,showSubtitle=true,items=[],renderItem,renderBody,headingEnd,action,classes={}}={}){
 const titleVisible=showTitle&&String(title??'').length>0,subtitleVisible=showSubtitle&&String(subtitle??'').length>0;
 const decoration=typeof headingEnd==='function'?String(headingEnd()??''):'';
 const heading=titleVisible||subtitleVisible||decoration?`<div class="${className('service-module-card-heading',classes.heading)}"><div>${titleVisible?`<h2${titleId?` id="${escape(titleId)}"`:''}>${escape(title)}</h2>`:''}${subtitleVisible?`<p>${escape(subtitle)}</p>`:''}</div>${decoration}</div>`:'';
 const renderer=typeof renderItem==='function'?renderItem:item=>`<div class="service-module-card-item">${escape(item&&typeof item==='object'?item.label:item)}</div>`;
 const body=typeof renderBody==='function'?`<div class="${className('service-module-card-body',classes.body)}">${String(renderBody()??'')}</div>`:`<div class="${className('service-module-card-grid',classes.grid)}">${(Array.isArray(items)?items:[]).slice(0,6).map((item,index)=>String(renderer(item,index)??'')).join('')}</div>`;
 const footer=action&&action.visible!==false?`<div class="${className('service-module-card-footer',classes.footer)}"><button type="button" class="${className('service-module-card-action',classes.action)}"${action.action?` data-action="${escape(action.action)}"`:''} data-value="${escape(action.value??'')}"${action.disabled?' disabled aria-disabled="true"':''}>${escape(action.label)}</button></div>`:'';
 const label=titleVisible&&titleId?` aria-labelledby="${escape(titleId)}"`:title?` aria-label="${escape(title)}"`:'';
 return `<section class="${className('service-module-card',classes.root)}"${id?` id="${escape(id)}"`:''}${label}>${heading}${body}${footer}</section>`;
}
