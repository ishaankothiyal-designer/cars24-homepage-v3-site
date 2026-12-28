var Aa=["india-mobile","india-mobile-v2","list"],Ra=["v2.5","v3"];var qe=[...Aa,...Ra];function ge(e=""){return`<footer class="brand-footer${e?" "+e:""}"><img src="./assets/brand-footer/footer.webp" width="1125" height="978" alt="Made with love in India. Better drives, better lives." loading="lazy" decoding="async"></footer>`}var fe="./assets/video-tour/mock/",je=["exterior","tyres","engine","features","driver-pov","dashboard","seats","boot"].map(e=>({src:fe+e+".mp4",poster:fe+e+".jpg",captions:fe+e+".vtt",audio:!0})),Al=je.map(e=>Object.fromEntries(Object.entries(e).map(([a,l])=>[a,typeof l=="string"?l.replace("/mock/","/mock-alt/"):l])));var he={source:"https://autonaut-icons.vercel.app/",brand:"cars24",retrieved:"2026-11-16",semantic:{buy:"car-front-view",sell:"key-2",loans:"money-hand",checks:"square-checklist-magnifying-glass",challan:"receipt-bill",insurance:"shield-check",ownership:"garage",care:"toolbox",all:"layout-grid-1",home:"home-personal-feed",orders:"receipt-check",garage:"garage",ai:"sparkles-three",search:"magnifying-glass",keyboard:"keyboard-up",account:"contacts",back:"arrow-left",edit:"edit-big",close:"cross-large",next:"chevron-right",down:"chevron-down-small",external:"arrow-up-right",forward:"arrow-right",refresh:"arrow-rotate-counter-clockwise",check:"checkmark-1",save:"heart",saved:"heart",location:"map-pin",filter:"filter-1",sort:"sort-arrow-up-down",history:"clock",loan:"money-hand",emi:"calendar-check",gold:"coins",credit:"chart-2",fastag:"tag",pdi:"checklist","vehicle-history":"page-search",rto:"page-text",odometer:"dashboard-middle",roadside:"toolbox",warranty:"shield-check",health:"heart-beat",life:"shield",valuation:"coin-rupees",exchange:"arrows-repeat-right-left",scrap:"arrows-repeat",bike:"bike",car:"car-front-view",wifi:"wifi-full",battery:"battery-full",voice:"microphone","transmission-automatic":"settings-gear-1","transmission-manual":"steering-wheel","fuel-petrol":"gas","fuel-diesel":"drop","fuel-cng":"fire-1","fuel-electric":"lightning",play:"play",recommend:"thumbs-up"},legacy:{"arrow-left-filled":"back","arrow-left-outline":"back","cross-large-outline":"close","cross-large-filled":"close","close-line":"close","chevron-down-small-outline":"down","chevron-right-outline":"next","chevron-small-right-outline":"next","heart-like-outline":"save","magnifying-glass-outline":"search","ownership-line":"account","map-filled":"location","filter-outline":"filter","sparkle-filled":"ai","clock-time-timer-outline":"history","clock-timer-outline":"history","car-outline":"car","car-check-outline":"checks","car-insurance-outline":"insurance","credit-card-2-card-payment-outline":"loans","receipt-bill-purchase-invoice-outline":"challan","home-personal-feed-for-you-filled":"home","receipt-check-outline":"orders","car-front-view":"car","checkmark-1-filled":"check","checkmark-1-outline":"check","microphone-outline":"voice"},rules:[["gold loan","gold"],["credit score","credit"],["emi","emi"],["health insurance","health"],["life insurance","life"],["fastag","fastag"],["roadside","roadside"],["warranty","warranty"],["history","vehicle-history"],["rto","rto"],["odometer","odometer"],["pdi","pdi"],["inspection","pdi"],["challan","challan"],["valuation","valuation"],["exchange","exchange"],["scrap","scrap"],["bike","bike"],["loan","loans"],["insurance","insurance"],["car checks","checks"],["vehicle records","checks"],["care","care"],["ownership","ownership"],["sell","sell"],["buy","buy"],["used cars","buy"],["new cars","buy"]],custom:[]};var Ia=he.semantic,Ma=he.legacy;function Pa(e){let a=Ma[e]||e;if(!Object.hasOwn(Ia,a))throw new Error(`Unmapped icon: ${e}`);return a}function P(e,{filled:a=!1,className:l=""}={}){let r=Pa(e),o=String(l).replace(/[^a-zA-Z0-9 _-]/g,"");return`<i class="ui-icon ui-icon-${r}${a?" is-filled":""}${o?" "+o:""}" data-icon="${r}" data-icon-source="autonaut-cars24" aria-hidden="true"></i>`}var Z=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]);var Fa=e=>Number.isFinite(e)?"\u20B9"+e.toLocaleString("en-IN",{maximumFractionDigits:2})+" lakh":"Price unavailable";var Na=e=>e.photos?.[0]||e.imageUrl||(/^https?:|^\.|^\//.test(e.image||"")?e.image:"./assets/"+e.image);function ke(e){return e.length?`<section class="clp-video-tours" aria-label="Video tours"><header><h2 class="text-label-1-semibold">Video tours</h2><span class="text-label-3-regular">Demo</span></header><div class="clp-video-rail" role="region" aria-label="Car videos, scroll horizontally" tabindex="0">${e.slice(0,8).map(a=>`<button type="button" class="clp-video-card" data-action="video-tour-open" data-value="${Z(a.id)}" aria-label="Watch video of ${Z(a.year+" "+a.model)}"><img class="clp-video-photo" src="${Z(Na(a))}" alt="" loading="lazy"><span class="clp-video-shade"></span><span class="clp-video-play">${P("play",{filled:!0})}</span><span class="clp-video-copy"><span class="text-label-3-semibold">Watch video</span><strong class="text-label-2-semibold">${Z(a.year+" "+a.model)}</strong><span class="text-label-2-semibold">${Z(Fa(a.price))}</span></span></button>`).join("")}</div></section>`:""}var C=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),Va='<i class="masthead-icon masthead-icon-back" aria-hidden="true"></i>';function Te({title:e="",subtitle:a="",leadingAction:l="back",leadingIcon:r=Va,leadingLabel:o="Back",titleAction:n="",titleAriaLabel:p="Choose page",titleTrailingIcon:c="",actions:u=[],trailingContent:f="",className:k="masthead-l2",leadingClassName:w="",showLeadingAction:v=!0,sticky:g=!0,appearance:U="light",state:$="rest",trackScroll:E=!1}={}){let I=u.map((d,z)=>{let b=C(d.action||""),A=Object.entries(d.dataAttributes||{}).filter(([h])=>/^[a-z][a-z0-9-]*$/i.test(h)&&!["action","value"].includes(h.toLowerCase())).map(([h,q])=>` data-${h.replace(/[A-Z]/g,ue=>`-${ue.toLowerCase()}`)}="${C(q)}"`).join(""),O=d.value===void 0?"":` data-value="${C(d.value)}"`,H=d.text==null?"":`<span class="masthead-l2-action-text">${C(d.text)}</span>`,D=d.content??`${d.icon??""}${H}${d.trailingIcon??""}`,oe=["masthead-l2-action",d.text!=null&&"masthead-l2-action--pill",d.className].filter(Boolean).join(" "),re=d.ariaLabel||d.label||d.text||`Action ${z+1}`;return`<button type="button" class="${C(oe)}"${b?` data-action="${b}"`:""}${A}${O}${d.ariaPressed===void 0?"":` aria-pressed="${!!d.ariaPressed}"`} aria-label="${C(re)}">${D}</button>`}).join("");return`<header class="${[...new Set(`${k} masthead-l2`.trim().split(/\s+/))].map(C).join(" ")}${g?" is-sticky":" is-flow"}" data-masthead-version="l2" data-masthead-placement="${g?"sticky":"flow"}" data-masthead-appearance="${C(U)}" data-masthead-state="${$==="scrolled"?"scrolled":"rest"}"${E?" data-masthead-track-scroll":""}><div class="masthead-l2-leading ${C(w)}">${v?`<button type="button" class="masthead-l2-back" data-action="${C(l)}" aria-label="${C(o)}">${r}</button>`:""}<div class="masthead-l2-copy">${n?`<button type="button" class="masthead-l2-title-action" data-action="${C(n)}" aria-label="${C(p)}"><span class="masthead-l2-title-line"><span class="masthead-l2-heading" role="heading" aria-level="1">${C(e)}</span>${c}</span>${a?`<span class="masthead-l2-subtitle">${C(a)}</span>`:""}</button>`:`<h1>${C(e)}</h1>${a?`<p>${C(a)}</p>`:""}`}</div></div><div class="masthead-l2-actions">${f}${I}</div></header>`}var Oa="Search for cars or ask anything",ie=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),Ue=e=>Object.entries(e).map(([a,l])=>` ${a==="className"?"class":a}="${ie(l)}"`).join("");function _a({className:e="",placement:a="sticky",surface:l}={}){return{className:`search-bar-container ${e}`.trim(),"data-ui-component":"SearchBarContainer","data-search-placement":a==="flow"?"flow":"sticky",...l&&{"data-search-surface":l}}}function Ba(e="",a="saved"){return{className:`search-bar-wishlist ${e}`.trim(),"data-action":a,"aria-label":"Saved cars"}}function Ha(e="compact",a=""){let l=e==="expanded"?"expanded":"compact";return{className:["search-bar",`search-bar--${l}`,a].filter(Boolean).join(" "),"data-ui-component":"SearchBar","data-search-bar-variant":l}}function Xe({className:e="",ariaLabel:a="Search cars or services",placeholder:l=Oa,action:r="search",value:o="",promptMarkup:n=""}={}){let p=Ha("compact",e),c=e.split(/\s+/).includes("home-search")?" home-search-prompt":"";return`<button type="button"${Ue({...p,"data-action":r,...o&&{"data-value":o},"aria-label":a})}><i class="magnifying-glass-outline" aria-hidden="true"></i>${n||`<span class="search-bar-placeholder${c}" aria-hidden="true">${ie(l)}</span>`}</button>`}var ye=(e="")=>`<i class="search-bar-wishlist-icon${e}" aria-hidden="true"></i>`,za='<span class="listing-wishlist-count" data-wishlist-counter hidden aria-hidden="true"></span>';function Da({className:e="",action:a="saved",dataAttributes:l={},trailingMarkup:r=""}={}){let o=Object.fromEntries(Object.entries(l).filter(([c])=>/^data-[a-z][a-z0-9-]*$/.test(c)&&c!=="data-action")),n=Object.hasOwn(o,"data-listing-wishlist"),p=n?ye(" search-bar-wishlist-outline")+ye(" listing-wishlist-filled"):ye();return`<button type="button"${Ue({...o,...Ba(e,a)})}>${p}${r||(n?za:"")}</button>`}function Ke({className:e="",rowClassName:a="",placement:l="sticky",surface:r,entry:o,actionsClassName:n="",wishlist:p}={}){let c=p?Da(p):"",u=n?`<div class="search-bar-actions ${ie(n)}">${c}</div>`:c;return`<div${Ue(_a({className:e,placement:l,surface:r}))}><div class="${ie(`search-bar-row ${a}`.trim())}">${Xe(o)}${u}</div></div>`}function We({masthead:e,search:a,banner:l}){return`<div class="top-header-l2" data-ui-component="TopHeader" data-top-header-variant="l2">
  <div data-top-header-part="masthead">${Te(e)}${a?Ke(a):""}</div>
  ${l?`<div data-top-header-part="banner">${l}</div>`:""}
 </div>`}var Ye=e=>`./assets/clp/source-8727/${e}`;function Je(e){return We({masthead:{className:"clp-header",leadingClassName:"clp-header-row",title:"Used cars",actions:[{action:"city",ariaLabel:"Choose city",className:"clp-location",text:e.city||"Choose city",icon:P("map-filled",{filled:!0}),trailingIcon:P("chevron-down-small-outline")}],leadingIcon:`<img src="${Ye("back.svg")}" alt="">`,sticky:!1,appearance:"image"},search:{className:"clp-search-rail",rowClassName:"clp-search-inner",entry:{className:"clp-search",promptMarkup:'<span class="home-search-prompt" aria-hidden="true"><span class="home-search-prefix">Search for </span><span class="home-search-words"><span class="home-search-word is-current">Maruti</span><span class="home-search-word is-next"></span></span></span>'},actionsClassName:"home-header-actions clp-search-actions",wishlist:{className:"clp-search-wishlist",dataAttributes:{"data-listing-wishlist":""}}},banner:`<div class="clp-banner-space"><img class="clp-banner-dots" src="${Ye("page-control.svg")}" alt=""><button type="button" class="clp-banner-action" data-action="retail-clp-benefits" data-value="" aria-label="View return benefit information"></button></div>`})}var Jl=String.raw`<div data-node-id="2788:69550" data-name=".element" class="home-layer-217">
<div data-node-id="2788:69541" data-name="shape" class="home-layer-218">
</div>
<div data-node-id="2788:70966" data-name="shape" class="home-layer-219">
</div>
<div data-node-id="2788:74359" data-name="shape" class="home-layer-220">
</div>
<div data-node-id="2788:71214" data-name="shape" class="home-layer-221">
</div>
<div data-node-id="2788:74851" data-name="shape" class="home-layer-222">
</div>
<div data-node-id="2788:75466" data-name="shape" class="home-layer-223">
</div>
<div data-node-id="2788:74974" data-name="shape" class="home-layer-224">
</div>
<div data-node-id="2788:75467" data-name="shape" class="home-layer-225">
</div>
<div data-node-id="2788:75835" data-name="shape" class="home-layer-226">
</div>
<div data-node-id="2788:75097" data-name="shape" class="home-layer-227">
</div>
<div data-node-id="2788:75468" data-name="shape" class="home-layer-228">
</div>
<div data-node-id="2788:75098" data-name="shape" class="home-layer-229">
</div>
<div data-node-id="2788:69542" data-name="shape" class="home-layer-230">
</div>
<div data-node-id="2788:69543" data-name="shape" class="home-layer-231">
</div>
<div data-node-id="2788:69544" data-name="shape" class="home-layer-232">
</div>
<div data-node-id="2788:69545" data-name="shape" class="home-layer-233">
</div>
<div data-node-id="2788:70222" data-name="shape" class="home-layer-234">
</div>
<div data-node-id="2788:70470" data-name="shape" class="home-layer-235">
</div>
<div data-node-id="2788:70718" data-name="shape" class="home-layer-236">
</div>
<div data-node-id="2788:70967" data-name="shape" class="home-layer-237">
</div>
<div data-node-id="2788:74360" data-name="shape" class="home-layer-238">
</div>
<div data-node-id="2788:74728" data-name="shape" class="home-layer-239">
</div>
<div data-node-id="2788:69546" data-name="shape" class="home-layer-240">
</div>
<div data-node-id="2788:69547" data-name="shape" class="home-layer-241">
</div>
<div data-node-id="2788:69548" data-name="shape" class="home-layer-242">
</div>
<div data-node-id="2788:70408" data-name="shape" class="home-layer-243">
</div>
<div data-node-id="2788:70471" data-name="shape" class="home-layer-244">
</div>
<div data-node-id="2788:70719" data-name="shape" class="home-layer-245">
</div>
<div data-node-id="2788:70968" data-name="shape" class="home-layer-246">
</div>
<div data-node-id="2788:74361" data-name="shape" class="home-layer-247">
</div>
<div data-node-id="2788:70223" data-name="shape" class="home-layer-248">
</div>
<div data-node-id="2788:70472" data-name="shape" class="home-layer-249">
</div>
<div data-node-id="2788:70720" data-name="shape" class="home-layer-250">
</div>
<div data-node-id="2788:72883" data-name="shape" class="home-layer-251">
</div>
<div data-node-id="2788:73621" data-name="shape" class="home-layer-252">
</div>
<div data-node-id="2788:70224" data-name="shape" class="home-layer-253">
</div>
<div data-node-id="2788:70473" data-name="shape" class="home-layer-254">
</div>
<div data-node-id="2788:70721" data-name="shape" class="home-layer-255">
</div>
<div data-node-id="2788:72884" data-name="shape" class="home-layer-256">
</div>
<div data-node-id="2788:73622" data-name="shape" class="home-layer-257">
</div>
<div data-node-id="2788:72885" data-name="shape" class="home-layer-258">
</div>
<div data-node-id="2788:73623" data-name="shape" class="home-layer-259">
</div>
<div data-node-id="2788:69549" data-name="shape" class="home-layer-260">
</div>
<div data-node-id="2788:72886" data-name="shape" class="home-layer-261">
</div>
<div data-node-id="2788:73624" data-name="shape" class="home-layer-262">
</div>
<div data-node-id="2788:72887" data-name="shape" class="home-layer-263">
</div>
<div data-node-id="2788:73625" data-name="shape" class="home-layer-264">
</div>
<div data-node-id="2788:72888" data-name="shape" class="home-layer-265">
</div>
<div data-node-id="2788:73626" data-name="shape" class="home-layer-266">
</div>
</div>`,Zl={brands:String.raw`<div data-node-id="2916:102662" data-name="asset" class="home-layer-34">
<div data-node-id="2916:102664" class="home-layer-35">
<div data-node-id="2916:102665" class="home-layer-36">
<div class="home-layer-37">
<div class="home-layer-38">
<div data-node-id="2916:102666" data-name="image 84140629" class="home-layer-39">
<img alt="" src="./assets/flow-home/2916-102660-Image84140629.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102667" class="home-layer-40">
<div class="home-layer-37">
<div class="home-layer-41">
<div data-node-id="2916:102668" data-name="image 84140629" class="home-layer-42">
<img alt="" src="./assets/flow-home/2916-102660-Image84140630.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102669" class="home-layer-43">
<div class="home-layer-37">
<div class="home-layer-44">
<div data-node-id="2916:102670" data-name="image 84140629" class="home-layer-42">
<img alt="" src="./assets/flow-home/2916-102660-Image84140631.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102671" class="home-layer-45">
<div class="home-layer-37">
<div class="home-layer-46">
<div data-node-id="2916:102672" data-name="image 84140629" class="home-layer-42">
<img alt="" src="./assets/flow-home/2916-102660-Image84140631.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102673" class="home-layer-47">
<div class="home-layer-37">
<div class="home-layer-48">
<div data-node-id="2916:102674" data-name="image 84140629" class="home-layer-49">
<img alt="" src="./assets/flow-home/2916-102660-Image84140632.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102675" class="home-layer-50">
<div class="home-layer-37">
<div class="home-layer-51">
<div data-node-id="2916:102676" data-name="image 84140631" class="home-layer-52">
<img alt="" src="./assets/flow-home/2916-102660-Image84140633.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102677" class="home-layer-53">
<div class="home-layer-37">
<div class="home-layer-54">
<div data-node-id="2916:102678" data-name="image 84140632" class="home-layer-55">
<img alt="" src="./assets/flow-home/2916-102660-Image84140634.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102679" class="home-layer-56">
<div class="home-layer-37">
<div class="home-layer-57">
<div data-node-id="2916:102680" data-name="image 84140621" class="home-layer-58">
<img alt="" src="./assets/flow-home/2916-102660-Image84140621.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102681" class="home-layer-59">
<div class="home-layer-37">
<div class="home-layer-60">
<div data-node-id="2916:102682" data-name="image 84140629" class="home-layer-61">
<img alt="" src="./assets/flow-home/2916-102660-Image84140635.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102683" class="home-layer-62">
<div class="home-layer-37">
<div class="home-layer-63">
<div data-node-id="2916:102684" data-name="image 84140630" class="home-layer-64">
<img alt="" src="./assets/flow-home/2916-102660-Image84140636.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102685" class="home-layer-65">
<div class="home-layer-37">
<div class="home-layer-66">
<div data-node-id="2916:102686" data-name="image 84140630" class="home-layer-64">
<img alt="" src="./assets/flow-home/2916-102660-Image84140636.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102687" class="home-layer-67">
<div class="home-layer-37">
<div class="home-layer-68">
<div data-node-id="2916:102688" data-name="image 84140622" class="home-layer-69">
<img alt="" src="./assets/flow-home/2916-102660-Image84140622.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102689" class="home-layer-70">
<div class="home-layer-37">
<div class="home-layer-71">
<div data-node-id="2916:102690" data-name="image 84140633" class="home-layer-72">
<img alt="" src="./assets/flow-home/2916-102660-Image84140637.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102691" class="home-layer-73">
<div class="home-layer-37">
<div class="home-layer-74">
<div data-node-id="2916:102692" data-name="image 84140629" class="home-layer-75">
<img alt="" src="./assets/flow-home/2916-102660-Image84140638.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102693" class="home-layer-76">
<div class="home-layer-37">
<div class="home-layer-77">
<div data-node-id="2916:102694" data-name="image 84140621" class="home-layer-78">
<img alt="" src="./assets/flow-home/2916-102660-Image84140623.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102695" class="home-layer-79">
<div class="home-layer-37">
<div class="home-layer-80">
<div data-node-id="2916:102696" data-name="image 84140621" class="home-layer-78">
<img alt="" src="./assets/flow-home/2916-102660-Image84140623.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
</div>
<div data-node-id="2916:102697" class="home-layer-81">
</div>
<div data-node-id="2916:102698" class="home-layer-82">
<div class="home-layer-83">
<div class="home-layer-84">
</div>
</div>
</div>
</div>`,budget:String.raw`<div data-node-id="I2916:102706;1051:44769" data-name="Media slot" class="home-layer-89">
<div data-node-id="I2916:102706;1051:44769;2916:102704" class="home-layer-90">
<div class="home-layer-91">
<div class="home-layer-92">
<img alt="" src="./assets/flow-home/2916-102660-Rectangle2147225478.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="I2916:102706;1051:44769;2916:102705" class="home-layer-93">
<div class="home-layer-91">
<div data-name="image 84140620" class="home-layer-94">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102660-Image84140620.png" class="home-layer-96" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
</div>`,premium:String.raw`<div data-node-id="I2916:102710;1051:44769" data-name="Media slot" class="home-layer-89">
<div data-node-id="I2916:102710;1051:44769;2916:102708" class="home-layer-100">
<div class="home-layer-91">
<div class="home-layer-92">
<img alt="" src="./assets/flow-home/2916-102660-Rectangle2147225478.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="I2916:102710;1051:44769;2916:102709" class="home-layer-93">
<div class="home-layer-101">
<div data-name="image 84140620" class="home-layer-94">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102660-Image84140624.png" class="home-layer-102" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
</div>`,luxury:String.raw`<div data-node-id="I2916:102714;1051:44769" data-name="Media slot" class="home-layer-104">
<div data-node-id="I2916:102714;1051:44769;2916:102712" class="home-layer-105">
<div class="home-layer-91">
<div class="home-layer-92">
<img alt="" src="./assets/flow-home/2916-102660-Rectangle2147225478.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="I2916:102714;1051:44769;2916:102713" class="home-layer-93">
<div class="home-layer-91">
<div data-name="image 84140634" class="home-layer-106">
<img alt="" src="./assets/flow-home/2916-102660-Image84140639.png" class="home-layer-107" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>`,"trending-0":String.raw`<div data-node-id="I2916:102817;156:3539" data-name="Media slot" class="home-layer-204">
<div data-node-id="I2916:102817;156:3539;2916:102814" data-name="Trending" class="home-layer-205">
<div data-node-id="I2916:102817;156:3539;2916:102815" class="home-layer-206">
<p class="home-layer-10">1</p>
</div>
<div data-node-id="I2916:102817;156:3539;2916:102816" data-name="image 84140629" class="home-layer-207">
<img alt="" src="./assets/flow-home/2916-102799-Image84140629.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>`,"trending-1":String.raw`<div data-node-id="I2916:102822;156:3539" data-name="Media slot" class="home-layer-204">
<div data-node-id="I2916:102822;156:3539;2916:102819" data-name="Trending" class="home-layer-205">
<div data-node-id="I2916:102822;156:3539;2916:102820" class="home-layer-206">
<p class="home-layer-10">2</p>
</div>
<div data-node-id="I2916:102822;156:3539;2916:102821" data-name="image 84140629" class="home-layer-211">
<img alt="" src="./assets/flow-home/2916-102799-Image84140630.png" class="home-layer-107" loading="lazy" decoding="async">
</div>
</div>
</div>`,"trending-2":String.raw`<div data-node-id="I2916:102828;156:3539" data-name="Media slot" class="home-layer-204">
<div data-node-id="I2916:102828;156:3539;2916:102824" data-name="Media slot" class="home-layer-212">
<div data-node-id="I2916:102828;156:3539;2916:102825" data-name="Trending" class="home-layer-205">
<div data-node-id="I2916:102828;156:3539;2916:102826" class="home-layer-213">
<p class="home-layer-10">3</p>
</div>
<div data-node-id="I2916:102828;156:3539;2916:102827" data-name="image 84140629" class="home-layer-214">
<img alt="" src="./assets/flow-home/2916-102799-Image84140631.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>`,"pixel-border":String.raw`<div data-node-id="2916:102839" data-name=".border" class="home-layer-216">__PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL____PIXEL__<div data-node-id="2788:69550" data-name=".element" class="home-layer-267">
<div data-node-id="2788:69541" data-name="shape" class="home-layer-218">
</div>
<div data-node-id="2788:70966" data-name="shape" class="home-layer-219">
</div>
<div data-node-id="2788:74359" data-name="shape" class="home-layer-220">
</div>
<div data-node-id="2788:71214" data-name="shape" class="home-layer-221">
</div>
<div data-node-id="2788:74851" data-name="shape" class="home-layer-222">
</div>
<div data-node-id="2788:75466" data-name="shape" class="home-layer-223">
</div>
<div data-node-id="2788:74974" data-name="shape" class="home-layer-224">
</div>
<div data-node-id="2788:75467" data-name="shape" class="home-layer-225">
</div>
<div data-node-id="2788:75835" data-name="shape" class="home-layer-226">
</div>
<div data-node-id="2788:75097" data-name="shape" class="home-layer-227">
</div>
<div data-node-id="2788:75468" data-name="shape" class="home-layer-228">
</div>
<div data-node-id="2788:75098" data-name="shape" class="home-layer-229">
</div>
<div data-node-id="2788:69542" data-name="shape" class="home-layer-230">
</div>
<div data-node-id="2788:69543" data-name="shape" class="home-layer-231">
</div>
<div data-node-id="2788:69544" data-name="shape" class="home-layer-232">
</div>
<div data-node-id="2788:69545" data-name="shape" class="home-layer-233">
</div>
<div data-node-id="2788:70222" data-name="shape" class="home-layer-234">
</div>
<div data-node-id="2788:70470" data-name="shape" class="home-layer-235">
</div>
<div data-node-id="2788:70718" data-name="shape" class="home-layer-236">
</div>
<div data-node-id="2788:70967" data-name="shape" class="home-layer-237">
</div>
<div data-node-id="2788:74360" data-name="shape" class="home-layer-238">
</div>
<div data-node-id="2788:74728" data-name="shape" class="home-layer-239">
</div>
<div data-node-id="2788:69546" data-name="shape" class="home-layer-240">
</div>
<div data-node-id="2788:69547" data-name="shape" class="home-layer-241">
</div>
<div data-node-id="2788:69548" data-name="shape" class="home-layer-242">
</div>
<div data-node-id="2788:70408" data-name="shape" class="home-layer-243">
</div>
<div data-node-id="2788:70471" data-name="shape" class="home-layer-244">
</div>
<div data-node-id="2788:70719" data-name="shape" class="home-layer-245">
</div>
<div data-node-id="2788:70968" data-name="shape" class="home-layer-246">
</div>
<div data-node-id="2788:74361" data-name="shape" class="home-layer-247">
</div>
<div data-node-id="2788:70223" data-name="shape" class="home-layer-248">
</div>
<div data-node-id="2788:70472" data-name="shape" class="home-layer-249">
</div>
<div data-node-id="2788:70720" data-name="shape" class="home-layer-250">
</div>
<div data-node-id="2788:72883" data-name="shape" class="home-layer-251">
</div>
<div data-node-id="2788:73621" data-name="shape" class="home-layer-252">
</div>
<div data-node-id="2788:70224" data-name="shape" class="home-layer-253">
</div>
<div data-node-id="2788:70473" data-name="shape" class="home-layer-254">
</div>
<div data-node-id="2788:70721" data-name="shape" class="home-layer-255">
</div>
<div data-node-id="2788:72884" data-name="shape" class="home-layer-256">
</div>
<div data-node-id="2788:73622" data-name="shape" class="home-layer-257">
</div>
<div data-node-id="2788:72885" data-name="shape" class="home-layer-258">
</div>
<div data-node-id="2788:73623" data-name="shape" class="home-layer-259">
</div>
<div data-node-id="2788:69549" data-name="shape" class="home-layer-260">
</div>
<div data-node-id="2788:72886" data-name="shape" class="home-layer-261">
</div>
<div data-node-id="2788:73624" data-name="shape" class="home-layer-262">
</div>
<div data-node-id="2788:72887" data-name="shape" class="home-layer-263">
</div>
<div data-node-id="2788:73625" data-name="shape" class="home-layer-264">
</div>
<div data-node-id="2788:72888" data-name="shape" class="home-layer-265">
</div>
<div data-node-id="2788:73626" data-name="shape" class="home-layer-266">
</div>
</div>
</div>`,"offer-covered":String.raw`<div data-node-id="2916:102905" data-name="Desktop" class="home-layer-300 ">
<div data-node-id="2916:102906" class="home-layer-301">
<div data-node-id="2916:102907" class="home-layer-302">
<div data-node-id="2916:102908" class="home-layer-303">
<div class="home-layer-304">
<img alt="" src="./assets/flow-home/2916-102903-Group2147231563.svg" class="home-layer-125" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="2916:102914" class="home-layer-305">
<div data-node-id="2916:102915" class="home-layer-306">
<div class="home-layer-307">
<div data-name="Rectangle" class="home-layer-137">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102903-Rectangle.png" class="home-layer-308" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102916" class="home-layer-309">
<div class="home-layer-307">
<div data-name="Rectangle" class="home-layer-137">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102903-Rectangle1.png" class="home-layer-308" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102917" class="home-layer-310">
<div class="home-layer-307">
<div data-name="Rectangle" class="home-layer-137">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102903-Rectangle2.png" class="home-layer-308" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102918" class="home-layer-311">
<div class="home-layer-307">
<div data-name="Rectangle" class="home-layer-137">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102903-Rectangle3.png" class="home-layer-308" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102919" class="home-layer-312">
<div class="home-layer-307">
<div data-name="Rectangle" class="home-layer-137">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102903-Rectangle4.png" class="home-layer-308" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
</div>
<div data-node-id="2916:102920" class="home-layer-313">
<div data-node-id="2916:102921" data-name="Rectangle" class="home-layer-314">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102903-Rectangle.png" class="home-layer-308" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="2916:102922" data-name="Rectangle" class="home-layer-315">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102903-Rectangle1.png" class="home-layer-308" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="2916:102923" data-name="Rectangle" class="home-layer-316">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102903-Rectangle2.png" class="home-layer-308" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="2916:102924" data-name="Rectangle" class="home-layer-317">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102903-Rectangle3.png" class="home-layer-308" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="2916:102925" data-name="Rectangle" class="home-layer-318">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102903-Rectangle4.png" class="home-layer-308" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102926" class="home-layer-319">
<div data-node-id="2916:102927" class="home-layer-320">
<div data-node-id="2916:102928" class="home-layer-321">
<div data-node-id="2916:102929" class="home-layer-322">
<div class="home-layer-323">
<img alt="" src="./assets/flow-home/2916-102903-Ellipse10803.svg" class="home-layer-125" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="2916:102930" class="home-layer-324">
<div data-node-id="2916:102931" data-name="Vector" class="home-layer-325">
<img alt="" src="./assets/flow-home/2916-102903-Vector.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
<div data-node-id="2916:102932" data-name="Group" class="home-layer-326">
<div data-node-id="2916:102933" data-name="Group" class="home-layer-327">
<div data-node-id="2916:102934" data-name="Group" class="home-layer-328">
<img alt="" src="./assets/flow-home/2916-102903-Group.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
<div data-node-id="2916:102936" data-name="Group" class="home-layer-329">
<img alt="" src="./assets/flow-home/2916-102903-Group1.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
<div data-node-id="2916:102938" data-name="Group" class="home-layer-330">
<img alt="" src="./assets/flow-home/2916-102903-Group2.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
<div data-node-id="2916:102940" data-name="Group" class="home-layer-331">
<img alt="" src="./assets/flow-home/2916-102903-Group3.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
<div data-node-id="2916:102942" data-name="Group" class="home-layer-332">
<img alt="" src="./assets/flow-home/2916-102903-Group4.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
<div data-node-id="2916:102944" data-name="Group" class="home-layer-333">
<img alt="" src="./assets/flow-home/2916-102903-Group5.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
<div data-node-id="2916:102946" data-name="Group" class="home-layer-334">
<img alt="" src="./assets/flow-home/2916-102903-Group6.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="2916:102948" data-name="Vector" class="home-layer-335">
<img alt="" src="./assets/flow-home/2916-102903-Vector1.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="2916:102949" data-name="Group" class="home-layer-336">
<img alt="" src="./assets/flow-home/2916-102903-Group7.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
<div data-node-id="2916:102962" data-name="Vector" class="home-layer-337">
<img alt="" src="./assets/flow-home/2916-102903-Vector2.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
<p data-node-id="2916:102963" class="home-layer-338">All Covered</p>
</div>
<div data-node-id="2916:102964" class="home-layer-339">
<img alt="" src="./assets/flow-home/2916-102903-Group2147231558.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="2916:102973" class="home-layer-340">
<div class="home-layer-341">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector3.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102974" class="home-layer-342">
<div class="home-layer-341">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector3.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102975" class="home-layer-343">
<div class="home-layer-341">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector4.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102976" class="home-layer-344">
<div class="home-layer-341">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector5.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102977" data-name="Vector" class="home-layer-345">
<img alt="" src="./assets/flow-home/2916-102903-Vector6.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="2916:102978" class="home-layer-346">
<p class="home-layer-347">Your car price now includes warranty, service, </p>
<p class="home-layer-348">insurance and RC transfer.</p>
</div>
</div>
</div>
</div>`,"offer-sale":String.raw`<div data-node-id="2916:102979" class="home-layer-349 ">
<div data-node-id="2916:102980" data-name="Vector" class="home-layer-350">
<img alt="" src="./assets/flow-home/2916-102903-Vector7.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
<p data-node-id="2916:102981" class="home-layer-351">
<span class="home-layer-352">Get up to </span>
<span class="home-layer-353">₹50,000</span>
<span class="home-layer-352"> off on every car</span>
</p>
<div data-node-id="2916:102982" class="home-layer-354">
<div data-node-id="2916:102983" class="home-layer-355">
<div data-node-id="2916:102984" class="home-layer-355">
<div data-node-id="2916:102985" class="home-layer-355">
<div data-node-id="2916:102986" class="home-layer-355">
<div data-node-id="2916:102987" class="home-layer-355">
<div data-node-id="2916:102988" class="home-layer-356">
<div data-node-id="2916:102989" class="home-layer-357">
<div class="home-layer-358">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector8.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102990" class="home-layer-359">
<div class="home-layer-360">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector9.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102991" class="home-layer-361">
<div class="home-layer-362">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector10.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102992" class="home-layer-363">
<div class="home-layer-364">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector11.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102993" class="home-layer-365">
<div class="home-layer-366">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector12.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102994" class="home-layer-367">
<div class="home-layer-368">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector13.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102995" class="home-layer-369">
<div class="home-layer-370">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector14.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102996" class="home-layer-371">
<div class="home-layer-372">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector15.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:102997" class="home-layer-373">
<div class="home-layer-374">
<div data-name="Vector" class="home-layer-137">
<div class="home-layer-375">
<img alt="" src="./assets/flow-home/2916-102903-Vector16.svg" class="home-layer-125" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:102998" class="home-layer-376">
<div class="home-layer-377">
<div data-name="Union" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Union.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:103003" class="home-layer-378">
<div class="home-layer-379">
<div data-name="Union" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Union1.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:103011" class="home-layer-380">
<div class="home-layer-381">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector17.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:103012" class="home-layer-382">
<div class="home-layer-383">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector18.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:103013" class="home-layer-384">
<div class="home-layer-385">
<div class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Group2147231613.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
<div data-node-id="2916:103057" class="home-layer-386">
<div class="home-layer-387">
<div class="home-layer-388">
<p class="home-layer-389">11 - 13  SEP</p>
</div>
</div>
</div>
</div>
</div>
</div>
<div data-node-id="2916:103058" class="home-layer-390">
<div class="home-layer-391">
<div data-name="Vector" class="home-layer-137">
<img alt="" src="./assets/flow-home/2916-102903-Vector19.svg" class="home-layer-6" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div data-node-id="2916:103059" data-name="image 84140627" class="home-layer-392">
<img alt="" src="./assets/flow-home/2916-102903-Image84140627.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
<div data-node-id="2916:103060" data-name="image 84140628" class="home-layer-393">
<img alt="" src="./assets/flow-home/2916-102903-Image84140628.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>`,"offer-finance":String.raw`<div data-node-id="2916:103061" data-name="Desktop" class="home-layer-394">
<div data-node-id="2916:103062" class="home-layer-395">
<div data-node-id="2916:103063" class="home-layer-4">
<div data-node-id="985:42298" class="home-layer-396">
<div data-node-id="985:42299" class="home-layer-397">
<div data-node-id="985:42300" data-name="Mask group" class="home-layer-398">
<div data-node-id="985:42302" data-name="ChatGPT Image Aug 7, 2026, 07_49_22 PM 1" class="home-layer-399">
<img alt="" src="./assets/flow-home/2916-102903-ChatGptImageAug72026074922Pm2.png" class="home-layer-15" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="985:42303" class="home-layer-400">
<div class="home-layer-401">
<div class="home-layer-402">
<p class="home-layer-403">Introducing</p>
</div>
</div>
</div>
</div>
</div>
<p data-node-id="2916:103065" class="home-layer-404">Bring home your dream car with no upfront payment</p>
</div>
<div data-node-id="2916:103066" data-name="Button" class="home-layer-405 ">
<div data-node-id="I2916:103066;12284:6136" data-name="Base" class="home-layer-12">
<p data-node-id="I2916:103066;12284:6136;12232:1823" class="home-layer-13">Check eligibility</p>
<i aria-hidden="true" class="arrow-right-outline home-icon">
</i>
</div>
</div>
</div>
<div data-node-id="2916:103067" class="home-layer-406">
<div data-node-id="2916:103068" data-name="ChatGPT Image Aug 12, 2026, 04_35_09 PM 2" class="home-layer-407">
<div class="home-layer-95">
<img alt="" src="./assets/flow-home/2916-102903-ChatGptImageAug122026043509Pm2.png" class="home-layer-408" loading="lazy" decoding="async">
</div>
</div>
<div data-node-id="2916:103069" class="home-layer-409">
<div data-node-id="2916:103070" class="home-layer-409">
<div data-node-id="2916:103071" class="home-layer-409">
<div data-node-id="2916:103072" class="home-layer-409">
<div data-node-id="2916:103073" class="home-layer-409">
<div data-node-id="2916:103074" class="home-layer-410">
<div data-node-id="2916:103075" class="home-layer-411">
<div class="home-layer-412">
<div class="home-layer-413">
<div class="home-layer-414">
<img alt="" src="./assets/flow-home/2916-102903-Vector21.svg" class="home-layer-125" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
<div data-node-id="2916:103076" class="home-layer-415">
<div class="home-layer-416">
<div class="home-layer-417">
<p class="home-layer-403">Loan Approved</p>
</div>
</div>
</div>
</div>
<div data-node-id="2916:103077" class="home-layer-418">
<div class="home-layer-419">
<div class="home-layer-420">
<div class="home-layer-421">
<img alt="" src="./assets/flow-home/2916-102903-Group2147231400.svg" class="home-layer-125" loading="lazy" decoding="async">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>`};var qa=[{value:"under-7",id:"home-price:under-7",label:"Under \u20B97 lakh",min:0,max:7,maxExclusive:!0},{value:"7-15",id:"home-price:7-15",label:"\u20B97\u201315 lakh",min:7,max:15,maxExclusive:!0},{value:"over-15",id:"home-price:over-15",label:"\u20B915 lakh+",min:15,max:1/0,maxExclusive:!1}],Ze=e=>qa.find(a=>a.id===e||a.value===e||a.label===e),vo=Object.freeze([["under-5","Under \u20B95 lakh"],["5-8","\u20B95\u20138 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Over \u20B912 lakh"]]),bo=Object.freeze([{key:"body",title:"Body type",label:"Body types",options:[["Hatchback","Hatchback"],["SUV","SUV"],["Sedan","Sedan"]]},{key:"fuel",title:"Fuel type",label:"Fuel types",options:[["Petrol","Petrol"],["Diesel","Diesel"],["CNG","CNG"],["Electric","Electric"]]},{key:"km",title:"Kilometres driven",label:"Kilometres driven",options:[["10000","Under 10K"],["20000","Under 20K"],["30000","Under 30K"],["50000","Under 50K"]]},{key:"transmission",title:"Transmission",label:"Transmission",options:[["Manual","Manual"],["Automatic","Automatic"]]},{key:"make",title:"Preferred brands",label:"Car brands",options:[["Maruti Suzuki","Maruti"],["Hyundai","Hyundai"],["Honda","Honda"],["Mahindra","Mahindra"],["Renault","Renault"],["Tata","Tata"],["Kia","Kia"],["Toyota","Toyota"],["Audi","Audi"],["Datsun","Datsun"],["Ford","Ford"],["Jeep","Jeep"],["Lexus","Lexus"],["MG","MG"],["Mercedes Benz","Mercedes"],["Nissan","Nissan"],["Skoda","Skoda"],["Vinfast","Vinfast"],["Volkswagen","Volkswagen"],["BMW","BMW"],["Citroen","Citroen"],["Chevrolet","Chevrolet"],["Volvo","Volvo"],["Land Rover","Land Rover"],["Porsche","Porsche"],["Jaguar","Jaguar"],["Fiat","Fiat"],["Mitsubishi","Mitsubishi"],["BYD","BYD"]]}]);function Q(e){let a=ee(e).filter(l=>["10000","20000","30000","50000"].includes(l)).map(Number);return a.length?{min:0,max:Math.max(...a)-1}:null}var Qe=e=>{let a=Q(e);return a?`Under ${(a.max+1)/1e3}K km`:""};var ee=e=>[...new Set((Array.isArray(e)?e:[e]).filter(a=>a&&a!=="Any"&&a!=="any"))];var ho=Object.freeze([{value:"current",label:"Current version",description:"The current Cars24 homepage experience."},{value:"intent",label:"Intent-led trays",description:"A homepage arranged around the user\u2019s current intent."},{value:"new",label:"Homepage - New",description:"The separate Homepage - New exploration."}]);var Xa=["Maruti","Hyundai","new car","old car","challan","FASTag"];function ea(e){let a=e.querySelector(".home-search-words");if(!a)return()=>{};let l=a.querySelector(".is-current"),r=a.querySelector(".is-next"),o=e.ownerDocument,n=o.defaultView,p=n.matchMedia("(prefers-reduced-motion: reduce)"),c,u,f=!1,k=()=>{n.clearTimeout(c),n.clearTimeout(u),a.classList.remove("is-cycling"),r.textContent=""},w=()=>{f||o.hidden||p.matches||(c=n.setTimeout(()=>{if(f)return;if(o.hidden||p.matches){k();return}let g=Xa.filter(U=>U!==l.textContent);r.textContent=g[Math.floor(Math.random()*g.length)],a.classList.add("is-cycling"),u=n.setTimeout(()=>{if(!f){if(o.hidden||p.matches){k();return}l.textContent=r.textContent,a.classList.remove("is-cycling"),r.textContent="",w()}},300)},2800))},v=()=>{k(),w()};return o.addEventListener("visibilitychange",v),p.addEventListener("change",v),w(),()=>{f=!0,k(),o.removeEventListener("visibilitychange",v),p.removeEventListener("change",v)}}var we=new WeakMap;function Ka(e){we.get(e)?.();let a=e.querySelector(".clp-source"),l=a?.querySelector(".clp-scroll"),r=l?.querySelector('[data-top-header-variant="l2"]'),o=r?.querySelector(".clp-header"),n=r?.querySelector(".clp-banner-space"),p=r?.querySelector(".clp-search-inner"),c=l?.querySelector(".clp-toolbar"),u=e.closest(".screen");if(!a||!l||!r||!o||!p||!c||!n||!u)return()=>{};let f=ea(a),k=()=>{};import("./clp-banner.js").then(({mountClpBanner:b})=>b({view:a,container:r,screen:u})).then(b=>{U?b():k=b}).catch(b=>console.warn("CLP banner failed",b));let w=()=>{};a.classList.contains("clp-embedded")||import("./clp-refresh.js").then(({mountClpRefresh:b})=>{U||(w=b({view:a,scroll:l}))}).catch(b=>console.warn("CLP refresh failed",b));let v=o.offsetTop+o.offsetHeight,g=l.scrollTop>v-8,U=!1,$=0,E=()=>{if(U)return;let b=l.scrollTop;(g?b<v-16:b>=v)&&(g=!g),a.classList.toggle("is-clp-collapsed",g),u.classList.toggle("is-clp-scrolled",g);let A=parseFloat(getComputedStyle(c).top)||0,O=b+A>=n.offsetTop+n.offsetHeight;if(a.classList.toggle("is-clp-toolbar-pinned",O),g){let H=Math.max(0,v-b)+p.offsetHeight,D=O?Math.max(H,A+c.offsetHeight):H;D!==$&&($=D,a.style.setProperty("--clp-scrolled-header-height",`${D}px`))}},I=()=>{U||(v=o.offsetTop+o.offsetHeight,E())};l.addEventListener("scroll",E,{passive:!0}),I();let M=new ResizeObserver(I);M.observe(a),M.observe(p),M.observe(c);let d=requestAnimationFrame(()=>{U||a.classList.add("is-clp-chrome-ready")}),z=()=>{U||(U=!0,k(),w(),cancelAnimationFrame(d),M.disconnect(),l.removeEventListener("scroll",E),f(),a.style.removeProperty("--clp-scrolled-header-height"),a.classList.remove("is-clp-collapsed","is-clp-chrome-ready","is-clp-toolbar-pinned"),u.classList.remove("is-clp-scrolled"),we.delete(e))};return we.set(e,z),z}var aa={Maruti:{src:"./assets/makes/maruti-suzuki.png",image:{height:"83.74%",left:"-17.1%",top:"8.13%",width:"134.2%"}},Hyundai:{src:"./assets/makes/hyundai.png",image:{height:"81.34%",left:"0.28%",top:"24.8%",width:"98.92%"}},Tata:{src:"./assets/makes/tata.png",image:{height:"66.67%",left:"12.14%",top:"16.67%",width:"75.71%"}},Honda:{src:"./assets/makes/honda.png",image:{height:"64.41%",left:"19.3%",top:"17.79%",width:"61.4%"}},Mahindra:{src:"./assets/makes/mahindra.png",image:{height:"56.25%",left:"12.5%",top:"21.14%",width:"75%"}},KIA:{src:"./assets/makes/kia.png",image:{height:"26.53%",left:"7.78%",top:"36.96%",width:"84.47%"}},Renault:{src:"./assets/makes/renault.png",image:{height:"80%",left:"-3.33%",top:"10%",width:"106.67%"}},Toyota:{src:"./assets/makes/toyota.png",image:{height:"98.99%",left:"3.46%",top:"0.6%",width:"93.08%"}},Ford:{src:"./assets/makes/ford.png",image:{height:"43.72%",left:"7.04%",top:"28.14%",width:"86%"}},Volkswagen:{src:"./assets/makes/volkswagen.png",image:{height:"72.86%",left:"1.43%",top:"13.57%",width:"97.14%"}},MG:{src:"./assets/makes/mg.png",image:{height:"92.26%",left:"15.37%",top:"3.33%",width:"69.26%"}},Skoda:{src:"./assets/makes/skoda.png",image:{height:"70.16%",left:"21.4%",top:"15.32%",width:"57.2%"}},Nissan:{src:"./assets/makes/nissan.png",image:{height:"116.09%",left:"-19.51%",top:"-8.08%",width:"139.31%"}},Jeep:{src:"./assets/makes/jeep.png",image:{height:"78.75%",left:"-2.51%",top:"10.63%",width:"105%"}},Datsun:{src:"./assets/clp/brand-logos/datsun.png"},"Mercedes Benz":{src:"./assets/clp/brand-logos/mercedes-benz.png"},BMW:{src:"./assets/makes/bmw.png",image:{height:"66.61%",left:"24.74%",top:"16.69%",width:"50.51%"}},Audi:{src:"./assets/makes/audi.png",image:{height:"39.59%",left:"7.48%",top:"30.21%",width:"85.04%"}},Lexus:{src:"./assets/clp/brand-logos/lexus.png"},Chevrolet:{src:"./assets/clp/brand-logos/chevrolet.png"},CITROEN:{src:"./assets/clp/brand-logos/citroen.png"},ISUZU:{src:"./assets/clp/brand-logos/isuzu.png"},Porsche:{src:"./assets/clp/brand-logos/porsche.png"},Landrover:{src:"./assets/clp/brand-logos/landrover.png"},"Mahindra Renault":{src:"./assets/clp/brand-logos/mahindra-renault.png"},Fiat:{src:"./assets/clp/brand-logos/fiat.png"},Mitsubishi:{src:"./assets/clp/brand-logos/mitsubishi.png"},Mini:{src:"./assets/clp/brand-logos/mini.png"},Ssangyong:{src:"./assets/clp/brand-logos/ssangyong.png"},Vinfast:{src:"./assets/clp/brand-logos/vinfast.png"},"Force Motors":{src:"./assets/clp/brand-logos/force-motors.png"},Volvo:{src:"./assets/clp/brand-logos/volvo.png"},Jaguar:{src:"./assets/clp/brand-logos/jaguar.png"}};var R=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),la=e=>(Array.isArray(e)?e:[e]).filter(a=>a!=null&&a!==""&&a!=="Any"&&a!=="any"),x=e=>String(e??"").toLowerCase().replace(/[^a-z0-9]/g,""),Ya=["sort","budget","makeModel","year","fuel","transmission","km","category","assurance","body","color","features","seats","owners","rto","safety","airbags","showrooms","discount"],Ja={Honda:"honda",Maruti:"maruti-suzuki",Hyundai:"hyundai",Tata:"tata",KIA:"kia"},Za=e=>{let a=aa[e];if(!a)return"";let l=`<img src="${a.src}" alt=""${a.image?` style="${Object.entries(a.image).map(([r,o])=>`${r}:${o}`).join(";")}"`:""}>`;return`<span class="clp-modal-brand-logo" aria-hidden="true">${a.image?`<span class="clp-modal-brand-logo-frame">${l}</span>`:l}</span>`},ae=(e,a,l="",r="",o="")=>`<button type="button" class="${r}" data-clp-modal="${a}" data-value="${R(l)}" ${o}>${e}</button>`,Qa=e=>e.group?`${e.group}: ${e.label}`:e.label;function el({root:e,catalog:a,profile:l,extra:r,seller:o="all",sort:n="recommended",selected:p="makeModel",budget:c={},sortOptions:u=[],countFor:f,onApply:k,onDiscard:w,initialDraft:v,renderMarkup:g}){let U=e.ownerDocument,$=U.defaultView,E=e.closest(".screen"),I=U.activeElement,M={profile:structuredClone(l),extra:structuredClone(r),seller:o,sort:n},d=v?structuredClone({profile:v.profile,extra:v.extra,seller:v.seller,sort:v.sort}):structuredClone(M),z=!d.extra.budget&&Object.keys(c).length>0;z&&(d.extra.budget={...c});let b=p==="all"?"makeModel":p,A="",O=!1,H=!1,D,oe,re=new Set,h=U.createElement("div");h.className="clp-filter-modal",h.setAttribute("role","dialog"),h.setAttribute("aria-modal","true"),h.setAttribute("aria-labelledby","clp-modal-title"),h.tabIndex=-1;let q=e.querySelector("#page-scroll"),ue=q?.style.overflow;q&&(q.style.overflow="hidden");let Pe=[...e.children].map(t=>[t,t.inert]);Pe.forEach(([t])=>t.inert=!0),e.append(h);let Fe=t=>t==="sort"?"Sort by":a.filters[t]?.label||t,j=t=>{let i=a.filters.makeModel.brands.find(s=>[s.value,...s.prototypeAliases||[]].some(m=>x(m)===x(t)));return x(i?.value||t)},J=t=>{let i={makes:"make",models:"model"}[t]||t;return[...la(d.profile[i]),...la(d.extra[t])]},Ne=t=>{let i=String(t).split("::");if(i.length>1)return{make:j(i.shift()),model:x(i.join("::"))};let s=x(t),T=a.filters.makeModel.brands.flatMap(y=>[y.value,...y.prototypeAliases||[]].map(N=>({make:j(y.value),prefix:x(N)}))).sort((y,N)=>N.prefix.length-y.prefix.length).find(y=>s.startsWith(y.prefix)&&s.length>y.prefix.length);return{make:T?.make,model:T?s.slice(T.prefix.length):s}},Ve=(t,i)=>{let s=Ne(t),m=Ne(i);return(!s.make||!m.make||s.make===m.make)&&s.model===m.model},me=(t,i)=>J(t).some(s=>t==="makes"?j(s)===j(i):t==="models"?Ve(s,i):x(s)===x(i)),xa=()=>f(d),Oe=t=>t==="sort"?d.sort==="recommended"?0:1:t==="category"?d.seller==="all"?0:1:t==="makeModel"?J("makes").length+J("models").length:["budget","year","km"].includes(t)?Object.keys(d.extra[t]||(t==="km"?Q(d.profile.km):null)||{}).some(i=>i==="min"||i==="max")?1:0:J(t).length,ve=(t,i)=>{let s=t==="category"||a.filters[t]?.selection==="single",m=t==="category"?d.seller===i.value:me(t,i.value);return`<label class="clp-modal-option${m?" is-selected":""}"><input type="${s?"radio":"checkbox"}" name="modal-${t}" data-modal-filter="${t}" value="${R(i.value)}" ${m?"checked":""}><span>${R(i.label)}</span></label>`};function Ca(){let t=`<label class="clp-modal-search">${P("magnifying-glass-outline")}<input type="search" name="clp-modal-query" aria-label="Search a brand or model" placeholder="Search" value="${R(A)}" autocomplete="off"></label>`,i=(a.popularModels||[]).filter(m=>!A||x(m.label).includes(x(A))).map(m=>{let T=a.filters.makeModel.brands.find(pe=>pe.value===m.brand),y=T?.models.find(pe=>x(pe.value)===x(m.model));if(!y)return"";let N=m.brand+"::"+y.value,be=me("models",N);return ae(`<img src="./assets/makes/${Ja[m.brand]}.png" alt=""><span>${R(m.label)}</span>${be?'<span class="clp-modal-chip-cross" aria-hidden="true">\xD7</span>':""}`,"popular",N,"clp-modal-model-chip"+(be?" is-selected":""),`aria-pressed="${be}"`)}).join(""),s=a.filters.makeModel.brands.map(m=>{let T=x(m.label).includes(x(A)),y=m.models.filter(N=>!A||T||x(N.label).includes(x(A)));return A&&!T&&!y.length?"":`<details class="clp-modal-brand" data-brand="${R(m.value)}" ${re.has(m.value)||A?"open":""}><summary>${ve("makes",m).replace("<span>",Za(m.value)+"<span>")}<span class="clp-modal-chevron"><img src="./assets/clp/filters-8001/chevron-down-large-outline.svg" alt=""></span></summary><div class="clp-modal-model-options" role="group" aria-label="${R(m.label)} models">${y.map(N=>ve("models",{label:N.label,value:m.value+"::"+N.value})).join("")}</div></details>`}).join("");return t+(i?`<h2>Popular models</h2><div class="clp-modal-popular">${i}</div>`:"")+`<h2>All brands</h2><div class="clp-modal-brands">${s||"<p>No brands or models found.</p>"}</div>`}function Ea(){if(b==="makeModel")return Ca();if(b==="sort")return`<h2>Sort by</h2><div class="clp-modal-options clp-modal-sort-options">${u.map(i=>`<label class="clp-modal-option${d.sort===i.value?" is-selected":""}${i.disabled?" is-disabled":""}"><input type="radio" name="modal-sort" value="${R(i.value)}" ${d.sort===i.value?"checked":""} ${i.disabled?"disabled":""}><span>${R(Qa(i))}</span><small class="clp-modal-sort-city" aria-hidden="true">${R(d.profile.city||"")}</small></label>`).join("")}</div><p class="clp-modal-note">Recently Added is unavailable when listing dates are missing.</p>`;let t=a.filters[b];if(!t)return"";if(["budget","year","km"].includes(b)){let i=d.extra[b]||(b==="km"?Q(d.profile.km):null)||{};return`<h2>${R(t.label)}</h2><div class="clp-modal-range">${["min","max"].map(s=>`<label>${s==="min"?"Minimum":"Maximum"}${b==="budget"?" (\u20B9)":b==="km"?" (km)":""}<input name="modal-range-${s}" type="number" inputmode="numeric" min="${Math.min(t.min,i[s]??t.min)}" max="${t.max}" step="${b==="budget"?1e3:1}" value="${R(i[s]??"")}" placeholder="${t[s]}"></label>`).join("")}</div>`}return`<h2>${R(t.label)}</h2><div class="clp-modal-options">${(b==="category"?[{value:"all",label:"All cars"},...t.options]:t.options||[]).map(i=>ve(b,i)).join("")}</div>`}function G({keepScroll:t=!1,focusName:i,focusFilter:s}={}){let m=t&&h.querySelector(".clp-modal-content")?.scrollTop||0,T=h.querySelector(".clp-modal-menu")?.scrollTop||0;h.querySelectorAll(".clp-modal-brand[open]").forEach(y=>re.add(y.dataset.brand)),h.dataset.activeGroup=b,g(h,`<header class="clp-modal-header">${ae(P("back"),"cancel","","clp-modal-back",'aria-label="Back to cars"')}<h1 id="clp-modal-title">Filters</h1>${ae("Clear all","clear","","clp-modal-clear")}</header><div class="clp-modal-body"><nav class="clp-modal-menu" aria-label="Filter categories">${Ya.filter(y=>y==="sort"||a.filters[y]).map(y=>ae(`<span>${R(Fe(y))}</span>${Oe(y)?`<small>${Oe(y)} selected</small>`:""}`,"group",y,"clp-modal-menu-item"+(b===y?" is-active":""),`aria-current="${b===y?"page":"false"}"`)).join("")}</nav><section class="clp-modal-content" aria-label="${R(Fe(b))}">${Ea()}</section></div><footer class="clp-modal-footer"><div class="clp-modal-count" aria-live="polite"><strong>${xa()}</strong><span>cars found</span></div>${ae("Apply filter","apply","","clp-modal-apply")}</footer>`),h.querySelector(".clp-modal-content").scrollTop=m,h.querySelector(".clp-modal-menu").scrollTop=T,s&&h.querySelector(`[data-modal-filter="${s.key}"][value="${$.CSS.escape(s.value)}"]`)?.focus({preventScroll:!0}),i&&(h.querySelector(`[name="${i}"]:checked`)||h.querySelector(`[name="${i}"]`))?.focus({preventScroll:!0})}function te(t=!1,i=!1){if(!O)if(O=!0,$.clearTimeout(D),$.cancelAnimationFrame(oe),U.removeEventListener("keydown",Ge,!0),h.removeEventListener("click",He),h.removeEventListener("change",ze),h.removeEventListener("input",De),E?.classList.add("is-clp-modal-restoring"),h.remove(),q&&(q.style.overflow=ue),Pe.forEach(([s,m])=>s.inert=m),$.requestAnimationFrame(()=>$.requestAnimationFrame(()=>E?.classList.remove("is-clp-modal-restoring"))),t){z&&!H&&delete d.extra.budget,k(d);let s=I?.dataset.action,m=I?.dataset.value;(s?[...e.querySelectorAll("[data-action]")].find(y=>y.dataset.action===s&&y.dataset.value===m):null)?.focus({preventScroll:!0})}else i&&w&&(z&&!H&&delete d.extra.budget,w(JSON.stringify(d)===JSON.stringify(M)?null:d,b)),I?.isConnected&&I.focus({preventScroll:!0})}let _e=()=>{O||(h.classList.remove("is-open"),$.matchMedia("(prefers-reduced-motion: reduce)").matches?te(!1,!0):D=$.setTimeout(()=>te(!1,!0),260))};function Be(t,i){let s={makes:"make",models:"model"}[t]||t,m=J(t);d.extra[t]=a.filters[t]?.selection==="single"?[i]:me(t,i)?m.filter(T=>t==="makes"?j(T)!==j(i):t==="models"?!Ve(T,i):x(T)!==x(i)):[...m,i],s in d.profile&&(d.profile[s]="Any"),Array.isArray(d.profile.preferenceAnswers)&&(d.profile.preferenceAnswers=d.profile.preferenceAnswers.filter(T=>T!==s)),t==="makes"&&(d.profile.model="Any",d.extra.models=[])}function He(t){let i=t.target.closest("[data-clp-modal]");if(!i)return;t.preventDefault();let s=i.dataset.clpModal,m=i.dataset.value;if(s==="cancel")_e();else if(s==="apply"){let T=h.querySelector("input:invalid");if(T){T.reportValidity();return}te(!0)}else s==="group"?(b=m,A="",G(),h.querySelector(`[data-clp-modal="group"][data-value="${m}"]`)?.focus({preventScroll:!0})):s==="clear"?(d.profile={...d.profile,preferenceAnswers:[],budget:"any",body:"Any",make:"Any",model:"Any",fuel:"Any",transmission:"Any",km:"Any",seats:"Any",owners:"Any"},d.extra={},H=!0,d.seller="all",d.sort="recommended",G()):s==="popular"&&(Be("models",m),G({keepScroll:!0}))}function ze(t){let i=t.target;if(i.name==="modal-sort")d.sort=i.value,G({keepScroll:!0,focusName:"modal-sort"});else if(i.dataset.modalFilter)i.dataset.modalFilter==="category"?d.seller=i.value:Be(i.dataset.modalFilter,i.value),G({keepScroll:!0,focusFilter:{key:i.dataset.modalFilter,value:i.value}});else if(i.name?.startsWith("modal-range-")){let s=a.filters[b],m=i.name.slice(12),T={...b==="km"?Q(d.profile.km):{},...d.extra[b]};if(i.setCustomValidity(""),i.value===""?delete T[m]:T[m]=Number(i.value),m==="max"&&delete T.maxExclusive,T.min!=null&&T.max!=null&&T.min>T.max&&i.setCustomValidity("Minimum must be less than or equal to maximum."),!i.checkValidity()){i.reportValidity();return}d.extra[b]=T,b==="km"&&(d.profile.km="Any",Array.isArray(d.profile.preferenceAnswers)&&(d.profile.preferenceAnswers=d.profile.preferenceAnswers.filter(y=>y!=="km"))),b==="budget"&&(d.profile.budget="any",H=!0),G({keepScroll:!0,focusName:i.name})}}function De(t){t.target.name==="clp-modal-query"&&(A=t.target.value,G({focusName:"clp-modal-query"}))}function Ge(t){if(O)return;if(t.key==="Escape"){t.preventDefault(),t.stopImmediatePropagation(),_e();return}if(t.key!=="Tab")return;let i=[...h.querySelectorAll('button,input,summary,[tabindex="0"]')].filter(T=>!T.disabled&&T.getClientRects().length);if(!i.length)return;let s=i[0],m=i.at(-1);t.shiftKey&&(U.activeElement===s||!h.contains(U.activeElement))?(t.preventDefault(),m.focus()):!t.shiftKey&&(U.activeElement===m||!h.contains(U.activeElement))&&(t.preventDefault(),s.focus())}return G(),h.addEventListener("click",He),h.addEventListener("change",ze),h.addEventListener("input",De),U.addEventListener("keydown",Ge,!0),h.querySelector(".clp-modal-back").focus({preventScroll:!0}),h.getBoundingClientRect(),oe=$.requestAnimationFrame(()=>{O||h.classList.add("is-open")}),()=>te()}var $e=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),al=({playbackRate:e=1}={})=>`<canvas class="cargpt-entry-live" data-cargpt-orb${e!==1?` data-playback-rate="${e}"`:""} aria-hidden="true"></canvas>`;function oa({surface:e="listing",carId:a=""}={}){let l=e==="detail",r=l?"cdp-ask":"clp-cargpt",o=["Show me all photos of this car","Book test drive for this car","Is this a good deal?","Show me similar cars"];return`<aside class="cargpt-discovery-entry" data-cargpt-discovery data-surface="${e}" data-entry-key="${$e(e+":"+a)}" data-expanded="false" aria-label="CarGPT assistance">${l?'<div class="cargpt-discovery-material" aria-hidden="true"></div>':""}<button type="button" class="bottom-nav-search cargpt-discovery-launcher" data-action="${r}" aria-label="${l?"Ask CarGPT about this car":"Open CarGPT"}">${al()}</button>${l?`<div class="cargpt-entry-nudges" role="region" aria-label="CarGPT suggestions" tabindex="0" inert>${o.map((n,p)=>`<button type="button" class="cargpt-entry-nudge" data-action="cdp-cargpt-query" data-value="${$e(n)}" data-cargpt-nudge="${p}">${$e(n)}</button>`).join("")}</div>`:""}</aside>`}var K=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),ia=e=>`./assets/clp/source-8727/${e}`,X=(e,a,l="",r="",o="")=>`<button type="button" class="${r}" data-action="${a}" data-value="${K(l)}" ${o}>${e}</button>`,ll=e=>P(e),ra=e=>`<img src="${ia("filter-"+e+".svg")}" alt="">`,ol=[{value:"recommended",label:"Sort by"},{value:"price-low",label:"Price: low to high"},{value:"price-high",label:"Price: high to low"},{value:"km-low",label:"Lowest kilometres"},{value:"year-new",label:"Newest year"}];function na({sort:e,layout:a,filterChips:l,sortOptions:r,chips:o=[],personalized:n=!1,resultCount:p=0}){let c=r||ol,u=v=>v.group?`${v.group}: ${v.label}`:v.label,f=c.find(v=>v.value===e),k=l||[{label:"Car category",action:"retail-clp-category"},{label:a==="list"?"Card view":"List view",action:"retail-clp-layout"}],w=(v,g)=>`${g?`<span class="clp-chip-icon"><span class="clp-filter-icon">${ll(g)}</span></span>`:""}<span class="clp-chip-label"><span${g==="sort"?' class="clp-sort-display"':""}>${K(v)}</span></span><span class="clp-chip-chevron">${ra("chevron")}</span>`;return`<div class="clp-toolbar${n?" clp-personalized-toolbar":""}" role="region" aria-label="Car filters">${n?`<div class="clp-personalized-heading"><h2>Cars for you (${K(p)})</h2>${X("Edit preferences","bd-edit-preferences","","clp-personalized-edit",'aria-label="Edit preferences"')}</div>`:`<div class="clp-available-filters" role="group" tabindex="0" aria-label="Available filters">${X(w("Filters","filter"),"retail-clp-filters","","clp-chip")}${X(w(!e||e==="recommended"?"Sort by":f?u(f):"Sort by","sort"),"retail-clp-sort","",`clp-chip clp-sort${e&&e!=="recommended"?" is-sorted":""}`,'aria-label="Sort cars"')}${k.map(v=>X(w(v.label),v.action,v.value||"",`clp-chip${v.active?" is-selected":""}`,`aria-label="${K(v.ariaLabel||v.label)}"${v.active?' aria-pressed="true"':""}`)).join("")}</div>`}${o.length?`<div class="clp-active-filters" role="group" tabindex="0" aria-label="Active filters">${X("<span>Clear all</span>","retail-clp-clear","","clp-reset")}<span class="clp-filter-separator" aria-hidden="true"><img src="${ia("filter-separator.svg")}" alt=""></span>${o.map(([v,g])=>X(`<span class="clp-chip-label"><span>${K(g)}</span></span><span class="clp-chip-cross">${ra("cross")}</span>`,"retail-clp-remove",v,"clp-chip",`aria-label="Remove ${K(g)} filter"`)).join("")}</div>`:""}</div>`}var ta=new WeakSet;function da(e){for(let a of e.querySelectorAll(".clp-available-filters,.clp-active-filters"))ta.has(a)||(ta.add(a),a.addEventListener("keydown",l=>{l.target!==a||!["ArrowLeft","ArrowRight","Home","End"].includes(l.key)||(l.preventDefault(),a.scrollLeft=l.key==="Home"?0:l.key==="End"?a.scrollWidth:a.scrollLeft+(l.key==="ArrowRight"?1:-1)*a.clientWidth*.65)}))}var ne={budget:[["under-5","Under \u20B95 lakh"],["5-8","\u20B95\u20138 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Above \u20B912 lakh"]],body:[["Hatchback","Hatchback"],["Sedan","Sedan"],["SUV","SUV"]],make:[["Maruti Suzuki","Maruti"],["Hyundai","Hyundai"],["Honda","Honda"],["Mahindra","Mahindra"]],fuel:[["Petrol","Petrol"],["Diesel","Diesel"],["CNG","CNG"],["Electric","Electric"]],transmission:[["Manual","Manual"],["Automatic","Automatic"]],km:[["10000","Under 10K km"],["30000","Under 30K km"],["50000","Under 50K km"]],seller:[["Cars24 Owned Stock","Cars24 owned stock"],["Verified Direct Seller","Verified direct seller"],["Partner dealer","Trusted partner"]]},de=4;var ca="cars24-demo-1000-url-2026-12-02-full-gallery-v2",Se={"10008618119":["silver","8b88c67f4411892b24cb.webp"],"10013719173":["blue","05b380ea3bfa196cc47c.webp"],"10022211157":["maroon","bc30550e0caaf9072621.webp"],"10047093137":["grey","526eea92a7e0f8886b87.webp"],"10050415197":["white","10262a8168d296dca33d.webp"],"10057617130":["silver","56d77c37e4868e92040f.webp"],"10064572122":["red","9189018f8a65155fe65a.webp"],"10069211170":["silver","946f6b7ea7f21c9c076a.webp"],"10071278196":["grey","b9778d825e2eb076cb7a.webp"],"10074270118":["white","ee0f100ea164b075a59d.webp"],"10094315194":["white","153cee8ddc23f0033f13.webp"],"10094574100":["grey","0f61d2e7b6317e0dd0c6.webp"],"10102171141":["grey","6d92dfa1ff1c33c357c5.webp"],"10111617176":["grey","8c12f77025d0ee5acc85.webp"],"10129412197":["white","7670b08d1e0c0441f237.webp"],"10137917177":["black","5862460ea01675932b26.webp"],"10145217159":["white","8662c9cefe7ac9bda643.webp"],"10154714117":["silver","d37fef092480dfd96925.webp"],"10180710183":["white","6091e743c60b6b27249b.webp"],"10219898140":["blue","08b6fa1d958bb3a97d26.webp"],"10321279168":["red","bd8fb408e983f2fc80c1.webp"],"10457277120":["white","9b2de38ff1ee6c364377.webp"],"10549179124":["red","0c8320c9c42d4c026c79.webp"],"10600818190":["red","517174368ab81677dc63.webp"],"10705911198":["maroon","7d6676bfb1b6492616f5.webp"],"10769479166":["white","4c18c5d987d557d06743.webp"],"11068774108":["grey","5a83f12e0e6a8ec1d0b9.webp"],"11100510195":["maroon","2357dd9d40753075cc75.webp"],"11101717139":["red","03ba2c9f03aca3362e4c.webp"],"11245772141":["black","56d3e485d16a82bdc253.webp"],"11373218186":["maroon","d95cab7291152452120d.webp"],"11396110171":["maroon","b2a8dc92a7a2a326c292.webp"],"11478573169":["grey","8dead11a3d468bf82633.webp"],"11518015177":["blue","299510b4399a2d69ca7a.webp"],"11603899142":["silver","4a405e1bea96869bee36.webp"],"11957716183":["red","c829ca452f6b2f40c9ef.webp"],"11976712151":["red","ddd03fca29e51854532e.webp"],"12066476145":["maroon","a49f14d45f4c2b7ce0b8.webp"],"12300211187":["red","e8a5d7a52ac70876bcdc.webp"],"12300776100":["red","5288576cd4a7f46ea585.webp"],"12301976176":["red","816c06b26b24d50e5132.webp"],"12403719182":["red","fa6989620ad40eeeb568.webp"],"12624119197":["red","f6978838e23daf5a582a.webp"],"13151114117":["orange","629b053b60cc13a24a89.webp"],"13154470164":["black","4a8070a5dfdde894adfe.webp"],"13160477141":["red","0d86fa0ae8217ea366b4.webp"],"13300678125":["silver","390f4bcaaf31cb82a9cb.webp"],"13307213153":["white","4787876adbc4a158a2be.webp"],"13314616110":["silver","bf0c6e6e08dc5db55339.webp"],"13346364762":["white","dfb82cc5fd3bd214d10c.webp"],"13386161730":["white","18b3d71b77df46af2b46.webp"],"13387976186":["black","ce035e217ef4a7fd1864.webp"],"13561718132":["red","0d440de45a35d42576a5.webp"],"13651611136":["white","9331ff36882ca2219e48.webp"],"13814079194":["red","014c1389245682bc62d8.webp"],"13817877147":["maroon","1a2bb2cddbc41aedab4b.webp"],"13858074121":["white","cc9bf008c615c861e793.webp"],"13864614197":["white","a345c273d83e5715c887.webp"],"13902018111":["brown","b204765fb0e27957cbe7.webp"],"14005677163":["red","9a6a57a0d81049a48825.webp"],"14016211178":["white","85428be5c725c6cba99b.webp"],"14017478142":["red","4c8b4455f07300015a7e.webp"],"14433479168":["blue","f356646d6314e91111ed.webp"],"14441119158":["red","78155136b83d26af10b4.webp"],"14442872118":["red","034cd60fd980c4933bc8.webp"],"14557411196":["red","b6c9d87f4f015ad3c957.webp"],"14708573171":["red","61d9ded85601b39cd165.webp"],"14742998108":["white","250e07e819aa436b35ba.webp"],"14770571103":["black","83019c7e58f987578a15.webp"],"14780973156":["white","86f8b4cc06d9f011c10d.webp"],"15084691116":["red","a0e7d47d457ca9440b61.webp"],"15136998137":["white","daa60da6cfffbbe8e1c9.webp"],"15170417182":["white","074f2ada4f90fa7c2117.webp"],"15300914178":["maroon","a20e0136e26dc51aef31.webp"],"15419317191":["red","fc03d50513b4fa4b4454.webp"],"15862273165":["red","74410e4716704ab2d96a.webp"],"16308517114":["white","029b06f29242d4802bb7.webp"],"16464577100":["red","400af3bc5c29bd0d3798.webp"],"16539478144":["red","2b7b7433aad488d0f478.webp"],"16540717173":["red","c616eb50619f19ba3d04.webp"],"16551514195":["brown","1f8276884e3f2d310cf6.webp"],"16860270166":["red","a1359b789488552ade27.webp"],"17173172164":["red","6e03e192e6806a388ac0.webp"],"17179272160":["maroon","497f01410ab6408df2df.webp"],"17209373134":["orange","276abd5beebd215589b0.webp"],"17314717157":["black","d7827c89f47d8bda3046.webp"],"17420674166":["maroon","37f4eb4f427ff2b7583e.webp"],"17860311177":["red","af118ed84857535308b7.webp"],"17871870165":["red","ae84e1d5017587c774dc.webp"],"18084778107":["red","e36e6fa6c93f0230b2ac.webp"],"18088217199":["red","f313daa31d7bf3665dd0.webp"],"18232018193":["red","5115008fea12dfa6e00f.webp"],"18936378107":["white","e72c52ba4b3ded47d4a4.webp"],"18980976105":["maroon","0c2546cd4a4d730d90ff.webp"],"19116812181":["red","320ae40aa3729984f1c4.webp"],"19125715150":["white","8358c1a82b625d4da2c5.webp"],"20313213194":["brown","44d12e6549c951b0111c.webp"],"20422813176":["brown","056e9d1441536fd75ea0.webp"],"20441615188":["red","c02d41db2c4baef086ce.webp"],"21018419192":["red","737c5bd8ad487e7b6f4a.webp"],"21108176120":["brown","f4f821926970c318bb5a.webp"],"21135014130":["red","0d31c3e3175016342be0.webp"],"21213579192":["red","5a67d8e85ce58e3155cd.webp"],"21311914199":["white","b21d782fc10fa9c158bd.webp"],"21858271100":["red","15164908c29544d5de3a.webp"],"22314610157":["red","1e7218ad48b7d3669173.webp"],"22340276161":["red","1fdb8fb08822e308a982.webp"],"23108417133":["maroon","4ba2e6679181e633a56f.webp"],"23635076143":["red","3d216ba105ac333813cc.webp"],"24611815183":["blue","e974fe8b3aa53dd1e42a.webp"],"24618616186":["black","13c18994ff129679a532.webp"],"24665016110":["red","34fb19d2234087324f4f.webp"],"24673018151":["red","3208cd411056e32d6679.webp"],"24687374107":["black","1452be01178ad9528f7e.webp"],"24905616170":["maroon","4581d8d8da39f777618b.webp"],"25461812173":["red","4da3ca4d5d357a00af5a.webp"],"27932271163":["orange","ff649610caf181fe5290.webp"],"28062674103":["red","40a17e329407a336f6e6.webp"],"28110673154":["white","567598174274aadf0ce1.webp"],"29009897163":["brown","2bbec3cbaf2379746810.webp"],"29430613191":["green","24882d40e28bf095551d.webp"],"29586294175":["maroon","e80ec2e6c8cc561d4752.webp"],"29601318112":["white","dcc88dc00458420b64b2.webp"],"29601479122":["red","18d5425c4ca0e19aaf44.webp"],"29831016159":["red","5c4b69d0373c4e6154df.webp"],"30171272168":["red","b95639560c68e45109c3.webp"],"30924018112":["orange","be74449db702773bb535.webp"],"30985210189":["white","830b73529091440665b2.webp"],"31027613176":["maroon","e003e423290a420f7abf.webp"],"31035678161":["maroon","30f4d46a1fb23268c3f8.webp"],"31091771165":["red","d16bcf64e06cb5bda8fb.webp"],"31108117111":["white","5243d32fe8f7828a0acb.webp"],"31110411194":["white","32b1f94ff04c7cec45aa.webp"],"31516370108":["white","5b984762d5ff18158d56.webp"],"32028313151":["red","502427f26a4a4e36286d.webp"],"32031018194":["red","14bacbd5f65dc9bb3978.webp"],"32063215178":["maroon","e80b132ba8d773002267.webp"],"32372174161":["red","7503414ad3b437823db9.webp"],"33063177164":["red","62fd2e07cc7c87c2df0b.webp"],"33066678123":["maroon","f20b4b63a994fceb3536.webp"],"34827611195":["white","f77165d1e4a3738625ec.webp"],"34861216110":["white","2ba0a6ea8c290cd8a8c5.webp"],"34922015158":["red","e51f6877c6a68b8840f6.webp"],"36414919196":["red","d1c12f4d847893110075.webp"],"36417577150":["white","2de93cc6dca0253f388a.webp"],"36445216170":["white","31d5d4ec3f5cdf120d12.webp"],"36535377168":["red","d82f825551b067bffb95.webp"],"36559310176":["red","07104ec20a733e7a28f5.webp"],"36637275166":["red","a138be477ee5c6e950ee.webp"],"36639478162":["red","6fcb0933db5c63ea8ffd.webp"],"38517211192":["white","752a2763a3fead252b80.webp"],"41114015179":["maroon","5610103c2426d41b2047.webp"],"41152711175":["maroon","75201446481bc29521e4.webp"],"41635872105":["maroon","b7cc5c13416a5b718f82.webp"],"43102718158":["red","6c18fc075d87822f7421.webp"],"43164010156":["white","0369447641acea1c3c48.webp"],"43941111153":["white","74b44d59ae268280fbdd.webp"],"45716978109":["red","160f2d214441c235e690.webp"],"45727712187":["red","1261a31715eaedea1ddb.webp"],"45761571100":["red","d8c17c60505518d07952.webp"]};var sa=["white","black","red","blue","silver","grey","brown","orange","green","maroon","pink","yellow","purple","beige","gold"],xe={gray:"grey",burgundy:"maroon",lal:"red",laal:"red"},rl=new Set(sa),Tr=`\\b(${[...sa,...Object.keys(xe)].join("|")})\\b`;function Ce(e){if(typeof e!="string")return null;let a=e.trim().toLowerCase();return rl.has(a)?a:Object.hasOwn(xe,a)?xe[a]:null}function ce(e){if(!e)return null;let a=[e.color,e.colour,e.specifications?.colour,e.specifications?.color].map(Ce).find(Boolean);if(a)return{value:a,source:"listing"};if(e.snapshotVersion!==ca)return null;let l=Object.hasOwn(Se,e.id)?Se[e.id]:null;return!l||e.cutoutImageUrl?.split("/").at(-1)!==l[1]?null:{value:l[0],source:"photo"}}var ua={schemaVersion:1,provenance:{observedAt:"2026-11-17",market:"India",city:"Gurugram",sourceCityLabel:"Gurgaon",currency:"INR",status:"dated-public-taxonomy-snapshot",sourceUrls:["https://www.cars24.com/buy-used-cars-gurgaon/"],method:"Public Cars24 desktop listing UI: expanded Model Year, Kms Driven, Fuel, Body Type, Transmission, Seats, Owners and Sort By; expanded model accordions for 22 brands. Read public DOM labels and control roles. No login, location permission or private account data. Refreshed 17 November 2026: reopened all public sidebar categories including Color, Features, RTO, Safety, Cars24 HUB, Discount and Return Assurance. No live counts copied. Opened all 33 brand model accordions on the same date, including brands displaying zero stock; saved every displayed model label without availability counts.",countsIncluded:!1,notice:"Cars24 filter taxonomy observed 17 November 2026 for Gurgaon. Local menus may use these choices; local results still use the prototype inventory snapshot. This file does not supply current stock, prices or availability.",sources:[{id:"cars24-gurgaon-live-ui",url:"https://www.cars24.com/buy-used-cars-gurgaon/",observedAt:"2026-11-17",surface:"Public desktop listing sidebar, expanded brand/model accordions and sort dropdown"},{id:"cars24-gurgaon-price-links",url:"https://www.cars24.com/buy-used-cars-gurgaon/",observedAt:"2026-11-17",surface:"Public Browse by Price navigation / Used cars in Gurgaon by BUDGET links; these are shortcuts, not sidebar range stops"},{id:"cars24-gurgaon-expanded-refresh",url:"https://www.cars24.com/buy-used-cars-gurgaon/",observedAt:"2026-11-17T16:53:25.076Z",surface:"Public desktop listing expanded sidebar: all categories and sort; count labels deliberately excluded."},{id:"cars24-gurgaon-models-refresh",url:"https://www.cars24.com/buy-used-cars-gurgaon/",observedAt:"2026-11-17T17:09:45.872Z",surface:"All 33 brand accordions opened in the public sidebar, including zero-stock brands. Model labels only; stock counts excluded."}]},categoriesObserved:["Budget","Make & Model","Car Category","Model Year","Return Assurance","Kms Driven","Fuel","Body Type","Transmission","Color","Features","Seats","Owners","RTO","Safety","Cars24 HUB","Discount"],filters:{budget:{label:"Budget",control:"range",unit:"INR",min:5e4,max:75e5,sourceId:"cars24-gurgaon-live-ui",endpointLabels:["\u20B9 50,000","\u20B9 75,00,000"],rangeStopsVerified:!1,note:"Sidebar exposes minimum/maximum slider endpoints. Intermediate monetary stops were not enumerated. Price shortcuts below are separately observed public navigation links.",shortcuts:[{label:"Under \u20B92 lakh",max:2e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-2-lakhs-gurgaon/"},{label:"Under \u20B93 lakh",max:3e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-3-lakhs-gurgaon/"},{label:"Under \u20B94 lakh",max:4e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-4-lakhs-gurgaon/"},{label:"Under \u20B95 lakh",max:5e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-5-lakhs-gurgaon/"},{label:"Under \u20B97 lakh",max:7e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-7-lakhs-gurgaon/"},{label:"Under \u20B98 lakh",max:8e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-8-lakhs-gurgaon/"},{label:"Under \u20B910 lakh",max:1e6,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-10-lakhs-gurgaon/"},{label:"Under \u20B912 lakh",max:12e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-12-lakhs-gurgaon/"},{label:"Under \u20B915 lakh",max:15e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-15-lakhs-gurgaon/"},{label:"Under \u20B920 lakh",max:2e6,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-20-lakhs-gurgaon/"}]},makeModel:{label:"Make & Model",control:"searchable-checkbox-tree",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",searchPlaceholder:"Search a brand or model",brandGroupLabel:"All Brands",modelsScope:"All model labels exposed by the expanded accordions of the first 22 displayed brands; includes options shown with zero results. Remaining 11 brand labels verified, models not expanded. Order is the observed display order.",brands:[{value:"Maruti",label:"Maruti",modelsVerified:!0,models:[{value:"Baleno",label:"Baleno"},{value:"Swift",label:"Swift"},{value:"Wagon R 1.0",label:"Wagon R 1.0"},{value:"Celerio",label:"Celerio"},{value:"Vitara Brezza",label:"Vitara Brezza"},{value:"Grand Vitara",label:"Grand Vitara"},{value:"Ciaz",label:"Ciaz"},{value:"New Wagon-R",label:"New Wagon-R"},{value:"Swift Dzire",label:"Swift Dzire"},{value:"Dzire",label:"Dzire"},{value:"Alto K10",label:"Alto K10"},{value:"Ertiga",label:"Ertiga"},{value:"Eeco",label:"Eeco"},{value:"BREZZA",label:"BREZZA"},{value:"IGNIS",label:"IGNIS"},{value:"Alto",label:"Alto"},{value:"S Cross",label:"S Cross"},{value:"FRONX",label:"FRONX"},{value:"Alto 800",label:"Alto 800"},{value:"Ritz",label:"Ritz"},{value:"XL6",label:"XL6"},{value:"S PRESSO",label:"S PRESSO"},{value:"JIMNY",label:"JIMNY"},{value:"A Star",label:"A Star"},{value:"Celerio X",label:"Celerio X"},{value:"SX4",label:"SX4"},{value:"Zen Estilo",label:"Zen Estilo"},{value:"Wagon R Stingray",label:"Wagon R Stingray"},{value:"Victoris",label:"Victoris"},{value:"Invicto",label:"Invicto"},{value:"Wagon R",label:"Wagon R"},{value:"OMNI E",label:"OMNI E"},{value:"800",label:"800"},{value:"Zen",label:"Zen"},{value:"e Vitara",label:"e Vitara"},{value:"Omni",label:"Omni"}],prototypeAliases:["Maruti Suzuki"],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Hyundai",label:"Hyundai",modelsVerified:!0,models:[{value:"Creta",label:"Creta"},{value:"Grand i10",label:"Grand i10"},{value:"i10",label:"i10"},{value:"Verna",label:"Verna"},{value:"VENUE",label:"VENUE"},{value:"Elite i20",label:"Elite i20"},{value:"Santro Xing",label:"Santro Xing"},{value:"Eon",label:"Eon"},{value:"GRAND I10 NIOS",label:"GRAND I10 NIOS"},{value:"NEW SANTRO",label:"NEW SANTRO"},{value:"NEW I20",label:"NEW I20"},{value:"Xcent",label:"Xcent"},{value:"i20",label:"i20"},{value:"Tucson",label:"Tucson"},{value:"New Elantra",label:"New Elantra"},{value:"i20 Active",label:"i20 Active"},{value:"AURA",label:"AURA"},{value:"VENUE N LINE",label:"VENUE N LINE"},{value:"ALCAZAR",label:"ALCAZAR"},{value:"Accent",label:"Accent"},{value:"XCENT PRIME",label:"XCENT PRIME"},{value:"Santa Fe",label:"Santa Fe"},{value:"Sonata Transform",label:"Sonata Transform"},{value:"Sonata",label:"Sonata"},{value:"NEW I20 N LINE",label:"NEW I20 N LINE"},{value:"prime",label:"prime"},{value:"Creta N Line",label:"Creta N Line"},{value:"Creta Electric",label:"Creta Electric"},{value:"EXTER",label:"EXTER"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Tata",label:"Tata",modelsVerified:!0,models:[{value:"NEXON",label:"NEXON"},{value:"Tiago",label:"Tiago"},{value:"PUNCH",label:"PUNCH"},{value:"ALTROZ",label:"ALTROZ"},{value:"Harrier",label:"Harrier"},{value:"TIGOR",label:"TIGOR"},{value:"SAFARI",label:"SAFARI"},{value:"Curvv",label:"Curvv"},{value:"Zest",label:"Zest"},{value:"TIAGO EV",label:"TIAGO EV"},{value:"TIAGO NRG",label:"TIAGO NRG"},{value:"Hexa",label:"Hexa"},{value:"Curvv EV",label:"Curvv EV"},{value:"Venture",label:"Venture"},{value:"Sumo Gold",label:"Sumo Gold"},{value:"Indigo ECS",label:"Indigo ECS"},{value:"Indigo CS",label:"Indigo CS"},{value:"Indica EV2",label:"Indica EV2"},{value:"Indica Vista",label:"Indica Vista"},{value:"TIAGO JTP",label:"TIAGO JTP"},{value:"Bolt",label:"Bolt"},{value:"Nano",label:"Nano"},{value:"Indica V2",label:"Indica V2"},{value:"Movus",label:"Movus"},{value:"Indica V2 Xeta",label:"Indica V2 Xeta"},{value:"TIGOR EV",label:"TIGOR EV"},{value:"Aria",label:"Aria"},{value:"Safari Storme",label:"Safari Storme"},{value:"Tigor JTP",label:"Tigor JTP"},{value:"Tigor Buzz",label:"Tigor Buzz"},{value:"Sierra",label:"Sierra"},{value:"Harrier EV",label:"Harrier EV"},{value:"Manza",label:"Manza"},{value:"PUNCH EV",label:"PUNCH EV"},{value:"MAGIC",label:"MAGIC"},{value:"NEXON EV",label:"NEXON EV"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Honda",label:"Honda",modelsVerified:!0,models:[{value:"City",label:"City"},{value:"Amaze",label:"Amaze"},{value:"WR-V",label:"WR-V"},{value:"Brio",label:"Brio"},{value:"Jazz",label:"Jazz"},{value:"ELEVATE",label:"ELEVATE"},{value:"CRV",label:"CRV"},{value:"Civic",label:"Civic"},{value:"BR-V",label:"BR-V"},{value:"Mobilio",label:"Mobilio"},{value:"Accord",label:"Accord"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Mahindra",label:"Mahindra",modelsVerified:!0,models:[{value:"XUV700",label:"XUV700"},{value:"XUV 3XO",label:"XUV 3XO"},{value:"XUV500",label:"XUV500"},{value:"Thar",label:"Thar"},{value:"XUV300",label:"XUV300"},{value:"Kuv100",label:"Kuv100"},{value:"Scorpio",label:"Scorpio"},{value:"TUV300",label:"TUV300"},{value:"BOLERO NEO",label:"BOLERO NEO"},{value:"SCORPIO-N",label:"SCORPIO-N"},{value:"SCORPIO CLASSIC",label:"SCORPIO CLASSIC"},{value:"BE 6e",label:"BE 6e"},{value:"Thar Roxx",label:"Thar Roxx"},{value:"XUV 7XO",label:"XUV 7XO"},{value:"Verito Vibe CS",label:"Verito Vibe CS"},{value:"NUVOSPORT",label:"NUVOSPORT"},{value:"KUV 100 NXT",label:"KUV 100 NXT"},{value:"MARAZZO",label:"MARAZZO"},{value:"E2O",label:"E2O"},{value:"Xylo",label:"Xylo"},{value:"Bolero",label:"Bolero"},{value:"Quanto",label:"Quanto"},{value:"XUV400",label:"XUV400"},{value:"Verito",label:"Verito"},{value:"ALTURAS G4",label:"ALTURAS G4"},{value:"Bolero Neo Plus",label:"Bolero Neo Plus"},{value:"SUPRO",label:"SUPRO"},{value:"TUV 300 PLUS",label:"TUV 300 PLUS"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"KIA",label:"KIA",modelsVerified:!0,models:[{value:"SELTOS",label:"SELTOS"},{value:"SONET",label:"SONET"},{value:"CARENS",label:"CARENS"},{value:"SYROS",label:"SYROS"},{value:"Carens Clavis",label:"Carens Clavis"},{value:"CARNIVAL",label:"CARNIVAL"},{value:"Carens Clavis EV",label:"Carens Clavis EV"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Renault",label:"Renault",modelsVerified:!0,models:[{value:"Kwid",label:"Kwid"},{value:"TRIBER",label:"TRIBER"},{value:"Kiger",label:"Kiger"},{value:"Duster",label:"Duster"},{value:"Lodgy",label:"Lodgy"},{value:"Scala",label:"Scala"},{value:"Fluence",label:"Fluence"},{value:"Koleos",label:"Koleos"},{value:"Captur",label:"Captur"},{value:"Pulse",label:"Pulse"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Toyota",label:"Toyota",modelsVerified:!0,models:[{value:"Corolla Altis",label:"Corolla Altis"},{value:"Glanza",label:"Glanza"},{value:"URBAN CRUISER HYRYDER",label:"URBAN CRUISER HYRYDER"},{value:"URBAN CRUISER",label:"URBAN CRUISER"},{value:"Etios Liva",label:"Etios Liva"},{value:"Etios",label:"Etios"},{value:"Innova Crysta",label:"Innova Crysta"},{value:"Camry",label:"Camry"},{value:"YARIS",label:"YARIS"},{value:"Urban Cruiser Taisor",label:"Urban Cruiser Taisor"},{value:"Fortuner",label:"Fortuner"},{value:"Innova",label:"Innova"},{value:"RUMION",label:"RUMION"},{value:"HILUX",label:"HILUX"},{value:"VELLFIRE",label:"VELLFIRE"},{value:"INNOVA HYCROSS",label:"INNOVA HYCROSS"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Ford",label:"Ford",modelsVerified:!0,models:[{value:"Ecosport",label:"Ecosport"},{value:"Figo Aspire",label:"Figo Aspire"},{value:"Figo",label:"Figo"},{value:"New Figo",label:"New Figo"},{value:"FREESTYLE",label:"FREESTYLE"},{value:"Ikon",label:"Ikon"},{value:"Classic",label:"Classic"},{value:"Fiesta",label:"Fiesta"},{value:"Fiesta Classic",label:"Fiesta Classic"},{value:"Endeavour",label:"Endeavour"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Volkswagen",label:"Volkswagen",modelsVerified:!0,models:[{value:"Polo",label:"Polo"},{value:"VIRTUS",label:"VIRTUS"},{value:"TAIGUN",label:"TAIGUN"},{value:"Vento",label:"Vento"},{value:"Ameo",label:"Ameo"},{value:"Passat",label:"Passat"},{value:"T-ROC",label:"T-ROC"},{value:"Jetta",label:"Jetta"},{value:"Cross Polo",label:"Cross Polo"},{value:"TIGUAN",label:"TIGUAN"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"MG",label:"MG",modelsVerified:!0,models:[{value:"HECTOR",label:"HECTOR"},{value:"ASTOR",label:"ASTOR"},{value:"HECTOR PLUS",label:"HECTOR PLUS"},{value:"GLOSTER",label:"GLOSTER"},{value:"Windsor EV",label:"Windsor EV"},{value:"COMET",label:"COMET"},{value:"ZS EV",label:"ZS EV"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Skoda",label:"Skoda",modelsVerified:!0,models:[{value:"SLAVIA",label:"SLAVIA"},{value:"KUSHAQ",label:"KUSHAQ"},{value:"Superb",label:"Superb"},{value:"Rapid",label:"Rapid"},{value:"Octavia",label:"Octavia"},{value:"Fabia",label:"Fabia"},{value:"Kodiaq",label:"Kodiaq"},{value:"Kylaq",label:"Kylaq"},{value:"Yeti",label:"Yeti"},{value:"Laura",label:"Laura"},{value:"Karoq",label:"Karoq"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Nissan",label:"Nissan",modelsVerified:!0,models:[{value:"MAGNITE",label:"MAGNITE"},{value:"Sunny",label:"Sunny"},{value:"Kicks",label:"Kicks"},{value:"Micra",label:"Micra"},{value:"Terrano",label:"Terrano"},{value:"Teana",label:"Teana"},{value:"Gravite",label:"Gravite"},{value:"Micra Active",label:"Micra Active"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Jeep",label:"Jeep",modelsVerified:!0,models:[{value:"Compass",label:"Compass"},{value:"MERIDIAN",label:"MERIDIAN"},{value:"WRANGLER",label:"WRANGLER"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Datsun",label:"Datsun",modelsVerified:!0,models:[{value:"Redi Go",label:"Redi Go"},{value:"Go",label:"Go"},{value:"Go Plus",label:"Go Plus"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Mercedes Benz",label:"Mercedes Benz",modelsVerified:!0,models:[{value:"C Class",label:"C Class"},{value:"GLA Class",label:"GLA Class"},{value:"S Class",label:"S Class"},{value:"GLC CLASS",label:"GLC CLASS"},{value:"GLE",label:"GLE"},{value:"CLA Class",label:"CLA Class"},{value:"Ml Class",label:"Ml Class"},{value:"GLS",label:"GLS"},{value:"A CLASS LIMOUSINE",label:"A CLASS LIMOUSINE"},{value:"GL Class",label:"GL Class"},{value:"E Class",label:"E Class"},{value:"A Class",label:"A Class"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"BMW",label:"BMW",modelsVerified:!0,models:[{value:"X1",label:"X1"},{value:"3 SERIES GRAN LIMOUSINE",label:"3 SERIES GRAN LIMOUSINE"},{value:"X3",label:"X3"},{value:"X5",label:"X5"},{value:"6 Series",label:"6 Series"},{value:"7 Series",label:"7 Series"},{value:"5 Series",label:"5 Series"},{value:"3 Series",label:"3 Series"},{value:"1 Series",label:"1 Series"},{value:"2 SERIES GRAN COUPE",label:"2 SERIES GRAN COUPE"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Audi",label:"Audi",modelsVerified:!0,models:[{value:"A4",label:"A4"},{value:"Q7",label:"Q7"},{value:"A3",label:"A3"},{value:"A6",label:"A6"},{value:"Q3",label:"Q3"},{value:"Q5",label:"Q5"},{value:"Q2",label:"Q2"},{value:"A8L",label:"A8L"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Lexus",label:"Lexus",modelsVerified:!0,models:[{value:"ES",label:"ES"},{value:"NX",label:"NX"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Chevrolet",label:"Chevrolet",modelsVerified:!0,models:[{value:"Sail",label:"Sail"},{value:"Beat",label:"Beat"},{value:"Trailblazer",label:"Trailblazer"},{value:"Cruze",label:"Cruze"},{value:"Aveo",label:"Aveo"},{value:"Sail UVA",label:"Sail UVA"},{value:"Enjoy",label:"Enjoy"},{value:"Captiva",label:"Captiva"},{value:"Spark",label:"Spark"},{value:"Tavera",label:"Tavera"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"CITROEN",label:"CITROEN",modelsVerified:!0,models:[{value:"C3",label:"C3"},{value:"Basalt",label:"Basalt"},{value:"C5 AIRCROSS",label:"C5 AIRCROSS"},{value:"E C3",label:"E C3"},{value:"C3 AIRCROSS",label:"C3 AIRCROSS"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"ISUZU",label:"ISUZU",modelsVerified:!0,models:[{value:"D-Max V Cross",label:"D-Max V Cross"},{value:"MU-X",label:"MU-X"},{value:"MU-7",label:"MU-7"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Porsche",label:"Porsche",modelsVerified:!0,models:[{value:"Macan",label:"Macan"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Landrover",label:"Landrover",modelsVerified:!0,models:[{value:"Discovery",label:"Discovery"},{value:"DISCOVERY SPORT",label:"DISCOVERY SPORT"},{value:"Range Rover Evoque",label:"Range Rover Evoque"},{value:"Freelander 2",label:"Freelander 2"},{value:"Range Rover Sport",label:"Range Rover Sport"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Mahindra Renault",label:"Mahindra Renault",modelsVerified:!0,models:[{value:"Logan",label:"Logan"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Fiat",label:"Fiat",modelsVerified:!0,models:[{value:"Avventura",label:"Avventura"},{value:"URBAN CROSS",label:"URBAN CROSS"},{value:"Grand Punto",label:"Grand Punto"},{value:"Punto EVO",label:"Punto EVO"},{value:"Linea",label:"Linea"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Mitsubishi",label:"Mitsubishi",modelsVerified:!0,models:[{value:"Pajero Sport",label:"Pajero Sport"},{value:"Pajero",label:"Pajero"},{value:"Outlander",label:"Outlander"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Mini",label:"Mini",modelsVerified:!0,models:[{value:"Cooper",label:"Cooper"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Ssangyong",label:"Ssangyong",modelsVerified:!0,models:[{value:"Rexton",label:"Rexton"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Vinfast",label:"Vinfast",modelsVerified:!0,models:[{value:"VF 7",label:"VF 7"},{value:"VF 6",label:"VF 6"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Force Motors",label:"Force Motors",modelsVerified:!0,models:[{value:"GURKHA",label:"GURKHA"},{value:"Force One",label:"Force One"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Volvo",label:"Volvo",modelsVerified:!0,models:[{value:"XC 90",label:"XC 90"},{value:"S90",label:"S90"},{value:"XC 60",label:"XC 60"},{value:"S60",label:"S60"},{value:"C40 RECHARGE",label:"C40 RECHARGE"},{value:"XC 40",label:"XC 40"},{value:"V40 Cross Country",label:"V40 Cross Country"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Jaguar",label:"Jaguar",modelsVerified:!0,models:[{value:"F- PACE",label:"F- PACE"},{value:"XJ L",label:"XJ L"},{value:"XE",label:"XE"},{value:"XF",label:"XF"}],modelsSourceId:"cars24-gurgaon-models-refresh"}]},category:{label:"Car Category",control:"radio",selection:"single",sourceId:"cars24-gurgaon-live-ui",options:[{value:"Verified Direct Seller",label:"Verified Direct Seller",description:"Sold by owners directly"},{value:"Cars24 Owned Stock",label:"Cars24 Owned Stock",description:"Listed by Cars24"}]},year:{label:"Model Year",control:"range",unit:"year",min:2011,max:2026,sourceId:"cars24-gurgaon-live-ui",note:"Displayed year endpoints; 15 equal slider intervals observed. Do not treat this year domain as stock availability."},km:{label:"Kms Driven",control:"range",unit:"km",min:0,max:5e5,sourceId:"cars24-gurgaon-live-ui",endpointLabels:["0 Km","500000 Km"],rangeStopsVerified:!1},fuel:{label:"Fuel",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",options:[{value:"Petrol",label:"Petrol"},{value:"Diesel",label:"Diesel"},{value:"CNG",label:"CNG"},{value:"Hybrid",label:"Hybrid"},{value:"Electric",label:"Electric"}]},body:{label:"Body Type",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",options:[{value:"SUV",label:"SUV"},{value:"Hatchback",label:"Hatchback"},{value:"Sedan",label:"Sedan"}]},transmission:{label:"Transmission",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",options:[{value:"Manual",label:"Manual"},{value:"Automatic",label:"Automatic"}],nestedSubtypesVerified:!1},seats:{label:"Seats",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",options:[{value:"4 Seater",label:"4 Seater"},{value:"5 Seater",label:"5 Seater"},{value:"6 Seater",label:"6 Seater"},{value:"7 Seater",label:"7 Seater"},{value:"8 Seater",label:"8 Seater"},{value:"9 Seater",label:"9 Seater"}],numericValues:[4,5,6,7,8,9]},owners:{label:"Owners",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",options:[{value:"First owner",label:"First owner"},{value:"Second owner",label:"Second owner"},{value:"Third owner",label:"Third owner"},{value:"Fourth owner",label:"Fourth owner"}],numericValues:[1,2,3,4]},assurance:{label:"Return Assurance",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"30 Day Return",label:"30 Day Return"}]},color:{label:"Color",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"White",label:"White"},{value:"Silver",label:"Silver"},{value:"Black",label:"Black"},{value:"Blue",label:"Blue"},{value:"Red",label:"Red"},{value:"Brown",label:"Brown"},{value:"Yellow",label:"Yellow"},{value:"Green",label:"Green"},{value:"Orange",label:"Orange"},{value:"Purple",label:"Purple"}]},features:{label:"Features",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"Infotainment System",label:"Infotainment System"},{value:"Rear AC",label:"Rear AC"},{value:"Sunroof",label:"Sunroof"},{value:"Leather Upholstery",label:"Leather Upholstery"},{value:"Alloy Wheels",label:"Alloy Wheels"},{value:"Bluetooth",label:"Bluetooth"},{value:"Carplay",label:"Carplay"},{value:"Parking Assist",label:"Parking Assist"},{value:"Cruise Control",label:"Cruise Control"},{value:"Push Button Start",label:"Push Button Start"},{value:"Special Number",label:"Special Number"},{value:"Top Model",label:"Top Model"},{value:"360 Camera",label:"360 Camera"},{value:"Ventilated Seats",label:"Ventilated Seats"},{value:"GPS Navigation",label:"GPS Navigation"},{value:"TPMS",label:"TPMS"}]},rto:{label:"RTO",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"HR Haryana",label:"HR Haryana"},{value:"DL Delhi",label:"DL Delhi"},{value:"UP UTTAR PRADESH",label:"UP UTTAR PRADESH"},{value:"CH Chandigarh",label:"CH Chandigarh"},{value:"UK UTTARAKHAND",label:"UK UTTARAKHAND"},{value:"JK Jammu and Kashmir",label:"JK Jammu and Kashmir"},{value:"WB West Bengal",label:"WB West Bengal"},{value:"GJ Gujarat",label:"GJ Gujarat"},{value:"MH Maharashtra",label:"MH Maharashtra"},{value:"PY Puducherry",label:"PY Puducherry"},{value:"RJ Rajasthan",label:"RJ Rajasthan"},{value:"BR Bihar",label:"BR Bihar"},{value:"TN Tamil Nadu",label:"TN Tamil Nadu"},{value:"DN Dadra and Nagar Haveli",label:"DN Dadra and Nagar Haveli"},{value:"PB Punjab",label:"PB Punjab"},{value:"BH Bharat",label:"BH Bharat"},{value:"AP Andhra Pradesh",label:"AP Andhra Pradesh"},{value:"AS ASSAM",label:"AS ASSAM"},{value:"OD ODISHA",label:"OD ODISHA"},{value:"CG Chhattisgarh",label:"CG Chhattisgarh"},{value:"HP Himachal Pradesh",label:"HP Himachal Pradesh"},{value:"KA Karnataka",label:"KA Karnataka"},{value:"ML Meghalaya",label:"ML Meghalaya"},{value:"MP Madhya Pradesh",label:"MP Madhya Pradesh"},{value:"TS Telangana",label:"TS Telangana"},{value:"JH Jharkhand",label:"JH Jharkhand"}]},safety:{label:"Safety",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"ABS",label:"ABS"},{value:"EBD",label:"EBD"},{value:"Traction Control",label:"Traction Control"},{value:"Hill Hold Control",label:"Hill Hold Control"},{value:"ISOFIX Child",label:"ISOFIX Child"}]},airbags:{label:"Airbags",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"1 Airbag",label:"1 Airbag"},{value:"2 Airbags",label:"2 Airbags"},{value:"3 Airbags",label:"3 Airbags"},{value:"4 Airbags",label:"4 Airbags"},{value:"5 Airbags",label:"5 Airbags"},{value:"6 Airbags",label:"6 Airbags"},{value:"7 Airbags",label:"7 Airbags"},{value:"8 Airbags",label:"8 Airbags"}]},showrooms:{label:"Cars24 HUB",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"Cars24 Hub, M3M Urbana, Gurugram",label:"Cars24 Hub, M3M Urbana, Gurugram"},{value:"Cars24 Hub, Sector 18, Gurgaon",label:"Cars24 Hub, Sector 18, Gurgaon"}]},discount:{label:"Discount",control:"radio",selection:"single",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"5% off or more",label:"5% off or more"},{value:"10% off or more",label:"10% off or more"},{value:"15% off or more",label:"15% off or more"},{value:"20% off or more",label:"20% off or more"},{value:"EMI discount up to \u20B92500/month",label:"EMI discount up to \u20B92500/month"}]}},sort:{label:"Sort By",sourceId:"cars24-gurgaon-live-ui",defaultValue:"recommended",valueSemantics:"Stable local integration keys; labels and groups copied from observed public UI, not Cars24 API enum values.",options:[{value:"recommended",label:"Best Match"},{value:"recently-added",label:"Recently Added"},{value:"price-low",group:"Price",label:"Low to High"},{value:"price-high",group:"Price",label:"High to Low"},{value:"km-low",group:"Kms Driven",label:"Low to High"},{value:"km-high",group:"Kms Driven",label:"High to Low"},{value:"year-new",group:"Cars age",label:"New to Old"},{value:"year-old",group:"Cars age",label:"Old to New"}]},limitations:["Snapshot of public desktop Gurgaon listing, not proof of mobile-specific chip order or Figma labels.","No stock counts retained; crawler and browser counts differed during research.","Intermediate Budget/Kms Driven slider values were not verified.","Transmission subtypes, variant options and OEM spellings beyond the displayed labels were not normalized.","Recently Added requires a real publication timestamp. Do not infer it from model year.","Labels copied as displayed preserve capitalization; local filtering must map aliases explicitly and use only supported inventory facts.","Expanded additional source choices are taxonomy only. Missing local inventory facts never imply a matching assurance, color, feature, RTO, safety rating, airbag, showroom or discount.","NCAP rating labels were image-only and not semantically verified; no star-rating values were inferred.","Popular models refreshed from the visible public sidebar; local result counts come only from the prototype inventory."],popularModels:[{label:"City",brand:"Honda",model:"City"},{label:"Baleno",brand:"Maruti",model:"Baleno"},{label:"Creta",brand:"Hyundai",model:"Creta"},{label:"NEXON",brand:"Tata",model:"NEXON"},{label:"Tiago",brand:"Tata",model:"Tiago"},{label:"SELTOS",brand:"KIA",model:"SELTOS"}]};var tl=[{value:"under-7",id:"home-price:under-7",label:"Under \u20B97 lakh",min:0,max:7,maxExclusive:!0},{value:"7-15",id:"home-price:7-15",label:"\u20B97\u201315 lakh",min:7,max:15,maxExclusive:!0},{value:"over-15",id:"home-price:over-15",label:"\u20B915 lakh+",min:15,max:1/0,maxExclusive:!1}],va=e=>tl.find(a=>a.id===e||a.value===e||a.label===e),wr=Object.freeze([["under-5","Under \u20B95 lakh"],["5-8","\u20B95\u20138 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Over \u20B912 lakh"]]),$r=Object.freeze([{key:"body",title:"Body type",label:"Body types",options:[["Hatchback","Hatchback"],["SUV","SUV"],["Sedan","Sedan"]]},{key:"fuel",title:"Fuel type",label:"Fuel types",options:[["Petrol","Petrol"],["Diesel","Diesel"],["CNG","CNG"],["Electric","Electric"]]},{key:"km",title:"Kilometres driven",label:"Kilometres driven",options:[["10000","Under 10K"],["20000","Under 20K"],["30000","Under 30K"],["50000","Under 50K"]]},{key:"transmission",title:"Transmission",label:"Transmission",options:[["Manual","Manual"],["Automatic","Automatic"]]},{key:"make",title:"Preferred brands",label:"Car brands",options:[["Maruti Suzuki","Maruti"],["Hyundai","Hyundai"],["Honda","Honda"],["Mahindra","Mahindra"],["Renault","Renault"],["Tata","Tata"],["Kia","Kia"],["Toyota","Toyota"],["Audi","Audi"],["Datsun","Datsun"],["Ford","Ford"],["Jeep","Jeep"],["Lexus","Lexus"],["MG","MG"],["Mercedes Benz","Mercedes"],["Nissan","Nissan"],["Skoda","Skoda"],["Vinfast","Vinfast"],["Volkswagen","Volkswagen"],["BMW","BMW"],["Citroen","Citroen"],["Chevrolet","Chevrolet"],["Volvo","Volvo"],["Land Rover","Land Rover"],["Porsche","Porsche"],["Jaguar","Jaguar"],["Fiat","Fiat"],["Mitsubishi","Mitsubishi"],["BYD","BYD"]]}]);function ba(e){let a=il(e).filter(l=>["10000","20000","30000","50000"].includes(l)).map(Number);return a.length?{min:0,max:Math.max(...a)-1}:null}var il=e=>[...new Set((Array.isArray(e)?e:[e]).filter(a=>a&&a!=="Any"&&a!=="any"))];var nl={newdelhi:"delhi",gurgaon:"gurugram",bangalore:"bengaluru",bombay:"mumbai"},ma=e=>{let a=String(e??"").toLowerCase().replace(/[^a-z0-9]/g,"");return nl[a]||a},pa=(e,a)=>ma(e)===ma(a);var S=e=>(Array.isArray(e)?e:[e]).filter(a=>a!=null&&a!==""&&a!=="Any"&&a!=="any"),_=e=>String(e??"").toLowerCase().replace(/[^a-z0-9]/g,"");var dl=e=>!!e&&(e.min!==void 0&&e.min!==""||e.max!==void 0&&e.max!=="");function cl(e){let a=va(e);if(a)return{min:a.min*1e5,max:a.max*1e5,maxExclusive:a.maxExclusive};if(String(e).startsWith("search:")){let[,o,n]=e.split(":");return{min:Number(o)*1e5,max:Number(n)*1e5}}let r={"under-5":[0,5],"5-8":[5,8],"8-12":[8,12],"over-12":[12,Number.MAX_SAFE_INTEGER]}[e];return r?{min:r[0]*1e5,max:r[1]*1e5}:null}function le(e,a){if(!dl(a))return!0;if(e==null||e===""||!Number.isFinite(Number(e)))return!1;let l=Number(e),r=a.min!==void 0&&a.min!=="",o=a.max!==void 0&&a.max!=="";return(!r||l>=Number(a.min))&&(!o||(a.maxExclusive?l<Number(a.max):l<=Number(a.max)))}function W(e,a){let l=_(e),r=a.filters.makeModel.brands.find(o=>[o.value,...o.prototypeAliases||[]].some(n=>_(n)===l));return _(r?.value||e)}function ga(e,a,l){let r=String(a).split("::"),o=r.length>1?r.shift():null,n=r.join("::");if(o&&W(e.make,l)!==W(o,l))return!1;let p=l.filters.makeModel.brands.find(f=>W(f.value,l)===W(e.make,l)),c=[e.make,o,p?.value,...p?.prototypeAliases||[]].filter(Boolean).map(_).sort((f,k)=>k.length-f.length),u=f=>{let k=_(f),w=c.find(v=>k.startsWith(v));return w?k.slice(w.length):k};return u(e.model)===u(n)}var fa=e=>{let a=Number(e);return Number.isFinite(a)?a:{firstowner:1,secondowner:2,thirdowner:3,fourthowner:4}[_(e)]??Number(String(e).match(/^\d+/)?.[0])};function Ee(e,{profile:a={},extra:l={},catalog:r=ua}={}){return e.filter(o=>{let n=o.priceRupees??(Number.isFinite(o.price)?o.price*1e5:null);if(!le(n,cl(a.budget))||!le(n,l.budget)||!le(o.year,l.year)||!le(o.km,ba(a.km))||!le(o.km,l.km)||a.city&&a.city!=="Any"&&o.city&&!pa(a.city,o.city))return!1;for(let c of[S(a.make),S(l.makes)])if(c.length&&!c.some(u=>W(u,r)===W(o.make,r)||ga(o,u,r)))return!1;for(let c of[S(a.model),S(l.models)])if(c.length&&!c.some(u=>ga(o,u,r)))return!1;for(let c of["fuel","body","transmission"])for(let u of[S(a[c]),S(l[c])])if(u.length&&!u.some(f=>_(f)===_(o[c])))return!1;for(let c of["seats","owners"]){let u=c==="owners"?o.owners??o.ownerCount:o.seats;for(let f of[S(a[c]),S(l[c])])if(f.length&&(u==null||!f.some(k=>fa(k)===fa(u))))return!1}let p=S(l.color).map(Ce).filter(Boolean);if(S(l.color).length&&!p.includes(ce(o)?.value))return!1;for(let c of["features","safety","airbags","showrooms"]){let u=S(l[c]);if(!u.length)continue;let f=S(o[c==="showrooms"?"showroom":c==="features"?o.featureLabels?"featureLabels":"features":c]);if(!f.length||!u.some(k=>f.some(w=>_(w)===_(k))))return!1}if(S(l.assurance).length&&!S(l.assurance).some(c=>c==="30 Day Return"&&S(o.assurances).some(u=>/30 days? return/i.test(u)))||S(l.rto).length&&!S(l.rto).some(c=>String(o.registrationRegion||"").toUpperCase().startsWith(String(c).split(" ")[0].toUpperCase())))return!1;if(S(l.discount).length){let c=o.originalPriceRupees,u=c>0?(c-n)/c*100:null;if(!S(l.discount).some(f=>/^\d+%/.test(f)&&u!==null&&u>=Number(f.match(/^\d+/)[0])))return!1}return!0})}var sl=e=>`./assets/buy-home/${e}.webp`,L=(e,a,l,r={})=>({value:e,title:a,picture:l&&sl(l),...r}),F=(e,{title:a=e,file:l=a.toLowerCase(),type:r="webp"}={})=>({value:e,title:a,picture:`./assets/buy-home/brands/${l}.${r}`}),Or=Object.freeze([{key:"budget",title:"Select budget",weight:4,extra:["budget"],options:[L("home-price:under-7","Under \u20B97 Lakh","budget-under-7"),L("home-price:7-15","\u20B97L - \u20B915L","budget-7-to-15"),L("home-price:over-15","\u20B915 Lakhs +","budget-above-15")]},{key:"body",title:"Select body type",weight:3,several:!0,extra:["body"],options:[L("Hatchback","Hatchback","body-hatchback"),L("SUV","SUV","body-suv"),L("Sedan","Sedan","body-sedan")]},{key:"km",title:"Select kilometers driven",weight:1,extra:["km"],options:[L("10000","Under 10k km"),L("30000","Under 30k km"),L("50000","Under 50k km")]},{key:"fuel",title:"Select fuel type",weight:2,several:!0,extra:["fuel"],options:[L("Petrol","Petrol","fuel-petrol"),L("Diesel","Diesel","fuel-diesel"),L("CNG","CNG","fuel-cng"),L("Electric","Electric","fuel-electric")]},{key:"transmission",title:"Select transmission",weight:1.5,several:!0,extra:["transmission"],options:[L("Manual","Manual","manual",{width:97,height:99,top:21}),L("Automatic","Automatic","automatic",{width:91,height:98,top:22})]},{key:"make",title:"Select brand",weight:5,several:!0,extra:["makes","models"],options:[F("Maruti Suzuki",{title:"Maruti"}),F("Hyundai"),F("Honda"),F("Mahindra"),F("Renault"),F("Tata"),F("Kia",{type:"svg"}),F("Ford"),F("Toyota",{type:"svg"}),F("Volkswagen",{type:"svg"}),F("Skoda",{type:"svg"}),F("MG",{type:"svg"})]}]);var ul={"Maruti Suzuki":"Maruti","Mercedes Benz":"Mercedes-Benz",CITROEN:"Citroen",Landrover:"Land Rover"},Ae=e=>ul[e]||e;function ha(e){let a=String(e.model||"").trim(),l=String(e.make||"").trim(),r=[l,Ae(l),l.split(/\s+/)[0]].find(n=>n&&a.toLowerCase().startsWith(n.toLowerCase()+" ")),o=r?a.slice(r.length+1):a;return o===o.toUpperCase()?o.replace(/[A-Z]{4,}/g,n=>n[0]+n.slice(1).toLowerCase()):o}var _r=Object.freeze(["Top picks","Newly added","Price drop"]);var B=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),V=(e,a="")=>`<img class="${a}" src="./assets/clp/inline-experiments/${e}" alt="" loading="lazy">`,ml=(e,a)=>`data-action="retail-inline-widget-choice" data-value="${B(e+":"+a)}"`,ka={budget:"Select budget",body:"Select body type",make:"Select brand",fuel:"Select fuel type",transmission:"Select transmission",km:"Select kilometres driven",seller:"Know who you\u2019re buying from",valueProps:"Why buy from us",combination:"People are also searching"},vl={budget:"630:88654",body:"630:88674",make:"630:88692",fuel:"630:88718",km:"630:88744",seller:"630:88768",transmission:"630:88797",valueProps:"630:88820",combination:"630:88634"},bl={"under-5":"Under \u20B95L","5-8":"\u20B95-\u20B98L","8-12":"\u20B98-\u20B912L","over-12":"Above \u20B912L"},Ta={"Maruti Suzuki":"maruti",Hyundai:"hyundai",Honda:"honda",Mahindra:"mahindra"},pl={"Cars24 Owned Stock":["Cars24","owned","Handpicked cars, fully refurbished for best quality"],"Verified Direct Seller":["Verified","direct","Negotiate directly with KYC-verified owners"],"Partner dealer":["Trusted","partner","Fully inspected cars by Cars24 verified dealers"]},gl=Math.random(),Re=5,se=e=>String(Number(Number(e).toFixed(1)));function Le(e,a){return e>0&&Number.isFinite(a)?`between \u20B9${se(e)} and \u20B9${se(a)} lakh`:Number.isFinite(a)?`under \u20B9${se(a)} lakh`:e>0?`over \u20B9${se(e)} lakh`:""}function fl(e,a){if(a.budget?.max!=null||a.budget?.min!=null)return Le(a.budget.min/1e5,a.budget.max==null?1/0:a.budget.max/1e5);let l=Ze(e.budget);return l?Le(l.min,l.max):String(e.budget).startsWith("search:")?Le(...e.budget.split(":").slice(1).map(Number)):ne.budget.find(([r])=>r===e.budget)?.[1].toLowerCase()||""}function hl({cars:e=[],profile:a={},extra:l={},seller:r="all"}={},o=gl){let n=Ee(e,{profile:a,extra:l}).filter(g=>g.make&&g.model&&(!r||r==="all"||g.seller===r));if(!n.length)return[["Show cars matching my preferences"]];let p=Math.floor(o*n.length),c=[new Set,new Set],u=fl(a,l),f=l.km?.max!=null?`under ${Number(l.km.max).toLocaleString("en-IN")} km`:Qe(a.km).toLowerCase(),k=g=>ee(a[g]).length||ee(l[g]).length;for(let g of[...n.slice(p),...n.slice(0,p)]){let U=`${Ae(g.make)} ${ha(g)}`.trim(),$=g.body,E=g.fuel,I=g.transmission?.toLowerCase(),M=[...new Set([u,k("body")&&$,k("fuel")&&E,k("transmission")&&I,k("color")&&ce(g)?.value,f,I,E,$].filter(Boolean))];if(c[0].add([U,M[0]].filter(Boolean).join(" ")),M.length>1&&c[1].add(`${U} ${M[1]}`),c.every(d=>d.size>=Re))break}let w=[...c[0]].slice(0,Re),v=[...c[1]].filter(g=>!c[0].has(g)).slice(0,Re);return v.length?[w,v]:[w]}function kl(e,a,l){if(e==="budget")return`<span class="lw-budget-picture">${a==="under-5"?V("budget-shadow.svg","lw-budget-shadow"):""}${V("budget-"+a+".png","lw-budget-image")}</span><span class="lw-tile-label">${bl[a]}</span>`;if(e==="body"||e==="fuel")return((e==="body"?["Hatchback","Sedan","SUV"]:["Petrol","Diesel","CNG","Electric"]).includes(a)?`<span class="lw-tile-picture">${V(e+"-"+a.toLowerCase()+".png","lw-tile-image")}</span>`:"")+`<span class="lw-tile-label">${B(l)}</span>`;if(e==="make")return`<span class="lw-brand-art"><span class="lw-brand-picture">${Ta[a]?V("brand-"+Ta[a]+".png"):`<make-logo make="${B(a)}"></make-logo>`}</span></span><span>${B(l)}</span>`;if(e==="transmission"){let r=a.toLowerCase();return`${V(r+".png","lw-gear")}${a==="Automatic"?V(r+"-underlay.png","lw-gear-underlay"):""}<span class="lw-gear-label">${B(l)}</span>`}if(e==="km")return`<span>Under</span><span class="lw-km-number">${a/1e3}K</span><span>kms</span>`;if(e==="seller"){let[r,o,n]=pl[a];return`<span class="lw-seller-heading">${r}${V("seller-"+o+".svg")}</span><small>${n}</small><span class="lw-seller-arrow"><img src="./assets/clp/inline-8727/seller-imgArrowRightFilled.svg" alt=""></span>`}return B(l)}function Ie(e,a){let l=e==="valueProps";return`<section class="listing-widget listing-widget--${e}" data-inline-family="${e}" data-node-id="${vl[e]}" aria-label="${ka[e]}">${l?V("value-background.svg","lw-value-background"):V("wave-top.svg","lw-wave lw-wave-top")}<div class="lw-content"><h2>${ka[e]}</h2>${a}</div>${l?"":V("wave-bottom.svg","lw-wave lw-wave-bottom")}</section>`}function ya(e,a){if(!e||e==="ad")return"";if(e==="valueProps")return Ie(e,`<div class="lw-options">${[["lifetime","Lifetime<br>warranty"],["best-value","Best value<br>guaranteed"],["return","30 day<br>return"]].map(([n,p])=>`<div class="lw-tile">${V(n+".png")}<span>${p}</span></div>`).join("")}</div>`);if(e==="combination")return Ie(e,`<div class="lw-combos" tabindex="0">${hl(a).map(o=>`<div>${o.map(n=>`<button class="lw-chip" type="button" data-action="clp-cargpt-query" data-value="${B(n)}">${B(n)}</button>`).join("")}</div>`).join("")}</div>`);let l=a?.choices?.[e]??ne[e],r=l.map(([o,n])=>`<button type="button" class="lw-tile" data-widget-option="${B(o)}" aria-label="${B(n)}" ${ml(e,o)}>${kl(e,o,n)}</button>`);return Ie(e,`<div class="lw-options" tabindex="0"${l.length<ne[e].length?' data-available-count="'+l.length+'"':""}>${r.join("")}</div>`)}function Ua(e,a=[],l="",r){if(e%de)return"";let o=a[e/de-1];return o==="ad"?l:ya(o,r)}function wa(e=[],a){let l=a.cars.length,r=e.indexOf("combination")+1;return l>0&&l<r*de?ya("combination",a):""}function $a(e){return e<=0?"":`<div class="listing-load-more"><button type="button" data-listing-load-more data-action="retail-clp-more" class="secondary">Show ${Math.min(e,24)} more cars</button></div>`}var Y=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]);var Me=(e,a,l="",r="",o="")=>`<button type="button" class="${r}" data-action="${a}" data-value="${Y(l)}" ${o}>${e}</button>`,Tl=e=>P(e);function yl(e,a=!1,l="",r=!1,o=!1,n="v3"){return`<div class="clp-card" data-car-id="${Y(e.id)}"><car-card data-card-surface="clp" data-inventory-id="${Y(e.id)}" data-family="${qe.includes(n)?n:"v3"}" data-recommended="${r}" data-emi-first="${o}"></car-card></div>`}function Ul({cars:e,profile:a,filterEditor:l,searchMeta:r,loanApproval:o,discovery:n}){let p=`${e.length} ${e.length===1?"car":"cars"} found`;return`${l||""}${r?.ai?`<section class="interpretation clp-interpretation" aria-label="AI search interpretation"><div class="interpretation-heading">${Tl("sparkle-filled")}<strong>${r.edited?"Search started with":"Showing results for"} \u201C${Y(r.query)}\u201D</strong></div><p>${p}${a.city&&a.city!=="Any"?` in ${Y(a.city)}`:""}.</p><div class="interpretation-actions">${Me("Refine preferences","retail-clp-filters","","text-btn")}</div></section>`:""}${o&&n?.mode!=="alternatives"?`<section class="notice clp-approval" aria-label="Pre-approved car budget"><strong>Cars you\u2019re pre-approved for, up to \u20B9${o.cap} lakh</strong><p>Demo approval \xB7 EMI from dated listings; final terms depend on the lender.</p></section>`:""}`}function ot(e){let{cars:a,profile:l,saved:r,seller:o,layout:n,discovery:p,loanApproval:c,embedded:u=!1}=e,f=Number.isFinite(e.resultCount)?e.resultCount:a.length,k=e.financeWidgetFirst&&e.financeWidget,w=p?.mode==="alternatives"&&a.length?`${f} similar ${f===1?"car":"cars"} to explore`:`${f} ${f===1?"car":"cars"} found${e.otherCitiesAt!=null?` in ${l.city}`:""}`,v=Ul(e),g={cars:a,profile:l,extra:e.extra,seller:o},U=$=>$===1&&e.financeAtFirst&&!k?e.financeWidget:Ua($,e.inlineOrder,e.financeWidget,g);return`<div class="clp-view clp-source${u?" clp-embedded":""}" data-theme="cars24"><div class="clp-scroll"${u?"":' id="page-scroll"'}>${u?"":Je(l)}${na(e)}<section class="clp-results" aria-label="Car results"><h1 class="sr-only" data-result-count="${f}">${w}</h1>${a.length===1?ke(a):""}${v?`<div class="clp-context">${v}</div>`:""}${k||""}<div class="clp-inventory ${n==="tile"?"compact":""}" data-seller="${Y(o||"all")}">${a.length?a.map(($,E)=>(E===e.otherCitiesAt?'<h2 class="clp-curated-other" data-clp-other-cities>More cars in other cities</h2>':"")+yl($,r?.has($.id),$.city||l.city,E===0,!!c&&!$.demoDifferences?.length,e.cardFamily)+(E===1?ke(a):"")+U(E+1)).join(""):`<div class="clp-empty"><h2>No cars for these filters.</h2><p>Edit your preferences or reset filters to explore the sample inventory.</p>${Me("Edit filters","retail-clp-filters","","primary")}${Me("Reset all filters","retail-clp-clear","","secondary")}</div>`}${e.remainingCars?"":wa(e.inlineOrder,g)}</div>${$a(e.remainingCars||0)}${!a.length&&!k&&e.financeWidget||""}</section>${u?"":ge("clp-brand-footer")}</div>${u?"":oa({surface:"listing"})}</div>`}function rt(e){da(e)}export{yl as clpCard,ot as clpMarkup,el as openClpFilterModal,rt as setupClpAssurance,Ka as setupClpChrome};
