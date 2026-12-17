const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const className=(base,extra)=>escape([base,extra].filter(Boolean).join(' '));

/** Renderer callbacks accept trusted application markup; title, subtitle and action text remain escaped.
 * property1, action, description and banner toggles mirror the Figma Section Module properties;
 * both content slots and optional banner-shell slots accept trusted local markup or callbacks. */
export function renderServiceModuleCard({id='',titleId=id?`${id}-title`:'',title='',subtitle='',showTitle=true,showSubtitle=true,sectionDescription,property1='default',items=[],renderItem,renderBody,headingEnd,action,actionLabel='Button label',linkButton,chevron,bannerTop=false,bannerBottom=false,bannerShellTop,bannerShellBottom,shell,shetl,className:customClass='',classes={}}={}){
 const variant=property1==='slider'?'slider':'default';
 const titleVisible=showTitle&&String(title??'').length>0;
 const subtitleVisible=(sectionDescription===undefined?showSubtitle:sectionDescription)&&String(subtitle??'').length>0;
 const decoration=typeof headingEnd==='function'?String(headingEnd()??''):'';
 const headerLink=linkButton&&linkButton.visible!==false?`<button type="button" class="${className('service-module-card-link',classes.linkButton)}"${linkButton.action?` data-action="${escape(linkButton.action)}"`:''}${linkButton.value!==undefined?` data-value="${escape(linkButton.value)}"`:''}${linkButton.disabled?' disabled aria-disabled="true"':''}${linkButton.ariaLabel?` aria-label="${escape(linkButton.ariaLabel)}"`:''}><span>${escape(linkButton.label??'')}</span></button>`:'';
 const headerAction=chevron&&chevron.visible!==false?`<button type="button" class="${className('service-module-card-chevron',classes.chevron)}"${chevron.action?` data-action="${escape(chevron.action)}"`:''} data-value="${escape(chevron.value??'')}" aria-label="${escape(chevron.ariaLabel||title||'More')}"></button>`:'';
 const heading=titleVisible||subtitleVisible||decoration||headerLink||headerAction?`<div class="${className('service-module-card-heading',classes.heading)}"><div class="service-module-card-heading-copy">${titleVisible?`<h2${titleId?` id="${escape(titleId)}"`:''}>${escape(title)}</h2>`:''}${subtitleVisible?`<p>${escape(subtitle)}</p>`:''}</div>${decoration}${headerLink}${headerAction}</div>`:'';
 const renderer=typeof renderItem==='function'?renderItem:item=>`<div class="service-module-card-item">${escape(item&&typeof item==='object'?item.label:item)}</div>`;
 const gridExtra=[classes.grid,classes.gridColumns?`service-module-card-grid-${classes.gridColumns}`:''].filter(Boolean).join(' ');
 const renderContent=()=>typeof renderBody==='function'?String(renderBody()??''):`<div class="${className('service-module-card-grid',gridExtra)}">${(Array.isArray(items)?items:[]).slice(0,6).map((item,index)=>String(renderer(item,index)??'')).join('')}</div>`;
 const slotContent=variant==='slider'
  ?(typeof shell==='function'?String(shell()??''):shell!==undefined?String(shell??''):renderContent())
  :(typeof shetl==='function'?String(shetl()??''):shetl!==undefined?String(shetl??''):renderContent());
 const slotClass=variant==='slider'?'service-module-card-slot-shell':'service-module-card-slot-shetl';
 const body=`<div class="${className(`service-module-card-body ${slotClass}`,classes.body)}">${slotContent}</div>`;
 const renderSlot=value=>typeof value==='function'?value():value;
 const topSlot=renderSlot(bannerShellTop);
 const bottomSlot=renderSlot(bannerShellBottom);
 const topContent=typeof bannerTop==='function'?bannerTop():topSlot;
 const bottomContent=typeof bannerBottom==='function'?bannerBottom():bottomSlot;
 const topEnabled=typeof bannerTop==='boolean'?bannerTop:(bannerTop!==undefined||bannerShellTop!==undefined?true:false);
 const bottomEnabled=typeof bannerBottom==='boolean'?bannerBottom:(bannerBottom!==undefined||bannerShellBottom!==undefined?true:false);
 const topHtml=topEnabled?`<div class="${className('service-module-card-banner-top',classes.bannerTop)}">${String(topContent??'')}</div>`:'';
 const bottomHtml=bottomEnabled?`<div class="${className('service-module-card-banner-bottom',classes.bannerBottom)}">${String(bottomContent??'')}</div>`:'';
 const actionEnabled=typeof action==='boolean'?action:Boolean(action&&action.visible!==false);
 const actionData=action&&typeof action==='object'?action:{};
 const footer=actionEnabled?`<div class="${className('service-module-card-footer',classes.footer)}"><button type="button" class="${className('service-module-card-action',classes.action)}"${actionData.action?` data-action="${escape(actionData.action)}"`:''} data-value="${escape(actionData.value??'')}"${actionData.disabled?' disabled aria-disabled="true"':''}>${escape(actionData.label??actionLabel)}</button></div>`:'';
 const label=titleVisible&&titleId?` aria-labelledby="${escape(titleId)}"`:title?` aria-label="${escape(title)}"`:'';
 return `<section class="${className('service-module-card',[classes.root,customClass].filter(Boolean).join(' '))}" data-section-module-variant="${variant}"${id?` id="${escape(id)}"`:''}${label}>${heading}${topHtml}${body}${bottomHtml}${footer}</section>`;
}
