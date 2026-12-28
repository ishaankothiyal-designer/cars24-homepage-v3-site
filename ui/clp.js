var Ia=["india-mobile","india-mobile-v2","list"],Ma=["v2.5","v3"];var Ke=[...Ia,...Ma];function ke(e=""){return`<footer class="brand-footer${e?" "+e:""}"><img src="./assets/brand-footer/footer.webp" width="1125" height="978" alt="Made with love in India. Better drives, better lives." loading="lazy" decoding="async"></footer>`}var Te="./assets/video-tour/mock/",We=["exterior","tyres","engine","features","driver-pov","dashboard","seats","boot"].map(e=>({src:Te+e+".mp4",poster:Te+e+".jpg",captions:Te+e+".vtt",audio:!0})),Pl=We.map(e=>Object.fromEntries(Object.entries(e).map(([a,l])=>[a,typeof l=="string"?l.replace("/mock/","/mock-alt/"):l])));var ye={source:"https://autonaut-icons.vercel.app/",brand:"cars24",retrieved:"2026-11-16",semantic:{buy:"car-front-view",sell:"key-2",loans:"money-hand",checks:"square-checklist-magnifying-glass",challan:"receipt-bill",insurance:"shield-check",ownership:"garage",care:"toolbox",all:"layout-grid-1",home:"home-personal-feed",orders:"receipt-check",garage:"garage",ai:"sparkles-three",search:"magnifying-glass",keyboard:"keyboard-up",account:"contacts",back:"arrow-left",edit:"edit-big",close:"cross-large",next:"chevron-right",down:"chevron-down-small",external:"arrow-up-right",forward:"arrow-right",refresh:"arrow-rotate-counter-clockwise",check:"checkmark-1",save:"heart",saved:"heart",location:"map-pin",filter:"filter-1",sort:"sort-arrow-up-down",history:"clock",loan:"money-hand",emi:"calendar-check",gold:"coins",credit:"chart-2",fastag:"tag",pdi:"checklist","vehicle-history":"page-search",rto:"page-text",odometer:"dashboard-middle",roadside:"toolbox",warranty:"shield-check",health:"heart-beat",life:"shield",valuation:"coin-rupees",exchange:"arrows-repeat-right-left",scrap:"arrows-repeat",bike:"bike",car:"car-front-view",wifi:"wifi-full",battery:"battery-full",voice:"microphone","transmission-automatic":"settings-gear-1","transmission-manual":"steering-wheel","fuel-petrol":"gas","fuel-diesel":"drop","fuel-cng":"fire-1","fuel-electric":"lightning",play:"play",recommend:"thumbs-up"},legacy:{"arrow-left-filled":"back","arrow-left-outline":"back","cross-large-outline":"close","cross-large-filled":"close","close-line":"close","chevron-down-small-outline":"down","chevron-right-outline":"next","chevron-small-right-outline":"next","heart-like-outline":"save","magnifying-glass-outline":"search","ownership-line":"account","map-filled":"location","filter-outline":"filter","sparkle-filled":"ai","clock-time-timer-outline":"history","clock-timer-outline":"history","car-outline":"car","car-check-outline":"checks","car-insurance-outline":"insurance","credit-card-2-card-payment-outline":"loans","receipt-bill-purchase-invoice-outline":"challan","home-personal-feed-for-you-filled":"home","receipt-check-outline":"orders","car-front-view":"car","checkmark-1-filled":"check","checkmark-1-outline":"check","microphone-outline":"voice"},rules:[["gold loan","gold"],["credit score","credit"],["emi","emi"],["health insurance","health"],["life insurance","life"],["fastag","fastag"],["roadside","roadside"],["warranty","warranty"],["history","vehicle-history"],["rto","rto"],["odometer","odometer"],["pdi","pdi"],["inspection","pdi"],["challan","challan"],["valuation","valuation"],["exchange","exchange"],["scrap","scrap"],["bike","bike"],["loan","loans"],["insurance","insurance"],["car checks","checks"],["vehicle records","checks"],["care","care"],["ownership","ownership"],["sell","sell"],["buy","buy"],["used cars","buy"],["new cars","buy"]],custom:[]};var Na=ye.semantic,Fa=ye.legacy;function Va(e){let a=Fa[e]||e;if(!Object.hasOwn(Na,a))throw new Error(`Unmapped icon: ${e}`);return a}function V(e,{filled:a=!1,className:l=""}={}){let r=Va(e),o=String(l).replace(/[^a-zA-Z0-9 _-]/g,"");return`<i class="ui-icon ui-icon-${r}${a?" is-filled":""}${o?" "+o:""}" data-icon="${r}" data-icon-source="autonaut-cars24" aria-hidden="true"></i>`}var ee=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]);var Oa=e=>Number.isFinite(e)?"\u20B9"+e.toLocaleString("en-IN",{maximumFractionDigits:2})+" lakh":"Price unavailable";var _a=e=>e.photos?.[0]||e.imageUrl||(/^https?:|^\.|^\//.test(e.image||"")?e.image:"./assets/"+e.image);function Ye(e){return e.length?`<section class="clp-video-tours" aria-label="Video tours"><header><h2 class="text-label-1-semibold">Video tours</h2><span class="text-label-3-regular">Demo</span></header><div class="clp-video-rail" role="region" aria-label="Car videos, scroll horizontally" tabindex="0">${e.slice(0,8).map(a=>`<button type="button" class="clp-video-card" data-action="video-tour-open" data-value="${ee(a.id)}" aria-label="Watch video of ${ee(a.year+" "+a.model)}"><img class="clp-video-photo" src="${ee(_a(a))}" alt="" loading="lazy"><span class="clp-video-shade"></span><span class="clp-video-play">${V("play",{filled:!0})}</span><span class="clp-video-copy"><span class="text-label-3-semibold">Watch video</span><strong class="text-label-2-semibold">${ee(a.year+" "+a.model)}</strong><span class="text-label-2-semibold">${ee(Oa(a.price))}</span></span></button>`).join("")}</div></section>`:""}var A=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),Ba='<i class="masthead-icon masthead-icon-back" aria-hidden="true"></i>';function Ue({title:e="",subtitle:a="",leadingAction:l="back",leadingIcon:r=Ba,leadingLabel:o="Back",titleAction:n="",titleAriaLabel:v="Choose page",titleTrailingIcon:d="",actions:u=[],trailingContent:g="",className:k="masthead-l2",leadingClassName:$="",showLeadingAction:m=!0,sticky:f=!0,appearance:w="light",state:C="rest",trackScroll:F=!1}={}){let M=u.map((c,U)=>{let s=A(c.action||""),S=Object.entries(c.dataAttributes||{}).filter(([h])=>/^[a-z][a-z0-9-]*$/i.test(h)&&!["action","value"].includes(h.toLowerCase())).map(([h,X])=>` data-${h.replace(/[A-Z]/g,be=>`-${be.toLowerCase()}`)}="${A(X)}"`).join(""),_=c.value===void 0?"":` data-value="${A(c.value)}"`,z=c.text==null?"":`<span class="masthead-l2-action-text">${A(c.text)}</span>`,q=c.content??`${c.icon??""}${z}${c.trailingIcon??""}`,te=["masthead-l2-action",c.text!=null&&"masthead-l2-action--pill",c.className].filter(Boolean).join(" "),ie=c.ariaLabel||c.label||c.text||`Action ${U+1}`;return`<button type="button" class="${A(te)}"${s?` data-action="${s}"`:""}${S}${_}${c.ariaPressed===void 0?"":` aria-pressed="${!!c.ariaPressed}"`} aria-label="${A(ie)}">${q}</button>`}).join("");return`<header class="${[...new Set(`${k} masthead-l2`.trim().split(/\s+/))].map(A).join(" ")}${f?" is-sticky":" is-flow"}" data-masthead-version="l2" data-masthead-placement="${f?"sticky":"flow"}" data-masthead-appearance="${A(w)}" data-masthead-state="${C==="scrolled"?"scrolled":"rest"}"${F?" data-masthead-track-scroll":""}><div class="masthead-l2-leading ${A($)}">${m?`<button type="button" class="masthead-l2-back" data-action="${A(l)}" aria-label="${A(o)}">${r}</button>`:""}<div class="masthead-l2-copy">${n?`<button type="button" class="masthead-l2-title-action" data-action="${A(n)}" aria-label="${A(v)}"><span class="masthead-l2-title-line"><span class="masthead-l2-heading" role="heading" aria-level="1">${A(e)}</span>${d}</span>${a?`<span class="masthead-l2-subtitle">${A(a)}</span>`:""}</button>`:`<h1>${A(e)}</h1>${a?`<p>${A(a)}</p>`:""}`}</div></div><div class="masthead-l2-actions">${g}${M}</div></header>`}var Ha="Search for cars or ask anything",de=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),$e=e=>Object.entries(e).map(([a,l])=>` ${a==="className"?"class":a}="${de(l)}"`).join("");function za({className:e="",placement:a="sticky",surface:l}={}){return{className:`search-bar-container ${e}`.trim(),"data-ui-component":"SearchBarContainer","data-search-placement":a==="flow"?"flow":"sticky",...l&&{"data-search-surface":l}}}function Ga(e="",a="saved"){return{className:`search-bar-wishlist ${e}`.trim(),"data-action":a,"aria-label":"Saved cars"}}function Da(e="compact",a=""){let l=e==="expanded"?"expanded":"compact";return{className:["search-bar",`search-bar--${l}`,a].filter(Boolean).join(" "),"data-ui-component":"SearchBar","data-search-bar-variant":l}}function Je({className:e="",ariaLabel:a="Search cars or services",placeholder:l=Ha,action:r="search",value:o="",promptMarkup:n=""}={}){let v=Da("compact",e),d=e.split(/\s+/).includes("home-search")?" home-search-prompt":"";return`<button type="button"${$e({...v,"data-action":r,...o&&{"data-value":o},"aria-label":a})}><i class="magnifying-glass-outline" aria-hidden="true"></i>${n||`<span class="search-bar-placeholder${d}" aria-hidden="true">${de(l)}</span>`}</button>`}var we=(e="")=>`<i class="search-bar-wishlist-icon${e}" aria-hidden="true"></i>`,qa='<span class="listing-wishlist-count" data-wishlist-counter hidden aria-hidden="true"></span>';function ja({className:e="",action:a="saved",dataAttributes:l={},trailingMarkup:r=""}={}){let o=Object.fromEntries(Object.entries(l).filter(([d])=>/^data-[a-z][a-z0-9-]*$/.test(d)&&d!=="data-action")),n=Object.hasOwn(o,"data-listing-wishlist"),v=n?we(" search-bar-wishlist-outline")+we(" listing-wishlist-filled"):we();return`<button type="button"${$e({...o,...Ga(e,a)})}>${v}${r||(n?qa:"")}</button>`}function Ze({className:e="",rowClassName:a="",placement:l="sticky",surface:r,entry:o,actionsClassName:n="",wishlist:v}={}){let d=v?ja(v):"",u=n?`<div class="search-bar-actions ${de(n)}">${d}</div>`:d;return`<div${$e(za({className:e,placement:l,surface:r}))}><div class="${de(`search-bar-row ${a}`.trim())}">${Je(o)}${u}</div></div>`}function Qe({masthead:e,search:a,banner:l}){return`<div class="top-header-l2" data-ui-component="TopHeader" data-top-header-variant="l2">
  <div data-top-header-part="masthead">${Ue(e)}${a?Ze(a):""}</div>
  ${l?`<div data-top-header-part="banner">${l}</div>`:""}
 </div>`}var ea=e=>`./assets/clp/source-8727/${e}`;function aa(e){return Qe({masthead:{className:"clp-header",leadingClassName:"clp-header-row",title:"Used cars",actions:[{action:"city",ariaLabel:"Choose city",className:"clp-location",text:e.city||"Choose city",icon:V("map-filled",{filled:!0}),trailingIcon:V("chevron-down-small-outline")}],leadingIcon:`<img src="${ea("back.svg")}" alt="">`,sticky:!1,appearance:"image"},search:{className:"clp-search-rail",rowClassName:"clp-search-inner",entry:{className:"clp-search",promptMarkup:'<span class="home-search-prompt" aria-hidden="true"><span class="home-search-prefix">Search for </span><span class="home-search-words"><span class="home-search-word is-current">Maruti</span><span class="home-search-word is-next"></span></span></span>'},actionsClassName:"home-header-actions clp-search-actions",wishlist:{className:"clp-search-wishlist",dataAttributes:{"data-listing-wishlist":""}}},banner:`<div class="clp-banner-space"><img class="clp-banner-dots" src="${ea("page-control.svg")}" alt=""><button type="button" class="clp-banner-action" data-action="retail-clp-benefits" data-value="" aria-label="View return benefit information"></button></div>`})}var lo=String.raw`<div data-node-id="2788:69550" data-name=".element" class="home-layer-217">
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
</div>`,oo={brands:String.raw`<div data-node-id="2916:102662" data-name="asset" class="home-layer-34">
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
</div>`};var Ka=[{value:"under-7",id:"home-price:under-7",label:"Under \u20B97 lakh",min:0,max:7,maxExclusive:!0},{value:"7-15",id:"home-price:7-15",label:"\u20B97\u201315 lakh",min:7,max:15,maxExclusive:!0},{value:"over-15",id:"home-price:over-15",label:"\u20B915 lakh+",min:15,max:1/0,maxExclusive:!1}],la=e=>Ka.find(a=>a.id===e||a.value===e||a.label===e),ho=Object.freeze([["under-5","Under \u20B95 lakh"],["5-8","\u20B95\u20138 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Over \u20B912 lakh"]]),ko=Object.freeze([{key:"body",title:"Body type",label:"Body types",options:[["Hatchback","Hatchback"],["SUV","SUV"],["Sedan","Sedan"]]},{key:"fuel",title:"Fuel type",label:"Fuel types",options:[["Petrol","Petrol"],["Diesel","Diesel"],["CNG","CNG"],["Electric","Electric"]]},{key:"km",title:"Kilometres driven",label:"Kilometres driven",options:[["10000","Under 10K"],["20000","Under 20K"],["30000","Under 30K"],["50000","Under 50K"]]},{key:"transmission",title:"Transmission",label:"Transmission",options:[["Manual","Manual"],["Automatic","Automatic"]]},{key:"make",title:"Preferred brands",label:"Car brands",options:[["Maruti Suzuki","Maruti"],["Hyundai","Hyundai"],["Honda","Honda"],["Mahindra","Mahindra"],["Renault","Renault"],["Tata","Tata"],["Kia","Kia"],["Toyota","Toyota"],["Audi","Audi"],["Datsun","Datsun"],["Ford","Ford"],["Jeep","Jeep"],["Lexus","Lexus"],["MG","MG"],["Mercedes Benz","Mercedes"],["Nissan","Nissan"],["Skoda","Skoda"],["Vinfast","Vinfast"],["Volkswagen","Volkswagen"],["BMW","BMW"],["Citroen","Citroen"],["Chevrolet","Chevrolet"],["Volvo","Volvo"],["Land Rover","Land Rover"],["Porsche","Porsche"],["Jaguar","Jaguar"],["Fiat","Fiat"],["Mitsubishi","Mitsubishi"],["BYD","BYD"]]}]);function ae(e){let a=le(e).filter(l=>["10000","20000","30000","50000"].includes(l)).map(Number);return a.length?{min:0,max:Math.max(...a)-1}:null}var oa=e=>{let a=ae(e);return a?`Under ${(a.max+1)/1e3}K km`:""};var le=e=>[...new Set((Array.isArray(e)?e:[e]).filter(a=>a&&a!=="Any"&&a!=="any"))];var wo=Object.freeze([{value:"current",label:"Current version",description:"The current Cars24 homepage experience."},{value:"intent",label:"Intent-led trays",description:"A homepage arranged around the user\u2019s current intent."},{value:"new",label:"Homepage - New",description:"The separate Homepage - New exploration."}]);var Ya=["Maruti","Hyundai","new car","old car","challan","FASTag"];function ra(e){let a=e.querySelector(".home-search-words");if(!a)return()=>{};let l=a.querySelector(".is-current"),r=a.querySelector(".is-next"),o=e.ownerDocument,n=o.defaultView,v=n.matchMedia("(prefers-reduced-motion: reduce)"),d,u,g=!1,k=()=>{n.clearTimeout(d),n.clearTimeout(u),a.classList.remove("is-cycling"),r.textContent=""},$=()=>{g||o.hidden||v.matches||(d=n.setTimeout(()=>{if(g)return;if(o.hidden||v.matches){k();return}let f=Ya.filter(w=>w!==l.textContent);r.textContent=f[Math.floor(Math.random()*f.length)],a.classList.add("is-cycling"),u=n.setTimeout(()=>{if(!g){if(o.hidden||v.matches){k();return}l.textContent=r.textContent,a.classList.remove("is-cycling"),r.textContent="",$()}},300)},2800))},m=()=>{k(),$()};return o.addEventListener("visibilitychange",m),v.addEventListener("change",m),$(),()=>{g=!0,k(),o.removeEventListener("visibilitychange",m),v.removeEventListener("change",m)}}var Se=new WeakMap;function Ja(e){Se.get(e)?.();let a=e.querySelector(".clp-source"),l=a?.querySelector(".clp-scroll"),r=l?.querySelector('[data-top-header-variant="l2"]'),o=r?.querySelector(".clp-header"),n=r?.querySelector(".clp-banner-space"),v=r?.querySelector(".clp-search-inner"),d=l?.querySelector(".clp-toolbar"),u=e.closest(".screen");if(!a||!l||!r||!o||!v||!d||!n||!u)return()=>{};let g=ra(a),k=()=>{};import("./clp-banner.js").then(({mountClpBanner:s})=>s({view:a,container:r,screen:u})).then(s=>{w?s():k=s}).catch(s=>console.warn("CLP banner failed",s));let $=()=>{};a.classList.contains("clp-embedded")||import("./clp-refresh.js").then(({mountClpRefresh:s})=>{w||($=s({view:a,scroll:l}))}).catch(s=>console.warn("CLP refresh failed",s));let m=o.offsetTop+o.offsetHeight,f=l.scrollTop>m-8,w=!1,C=0,F=()=>{if(w)return;let s=l.scrollTop;(f?s<m-16:s>=m)&&(f=!f),a.classList.toggle("is-clp-collapsed",f),u.classList.toggle("is-clp-scrolled",f);let S=parseFloat(getComputedStyle(d).top)||0,_=s+S>=n.offsetTop+n.offsetHeight;if(a.classList.toggle("is-clp-toolbar-pinned",_),f){let z=Math.max(0,m-s)+v.offsetHeight,q=_?Math.max(z,S+d.offsetHeight):z;q!==C&&(C=q,a.style.setProperty("--clp-scrolled-header-height",`${q}px`))}},M=()=>{w||(m=o.offsetTop+o.offsetHeight,F())};l.addEventListener("scroll",F,{passive:!0}),M();let R=new ResizeObserver(M);R.observe(a),R.observe(v),R.observe(d);let c=requestAnimationFrame(()=>{w||a.classList.add("is-clp-chrome-ready")}),U=()=>{w||(w=!0,k(),$(),cancelAnimationFrame(c),R.disconnect(),l.removeEventListener("scroll",F),g(),a.style.removeProperty("--clp-scrolled-header-height"),a.classList.remove("is-clp-collapsed","is-clp-chrome-ready","is-clp-toolbar-pinned"),u.classList.remove("is-clp-scrolled"),Se.delete(e))};return Se.set(e,U),U}var ta={Maruti:{src:"./assets/makes/maruti-suzuki.png",image:{height:"83.74%",left:"-17.1%",top:"8.13%",width:"134.2%"}},Hyundai:{src:"./assets/makes/hyundai.png",image:{height:"81.34%",left:"0.28%",top:"24.8%",width:"98.92%"}},Tata:{src:"./assets/makes/tata.png",image:{height:"66.67%",left:"12.14%",top:"16.67%",width:"75.71%"}},Honda:{src:"./assets/makes/honda.png",image:{height:"64.41%",left:"19.3%",top:"17.79%",width:"61.4%"}},Mahindra:{src:"./assets/makes/mahindra.png",image:{height:"56.25%",left:"12.5%",top:"21.14%",width:"75%"}},KIA:{src:"./assets/makes/kia.png",image:{height:"26.53%",left:"7.78%",top:"36.96%",width:"84.47%"}},Renault:{src:"./assets/makes/renault.png",image:{height:"80%",left:"-3.33%",top:"10%",width:"106.67%"}},Toyota:{src:"./assets/makes/toyota.png",image:{height:"98.99%",left:"3.46%",top:"0.6%",width:"93.08%"}},Ford:{src:"./assets/makes/ford.png",image:{height:"43.72%",left:"7.04%",top:"28.14%",width:"86%"}},Volkswagen:{src:"./assets/makes/volkswagen.png",image:{height:"72.86%",left:"1.43%",top:"13.57%",width:"97.14%"}},MG:{src:"./assets/makes/mg.png",image:{height:"92.26%",left:"15.37%",top:"3.33%",width:"69.26%"}},Skoda:{src:"./assets/makes/skoda.png",image:{height:"70.16%",left:"21.4%",top:"15.32%",width:"57.2%"}},Nissan:{src:"./assets/makes/nissan.png",image:{height:"116.09%",left:"-19.51%",top:"-8.08%",width:"139.31%"}},Jeep:{src:"./assets/makes/jeep.png",image:{height:"78.75%",left:"-2.51%",top:"10.63%",width:"105%"}},Datsun:{src:"./assets/clp/brand-logos/datsun.png"},"Mercedes Benz":{src:"./assets/clp/brand-logos/mercedes-benz.png"},BMW:{src:"./assets/makes/bmw.png",image:{height:"66.61%",left:"24.74%",top:"16.69%",width:"50.51%"}},Audi:{src:"./assets/makes/audi.png",image:{height:"39.59%",left:"7.48%",top:"30.21%",width:"85.04%"}},Lexus:{src:"./assets/clp/brand-logos/lexus.png"},Chevrolet:{src:"./assets/clp/brand-logos/chevrolet.png"},CITROEN:{src:"./assets/clp/brand-logos/citroen.png"},ISUZU:{src:"./assets/clp/brand-logos/isuzu.png"},Porsche:{src:"./assets/clp/brand-logos/porsche.png"},Landrover:{src:"./assets/clp/brand-logos/landrover.png"},"Mahindra Renault":{src:"./assets/clp/brand-logos/mahindra-renault.png"},Fiat:{src:"./assets/clp/brand-logos/fiat.png"},Mitsubishi:{src:"./assets/clp/brand-logos/mitsubishi.png"},Mini:{src:"./assets/clp/brand-logos/mini.png"},Ssangyong:{src:"./assets/clp/brand-logos/ssangyong.png"},Vinfast:{src:"./assets/clp/brand-logos/vinfast.png"},"Force Motors":{src:"./assets/clp/brand-logos/force-motors.png"},Volvo:{src:"./assets/clp/brand-logos/volvo.png"},Jaguar:{src:"./assets/clp/brand-logos/jaguar.png"}};var L=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),ia=e=>(Array.isArray(e)?e:[e]).filter(a=>a!=null&&a!==""&&a!=="Any"&&a!=="any"),E=e=>String(e??"").toLowerCase().replace(/[^a-z0-9]/g,""),Qa=["sort","budget","makeModel","year","fuel","transmission","km","category","assurance","body","color","features","seats","owners","rto","safety","airbags","showrooms","discount"],el={Honda:"honda",Maruti:"maruti-suzuki",Hyundai:"hyundai",Tata:"tata",KIA:"kia"},al=e=>{let a=ta[e];if(!a)return"";let l=`<img src="${a.src}" alt=""${a.image?` style="${Object.entries(a.image).map(([r,o])=>`${r}:${o}`).join(";")}"`:""}>`;return`<span class="clp-modal-brand-logo" aria-hidden="true">${a.image?`<span class="clp-modal-brand-logo-frame">${l}</span>`:l}</span>`},oe=(e,a,l="",r="",o="")=>`<button type="button" class="${r}" data-clp-modal="${a}" data-value="${L(l)}" ${o}>${e}</button>`,ll=e=>e.group?`${e.group}: ${e.label}`:e.label;function ol({root:e,catalog:a,profile:l,extra:r,seller:o="all",sort:n="recommended",selected:v="makeModel",budget:d={},sortOptions:u=[],countFor:g,onApply:k,onDiscard:$,initialDraft:m,renderMarkup:f}){let w=e.ownerDocument,C=w.defaultView,F=e.closest(".screen"),M=w.activeElement,R={profile:structuredClone(l),extra:structuredClone(r),seller:o,sort:n},c=m?structuredClone({profile:m.profile,extra:m.extra,seller:m.seller,sort:m.sort}):structuredClone(R),U=!c.extra.budget&&Object.keys(d).length>0;U&&(c.extra.budget={...d});let s=v==="all"?"makeModel":v,S="",_=!1,z=!1,q,te,ie=new Set,h=w.createElement("div");h.className="clp-filter-modal",h.setAttribute("role","dialog"),h.setAttribute("aria-modal","true"),h.setAttribute("aria-labelledby","clp-modal-title"),h.tabIndex=-1;let X=e.querySelector("#page-scroll"),be=X?.style.overflow;X&&(X.style.overflow="hidden");let Ve=[...e.children].map(t=>[t,t.inert]);Ve.forEach(([t])=>t.inert=!0),e.append(h);let Oe=t=>t==="sort"?"Sort by":a.filters[t]?.label||t,K=t=>{let i=a.filters.makeModel.brands.find(b=>[b.value,...b.prototypeAliases||[]].some(p=>E(p)===E(t)));return E(i?.value||t)},Q=t=>{let i={makes:"make",models:"model"}[t]||t;return[...ia(c.profile[i]),...ia(c.extra[t])]},_e=t=>{let i=String(t).split("::");if(i.length>1)return{make:K(i.shift()),model:E(i.join("::"))};let b=E(t),T=a.filters.makeModel.brands.flatMap(y=>[y.value,...y.prototypeAliases||[]].map(B=>({make:K(y.value),prefix:E(B)}))).sort((y,B)=>B.prefix.length-y.prefix.length).find(y=>b.startsWith(y.prefix)&&b.length>y.prefix.length);return{make:T?.make,model:T?b.slice(T.prefix.length):b}},Be=(t,i)=>{let b=_e(t),p=_e(i);return(!b.make||!p.make||b.make===p.make)&&b.model===p.model},pe=(t,i)=>Q(t).some(b=>t==="makes"?K(b)===K(i):t==="models"?Be(b,i):E(b)===E(i)),Aa=()=>g(c),He=t=>t==="sort"?c.sort==="recommended"?0:1:t==="category"?c.seller==="all"?0:1:t==="makeModel"?Q("makes").length+Q("models").length:["budget","year","km"].includes(t)?Object.keys(c.extra[t]||(t==="km"?ae(c.profile.km):null)||{}).some(i=>i==="min"||i==="max")?1:0:Q(t).length,ge=(t,i)=>{let b=t==="category"||a.filters[t]?.selection==="single",p=t==="category"?c.seller===i.value:pe(t,i.value);return`<label class="clp-modal-option${p?" is-selected":""}"><input type="${b?"radio":"checkbox"}" name="modal-${t}" data-modal-filter="${t}" value="${L(i.value)}" ${p?"checked":""}><span>${L(i.label)}</span></label>`};function Ra(){let t=`<label class="clp-modal-search">${V("magnifying-glass-outline")}<input type="search" name="clp-modal-query" aria-label="Search a brand or model" placeholder="Search" value="${L(S)}" autocomplete="off"></label>`,i=(a.popularModels||[]).filter(p=>!S||E(p.label).includes(E(S))).map(p=>{let T=a.filters.makeModel.brands.find(he=>he.value===p.brand),y=T?.models.find(he=>E(he.value)===E(p.model));if(!y)return"";let B=p.brand+"::"+y.value,fe=pe("models",B);return oe(`<img src="./assets/makes/${el[p.brand]}.png" alt=""><span>${L(p.label)}</span>${fe?'<span class="clp-modal-chip-cross" aria-hidden="true">\xD7</span>':""}`,"popular",B,"clp-modal-model-chip"+(fe?" is-selected":""),`aria-pressed="${fe}"`)}).join(""),b=a.filters.makeModel.brands.map(p=>{let T=E(p.label).includes(E(S)),y=p.models.filter(B=>!S||T||E(B.label).includes(E(S)));return S&&!T&&!y.length?"":`<details class="clp-modal-brand" data-brand="${L(p.value)}" ${ie.has(p.value)||S?"open":""}><summary>${ge("makes",p).replace("<span>",al(p.value)+"<span>")}<span class="clp-modal-chevron"><img src="./assets/clp/filters-8001/chevron-down-large-outline.svg" alt=""></span></summary><div class="clp-modal-model-options" role="group" aria-label="${L(p.label)} models">${y.map(B=>ge("models",{label:B.label,value:p.value+"::"+B.value})).join("")}</div></details>`}).join("");return t+(i?`<h2>Popular models</h2><div class="clp-modal-popular">${i}</div>`:"")+`<h2>All brands</h2><div class="clp-modal-brands">${b||"<p>No brands or models found.</p>"}</div>`}function La(){if(s==="makeModel")return Ra();if(s==="sort")return`<h2>Sort by</h2><div class="clp-modal-options clp-modal-sort-options">${u.map(i=>`<label class="clp-modal-option${c.sort===i.value?" is-selected":""}${i.disabled?" is-disabled":""}"><input type="radio" name="modal-sort" value="${L(i.value)}" ${c.sort===i.value?"checked":""} ${i.disabled?"disabled":""}><span>${L(ll(i))}</span><small class="clp-modal-sort-city" aria-hidden="true">${L(c.profile.city||"")}</small></label>`).join("")}</div><p class="clp-modal-note">Recently Added is unavailable when listing dates are missing.</p>`;let t=a.filters[s];if(!t)return"";if(["budget","year","km"].includes(s)){let i=c.extra[s]||(s==="km"?ae(c.profile.km):null)||{};return`<h2>${L(t.label)}</h2><div class="clp-modal-range">${["min","max"].map(b=>`<label>${b==="min"?"Minimum":"Maximum"}${s==="budget"?" (\u20B9)":s==="km"?" (km)":""}<input name="modal-range-${b}" type="number" inputmode="numeric" min="${Math.min(t.min,i[b]??t.min)}" max="${t.max}" step="${s==="budget"?1e3:1}" value="${L(i[b]??"")}" placeholder="${t[b]}"></label>`).join("")}</div>`}return`<h2>${L(t.label)}</h2><div class="clp-modal-options">${(s==="category"?[{value:"all",label:"All cars"},...t.options]:t.options||[]).map(i=>ge(s,i)).join("")}</div>`}function j({keepScroll:t=!1,focusName:i,focusFilter:b}={}){let p=t&&h.querySelector(".clp-modal-content")?.scrollTop||0,T=h.querySelector(".clp-modal-menu")?.scrollTop||0;h.querySelectorAll(".clp-modal-brand[open]").forEach(y=>ie.add(y.dataset.brand)),h.dataset.activeGroup=s,f(h,`<header class="clp-modal-header">${oe(V("back"),"cancel","","clp-modal-back",'aria-label="Back to cars"')}<h1 id="clp-modal-title">Filters</h1>${oe("Clear all","clear","","clp-modal-clear")}</header><div class="clp-modal-body"><nav class="clp-modal-menu" aria-label="Filter categories">${Qa.filter(y=>y==="sort"||a.filters[y]).map(y=>oe(`<span>${L(Oe(y))}</span>${He(y)?`<small>${He(y)} selected</small>`:""}`,"group",y,"clp-modal-menu-item"+(s===y?" is-active":""),`aria-current="${s===y?"page":"false"}"`)).join("")}</nav><section class="clp-modal-content" aria-label="${L(Oe(s))}">${La()}</section></div><footer class="clp-modal-footer"><div class="clp-modal-count" aria-live="polite"><strong>${Aa()}</strong><span>cars found</span></div>${oe("Apply filter","apply","","clp-modal-apply")}</footer>`),h.querySelector(".clp-modal-content").scrollTop=p,h.querySelector(".clp-modal-menu").scrollTop=T,b&&h.querySelector(`[data-modal-filter="${b.key}"][value="${C.CSS.escape(b.value)}"]`)?.focus({preventScroll:!0}),i&&(h.querySelector(`[name="${i}"]:checked`)||h.querySelector(`[name="${i}"]`))?.focus({preventScroll:!0})}function ne(t=!1,i=!1){if(!_)if(_=!0,C.clearTimeout(q),C.cancelAnimationFrame(te),w.removeEventListener("keydown",Xe,!0),h.removeEventListener("click",De),h.removeEventListener("change",qe),h.removeEventListener("input",je),F?.classList.add("is-clp-modal-restoring"),h.remove(),X&&(X.style.overflow=be),Ve.forEach(([b,p])=>b.inert=p),C.requestAnimationFrame(()=>C.requestAnimationFrame(()=>F?.classList.remove("is-clp-modal-restoring"))),t){U&&!z&&delete c.extra.budget,k(c);let b=M?.dataset.action,p=M?.dataset.value;(b?[...e.querySelectorAll("[data-action]")].find(y=>y.dataset.action===b&&y.dataset.value===p):null)?.focus({preventScroll:!0})}else i&&$&&(U&&!z&&delete c.extra.budget,$(JSON.stringify(c)===JSON.stringify(R)?null:c,s)),M?.isConnected&&M.focus({preventScroll:!0})}let ze=()=>{_||(h.classList.remove("is-open"),C.matchMedia("(prefers-reduced-motion: reduce)").matches?ne(!1,!0):q=C.setTimeout(()=>ne(!1,!0),260))};function Ge(t,i){let b={makes:"make",models:"model"}[t]||t,p=Q(t);c.extra[t]=a.filters[t]?.selection==="single"?[i]:pe(t,i)?p.filter(T=>t==="makes"?K(T)!==K(i):t==="models"?!Be(T,i):E(T)!==E(i)):[...p,i],b in c.profile&&(c.profile[b]="Any"),Array.isArray(c.profile.preferenceAnswers)&&(c.profile.preferenceAnswers=c.profile.preferenceAnswers.filter(T=>T!==b)),t==="makes"&&(c.profile.model="Any",c.extra.models=[])}function De(t){let i=t.target.closest("[data-clp-modal]");if(!i)return;t.preventDefault();let b=i.dataset.clpModal,p=i.dataset.value;if(b==="cancel")ze();else if(b==="apply"){let T=h.querySelector("input:invalid");if(T){T.reportValidity();return}ne(!0)}else b==="group"?(s=p,S="",j(),h.querySelector(`[data-clp-modal="group"][data-value="${p}"]`)?.focus({preventScroll:!0})):b==="clear"?(c.profile={...c.profile,preferenceAnswers:[],budget:"any",body:"Any",make:"Any",model:"Any",fuel:"Any",transmission:"Any",km:"Any",seats:"Any",owners:"Any"},c.extra={},z=!0,c.seller="all",c.sort="recommended",j()):b==="popular"&&(Ge("models",p),j({keepScroll:!0}))}function qe(t){let i=t.target;if(i.name==="modal-sort")c.sort=i.value,j({keepScroll:!0,focusName:"modal-sort"});else if(i.dataset.modalFilter)i.dataset.modalFilter==="category"?c.seller=i.value:Ge(i.dataset.modalFilter,i.value),j({keepScroll:!0,focusFilter:{key:i.dataset.modalFilter,value:i.value}});else if(i.name?.startsWith("modal-range-")){let b=a.filters[s],p=i.name.slice(12),T={...s==="km"?ae(c.profile.km):{},...c.extra[s]};if(i.setCustomValidity(""),i.value===""?delete T[p]:T[p]=Number(i.value),p==="max"&&delete T.maxExclusive,T.min!=null&&T.max!=null&&T.min>T.max&&i.setCustomValidity("Minimum must be less than or equal to maximum."),!i.checkValidity()){i.reportValidity();return}c.extra[s]=T,s==="km"&&(c.profile.km="Any",Array.isArray(c.profile.preferenceAnswers)&&(c.profile.preferenceAnswers=c.profile.preferenceAnswers.filter(y=>y!=="km"))),s==="budget"&&(c.profile.budget="any",z=!0),j({keepScroll:!0,focusName:i.name})}}function je(t){t.target.name==="clp-modal-query"&&(S=t.target.value,j({focusName:"clp-modal-query"}))}function Xe(t){if(_)return;if(t.key==="Escape"){t.preventDefault(),t.stopImmediatePropagation(),ze();return}if(t.key!=="Tab")return;let i=[...h.querySelectorAll('button,input,summary,[tabindex="0"]')].filter(T=>!T.disabled&&T.getClientRects().length);if(!i.length)return;let b=i[0],p=i.at(-1);t.shiftKey&&(w.activeElement===b||!h.contains(w.activeElement))?(t.preventDefault(),p.focus()):!t.shiftKey&&(w.activeElement===p||!h.contains(w.activeElement))&&(t.preventDefault(),b.focus())}return j(),h.addEventListener("click",De),h.addEventListener("change",qe),h.addEventListener("input",je),w.addEventListener("keydown",Xe,!0),h.querySelector(".clp-modal-back").focus({preventScroll:!0}),h.getBoundingClientRect(),te=C.requestAnimationFrame(()=>{_||h.classList.add("is-open")}),()=>ne()}var xe=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),rl=({playbackRate:e=1}={})=>`<canvas class="cargpt-entry-live" data-cargpt-orb${e!==1?` data-playback-rate="${e}"`:""} aria-hidden="true"></canvas>`;function na({surface:e="listing",carId:a=""}={}){let l=e==="detail",r=l?"cdp-ask":"clp-cargpt",o=["Show me all photos of this car","Book test drive for this car","Is this a good deal?","Show me similar cars"];return`<aside class="cargpt-discovery-entry" data-cargpt-discovery data-surface="${e}" data-entry-key="${xe(e+":"+a)}" data-expanded="false" aria-label="CarGPT assistance">${l?'<div class="cargpt-discovery-material" aria-hidden="true"></div>':""}<button type="button" class="bottom-nav-search cargpt-discovery-launcher" data-action="${r}" aria-label="${l?"Ask CarGPT about this car":"Open CarGPT"}">${rl()}</button>${l?`<div class="cargpt-entry-nudges" role="region" aria-label="CarGPT suggestions" tabindex="0" inert>${o.map((n,v)=>`<button type="button" class="cargpt-entry-nudge" data-action="cdp-cargpt-query" data-value="${xe(n)}" data-cargpt-nudge="${v}">${xe(n)}</button>`).join("")}</div>`:""}</aside>`}var Y=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),sa=e=>`./assets/clp/source-8727/${e}`,W=(e,a,l="",r="",o="")=>`<button type="button" class="${r}" data-action="${a}" data-value="${Y(l)}" ${o}>${e}</button>`,tl=e=>V(e),da=e=>`<img src="${sa("filter-"+e+".svg")}" alt="">`,il=[{value:"recommended",label:"Sort by"},{value:"price-low",label:"Price: low to high"},{value:"price-high",label:"Price: high to low"},{value:"km-low",label:"Lowest kilometres"},{value:"year-new",label:"Newest year"}];function ce({sort:e,layout:a,filterChips:l,sortOptions:r,chips:o=[],personalized:n=!1,resultCount:v=0}){let d=r||il,u=m=>m.group?`${m.group}: ${m.label}`:m.label,g=d.find(m=>m.value===e),k=l||[{label:"Car category",action:"retail-clp-category"},{label:a==="list"?"Card view":"List view",action:"retail-clp-layout"}],$=(m,f)=>`${f?`<span class="clp-chip-icon"><span class="clp-filter-icon">${tl(f)}</span></span>`:""}<span class="clp-chip-label"><span${f==="sort"?' class="clp-sort-display"':""}>${Y(m)}</span></span><span class="clp-chip-chevron">${da("chevron")}</span>`;return`<div class="clp-toolbar${n?" clp-personalized-toolbar":""}" role="region" aria-label="Car filters">${n?`<div class="clp-personalized-heading"><h2>Cars for you (${Y(v)})</h2>${W("Edit preferences","bd-edit-preferences","","clp-personalized-edit",'aria-label="Edit preferences"')}</div>`:`<div class="clp-available-filters" role="group" tabindex="0" aria-label="Available filters">${W($("Filters","filter"),"retail-clp-filters","","clp-chip")}${W($(!e||e==="recommended"?"Sort by":g?u(g):"Sort by","sort"),"retail-clp-sort","",`clp-chip clp-sort${e&&e!=="recommended"?" is-sorted":""}`,'aria-label="Sort cars"')}${k.map(m=>W($(m.label),m.action,m.value||"",`clp-chip${m.active?" is-selected":""}`,`aria-label="${Y(m.ariaLabel||m.label)}"${m.active?' aria-pressed="true"':""}`)).join("")}</div>`}${o.length?`<div class="clp-active-filters" role="group" tabindex="0" aria-label="Active filters">${W("<span>Clear all</span>","retail-clp-clear","","clp-reset")}<span class="clp-filter-separator" aria-hidden="true"><img src="${sa("filter-separator.svg")}" alt=""></span>${o.map(([m,f])=>W(`<span class="clp-chip-label"><span>${Y(f)}</span></span><span class="clp-chip-cross">${da("cross")}</span>`,"retail-clp-remove",m,"clp-chip",`aria-label="Remove ${Y(f)} filter"`)).join("")}</div>`:""}</div>`}var ca=new WeakSet;function ua(e){for(let a of e.querySelectorAll(".clp-available-filters,.clp-active-filters"))ca.has(a)||(ca.add(a),a.addEventListener("keydown",l=>{l.target!==a||!["ArrowLeft","ArrowRight","Home","End"].includes(l.key)||(l.preventDefault(),a.scrollLeft=l.key==="Home"?0:l.key==="End"?a.scrollWidth:a.scrollLeft+(l.key==="ArrowRight"?1:-1)*a.clientWidth*.65)}))}var J={budget:[["under-5","Under \u20B95 lakh"],["5-8","\u20B95\u20138 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Above \u20B912 lakh"]],body:[["Hatchback","Hatchback"],["Sedan","Sedan"],["SUV","SUV"]],make:[["Maruti Suzuki","Maruti"],["Hyundai","Hyundai"],["Honda","Honda"],["Mahindra","Mahindra"]],fuel:[["Petrol","Petrol"],["Diesel","Diesel"],["CNG","CNG"],["Electric","Electric"]],transmission:[["Manual","Manual"],["Automatic","Automatic"]],km:[["10000","Under 10K km"],["30000","Under 30K km"],["50000","Under 50K km"]],seller:[["Cars24 Owned Stock","Cars24 owned stock"],["Verified Direct Seller","Verified direct seller"],["Partner dealer","Trusted partner"]]},se=4,P=e=>Array.isArray(e)?e.some(P):e!=null&&e!==""&&e!=="Any"&&e!=="any"&&e!=="all",Ce=e=>e?.min!=null||e?.max!=null;function nl({profile:e={},extra:a={},seller:l,engine:r,ad:o=!1}={}){let n=r?.filters,v=n?.include||{},d={budget:P(e.budget)||Ce(a.budget)||Ce(n),body:P(e.body)||P(a.body)||P(v.body),make:[e.make,e.model,a.makes,a.models,v.make,v.model].some(P),fuel:P(e.fuel)||P(a.fuel)||P(v.fuel),transmission:P(e.transmission)||P(a.transmission)||P(v.transmission),km:P(e.km)||Ce(a.km)||n?.kmMax!=null,seller:P(l)};return[...Object.keys(J).filter(u=>!d[u]),...o?["ad"]:[],"valueProps","combination"]}var dl=24;function cl(e,a,l){if(!e||!a||typeof IntersectionObserver>"u")return()=>{};let r=new IntersectionObserver(o=>{!o.some(n=>n.isIntersecting)||!e.isConnected||e.closest("[inert]")||(r.disconnect(),l())},{root:a,rootMargin:"0px 0px 320px"});return r.observe(e),()=>r.disconnect()}function ma(e){return e<=0?"":`<div class="listing-load-more"><button type="button" data-listing-load-more data-action="retail-clp-more" class="secondary">Show ${Math.min(e,24)} more cars</button></div>`}var va="cars24-demo-1000-url-2026-12-02-full-gallery-v2",Ee={"10008618119":["silver","8b88c67f4411892b24cb.webp"],"10013719173":["blue","05b380ea3bfa196cc47c.webp"],"10022211157":["maroon","bc30550e0caaf9072621.webp"],"10047093137":["grey","526eea92a7e0f8886b87.webp"],"10050415197":["white","10262a8168d296dca33d.webp"],"10057617130":["silver","56d77c37e4868e92040f.webp"],"10064572122":["red","9189018f8a65155fe65a.webp"],"10069211170":["silver","946f6b7ea7f21c9c076a.webp"],"10071278196":["grey","b9778d825e2eb076cb7a.webp"],"10074270118":["white","ee0f100ea164b075a59d.webp"],"10094315194":["white","153cee8ddc23f0033f13.webp"],"10094574100":["grey","0f61d2e7b6317e0dd0c6.webp"],"10102171141":["grey","6d92dfa1ff1c33c357c5.webp"],"10111617176":["grey","8c12f77025d0ee5acc85.webp"],"10129412197":["white","7670b08d1e0c0441f237.webp"],"10137917177":["black","5862460ea01675932b26.webp"],"10145217159":["white","8662c9cefe7ac9bda643.webp"],"10154714117":["silver","d37fef092480dfd96925.webp"],"10180710183":["white","6091e743c60b6b27249b.webp"],"10219898140":["blue","08b6fa1d958bb3a97d26.webp"],"10321279168":["red","bd8fb408e983f2fc80c1.webp"],"10457277120":["white","9b2de38ff1ee6c364377.webp"],"10549179124":["red","0c8320c9c42d4c026c79.webp"],"10600818190":["red","517174368ab81677dc63.webp"],"10705911198":["maroon","7d6676bfb1b6492616f5.webp"],"10769479166":["white","4c18c5d987d557d06743.webp"],"11068774108":["grey","5a83f12e0e6a8ec1d0b9.webp"],"11100510195":["maroon","2357dd9d40753075cc75.webp"],"11101717139":["red","03ba2c9f03aca3362e4c.webp"],"11245772141":["black","56d3e485d16a82bdc253.webp"],"11373218186":["maroon","d95cab7291152452120d.webp"],"11396110171":["maroon","b2a8dc92a7a2a326c292.webp"],"11478573169":["grey","8dead11a3d468bf82633.webp"],"11518015177":["blue","299510b4399a2d69ca7a.webp"],"11603899142":["silver","4a405e1bea96869bee36.webp"],"11957716183":["red","c829ca452f6b2f40c9ef.webp"],"11976712151":["red","ddd03fca29e51854532e.webp"],"12066476145":["maroon","a49f14d45f4c2b7ce0b8.webp"],"12300211187":["red","e8a5d7a52ac70876bcdc.webp"],"12300776100":["red","5288576cd4a7f46ea585.webp"],"12301976176":["red","816c06b26b24d50e5132.webp"],"12403719182":["red","fa6989620ad40eeeb568.webp"],"12624119197":["red","f6978838e23daf5a582a.webp"],"13151114117":["orange","629b053b60cc13a24a89.webp"],"13154470164":["black","4a8070a5dfdde894adfe.webp"],"13160477141":["red","0d86fa0ae8217ea366b4.webp"],"13300678125":["silver","390f4bcaaf31cb82a9cb.webp"],"13307213153":["white","4787876adbc4a158a2be.webp"],"13314616110":["silver","bf0c6e6e08dc5db55339.webp"],"13346364762":["white","dfb82cc5fd3bd214d10c.webp"],"13386161730":["white","18b3d71b77df46af2b46.webp"],"13387976186":["black","ce035e217ef4a7fd1864.webp"],"13561718132":["red","0d440de45a35d42576a5.webp"],"13651611136":["white","9331ff36882ca2219e48.webp"],"13814079194":["red","014c1389245682bc62d8.webp"],"13817877147":["maroon","1a2bb2cddbc41aedab4b.webp"],"13858074121":["white","cc9bf008c615c861e793.webp"],"13864614197":["white","a345c273d83e5715c887.webp"],"13902018111":["brown","b204765fb0e27957cbe7.webp"],"14005677163":["red","9a6a57a0d81049a48825.webp"],"14016211178":["white","85428be5c725c6cba99b.webp"],"14017478142":["red","4c8b4455f07300015a7e.webp"],"14433479168":["blue","f356646d6314e91111ed.webp"],"14441119158":["red","78155136b83d26af10b4.webp"],"14442872118":["red","034cd60fd980c4933bc8.webp"],"14557411196":["red","b6c9d87f4f015ad3c957.webp"],"14708573171":["red","61d9ded85601b39cd165.webp"],"14742998108":["white","250e07e819aa436b35ba.webp"],"14770571103":["black","83019c7e58f987578a15.webp"],"14780973156":["white","86f8b4cc06d9f011c10d.webp"],"15084691116":["red","a0e7d47d457ca9440b61.webp"],"15136998137":["white","daa60da6cfffbbe8e1c9.webp"],"15170417182":["white","074f2ada4f90fa7c2117.webp"],"15300914178":["maroon","a20e0136e26dc51aef31.webp"],"15419317191":["red","fc03d50513b4fa4b4454.webp"],"15862273165":["red","74410e4716704ab2d96a.webp"],"16308517114":["white","029b06f29242d4802bb7.webp"],"16464577100":["red","400af3bc5c29bd0d3798.webp"],"16539478144":["red","2b7b7433aad488d0f478.webp"],"16540717173":["red","c616eb50619f19ba3d04.webp"],"16551514195":["brown","1f8276884e3f2d310cf6.webp"],"16860270166":["red","a1359b789488552ade27.webp"],"17173172164":["red","6e03e192e6806a388ac0.webp"],"17179272160":["maroon","497f01410ab6408df2df.webp"],"17209373134":["orange","276abd5beebd215589b0.webp"],"17314717157":["black","d7827c89f47d8bda3046.webp"],"17420674166":["maroon","37f4eb4f427ff2b7583e.webp"],"17860311177":["red","af118ed84857535308b7.webp"],"17871870165":["red","ae84e1d5017587c774dc.webp"],"18084778107":["red","e36e6fa6c93f0230b2ac.webp"],"18088217199":["red","f313daa31d7bf3665dd0.webp"],"18232018193":["red","5115008fea12dfa6e00f.webp"],"18936378107":["white","e72c52ba4b3ded47d4a4.webp"],"18980976105":["maroon","0c2546cd4a4d730d90ff.webp"],"19116812181":["red","320ae40aa3729984f1c4.webp"],"19125715150":["white","8358c1a82b625d4da2c5.webp"],"20313213194":["brown","44d12e6549c951b0111c.webp"],"20422813176":["brown","056e9d1441536fd75ea0.webp"],"20441615188":["red","c02d41db2c4baef086ce.webp"],"21018419192":["red","737c5bd8ad487e7b6f4a.webp"],"21108176120":["brown","f4f821926970c318bb5a.webp"],"21135014130":["red","0d31c3e3175016342be0.webp"],"21213579192":["red","5a67d8e85ce58e3155cd.webp"],"21311914199":["white","b21d782fc10fa9c158bd.webp"],"21858271100":["red","15164908c29544d5de3a.webp"],"22314610157":["red","1e7218ad48b7d3669173.webp"],"22340276161":["red","1fdb8fb08822e308a982.webp"],"23108417133":["maroon","4ba2e6679181e633a56f.webp"],"23635076143":["red","3d216ba105ac333813cc.webp"],"24611815183":["blue","e974fe8b3aa53dd1e42a.webp"],"24618616186":["black","13c18994ff129679a532.webp"],"24665016110":["red","34fb19d2234087324f4f.webp"],"24673018151":["red","3208cd411056e32d6679.webp"],"24687374107":["black","1452be01178ad9528f7e.webp"],"24905616170":["maroon","4581d8d8da39f777618b.webp"],"25461812173":["red","4da3ca4d5d357a00af5a.webp"],"27932271163":["orange","ff649610caf181fe5290.webp"],"28062674103":["red","40a17e329407a336f6e6.webp"],"28110673154":["white","567598174274aadf0ce1.webp"],"29009897163":["brown","2bbec3cbaf2379746810.webp"],"29430613191":["green","24882d40e28bf095551d.webp"],"29586294175":["maroon","e80ec2e6c8cc561d4752.webp"],"29601318112":["white","dcc88dc00458420b64b2.webp"],"29601479122":["red","18d5425c4ca0e19aaf44.webp"],"29831016159":["red","5c4b69d0373c4e6154df.webp"],"30171272168":["red","b95639560c68e45109c3.webp"],"30924018112":["orange","be74449db702773bb535.webp"],"30985210189":["white","830b73529091440665b2.webp"],"31027613176":["maroon","e003e423290a420f7abf.webp"],"31035678161":["maroon","30f4d46a1fb23268c3f8.webp"],"31091771165":["red","d16bcf64e06cb5bda8fb.webp"],"31108117111":["white","5243d32fe8f7828a0acb.webp"],"31110411194":["white","32b1f94ff04c7cec45aa.webp"],"31516370108":["white","5b984762d5ff18158d56.webp"],"32028313151":["red","502427f26a4a4e36286d.webp"],"32031018194":["red","14bacbd5f65dc9bb3978.webp"],"32063215178":["maroon","e80b132ba8d773002267.webp"],"32372174161":["red","7503414ad3b437823db9.webp"],"33063177164":["red","62fd2e07cc7c87c2df0b.webp"],"33066678123":["maroon","f20b4b63a994fceb3536.webp"],"34827611195":["white","f77165d1e4a3738625ec.webp"],"34861216110":["white","2ba0a6ea8c290cd8a8c5.webp"],"34922015158":["red","e51f6877c6a68b8840f6.webp"],"36414919196":["red","d1c12f4d847893110075.webp"],"36417577150":["white","2de93cc6dca0253f388a.webp"],"36445216170":["white","31d5d4ec3f5cdf120d12.webp"],"36535377168":["red","d82f825551b067bffb95.webp"],"36559310176":["red","07104ec20a733e7a28f5.webp"],"36637275166":["red","a138be477ee5c6e950ee.webp"],"36639478162":["red","6fcb0933db5c63ea8ffd.webp"],"38517211192":["white","752a2763a3fead252b80.webp"],"41114015179":["maroon","5610103c2426d41b2047.webp"],"41152711175":["maroon","75201446481bc29521e4.webp"],"41635872105":["maroon","b7cc5c13416a5b718f82.webp"],"43102718158":["red","6c18fc075d87822f7421.webp"],"43164010156":["white","0369447641acea1c3c48.webp"],"43941111153":["white","74b44d59ae268280fbdd.webp"],"45716978109":["red","160f2d214441c235e690.webp"],"45727712187":["red","1261a31715eaedea1ddb.webp"],"45761571100":["red","d8c17c60505518d07952.webp"]};var ba=["white","black","red","blue","silver","grey","brown","orange","green","maroon","pink","yellow","purple","beige","gold"],Ae={gray:"grey",burgundy:"maroon",lal:"red",laal:"red"},sl=new Set(ba),xr=`\\b(${[...ba,...Object.keys(Ae)].join("|")})\\b`;function Re(e){if(typeof e!="string")return null;let a=e.trim().toLowerCase();return sl.has(a)?a:Object.hasOwn(Ae,a)?Ae[a]:null}function ue(e){if(!e)return null;let a=[e.color,e.colour,e.specifications?.colour,e.specifications?.color].map(Re).find(Boolean);if(a)return{value:a,source:"listing"};if(e.snapshotVersion!==va)return null;let l=Object.hasOwn(Ee,e.id)?Ee[e.id]:null;return!l||e.cutoutImageUrl?.split("/").at(-1)!==l[1]?null:{value:l[0],source:"photo"}}var pa={schemaVersion:1,provenance:{observedAt:"2026-11-17",market:"India",city:"Gurugram",sourceCityLabel:"Gurgaon",currency:"INR",status:"dated-public-taxonomy-snapshot",sourceUrls:["https://www.cars24.com/buy-used-cars-gurgaon/"],method:"Public Cars24 desktop listing UI: expanded Model Year, Kms Driven, Fuel, Body Type, Transmission, Seats, Owners and Sort By; expanded model accordions for 22 brands. Read public DOM labels and control roles. No login, location permission or private account data. Refreshed 17 November 2026: reopened all public sidebar categories including Color, Features, RTO, Safety, Cars24 HUB, Discount and Return Assurance. No live counts copied. Opened all 33 brand model accordions on the same date, including brands displaying zero stock; saved every displayed model label without availability counts.",countsIncluded:!1,notice:"Cars24 filter taxonomy observed 17 November 2026 for Gurgaon. Local menus may use these choices; local results still use the prototype inventory snapshot. This file does not supply current stock, prices or availability.",sources:[{id:"cars24-gurgaon-live-ui",url:"https://www.cars24.com/buy-used-cars-gurgaon/",observedAt:"2026-11-17",surface:"Public desktop listing sidebar, expanded brand/model accordions and sort dropdown"},{id:"cars24-gurgaon-price-links",url:"https://www.cars24.com/buy-used-cars-gurgaon/",observedAt:"2026-11-17",surface:"Public Browse by Price navigation / Used cars in Gurgaon by BUDGET links; these are shortcuts, not sidebar range stops"},{id:"cars24-gurgaon-expanded-refresh",url:"https://www.cars24.com/buy-used-cars-gurgaon/",observedAt:"2026-11-17T16:53:25.076Z",surface:"Public desktop listing expanded sidebar: all categories and sort; count labels deliberately excluded."},{id:"cars24-gurgaon-models-refresh",url:"https://www.cars24.com/buy-used-cars-gurgaon/",observedAt:"2026-11-17T17:09:45.872Z",surface:"All 33 brand accordions opened in the public sidebar, including zero-stock brands. Model labels only; stock counts excluded."}]},categoriesObserved:["Budget","Make & Model","Car Category","Model Year","Return Assurance","Kms Driven","Fuel","Body Type","Transmission","Color","Features","Seats","Owners","RTO","Safety","Cars24 HUB","Discount"],filters:{budget:{label:"Budget",control:"range",unit:"INR",min:5e4,max:75e5,sourceId:"cars24-gurgaon-live-ui",endpointLabels:["\u20B9 50,000","\u20B9 75,00,000"],rangeStopsVerified:!1,note:"Sidebar exposes minimum/maximum slider endpoints. Intermediate monetary stops were not enumerated. Price shortcuts below are separately observed public navigation links.",shortcuts:[{label:"Under \u20B92 lakh",max:2e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-2-lakhs-gurgaon/"},{label:"Under \u20B93 lakh",max:3e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-3-lakhs-gurgaon/"},{label:"Under \u20B94 lakh",max:4e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-4-lakhs-gurgaon/"},{label:"Under \u20B95 lakh",max:5e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-5-lakhs-gurgaon/"},{label:"Under \u20B97 lakh",max:7e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-7-lakhs-gurgaon/"},{label:"Under \u20B98 lakh",max:8e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-8-lakhs-gurgaon/"},{label:"Under \u20B910 lakh",max:1e6,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-10-lakhs-gurgaon/"},{label:"Under \u20B912 lakh",max:12e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-12-lakhs-gurgaon/"},{label:"Under \u20B915 lakh",max:15e5,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-15-lakhs-gurgaon/"},{label:"Under \u20B920 lakh",max:2e6,sourceId:"cars24-gurgaon-price-links",sourceUrl:"https://www.cars24.com/buy-used-cars-under-20-lakhs-gurgaon/"}]},makeModel:{label:"Make & Model",control:"searchable-checkbox-tree",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",searchPlaceholder:"Search a brand or model",brandGroupLabel:"All Brands",modelsScope:"All model labels exposed by the expanded accordions of the first 22 displayed brands; includes options shown with zero results. Remaining 11 brand labels verified, models not expanded. Order is the observed display order.",brands:[{value:"Maruti",label:"Maruti",modelsVerified:!0,models:[{value:"Baleno",label:"Baleno"},{value:"Swift",label:"Swift"},{value:"Wagon R 1.0",label:"Wagon R 1.0"},{value:"Celerio",label:"Celerio"},{value:"Vitara Brezza",label:"Vitara Brezza"},{value:"Grand Vitara",label:"Grand Vitara"},{value:"Ciaz",label:"Ciaz"},{value:"New Wagon-R",label:"New Wagon-R"},{value:"Swift Dzire",label:"Swift Dzire"},{value:"Dzire",label:"Dzire"},{value:"Alto K10",label:"Alto K10"},{value:"Ertiga",label:"Ertiga"},{value:"Eeco",label:"Eeco"},{value:"BREZZA",label:"BREZZA"},{value:"IGNIS",label:"IGNIS"},{value:"Alto",label:"Alto"},{value:"S Cross",label:"S Cross"},{value:"FRONX",label:"FRONX"},{value:"Alto 800",label:"Alto 800"},{value:"Ritz",label:"Ritz"},{value:"XL6",label:"XL6"},{value:"S PRESSO",label:"S PRESSO"},{value:"JIMNY",label:"JIMNY"},{value:"A Star",label:"A Star"},{value:"Celerio X",label:"Celerio X"},{value:"SX4",label:"SX4"},{value:"Zen Estilo",label:"Zen Estilo"},{value:"Wagon R Stingray",label:"Wagon R Stingray"},{value:"Victoris",label:"Victoris"},{value:"Invicto",label:"Invicto"},{value:"Wagon R",label:"Wagon R"},{value:"OMNI E",label:"OMNI E"},{value:"800",label:"800"},{value:"Zen",label:"Zen"},{value:"e Vitara",label:"e Vitara"},{value:"Omni",label:"Omni"}],prototypeAliases:["Maruti Suzuki"],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Hyundai",label:"Hyundai",modelsVerified:!0,models:[{value:"Creta",label:"Creta"},{value:"Grand i10",label:"Grand i10"},{value:"i10",label:"i10"},{value:"Verna",label:"Verna"},{value:"VENUE",label:"VENUE"},{value:"Elite i20",label:"Elite i20"},{value:"Santro Xing",label:"Santro Xing"},{value:"Eon",label:"Eon"},{value:"GRAND I10 NIOS",label:"GRAND I10 NIOS"},{value:"NEW SANTRO",label:"NEW SANTRO"},{value:"NEW I20",label:"NEW I20"},{value:"Xcent",label:"Xcent"},{value:"i20",label:"i20"},{value:"Tucson",label:"Tucson"},{value:"New Elantra",label:"New Elantra"},{value:"i20 Active",label:"i20 Active"},{value:"AURA",label:"AURA"},{value:"VENUE N LINE",label:"VENUE N LINE"},{value:"ALCAZAR",label:"ALCAZAR"},{value:"Accent",label:"Accent"},{value:"XCENT PRIME",label:"XCENT PRIME"},{value:"Santa Fe",label:"Santa Fe"},{value:"Sonata Transform",label:"Sonata Transform"},{value:"Sonata",label:"Sonata"},{value:"NEW I20 N LINE",label:"NEW I20 N LINE"},{value:"prime",label:"prime"},{value:"Creta N Line",label:"Creta N Line"},{value:"Creta Electric",label:"Creta Electric"},{value:"EXTER",label:"EXTER"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Tata",label:"Tata",modelsVerified:!0,models:[{value:"NEXON",label:"NEXON"},{value:"Tiago",label:"Tiago"},{value:"PUNCH",label:"PUNCH"},{value:"ALTROZ",label:"ALTROZ"},{value:"Harrier",label:"Harrier"},{value:"TIGOR",label:"TIGOR"},{value:"SAFARI",label:"SAFARI"},{value:"Curvv",label:"Curvv"},{value:"Zest",label:"Zest"},{value:"TIAGO EV",label:"TIAGO EV"},{value:"TIAGO NRG",label:"TIAGO NRG"},{value:"Hexa",label:"Hexa"},{value:"Curvv EV",label:"Curvv EV"},{value:"Venture",label:"Venture"},{value:"Sumo Gold",label:"Sumo Gold"},{value:"Indigo ECS",label:"Indigo ECS"},{value:"Indigo CS",label:"Indigo CS"},{value:"Indica EV2",label:"Indica EV2"},{value:"Indica Vista",label:"Indica Vista"},{value:"TIAGO JTP",label:"TIAGO JTP"},{value:"Bolt",label:"Bolt"},{value:"Nano",label:"Nano"},{value:"Indica V2",label:"Indica V2"},{value:"Movus",label:"Movus"},{value:"Indica V2 Xeta",label:"Indica V2 Xeta"},{value:"TIGOR EV",label:"TIGOR EV"},{value:"Aria",label:"Aria"},{value:"Safari Storme",label:"Safari Storme"},{value:"Tigor JTP",label:"Tigor JTP"},{value:"Tigor Buzz",label:"Tigor Buzz"},{value:"Sierra",label:"Sierra"},{value:"Harrier EV",label:"Harrier EV"},{value:"Manza",label:"Manza"},{value:"PUNCH EV",label:"PUNCH EV"},{value:"MAGIC",label:"MAGIC"},{value:"NEXON EV",label:"NEXON EV"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Honda",label:"Honda",modelsVerified:!0,models:[{value:"City",label:"City"},{value:"Amaze",label:"Amaze"},{value:"WR-V",label:"WR-V"},{value:"Brio",label:"Brio"},{value:"Jazz",label:"Jazz"},{value:"ELEVATE",label:"ELEVATE"},{value:"CRV",label:"CRV"},{value:"Civic",label:"Civic"},{value:"BR-V",label:"BR-V"},{value:"Mobilio",label:"Mobilio"},{value:"Accord",label:"Accord"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Mahindra",label:"Mahindra",modelsVerified:!0,models:[{value:"XUV700",label:"XUV700"},{value:"XUV 3XO",label:"XUV 3XO"},{value:"XUV500",label:"XUV500"},{value:"Thar",label:"Thar"},{value:"XUV300",label:"XUV300"},{value:"Kuv100",label:"Kuv100"},{value:"Scorpio",label:"Scorpio"},{value:"TUV300",label:"TUV300"},{value:"BOLERO NEO",label:"BOLERO NEO"},{value:"SCORPIO-N",label:"SCORPIO-N"},{value:"SCORPIO CLASSIC",label:"SCORPIO CLASSIC"},{value:"BE 6e",label:"BE 6e"},{value:"Thar Roxx",label:"Thar Roxx"},{value:"XUV 7XO",label:"XUV 7XO"},{value:"Verito Vibe CS",label:"Verito Vibe CS"},{value:"NUVOSPORT",label:"NUVOSPORT"},{value:"KUV 100 NXT",label:"KUV 100 NXT"},{value:"MARAZZO",label:"MARAZZO"},{value:"E2O",label:"E2O"},{value:"Xylo",label:"Xylo"},{value:"Bolero",label:"Bolero"},{value:"Quanto",label:"Quanto"},{value:"XUV400",label:"XUV400"},{value:"Verito",label:"Verito"},{value:"ALTURAS G4",label:"ALTURAS G4"},{value:"Bolero Neo Plus",label:"Bolero Neo Plus"},{value:"SUPRO",label:"SUPRO"},{value:"TUV 300 PLUS",label:"TUV 300 PLUS"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"KIA",label:"KIA",modelsVerified:!0,models:[{value:"SELTOS",label:"SELTOS"},{value:"SONET",label:"SONET"},{value:"CARENS",label:"CARENS"},{value:"SYROS",label:"SYROS"},{value:"Carens Clavis",label:"Carens Clavis"},{value:"CARNIVAL",label:"CARNIVAL"},{value:"Carens Clavis EV",label:"Carens Clavis EV"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Renault",label:"Renault",modelsVerified:!0,models:[{value:"Kwid",label:"Kwid"},{value:"TRIBER",label:"TRIBER"},{value:"Kiger",label:"Kiger"},{value:"Duster",label:"Duster"},{value:"Lodgy",label:"Lodgy"},{value:"Scala",label:"Scala"},{value:"Fluence",label:"Fluence"},{value:"Koleos",label:"Koleos"},{value:"Captur",label:"Captur"},{value:"Pulse",label:"Pulse"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Toyota",label:"Toyota",modelsVerified:!0,models:[{value:"Corolla Altis",label:"Corolla Altis"},{value:"Glanza",label:"Glanza"},{value:"URBAN CRUISER HYRYDER",label:"URBAN CRUISER HYRYDER"},{value:"URBAN CRUISER",label:"URBAN CRUISER"},{value:"Etios Liva",label:"Etios Liva"},{value:"Etios",label:"Etios"},{value:"Innova Crysta",label:"Innova Crysta"},{value:"Camry",label:"Camry"},{value:"YARIS",label:"YARIS"},{value:"Urban Cruiser Taisor",label:"Urban Cruiser Taisor"},{value:"Fortuner",label:"Fortuner"},{value:"Innova",label:"Innova"},{value:"RUMION",label:"RUMION"},{value:"HILUX",label:"HILUX"},{value:"VELLFIRE",label:"VELLFIRE"},{value:"INNOVA HYCROSS",label:"INNOVA HYCROSS"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Ford",label:"Ford",modelsVerified:!0,models:[{value:"Ecosport",label:"Ecosport"},{value:"Figo Aspire",label:"Figo Aspire"},{value:"Figo",label:"Figo"},{value:"New Figo",label:"New Figo"},{value:"FREESTYLE",label:"FREESTYLE"},{value:"Ikon",label:"Ikon"},{value:"Classic",label:"Classic"},{value:"Fiesta",label:"Fiesta"},{value:"Fiesta Classic",label:"Fiesta Classic"},{value:"Endeavour",label:"Endeavour"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Volkswagen",label:"Volkswagen",modelsVerified:!0,models:[{value:"Polo",label:"Polo"},{value:"VIRTUS",label:"VIRTUS"},{value:"TAIGUN",label:"TAIGUN"},{value:"Vento",label:"Vento"},{value:"Ameo",label:"Ameo"},{value:"Passat",label:"Passat"},{value:"T-ROC",label:"T-ROC"},{value:"Jetta",label:"Jetta"},{value:"Cross Polo",label:"Cross Polo"},{value:"TIGUAN",label:"TIGUAN"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"MG",label:"MG",modelsVerified:!0,models:[{value:"HECTOR",label:"HECTOR"},{value:"ASTOR",label:"ASTOR"},{value:"HECTOR PLUS",label:"HECTOR PLUS"},{value:"GLOSTER",label:"GLOSTER"},{value:"Windsor EV",label:"Windsor EV"},{value:"COMET",label:"COMET"},{value:"ZS EV",label:"ZS EV"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Skoda",label:"Skoda",modelsVerified:!0,models:[{value:"SLAVIA",label:"SLAVIA"},{value:"KUSHAQ",label:"KUSHAQ"},{value:"Superb",label:"Superb"},{value:"Rapid",label:"Rapid"},{value:"Octavia",label:"Octavia"},{value:"Fabia",label:"Fabia"},{value:"Kodiaq",label:"Kodiaq"},{value:"Kylaq",label:"Kylaq"},{value:"Yeti",label:"Yeti"},{value:"Laura",label:"Laura"},{value:"Karoq",label:"Karoq"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Nissan",label:"Nissan",modelsVerified:!0,models:[{value:"MAGNITE",label:"MAGNITE"},{value:"Sunny",label:"Sunny"},{value:"Kicks",label:"Kicks"},{value:"Micra",label:"Micra"},{value:"Terrano",label:"Terrano"},{value:"Teana",label:"Teana"},{value:"Gravite",label:"Gravite"},{value:"Micra Active",label:"Micra Active"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Jeep",label:"Jeep",modelsVerified:!0,models:[{value:"Compass",label:"Compass"},{value:"MERIDIAN",label:"MERIDIAN"},{value:"WRANGLER",label:"WRANGLER"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Datsun",label:"Datsun",modelsVerified:!0,models:[{value:"Redi Go",label:"Redi Go"},{value:"Go",label:"Go"},{value:"Go Plus",label:"Go Plus"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Mercedes Benz",label:"Mercedes Benz",modelsVerified:!0,models:[{value:"C Class",label:"C Class"},{value:"GLA Class",label:"GLA Class"},{value:"S Class",label:"S Class"},{value:"GLC CLASS",label:"GLC CLASS"},{value:"GLE",label:"GLE"},{value:"CLA Class",label:"CLA Class"},{value:"Ml Class",label:"Ml Class"},{value:"GLS",label:"GLS"},{value:"A CLASS LIMOUSINE",label:"A CLASS LIMOUSINE"},{value:"GL Class",label:"GL Class"},{value:"E Class",label:"E Class"},{value:"A Class",label:"A Class"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"BMW",label:"BMW",modelsVerified:!0,models:[{value:"X1",label:"X1"},{value:"3 SERIES GRAN LIMOUSINE",label:"3 SERIES GRAN LIMOUSINE"},{value:"X3",label:"X3"},{value:"X5",label:"X5"},{value:"6 Series",label:"6 Series"},{value:"7 Series",label:"7 Series"},{value:"5 Series",label:"5 Series"},{value:"3 Series",label:"3 Series"},{value:"1 Series",label:"1 Series"},{value:"2 SERIES GRAN COUPE",label:"2 SERIES GRAN COUPE"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Audi",label:"Audi",modelsVerified:!0,models:[{value:"A4",label:"A4"},{value:"Q7",label:"Q7"},{value:"A3",label:"A3"},{value:"A6",label:"A6"},{value:"Q3",label:"Q3"},{value:"Q5",label:"Q5"},{value:"Q2",label:"Q2"},{value:"A8L",label:"A8L"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Lexus",label:"Lexus",modelsVerified:!0,models:[{value:"ES",label:"ES"},{value:"NX",label:"NX"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Chevrolet",label:"Chevrolet",modelsVerified:!0,models:[{value:"Sail",label:"Sail"},{value:"Beat",label:"Beat"},{value:"Trailblazer",label:"Trailblazer"},{value:"Cruze",label:"Cruze"},{value:"Aveo",label:"Aveo"},{value:"Sail UVA",label:"Sail UVA"},{value:"Enjoy",label:"Enjoy"},{value:"Captiva",label:"Captiva"},{value:"Spark",label:"Spark"},{value:"Tavera",label:"Tavera"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"CITROEN",label:"CITROEN",modelsVerified:!0,models:[{value:"C3",label:"C3"},{value:"Basalt",label:"Basalt"},{value:"C5 AIRCROSS",label:"C5 AIRCROSS"},{value:"E C3",label:"E C3"},{value:"C3 AIRCROSS",label:"C3 AIRCROSS"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"ISUZU",label:"ISUZU",modelsVerified:!0,models:[{value:"D-Max V Cross",label:"D-Max V Cross"},{value:"MU-X",label:"MU-X"},{value:"MU-7",label:"MU-7"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Porsche",label:"Porsche",modelsVerified:!0,models:[{value:"Macan",label:"Macan"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Landrover",label:"Landrover",modelsVerified:!0,models:[{value:"Discovery",label:"Discovery"},{value:"DISCOVERY SPORT",label:"DISCOVERY SPORT"},{value:"Range Rover Evoque",label:"Range Rover Evoque"},{value:"Freelander 2",label:"Freelander 2"},{value:"Range Rover Sport",label:"Range Rover Sport"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Mahindra Renault",label:"Mahindra Renault",modelsVerified:!0,models:[{value:"Logan",label:"Logan"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Fiat",label:"Fiat",modelsVerified:!0,models:[{value:"Avventura",label:"Avventura"},{value:"URBAN CROSS",label:"URBAN CROSS"},{value:"Grand Punto",label:"Grand Punto"},{value:"Punto EVO",label:"Punto EVO"},{value:"Linea",label:"Linea"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Mitsubishi",label:"Mitsubishi",modelsVerified:!0,models:[{value:"Pajero Sport",label:"Pajero Sport"},{value:"Pajero",label:"Pajero"},{value:"Outlander",label:"Outlander"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Mini",label:"Mini",modelsVerified:!0,models:[{value:"Cooper",label:"Cooper"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Ssangyong",label:"Ssangyong",modelsVerified:!0,models:[{value:"Rexton",label:"Rexton"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Vinfast",label:"Vinfast",modelsVerified:!0,models:[{value:"VF 7",label:"VF 7"},{value:"VF 6",label:"VF 6"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Force Motors",label:"Force Motors",modelsVerified:!0,models:[{value:"GURKHA",label:"GURKHA"},{value:"Force One",label:"Force One"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Volvo",label:"Volvo",modelsVerified:!0,models:[{value:"XC 90",label:"XC 90"},{value:"S90",label:"S90"},{value:"XC 60",label:"XC 60"},{value:"S60",label:"S60"},{value:"C40 RECHARGE",label:"C40 RECHARGE"},{value:"XC 40",label:"XC 40"},{value:"V40 Cross Country",label:"V40 Cross Country"}],modelsSourceId:"cars24-gurgaon-models-refresh"},{value:"Jaguar",label:"Jaguar",modelsVerified:!0,models:[{value:"F- PACE",label:"F- PACE"},{value:"XJ L",label:"XJ L"},{value:"XE",label:"XE"},{value:"XF",label:"XF"}],modelsSourceId:"cars24-gurgaon-models-refresh"}]},category:{label:"Car Category",control:"radio",selection:"single",sourceId:"cars24-gurgaon-live-ui",options:[{value:"Verified Direct Seller",label:"Verified Direct Seller",description:"Sold by owners directly"},{value:"Cars24 Owned Stock",label:"Cars24 Owned Stock",description:"Listed by Cars24"}]},year:{label:"Model Year",control:"range",unit:"year",min:2011,max:2026,sourceId:"cars24-gurgaon-live-ui",note:"Displayed year endpoints; 15 equal slider intervals observed. Do not treat this year domain as stock availability."},km:{label:"Kms Driven",control:"range",unit:"km",min:0,max:5e5,sourceId:"cars24-gurgaon-live-ui",endpointLabels:["0 Km","500000 Km"],rangeStopsVerified:!1},fuel:{label:"Fuel",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",options:[{value:"Petrol",label:"Petrol"},{value:"Diesel",label:"Diesel"},{value:"CNG",label:"CNG"},{value:"Hybrid",label:"Hybrid"},{value:"Electric",label:"Electric"}]},body:{label:"Body Type",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",options:[{value:"SUV",label:"SUV"},{value:"Hatchback",label:"Hatchback"},{value:"Sedan",label:"Sedan"}]},transmission:{label:"Transmission",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",options:[{value:"Manual",label:"Manual"},{value:"Automatic",label:"Automatic"}],nestedSubtypesVerified:!1},seats:{label:"Seats",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",options:[{value:"4 Seater",label:"4 Seater"},{value:"5 Seater",label:"5 Seater"},{value:"6 Seater",label:"6 Seater"},{value:"7 Seater",label:"7 Seater"},{value:"8 Seater",label:"8 Seater"},{value:"9 Seater",label:"9 Seater"}],numericValues:[4,5,6,7,8,9]},owners:{label:"Owners",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-live-ui",options:[{value:"First owner",label:"First owner"},{value:"Second owner",label:"Second owner"},{value:"Third owner",label:"Third owner"},{value:"Fourth owner",label:"Fourth owner"}],numericValues:[1,2,3,4]},assurance:{label:"Return Assurance",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"30 Day Return",label:"30 Day Return"}]},color:{label:"Color",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"White",label:"White"},{value:"Silver",label:"Silver"},{value:"Black",label:"Black"},{value:"Blue",label:"Blue"},{value:"Red",label:"Red"},{value:"Brown",label:"Brown"},{value:"Yellow",label:"Yellow"},{value:"Green",label:"Green"},{value:"Orange",label:"Orange"},{value:"Purple",label:"Purple"}]},features:{label:"Features",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"Infotainment System",label:"Infotainment System"},{value:"Rear AC",label:"Rear AC"},{value:"Sunroof",label:"Sunroof"},{value:"Leather Upholstery",label:"Leather Upholstery"},{value:"Alloy Wheels",label:"Alloy Wheels"},{value:"Bluetooth",label:"Bluetooth"},{value:"Carplay",label:"Carplay"},{value:"Parking Assist",label:"Parking Assist"},{value:"Cruise Control",label:"Cruise Control"},{value:"Push Button Start",label:"Push Button Start"},{value:"Special Number",label:"Special Number"},{value:"Top Model",label:"Top Model"},{value:"360 Camera",label:"360 Camera"},{value:"Ventilated Seats",label:"Ventilated Seats"},{value:"GPS Navigation",label:"GPS Navigation"},{value:"TPMS",label:"TPMS"}]},rto:{label:"RTO",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"HR Haryana",label:"HR Haryana"},{value:"DL Delhi",label:"DL Delhi"},{value:"UP UTTAR PRADESH",label:"UP UTTAR PRADESH"},{value:"CH Chandigarh",label:"CH Chandigarh"},{value:"UK UTTARAKHAND",label:"UK UTTARAKHAND"},{value:"JK Jammu and Kashmir",label:"JK Jammu and Kashmir"},{value:"WB West Bengal",label:"WB West Bengal"},{value:"GJ Gujarat",label:"GJ Gujarat"},{value:"MH Maharashtra",label:"MH Maharashtra"},{value:"PY Puducherry",label:"PY Puducherry"},{value:"RJ Rajasthan",label:"RJ Rajasthan"},{value:"BR Bihar",label:"BR Bihar"},{value:"TN Tamil Nadu",label:"TN Tamil Nadu"},{value:"DN Dadra and Nagar Haveli",label:"DN Dadra and Nagar Haveli"},{value:"PB Punjab",label:"PB Punjab"},{value:"BH Bharat",label:"BH Bharat"},{value:"AP Andhra Pradesh",label:"AP Andhra Pradesh"},{value:"AS ASSAM",label:"AS ASSAM"},{value:"OD ODISHA",label:"OD ODISHA"},{value:"CG Chhattisgarh",label:"CG Chhattisgarh"},{value:"HP Himachal Pradesh",label:"HP Himachal Pradesh"},{value:"KA Karnataka",label:"KA Karnataka"},{value:"ML Meghalaya",label:"ML Meghalaya"},{value:"MP Madhya Pradesh",label:"MP Madhya Pradesh"},{value:"TS Telangana",label:"TS Telangana"},{value:"JH Jharkhand",label:"JH Jharkhand"}]},safety:{label:"Safety",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"ABS",label:"ABS"},{value:"EBD",label:"EBD"},{value:"Traction Control",label:"Traction Control"},{value:"Hill Hold Control",label:"Hill Hold Control"},{value:"ISOFIX Child",label:"ISOFIX Child"}]},airbags:{label:"Airbags",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"1 Airbag",label:"1 Airbag"},{value:"2 Airbags",label:"2 Airbags"},{value:"3 Airbags",label:"3 Airbags"},{value:"4 Airbags",label:"4 Airbags"},{value:"5 Airbags",label:"5 Airbags"},{value:"6 Airbags",label:"6 Airbags"},{value:"7 Airbags",label:"7 Airbags"},{value:"8 Airbags",label:"8 Airbags"}]},showrooms:{label:"Cars24 HUB",control:"checkbox",selection:"multiple",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"Cars24 Hub, M3M Urbana, Gurugram",label:"Cars24 Hub, M3M Urbana, Gurugram"},{value:"Cars24 Hub, Sector 18, Gurgaon",label:"Cars24 Hub, Sector 18, Gurgaon"}]},discount:{label:"Discount",control:"radio",selection:"single",sourceId:"cars24-gurgaon-expanded-refresh",options:[{value:"5% off or more",label:"5% off or more"},{value:"10% off or more",label:"10% off or more"},{value:"15% off or more",label:"15% off or more"},{value:"20% off or more",label:"20% off or more"},{value:"EMI discount up to \u20B92500/month",label:"EMI discount up to \u20B92500/month"}]}},sort:{label:"Sort By",sourceId:"cars24-gurgaon-live-ui",defaultValue:"recommended",valueSemantics:"Stable local integration keys; labels and groups copied from observed public UI, not Cars24 API enum values.",options:[{value:"recommended",label:"Best Match"},{value:"recently-added",label:"Recently Added"},{value:"price-low",group:"Price",label:"Low to High"},{value:"price-high",group:"Price",label:"High to Low"},{value:"km-low",group:"Kms Driven",label:"Low to High"},{value:"km-high",group:"Kms Driven",label:"High to Low"},{value:"year-new",group:"Cars age",label:"New to Old"},{value:"year-old",group:"Cars age",label:"Old to New"}]},limitations:["Snapshot of public desktop Gurgaon listing, not proof of mobile-specific chip order or Figma labels.","No stock counts retained; crawler and browser counts differed during research.","Intermediate Budget/Kms Driven slider values were not verified.","Transmission subtypes, variant options and OEM spellings beyond the displayed labels were not normalized.","Recently Added requires a real publication timestamp. Do not infer it from model year.","Labels copied as displayed preserve capitalization; local filtering must map aliases explicitly and use only supported inventory facts.","Expanded additional source choices are taxonomy only. Missing local inventory facts never imply a matching assurance, color, feature, RTO, safety rating, airbag, showroom or discount.","NCAP rating labels were image-only and not semantically verified; no star-rating values were inferred.","Popular models refreshed from the visible public sidebar; local result counts come only from the prototype inventory."],popularModels:[{label:"City",brand:"Honda",model:"City"},{label:"Baleno",brand:"Maruti",model:"Baleno"},{label:"Creta",brand:"Hyundai",model:"Creta"},{label:"NEXON",brand:"Tata",model:"NEXON"},{label:"Tiago",brand:"Tata",model:"Tiago"},{label:"SELTOS",brand:"KIA",model:"SELTOS"}]};var ul=[{value:"under-7",id:"home-price:under-7",label:"Under \u20B97 lakh",min:0,max:7,maxExclusive:!0},{value:"7-15",id:"home-price:7-15",label:"\u20B97\u201315 lakh",min:7,max:15,maxExclusive:!0},{value:"over-15",id:"home-price:over-15",label:"\u20B915 lakh+",min:15,max:1/0,maxExclusive:!1}],fa=e=>ul.find(a=>a.id===e||a.value===e||a.label===e),Ar=Object.freeze([["under-5","Under \u20B95 lakh"],["5-8","\u20B95\u20138 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Over \u20B912 lakh"]]),Rr=Object.freeze([{key:"body",title:"Body type",label:"Body types",options:[["Hatchback","Hatchback"],["SUV","SUV"],["Sedan","Sedan"]]},{key:"fuel",title:"Fuel type",label:"Fuel types",options:[["Petrol","Petrol"],["Diesel","Diesel"],["CNG","CNG"],["Electric","Electric"]]},{key:"km",title:"Kilometres driven",label:"Kilometres driven",options:[["10000","Under 10K"],["20000","Under 20K"],["30000","Under 30K"],["50000","Under 50K"]]},{key:"transmission",title:"Transmission",label:"Transmission",options:[["Manual","Manual"],["Automatic","Automatic"]]},{key:"make",title:"Preferred brands",label:"Car brands",options:[["Maruti Suzuki","Maruti"],["Hyundai","Hyundai"],["Honda","Honda"],["Mahindra","Mahindra"],["Renault","Renault"],["Tata","Tata"],["Kia","Kia"],["Toyota","Toyota"],["Audi","Audi"],["Datsun","Datsun"],["Ford","Ford"],["Jeep","Jeep"],["Lexus","Lexus"],["MG","MG"],["Mercedes Benz","Mercedes"],["Nissan","Nissan"],["Skoda","Skoda"],["Vinfast","Vinfast"],["Volkswagen","Volkswagen"],["BMW","BMW"],["Citroen","Citroen"],["Chevrolet","Chevrolet"],["Volvo","Volvo"],["Land Rover","Land Rover"],["Porsche","Porsche"],["Jaguar","Jaguar"],["Fiat","Fiat"],["Mitsubishi","Mitsubishi"],["BYD","BYD"]]}]);function ha(e){let a=ml(e).filter(l=>["10000","20000","30000","50000"].includes(l)).map(Number);return a.length?{min:0,max:Math.max(...a)-1}:null}var ml=e=>[...new Set((Array.isArray(e)?e:[e]).filter(a=>a&&a!=="Any"&&a!=="any"))];var vl={newdelhi:"delhi",gurgaon:"gurugram",bangalore:"bengaluru",bombay:"mumbai"},ga=e=>{let a=String(e??"").toLowerCase().replace(/[^a-z0-9]/g,"");return vl[a]||a},ka=(e,a)=>ga(e)===ga(a);var x=e=>(Array.isArray(e)?e:[e]).filter(a=>a!=null&&a!==""&&a!=="Any"&&a!=="any"),G=e=>String(e??"").toLowerCase().replace(/[^a-z0-9]/g,"");var bl=e=>!!e&&(e.min!==void 0&&e.min!==""||e.max!==void 0&&e.max!=="");function pl(e){let a=fa(e);if(a)return{min:a.min*1e5,max:a.max*1e5,maxExclusive:a.maxExclusive};if(String(e).startsWith("search:")){let[,o,n]=e.split(":");return{min:Number(o)*1e5,max:Number(n)*1e5}}let r={"under-5":[0,5],"5-8":[5,8],"8-12":[8,12],"over-12":[12,Number.MAX_SAFE_INTEGER]}[e];return r?{min:r[0]*1e5,max:r[1]*1e5}:null}function re(e,a){if(!bl(a))return!0;if(e==null||e===""||!Number.isFinite(Number(e)))return!1;let l=Number(e),r=a.min!==void 0&&a.min!=="",o=a.max!==void 0&&a.max!=="";return(!r||l>=Number(a.min))&&(!o||(a.maxExclusive?l<Number(a.max):l<=Number(a.max)))}function Z(e,a){let l=G(e),r=a.filters.makeModel.brands.find(o=>[o.value,...o.prototypeAliases||[]].some(n=>G(n)===l));return G(r?.value||e)}function Ta(e,a,l){let r=String(a).split("::"),o=r.length>1?r.shift():null,n=r.join("::");if(o&&Z(e.make,l)!==Z(o,l))return!1;let v=l.filters.makeModel.brands.find(g=>Z(g.value,l)===Z(e.make,l)),d=[e.make,o,v?.value,...v?.prototypeAliases||[]].filter(Boolean).map(G).sort((g,k)=>k.length-g.length),u=g=>{let k=G(g),$=d.find(m=>k.startsWith(m));return $?k.slice($.length):k};return u(e.model)===u(n)}var ya=e=>{let a=Number(e);return Number.isFinite(a)?a:{firstowner:1,secondowner:2,thirdowner:3,fourthowner:4}[G(e)]??Number(String(e).match(/^\d+/)?.[0])};function Le(e,{profile:a={},extra:l={},catalog:r=pa}={}){return e.filter(o=>{let n=o.priceRupees??(Number.isFinite(o.price)?o.price*1e5:null);if(!re(n,pl(a.budget))||!re(n,l.budget)||!re(o.year,l.year)||!re(o.km,ha(a.km))||!re(o.km,l.km)||a.city&&a.city!=="Any"&&o.city&&!ka(a.city,o.city))return!1;for(let d of[x(a.make),x(l.makes)])if(d.length&&!d.some(u=>Z(u,r)===Z(o.make,r)||Ta(o,u,r)))return!1;for(let d of[x(a.model),x(l.models)])if(d.length&&!d.some(u=>Ta(o,u,r)))return!1;for(let d of["fuel","body","transmission"])for(let u of[x(a[d]),x(l[d])])if(u.length&&!u.some(g=>G(g)===G(o[d])))return!1;for(let d of["seats","owners"]){let u=d==="owners"?o.owners??o.ownerCount:o.seats;for(let g of[x(a[d]),x(l[d])])if(g.length&&(u==null||!g.some(k=>ya(k)===ya(u))))return!1}let v=x(l.color).map(Re).filter(Boolean);if(x(l.color).length&&!v.includes(ue(o)?.value))return!1;for(let d of["features","safety","airbags","showrooms"]){let u=x(l[d]);if(!u.length)continue;let g=x(o[d==="showrooms"?"showroom":d==="features"?o.featureLabels?"featureLabels":"features":d]);if(!g.length||!u.some(k=>g.some($=>G($)===G(k))))return!1}if(x(l.assurance).length&&!x(l.assurance).some(d=>d==="30 Day Return"&&x(o.assurances).some(u=>/30 days? return/i.test(u)))||x(l.rto).length&&!x(l.rto).some(d=>String(o.registrationRegion||"").toUpperCase().startsWith(String(d).split(" ")[0].toUpperCase())))return!1;if(x(l.discount).length){let d=o.originalPriceRupees,u=d>0?(d-n)/d*100:null;if(!x(l.discount).some(g=>/^\d+%/.test(g)&&u!==null&&u>=Number(g.match(/^\d+/)[0])))return!1}return!0})}var gl=e=>`./assets/buy-home/${e}.webp`,I=(e,a,l,r={})=>({value:e,title:a,picture:l&&gl(l),...r}),O=(e,{title:a=e,file:l=a.toLowerCase(),type:r="webp"}={})=>({value:e,title:a,picture:`./assets/buy-home/brands/${l}.${r}`}),Dr=Object.freeze([{key:"budget",title:"Select budget",weight:4,extra:["budget"],options:[I("home-price:under-7","Under \u20B97 Lakh","budget-under-7"),I("home-price:7-15","\u20B97L - \u20B915L","budget-7-to-15"),I("home-price:over-15","\u20B915 Lakhs +","budget-above-15")]},{key:"body",title:"Select body type",weight:3,several:!0,extra:["body"],options:[I("Hatchback","Hatchback","body-hatchback"),I("SUV","SUV","body-suv"),I("Sedan","Sedan","body-sedan")]},{key:"km",title:"Select kilometers driven",weight:1,extra:["km"],options:[I("10000","Under 10k km"),I("30000","Under 30k km"),I("50000","Under 50k km")]},{key:"fuel",title:"Select fuel type",weight:2,several:!0,extra:["fuel"],options:[I("Petrol","Petrol","fuel-petrol"),I("Diesel","Diesel","fuel-diesel"),I("CNG","CNG","fuel-cng"),I("Electric","Electric","fuel-electric")]},{key:"transmission",title:"Select transmission",weight:1.5,several:!0,extra:["transmission"],options:[I("Manual","Manual","manual",{width:97,height:99,top:21}),I("Automatic","Automatic","automatic",{width:91,height:98,top:22})]},{key:"make",title:"Select brand",weight:5,several:!0,extra:["makes","models"],options:[O("Maruti Suzuki",{title:"Maruti"}),O("Hyundai"),O("Honda"),O("Mahindra"),O("Renault"),O("Tata"),O("Kia",{type:"svg"}),O("Ford"),O("Toyota",{type:"svg"}),O("Volkswagen",{type:"svg"}),O("Skoda",{type:"svg"}),O("MG",{type:"svg"})]}]);var fl={"Maruti Suzuki":"Maruti","Mercedes Benz":"Mercedes-Benz",CITROEN:"Citroen",Landrover:"Land Rover"},Ie=e=>fl[e]||e;function Ua(e){let a=String(e.model||"").trim(),l=String(e.make||"").trim(),r=[l,Ie(l),l.split(/\s+/)[0]].find(n=>n&&a.toLowerCase().startsWith(n.toLowerCase()+" ")),o=r?a.slice(r.length+1):a;return o===o.toUpperCase()?o.replace(/[A-Z]{4,}/g,n=>n[0]+n.slice(1).toLowerCase()):o}var qr=Object.freeze(["Top picks","Newly added","Price drop"]);var D=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),H=(e,a="")=>`<img class="${a}" src="./assets/clp/inline-experiments/${e}" alt="" loading="lazy">`,hl=(e,a)=>`data-action="retail-inline-widget-choice" data-value="${D(e+":"+a)}"`,wa={budget:"Select budget",body:"Select body type",make:"Select brand",fuel:"Select fuel type",transmission:"Select transmission",km:"Select kilometres driven",seller:"Know who you\u2019re buying from",valueProps:"Why buy from us",combination:"People are also searching"},kl={budget:"630:88654",body:"630:88674",make:"630:88692",fuel:"630:88718",km:"630:88744",seller:"630:88768",transmission:"630:88797",valueProps:"630:88820",combination:"630:88634"},Tl={"under-5":"Under \u20B95L","5-8":"\u20B95-\u20B98L","8-12":"\u20B98-\u20B912L","over-12":"Above \u20B912L"},$a={"Maruti Suzuki":"maruti",Hyundai:"hyundai",Honda:"honda",Mahindra:"mahindra"},yl={"Cars24 Owned Stock":["Cars24","owned","Handpicked cars, fully refurbished for best quality"],"Verified Direct Seller":["Verified","direct","Negotiate directly with KYC-verified owners"],"Partner dealer":["Trusted","partner","Fully inspected cars by Cars24 verified dealers"]},Ul=Math.random(),Me=5,me=e=>String(Number(Number(e).toFixed(1)));function Pe(e,a){return e>0&&Number.isFinite(a)?`between \u20B9${me(e)} and \u20B9${me(a)} lakh`:Number.isFinite(a)?`under \u20B9${me(a)} lakh`:e>0?`over \u20B9${me(e)} lakh`:""}function wl(e,a){if(a.budget?.max!=null||a.budget?.min!=null)return Pe(a.budget.min/1e5,a.budget.max==null?1/0:a.budget.max/1e5);let l=la(e.budget);return l?Pe(l.min,l.max):String(e.budget).startsWith("search:")?Pe(...e.budget.split(":").slice(1).map(Number)):J.budget.find(([r])=>r===e.budget)?.[1].toLowerCase()||""}function $l({cars:e=[],profile:a={},extra:l={},seller:r="all"}={},o=Ul){let n=Le(e,{profile:a,extra:l}).filter(f=>f.make&&f.model&&(!r||r==="all"||f.seller===r));if(!n.length)return[["Show cars matching my preferences"]];let v=Math.floor(o*n.length),d=[new Set,new Set],u=wl(a,l),g=l.km?.max!=null?`under ${Number(l.km.max).toLocaleString("en-IN")} km`:oa(a.km).toLowerCase(),k=f=>le(a[f]).length||le(l[f]).length;for(let f of[...n.slice(v),...n.slice(0,v)]){let w=`${Ie(f.make)} ${Ua(f)}`.trim(),C=f.body,F=f.fuel,M=f.transmission?.toLowerCase(),R=[...new Set([u,k("body")&&C,k("fuel")&&F,k("transmission")&&M,k("color")&&ue(f)?.value,g,M,F,C].filter(Boolean))];if(d[0].add([w,R[0]].filter(Boolean).join(" ")),R.length>1&&d[1].add(`${w} ${R[1]}`),d.every(c=>c.size>=Me))break}let $=[...d[0]].slice(0,Me),m=[...d[1]].filter(f=>!d[0].has(f)).slice(0,Me);return m.length?[$,m]:[$]}function Sl(e,a,l){if(e==="budget")return`<span class="lw-budget-picture">${a==="under-5"?H("budget-shadow.svg","lw-budget-shadow"):""}${H("budget-"+a+".png","lw-budget-image")}</span><span class="lw-tile-label">${Tl[a]}</span>`;if(e==="body"||e==="fuel")return((e==="body"?["Hatchback","Sedan","SUV"]:["Petrol","Diesel","CNG","Electric"]).includes(a)?`<span class="lw-tile-picture">${H(e+"-"+a.toLowerCase()+".png","lw-tile-image")}</span>`:"")+`<span class="lw-tile-label">${D(l)}</span>`;if(e==="make")return`<span class="lw-brand-art"><span class="lw-brand-picture">${$a[a]?H("brand-"+$a[a]+".png"):`<make-logo make="${D(a)}"></make-logo>`}</span></span><span>${D(l)}</span>`;if(e==="transmission"){let r=a.toLowerCase();return`${H(r+".png","lw-gear")}${a==="Automatic"?H(r+"-underlay.png","lw-gear-underlay"):""}<span class="lw-gear-label">${D(l)}</span>`}if(e==="km")return`<span>Under</span><span class="lw-km-number">${a/1e3}K</span><span>kms</span>`;if(e==="seller"){let[r,o,n]=yl[a];return`<span class="lw-seller-heading">${r}${H("seller-"+o+".svg")}</span><small>${n}</small><span class="lw-seller-arrow"><img src="./assets/clp/inline-8727/seller-imgArrowRightFilled.svg" alt=""></span>`}return D(l)}function Ne(e,a){let l=e==="valueProps";return`<section class="listing-widget listing-widget--${e}" data-inline-family="${e}" data-node-id="${kl[e]}" aria-label="${wa[e]}">${l?H("value-background.svg","lw-value-background"):H("wave-top.svg","lw-wave lw-wave-top")}<div class="lw-content"><h2>${wa[e]}</h2>${a}</div>${l?"":H("wave-bottom.svg","lw-wave lw-wave-bottom")}</section>`}function Sa(e,a){if(!e||e==="ad")return"";if(e==="valueProps")return Ne(e,`<div class="lw-options">${[["lifetime","Lifetime<br>warranty"],["best-value","Best value<br>guaranteed"],["return","30 day<br>return"]].map(([n,v])=>`<div class="lw-tile">${H(n+".png")}<span>${v}</span></div>`).join("")}</div>`);if(e==="combination")return Ne(e,`<div class="lw-combos" tabindex="0">${$l(a).map(o=>`<div>${o.map(n=>`<button class="lw-chip" type="button" data-action="clp-cargpt-query" data-value="${D(n)}">${D(n)}</button>`).join("")}</div>`).join("")}</div>`);let l=a?.choices?.[e]??J[e],r=l.map(([o,n])=>`<button type="button" class="lw-tile" data-widget-option="${D(o)}" aria-label="${D(n)}" ${hl(e,o)}>${Sl(e,o,n)}</button>`);return Ne(e,`<div class="lw-options" tabindex="0"${l.length<J[e].length?' data-available-count="'+l.length+'"':""}>${r.join("")}</div>`)}function xa(e,a=[],l="",r){if(e%se)return"";let o=a[e/se-1];return o==="ad"?l:Sa(o,r)}function Ca(e=[],a){let l=a.cars.length,r=e.indexOf("combination")+1;return l>0&&l<r*se?Sa("combination",a):""}var N=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]);var ve=(e,a,l="",r="",o="")=>`<button type="button" class="${r}" data-action="${a}" data-value="${N(l)}" ${o}>${e}</button>`,Fe=e=>V(e);function xl(e,a=!1,l="",r=!1,o=!1,n="v3",v=!1,d){return`<div class="clp-card" data-car-id="${N(e.id)}"${e.demoDifferences?.length?' data-result-kind="similar"':""}><car-card data-card-surface="clp" data-inventory-id="${N(e.id)}" data-family="${Ke.includes(n)?n:"v3"}" data-recommended="${r}" data-newly-added="${v}" data-emi-first="${o}"${d===void 0?"":` data-search-result-note="${N(d)}"`}></car-card></div>`}function Cl({cars:e,profile:a,filterEditor:l,searchMeta:r,loanApproval:o,discovery:n}){let v=`${e.length} ${e.length===1?"car":"cars"} found`;if(r?.engine){let{engine:d,query:u}=r;return`<section class="interpretation clp-interpretation" aria-label="AI search interpretation" data-ai-search-results>
   <div class="interpretation-heading">${Fe("sparkle-filled")}<strong>Showing results for \u201C${N(u)}\u201D</strong></div>
   <p role="status">${v}.</p>${d.notice?`<p>${N(d.notice)}</p>`:""}
   ${d.assumptions.map(g=>`<p>Assumed: ${N(g)}</p>`).join("")}
   ${d.notes.map(g=>`<p>${N(g)}</p>`).join("")}
   ${d.route==="results + Car GPT"||d.route==="Car GPT"?`<div class="interpretation-actions">${ve("Discuss with CarGPT","ai-search-discuss","","text-btn")}</div>`:""}
  </section>`}return`${l||""}${r?.ai?`<section class="interpretation clp-interpretation" aria-label="AI search interpretation"><div class="interpretation-heading">${Fe("sparkle-filled")}<strong>${r.edited?"Search started with":"Showing results for"} \u201C${N(r.query)}\u201D</strong></div><p>${v}${a.city&&a.city!=="Any"?` in ${N(a.city)}`:""}.</p><div class="interpretation-actions">${ve("Refine preferences","retail-clp-filters","","text-btn")}</div></section>`:""}${o&&n?.mode!=="alternatives"?`<section class="notice clp-approval" aria-label="Pre-approved car budget"><strong>Cars you\u2019re pre-approved for, up to \u20B9${o.cap} lakh</strong><p>Demo approval \xB7 EMI from dated listings; final terms depend on the lender.</p></section>`:""}`}function dt(e){let{cars:a,profile:l,saved:r,seller:o,layout:n,discovery:v,loanApproval:d,embedded:u=!1}=e,g=Number.isFinite(e.resultCount)?e.resultCount:a.length,k=e.financeWidgetFirst&&e.financeWidget,$=v?.mode==="alternatives"&&a.length?`${g} similar ${g===1?"car":"cars"} to explore`:`${g} ${g===1?"car":"cars"} found${e.otherCitiesAt!=null?` in ${l.city}`:""}`,m=e.searchMeta?.engine,f=Cl(m?{...e,cars:{length:g}}:e),w=new Map(m?.results.map(U=>[U.id,U])||[]),C=m?.ladder.slice(1,3).some(U=>U.used),F=U=>{let s=w.get(U.id);if(!s)return e.searchMeta?"":void 0;let S=s.colour?.value;return[S?S[0].toUpperCase()+S.slice(1)+(s.colour?.source==="photo"?" in listing photo":""):"",...C?[U.city]:[],...s.differences,...s.why].filter(Boolean).join(" \xB7 ")},M=m?`<div class="clp-ai-followup">${m.carServices.length?`<section aria-label="Services for these cars"><h2>Services for these cars</h2>
   <div class="clp-ai-services">${m.carServices.map(U=>ve(`<span>${N(U.label)}${U.sub?`<small>${N(U.sub)}</small>`:""}</span>${Fe("chevron-right-outline")}`,"ai-search-service",U.route,"suggestion-row")).join("")}</div></section>`:""}</div>`:"",R={cars:a,profile:l,extra:e.extra,seller:o,choices:e.widgetChoices},c=U=>U===1&&e.financeAtFirst&&!k?e.financeWidget:xa(U,e.inlineOrder,e.financeWidget,R);return`<div class="clp-view clp-source${u?" clp-embedded":""}" data-theme="cars24"><div class="clp-scroll"${u?"":' id="page-scroll"'}>${u?"":aa(l)}${ce({...e,resultCount:g})}${u&&e.personalized?`<div class="clp-sticky-filter-anchor" aria-hidden="true" inert>${ce({...e,personalized:!1,noSparkle:!0})}</div>`:""}${e.curated&&e.curated!=="new"?'<div class="clp-curated-heading"><h2>Trending cars</h2></div>':""}<section class="clp-results" aria-label="Car results"><h1 class="sr-only" data-result-count="${g}">${$}</h1>${f?`<div class="clp-context">${f}</div>`:""}${k||""}<div class="clp-inventory ${n==="tile"?"compact":""}" data-seller="${N(o||"all")}">${a.length?a.map((U,s)=>(s===e.otherCitiesAt?'<h2 class="clp-curated-other" data-clp-other-cities>More cars in other cities</h2>':"")+(e.curated!=="new"&&e.curatedGroups?.[s]?`<h2 class="clp-curated-other">${N(e.curatedGroups[s])}</h2>`:!e.curated&&e.moreSplit===s?s===0?'<p class="clp-fallback-note">No exact matches \xB7 Showing other available cars</p>':'<h2 class="clp-curated-other">More cars \xB7 may not match all filters</h2>':"")+xl(U,r?.has(U.id),U.city||l.city,s===0,!!d&&!U.demoDifferences?.length,e.cardFamily,e.curated==="new",F(U))+(!m&&s===15?Ye(a):"")+c(s+1)).join(""):`<div class="clp-empty"><h2>No cars for these filters.</h2><p>Try changing a filter to find available cars.</p>${ve("Edit filters","retail-clp-filters","","primary")}</div>`}${e.remainingCars?"":Ca(e.inlineOrder,R)}</div>${ma(e.remainingCars||0)}${!a.length&&!k&&e.financeWidget||""}${M}</section>${u?"":ke("clp-brand-footer")}</div>${u?"":na({surface:"listing"})}</div>`}function ct(e){ua(e)}export{J as INLINE_CHOICES,dl as LISTING_PAGE_SIZE,xl as clpCard,dt as clpMarkup,ce as filterBar,nl as listingWidgetOrder,cl as observeListingEnd,ol as openClpFilterModal,ct as setupClpAssurance,Ja as setupClpChrome};
