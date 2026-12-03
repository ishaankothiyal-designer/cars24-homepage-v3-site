function fe(e){var o,d,l="";if(typeof e=="string"||typeof e=="number")l+=e;else if(typeof e=="object")if(Array.isArray(e)){var h=e.length;for(o=0;o<h;o++)e[o]&&(d=fe(e[o]))&&(l&&(l+=" "),l+=d)}else for(d in e)e[d]&&(l&&(l+=" "),l+=d);return l}function we(){for(var e,o,d=0,l="",h=arguments.length;d<h;d++)(e=arguments[d])&&(o=fe(e))&&(l&&(l+=" "),l+=o);return l}var $e=e=>typeof e=="boolean"?`${e}`:e===0?"0":e,ke=we,X=(e,o)=>d=>{var l;if(o?.variants==null)return ke(e,d?.class,d?.className);let{variants:h,defaultVariants:b}=o,y=Object.keys(h).map($=>{let _=d?.[$],f=b?.[$];if(_===null)return null;let M=$e(_)||$e(f);return h[$][M]}),v=d&&Object.entries(d).reduce(($,_)=>{let[f,M]=_;return M===void 0||($[f]=M),$},{}),z=o==null||(l=o.compoundVariants)===null||l===void 0?void 0:l.reduce(($,_)=>{let{class:f,className:M,...I}=_;return Object.entries(I).every(T=>{let[g,A]=T;return Array.isArray(A)?A.includes({...b,...v}[g]):{...b,...v}[g]===A})?[...$,f,M]:$},[]);return ke(e,y,z,d?.class,d?.className)};var He=X("inline-flex items-center justify-center overflow-hidden select-none transition-colors focus:outline-none focus-visible:shadow-focus-ring-brand",{variants:{size:{default:"gap-6 p-8 min-h-36",small:"gap-6 p-8"},type:{regular:"",black:"",inverse:""},selected:{true:"",false:""},disabled:{true:"cursor-not-allowed pointer-events-none",false:"cursor-pointer"},layout:{horizontal:"flex-row",vertical:"flex-col"}},compoundVariants:[{size:"default",layout:"horizontal",className:"rounded-alt-md"},{size:"small",layout:"horizontal",className:"h-32 rounded-alt-sm"},{layout:"vertical",className:"gap-4 px-12 py-8 rounded-alt-lg"},{type:"regular",selected:!1,disabled:!1,className:"bg-primary border border-primary hover:bg-primary-hover hover:border-transparent"},{type:"regular",selected:!0,disabled:!1,className:"bg-brand-subtler border border-brand-base hover:bg-brand-subtler hover:border-brand-base"},{type:"regular",disabled:!0,className:"bg-disabled-subtle"},{type:"black",selected:!1,disabled:!1,className:"bg-primary border border-primary hover:bg-primary-hover hover:border-transparent"},{type:"black",selected:!0,disabled:!1,className:"bg-primary-inverse hover:bg-primary-inverse-hover"},{type:"black",disabled:!0,className:"bg-disabled-subtle"},{type:"inverse",selected:!1,disabled:!1,className:"bg-primary-inverse border border-secondary-inverse hover:bg-primary-inverse-hover"},{size:"small",type:"inverse",layout:"horizontal",selected:!1,disabled:!1,className:"bg-secondary-inverse-alpha border border-secondary-inverse-alpha hover:bg-secondary-inverse-alpha-hover hover:border-secondary-inverse-alpha-hover"},{size:"small",type:"inverse",layout:"vertical",selected:!1,disabled:!1,className:"bg-transparent border border-secondary-inverse-alpha hover:bg-secondary-inverse-alpha hover:border-secondary-inverse-alpha-hover"},{type:"inverse",selected:!0,disabled:!1,className:"bg-primary border border-secondary hover:bg-primary-hover hover:border-secondary"},{type:"inverse",disabled:!0,className:"bg-disabled-inverse"}],defaultVariants:{size:"default",type:"regular",selected:!1,disabled:!1,layout:"horizontal"}}),Ge=X("whitespace-nowrap",{variants:{size:{default:"text-label-2-medium",small:"text-label-3-medium"},type:{regular:"",black:"",inverse:""},selected:{true:"",false:""},disabled:{true:"",false:""},layout:{horizontal:"",vertical:"text-label-2-medium text-center w-full whitespace-normal"}},compoundVariants:[{type:"regular",disabled:!1,className:"text-primary"},{type:"regular",disabled:!0,className:"text-disabled"},{type:"black",selected:!1,disabled:!1,className:"text-primary"},{type:"black",selected:!0,disabled:!1,className:"text-primary-inverse"},{type:"black",disabled:!0,className:"text-disabled"},{type:"inverse",selected:!1,disabled:!1,className:"text-primary-inverse"},{type:"inverse",selected:!0,disabled:!1,className:"text-primary"},{type:"inverse",disabled:!0,className:"text-disabled-inverse"}],defaultVariants:{size:"default",type:"regular",selected:!1,disabled:!1,layout:"horizontal"}}),ma=X("text-label-4-regular text-center w-full",{variants:{type:{regular:"text-secondary",black:"text-secondary",inverse:"text-secondary-inverse"},disabled:{true:"",false:""}},compoundVariants:[{type:"regular",disabled:!0,className:"text-disabled"},{type:"black",disabled:!0,className:"text-disabled"},{type:"inverse",disabled:!0,className:"text-disabled-inverse"}],defaultVariants:{type:"regular",disabled:!1}}),ha=X("shrink-0 icon",{variants:{size:{default:"icon-base",small:"icon-base"},layout:{horizontal:"",vertical:"icon-xl"},type:{regular:"",black:"",inverse:""},selected:{true:"",false:""},disabled:{true:"",false:""}},compoundVariants:[{type:"regular",disabled:!1,className:"text-primary"},{type:"regular",disabled:!0,className:"text-disabled"},{type:"black",selected:!1,disabled:!1,className:"text-primary"},{type:"black",selected:!0,disabled:!1,className:"text-primary-inverse"},{type:"black",disabled:!0,className:"text-disabled"},{type:"inverse",selected:!1,disabled:!1,className:"text-primary-inverse"},{type:"inverse",selected:!0,disabled:!1,className:"text-primary"},{type:"inverse",disabled:!0,className:"text-disabled-inverse"}],defaultVariants:{size:"default",layout:"horizontal",type:"regular",selected:!1,disabled:!1}});var ee=new Map;function xe(e){let o=[];for(let d of e.querySelectorAll(".bd-model-media img")){let l=d.parentElement,h=()=>{if(!d.naturalWidth)return;let y=ee.get(d.src)||{x:0,y:0,w:d.naturalWidth,h:d.naturalHeight};if(!ee.has(d.src))try{let f=document.createElement("canvas"),M=Math.min(1,256/Math.max(d.naturalWidth,d.naturalHeight));f.width=Math.round(d.naturalWidth*M),f.height=Math.round(d.naturalHeight*M);let I=f.getContext("2d",{willReadFrequently:!0});I.drawImage(d,0,0,f.width,f.height);let T=I.getImageData(0,0,f.width,f.height).data,g=f.width,A=f.height,V=-1,q=-1;for(let C=0;C<f.height;C++)for(let K=0;K<f.width;K++)T[(C*f.width+K)*4+3]>16&&(g=Math.min(g,K),V=Math.max(V,K),A=Math.min(A,C),q=Math.max(q,C));V>=g&&(y={x:g/M,y:A/M,w:(V-g+1)/M,h:(q-A+1)/M}),ee.set(d.src,y)}catch{}let v=parseFloat(getComputedStyle(l).getPropertyValue("--spacing-8"))||0,z=l.clientWidth,$=l.clientHeight,_=Math.min((z-v*2)/y.w,($-v*2)/y.h);_>0&&(Object.assign(d.style,{width:d.naturalWidth*_+"px",height:d.naturalHeight*_+"px",left:(z-y.w*_)/2-y.x*_+"px",top:($-y.h*_)/2-y.y*_+"px"}),d.dataset.balanced="true")},b=new ResizeObserver(h);b.observe(l),d.addEventListener("load",h),d.complete&&h(),o.push(()=>{b.disconnect(),d.removeEventListener("load",h)})}return()=>o.forEach(d=>d())}var Fe=String.raw`<div data-node-id="2788:69550" data-name=".element" class="home-layer-217">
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
</div>`,Xe={brands:String.raw`<div data-node-id="2916:102662" data-name="asset" class="home-layer-34">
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
</div>`};function ae(e){return Xe[e].replaceAll("__PIXEL__",Fe)}var Ue={"buy-under-7":["budget-under-7.png","home-buy-under-7"],"buy-7-15":["budget-7-15.png","home-buy-7-15"],"buy-over-15":["budget-over-15.png","home-buy-over-15"]};function _e(e){let o=Ue[e];if(!o)return"";let d="./assets/all-home-buy-1520/";return`<span class="home-buy-scene ${o[1]}" data-home-media="${e}"><img class="home-buy-stage" src="${d}vehicle-stage.svg" alt="" loading="eager" decoding="sync"><img class="home-buy-car home-card-source-image" src="${d+o[0]}" alt="" loading="eager" decoding="sync"></span>`}var De={"sell-car":[9,19,174.187,174.187],"car-valuation":[2.151,23,190.697,168.047],"scrap-car":[8.303,12,167,167],"car-loan":[15.127,13.372,162.708,162.708],"personal-loan":[20.461,18.831,154.935,154.935],"gold-loan":[15.423,15.423,162.003,162.003],"used-car-check":[31.137,30.133,132.583,132.583],"new-car-check":[0,24.106,192.848,150.663],"car-history":[21.027,19.925,152.321,152.321],challan:[21.808,24.821,149.232,149.232],fastag:[20.827,71.636,157.222,57.961,[0,-47.25,113.54,227.63]],insurance:[17.392,17.392,158.064,158.064],warranty:[18.882,22.4,161.11,148.047,[-9.68,-45.99,119.14,194.48]],roadside:[25.513,23.591,144.408,144.408]};function se(e,o="",d="",l=""){return`<img src="./assets/home-media-1460/${e}" class="${o}" alt="${d}" loading="lazy" decoding="async" ${l}>`}function Ce(e){let o=_e(e);if(o)return o;let[d,l,h,b,y]=De[e],v=$=>($/192.848*100).toFixed(4)+"%",z=y?se(e+".png","home-card-source-image","",`style="left:${y[0]}%;top:${y[1]}%;width:${y[2]}%;height:${y[3]}%"`):se(e+".png","home-card-source-image");return`<span class="home-card-media-scene" data-home-media="${e}"><span class="home-card-media-bound" style="left:${v(d)};top:${v(l)};width:${v(h)};height:${v(b)}">${z}</span></span>`}var J=e=>String(e??"").replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]),Se=(e,o="",d="",l="")=>`<img class="${o}" src="${e.startsWith("./")?e:"./assets/flow-home/"+e}" alt="${J(d)}" loading="${/home-(tier|service|tab)-image/.test(o)?"eager":"lazy"}" decoding="${/home-(tier|service|tab)-image/.test(o)?"sync":"async"}" ${l}>`;function ze({label:e,art:o,action:d,value:l="",service:h=!1,tier:b=!1,placeholder:y=!1,media:v=""}){return`<button type="button" class="home-discovery-card" data-action="${J(d)}" data-value="${J(l)}"><span class="home-card-art${h?" home-service-art":""}${b?" home-tier-art home-tier-"+o:""}${y?" home-media-placeholder":""}" ${y?'data-media-placeholder="card" ':""}aria-hidden="true">${v?Ce(v):y?"":b?Se("used-source-"+o+".png","home-tier-image"):h?Se("services-"+o+".png","home-service-image home-service-"+o):ae(o)}</span><span class="home-card-label">${J(e)}</span></button>`}var Me={"maruti|swift":"./assets/mock-car-cards-50/MOCK-001.png","maruti|baleno":"./assets/mock-car-cards-50/MOCK-002.png","maruti|dzire":"./assets/mock-car-cards-50/MOCK-003.png","maruti|brezza":"./assets/mock-car-cards-50/MOCK-004.png","maruti|vitara brezza":"./assets/mock-car-cards-50/MOCK-005.png","maruti|alto k 10":"./assets/mock-car-cards-50/MOCK-006.png","maruti|alto 800":"./assets/mock-car-cards-50/MOCK-007.png","maruti|celerio":"./assets/mock-car-cards-50/MOCK-008.png","maruti|ciaz":"./assets/mock-car-cards-50/MOCK-009.png","maruti|ertiga":"./assets/mock-car-cards-50/MOCK-010.png","maruti|grand vitara":"./assets/mock-car-cards-50/MOCK-011.png","maruti|new wagon r":"./assets/mock-car-cards-50/MOCK-012.png","maruti|s cross":"./assets/mock-car-cards-50/MOCK-013.png","maruti|s presso":"./assets/mock-car-cards-50/MOCK-014.png","hyundai|creta":"./assets/mock-car-cards-50/MOCK-015.png","hyundai|venue":"./assets/mock-car-cards-50/MOCK-016.png","hyundai|verna":"./assets/mock-car-cards-50/MOCK-017.png","hyundai|elite i 20":"./assets/mock-car-cards-50/MOCK-018.png","hyundai|grand i 10 nios":"./assets/mock-car-cards-50/MOCK-019.png","hyundai|grand i 10":"./assets/mock-car-cards-50/MOCK-020.png","hyundai|aura":"./assets/mock-car-cards-50/MOCK-021.png","hyundai|exter":"./assets/mock-car-cards-50/MOCK-022.png","hyundai|alcazar":"./assets/mock-car-cards-50/MOCK-023.png","honda|amaze":"./assets/mock-car-cards-50/MOCK-024.png","honda|city":"./assets/mock-car-cards-50/MOCK-025.png","honda|wr v":"./assets/mock-car-cards-50/MOCK-026.png","tata|nexon":"./assets/mock-car-cards-50/MOCK-027.png","tata|punch":"./assets/mock-car-cards-50/MOCK-028.png","tata|altroz":"./assets/mock-car-cards-50/MOCK-029.png","tata|tiago":"./assets/mock-car-cards-50/MOCK-030.png","tata|tigor":"./assets/mock-car-cards-50/MOCK-031.png","tata|harrier":"./assets/mock-car-cards-50/MOCK-032.png","tata|safari":"./assets/mock-car-cards-50/MOCK-033.png","tata|nexon ev":"./assets/mock-car-cards-50/MOCK-034.png","tata|tiago ev":"./assets/mock-car-cards-50/MOCK-035.png","mahindra|thar":"./assets/mock-car-cards-50/MOCK-036.png","mahindra|xuv 300":"./assets/mock-car-cards-50/MOCK-037.png","mahindra|xuv 500":"./assets/mock-car-cards-50/MOCK-038.png","mahindra|xuv 700":"./assets/mock-car-cards-50/MOCK-039.png","mahindra|bolero neo":"./assets/mock-car-cards-50/MOCK-040.png","kia|seltos":"./assets/mock-car-cards-50/MOCK-041.png","kia|sonet":"./assets/mock-car-cards-50/MOCK-042.png","kia|carens":"./assets/mock-car-cards-50/MOCK-043.png","mg|hector":"./assets/mock-car-cards-50/MOCK-044.png","mg|astor":"./assets/mock-car-cards-50/MOCK-045.png","skoda|kushaq":"./assets/mock-car-cards-50/MOCK-046.png","skoda|slavia":"./assets/mock-car-cards-50/MOCK-047.png","nissan|magnite":"./assets/mock-car-cards-50/MOCK-048.png","renault|kiger":"./assets/mock-car-cards-50/MOCK-049.png","renault|kwid":"./assets/mock-car-cards-50/MOCK-050.png"};var Ye=["Maruti Suzuki","Mercedes-Benz","Volkswagen","Mahindra","Hyundai","Renault","Toyota","Datsun","Nissan","Skoda","Honda","Tata","Kia","Ford","Jeep","Lexus","Audi","BMW","MG"],oe=e=>String(e||"").toLowerCase().replace(/\bmaruti\s+suzuki\b/g,"maruti").replace(/\b(x)\s+(u)\s+(v)\b/g,"xuv").replace(/\bi\s+ten\b/g,"i10").replace(/([a-z])(\d)/g,"$1 $2").replace(/(\d)([a-z])/g,"$1 $2").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ");var U=e=>oe(e);function D(e){let o=oe(e),d=Ye.map(oe).sort((l,h)=>h.length-l.length).find(l=>o.startsWith(l+" "));return d?o.slice(d.length+1):o}var de={source:"https://autonaut-icons.vercel.app/",brand:"cars24",retrieved:"2026-11-16",semantic:{buy:"car-front-view",sell:"key-2",loans:"money-hand",checks:"square-checklist-magnifying-glass",challan:"receipt-bill",insurance:"shield-check",ownership:"garage",care:"toolbox",all:"layout-grid-1",home:"home-personal-feed",orders:"receipt-check",garage:"garage",ai:"sparkles-three",search:"magnifying-glass",account:"contacts",back:"arrow-left",close:"cross-large",next:"chevron-right",down:"chevron-down-small",external:"arrow-up-right",forward:"arrow-right",refresh:"arrow-rotate-counter-clockwise",check:"checkmark-1",save:"heart",saved:"heart",location:"map-pin",filter:"filter-1",sort:"sort-arrow-up-down",history:"clock",loan:"money-hand",emi:"calendar-check",gold:"coins",credit:"chart-2",fastag:"tag",pdi:"checklist","vehicle-history":"page-search",rto:"page-text",odometer:"dashboard-middle",roadside:"toolbox",warranty:"shield-check",health:"heart-beat",life:"shield",valuation:"coin-rupees",exchange:"arrows-repeat-right-left",scrap:"arrows-repeat",bike:"bike",car:"car-front-view",wifi:"wifi-full",battery:"battery-full",voice:"microphone","transmission-automatic":"settings-gear-1","transmission-manual":"steering-wheel","fuel-petrol":"gas","fuel-diesel":"drop","fuel-cng":"fire-1","fuel-electric":"lightning",play:"play",recommend:"thumbs-up"},legacy:{"arrow-left-filled":"back","arrow-left-outline":"back","cross-large-outline":"close","cross-large-filled":"close","close-line":"close","chevron-down-small-outline":"down","chevron-right-outline":"next","chevron-small-right-outline":"next","heart-like-outline":"save","magnifying-glass-outline":"search","ownership-line":"account","map-filled":"location","filter-outline":"filter","sparkle-filled":"ai","clock-time-timer-outline":"history","clock-timer-outline":"history","car-outline":"car","car-check-outline":"checks","car-insurance-outline":"insurance","credit-card-2-card-payment-outline":"loans","receipt-bill-purchase-invoice-outline":"challan","home-personal-feed-for-you-filled":"home","receipt-check-outline":"orders","car-front-view":"car","checkmark-1-filled":"check","checkmark-1-outline":"check","microphone-outline":"voice"},rules:[["gold loan","gold"],["credit score","credit"],["emi","emi"],["health insurance","health"],["life insurance","life"],["fastag","fastag"],["roadside","roadside"],["warranty","warranty"],["history","vehicle-history"],["rto","rto"],["odometer","odometer"],["pdi","pdi"],["inspection","pdi"],["challan","challan"],["valuation","valuation"],["exchange","exchange"],["scrap","scrap"],["bike","bike"],["loan","loans"],["insurance","insurance"],["car checks","checks"],["vehicle records","checks"],["care","care"],["ownership","ownership"],["sell","sell"],["buy","buy"],["used cars","buy"],["new cars","buy"]],custom:[]};var Qe=de.semantic,Ze=de.legacy;function ea(e){let o=Ze[e]||e;if(!Object.hasOwn(Qe,o))throw new Error(`Unmapped icon: ${e}`);return o}function O(e,{filled:o=!1,className:d=""}={}){let l=ea(e),h=String(d).replace(/[^a-zA-Z0-9 _-]/g,"");return`<i class="ui-icon ui-icon-${l}${o?" is-filled":""}${h?" "+h:""}" data-icon="${l}" data-icon-source="autonaut-cars24" aria-hidden="true"></i>`}var ie=e=>Array.isArray(e)?e.filter(o=>o!=="Any"):e&&e!=="Any"?[e]:[];var W=e=>[...new Set((Array.isArray(e)?e:[e]).filter(o=>o&&o!=="Any"))];function Ee(e,o){if(o==="Any")return"Any";let d=W(e),l=d.includes(o)?d.filter(h=>h!==o):[...d,o];return l.length>1?l:l[0]||"Any"}var Ie=["Petrol","Diesel","CNG"],re=e=>[...new Set((Array.isArray(e)?e:[e]).filter(o=>o&&o!=="Any"))];var Ua=Object.freeze([["under-5","Under \u20B95 lakh"],["5-8","\u20B95\u20138 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Over \u20B912 lakh"]]),Da=Object.freeze([{key:"body",title:"Body type",label:"Body types",options:[["Hatchback","Hatchback"],["SUV","SUV"],["Sedan","Sedan"]]},{key:"fuel",title:"Fuel type",label:"Fuel types",options:[["Petrol","Petrol"],["Diesel","Diesel"],["CNG","CNG"],["Electric","Electric"]]},{key:"km",title:"Kilometres driven",label:"Kilometres driven",options:[["10000","Under 10K"],["20000","Under 20K"],["30000","Under 30K"],["50000","Under 50K"]]},{key:"transmission",title:"Transmission",label:"Transmission",options:[["Manual","Manual"],["Automatic","Automatic"]]},{key:"make",title:"Preferred brands",label:"Car brands",options:[["Maruti Suzuki","Maruti"],["Hyundai","Hyundai"],["Honda","Honda"],["Mahindra","Mahindra"],["Renault","Renault"],["Tata","Tata"],["Kia","Kia"],["Toyota","Toyota"],["Audi","Audi"],["Datsun","Datsun"],["Ford","Ford"],["Jeep","Jeep"],["Lexus","Lexus"],["MG","MG"],["Mercedes Benz","Mercedes"],["Nissan","Nissan"],["Skoda","Skoda"],["Vinfast","Vinfast"],["Volkswagen","Volkswagen"]]}]);function aa(e){let o=sa(e).find(d=>["10000","20000","30000","50000"].includes(d));return o?{min:0,max:Number(o)-1}:null}var Ae=e=>{let o=aa(e);return o?`Under ${(o.max+1)/1e3}K km`:""};var sa=e=>[...new Set((Array.isArray(e)?e:[e]).filter(o=>o&&o!=="Any"&&o!=="any"))];var x=e=>String(e??"").replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]),B=["budget","body","transmission","fuel"],L=["budget","body","fuel","km","transmission"],P=e=>Array.isArray(e)?e.every(P):!e||e==="Any"||e==="any",R=(e,o,d)=>o.includes(d)||!P(e[d]);function oa(e){let o=["budget","body","make","model","fuel","km","transmission"].some(d=>!P(e.profile?.[d]));return!e.onboarding&&(e.persona==="returning"||e.personaSource==="saved"||!!e.buyDiscovery||!o)}function da(e){return e==="home"?B.slice(1):B}function Q(e,{body:o="All",makes:d=[],query:l=""}={}){let h=new Set,b=W(d),y=l.trim().toLowerCase();return e.filter(v=>{let z=U(v.make)+"|"+D(v.model);return h.has(z)||o!=="All"&&v.body!==o||b.length&&!b.includes(v.make)||y&&!`${v.make} ${v.model}`.toLowerCase().includes(y)?!1:(h.add(z),!0)})}var te=(e,o="")=>`<span class="bd-art ${o}" style="--bd-art-x:${e%3*50}%;--bd-art-y:${Math.floor(e/3)*100/3}%" aria-hidden="true"></span>`,k=(e,o,d="",l="bd-link",h="")=>`<button type="button" class="${l}" data-action="bd-${o}" data-value="${x(d)}" ${h}>${e}</button>`,Le=(e,o,d,l=!1)=>k(`${x(e)}${l?O("check"):""}`,o,d,"bd-chip",`aria-pressed="${l}"`);var Pe={budget:"What\u2019s your budget?",body:"What\u2019s your kind of car?",transmission:"How do you like to drive?",fuel:"What powers your drive?"},ia={budget:"Choose a comfortable price range.",body:"Choose a body type. You can change this later.",transmission:"Choose a gearbox that suits your everyday.",fuel:"Choose a fuel type."};function ds({state:e,cars:o,budgets:d,imageFor:l,budgetLabel:h,render:b,renderCoreMarkup:y,persist:v,go:z,openCar:$,openPreferences:_,renderCar:f,onboardSnapshot:M=()=>({})}){let I=e.buyDiscovery||null,T=()=>{};function g(){if(e.buyDiscovery!==I&&(I=e.buyDiscovery||null),!I){let a=structuredClone(e.profile),i=M().answered||[];I=e.buyDiscovery={profile:a,answered:B.filter(s=>i.includes(s)||!P(a[s])),active:{},completed:B.some(s=>i.includes(s)||!P(a[s])),bodyFilter:"All",makeQuery:"",makeOpen:!1}}return I}function A(){return document.querySelector("[data-buy-discovery]")?.dataset.buyDiscovery||"home"}function V(a){return a==="home"&&g().editBudget?B:da(a)}function q(a){let i=g(),s=V(a);return s.includes(i.active[a])?i.active[a]:s[0]}function C(a="",i=!1){let s=document.querySelector("#page-scroll,#l1-scroll"),n=s?.scrollTop||0,m=s?.id,t=".bd-body-filters,.bd-model-rail",p=[...document.querySelectorAll(t)].map(r=>r.scrollLeft);v(),b(),requestAnimationFrame(()=>{let r=m&&document.getElementById(m);r&&(r.scrollTop=n),document.querySelectorAll(t).forEach((u,c)=>u.scrollLeft=p[c]||0),i?document.querySelector(".bd-question h3")?.focus({preventScroll:!0}):a&&[...document.querySelectorAll("[data-action]")].find(u=>u.dataset.action===a.split("|")[0]&&u.dataset.value===a.split("|").slice(1).join("|"))?.focus({preventScroll:!0}),v()})}function K(a){let i=g().profile;if(a==="budget")return`<div class="bd-budget-options" role="group" aria-label="Budget">${d.filter(t=>t[0]!=="any").map(([t,p],r)=>k(`<img src="./assets/onboarding/${["budget","mid-range","mid-range","premium"][r]}.png" alt=""><span>${x(p)}</span><span class="bd-choice-check">${O("check")}</span>`,"pick",`budget:${t}`,"bd-budget-choice",`aria-pressed="${i.budget===t}"`)).join("")}</div>`;let s=a==="body"?["Hatchback","SUV","Sedan"]:a==="transmission"?["Manual","Automatic"]:Ie,n=a==="body"?[0,1,2]:a==="transmission"?[4,5]:[6,7,8],m=a==="body"?ie(i.body):a==="fuel"?re(i.fuel):P(i.transmission)?[]:[i.transmission].flat();return`<div class="bd-options" role="group" aria-label="${a==="body"?"Body types":a==="fuel"?"Fuel types":"Transmission"}">${s.map((t,p)=>k(`${a==="body"?`<span class="bd-body-art onboard-body-art onboard-body-art-${t.toLowerCase()}"><img src="./assets/onboarding/${t.toLowerCase()}.png" alt=""></span>`:te(n[p])}<span>${x(t)}</span><span class="bd-choice-check">${O("check")}</span>`,"pick",`${a}:${t}`,"bd-choice",`aria-pressed="${m.includes(t)}"`)).join("")}</div>`}function le(){let a=g(),i={...a.profile,...A()==="buy"?e.context.searchProfile||e.profile:{}},s=i.clpFilters||{};for(let[n,m]of[["body","body"],["makes","make"],["fuel","fuel"],["transmission","transmission"]])s[n]?.length&&(i[m]=s[n]);return Array.isArray(i.transmission)&&(i.transmission=i.transmission.join(" or ")),s.budget&&(i.budget=`search:${(s.budget.min||0)/1e5}:${(s.budget.max??5e6)/1e5}`),i}function Oe(){let a=le();return`<section class="bd-summary" aria-label="Your car preferences"><h3>Your car preferences</h3><p>${x([a.model&&a.model!=="Any"?a.model:null,W(a.make).join(" or "),h(a.budget),Ae(a.km),ie(a.body).join(" or ")||"All body types",a.transmission!=="Any"?a.transmission:"Any transmission",re(a.fuel).join(" or ")||"Any fuel"].filter(Boolean).join(" \xB7 "))}</p><div class="bd-summary-actions">${k("Edit preferences","edit","","bd-link")}${k("View cars","finish","","primary bd-primary")}</div></section>`}function ra(a){let i=g(),s=q(a),n=V(a),m=n.indexOf(s),t=["body","fuel"].includes(s),p=i.answered.includes(s)&&!P(i.profile[s]);return i.completed?Oe():`<section class="bd-question" aria-labelledby="bd-question-title" data-step="${s}" key="${s}"><div class="bd-question-heading"><span class="bd-eyebrow">Your preferences</span><span class="bd-step-count">${m+1} of ${n.length}</span></div><div class="bd-question-intro"><div><h3 id="bd-question-title" tabindex="-1">${Pe[s]}</h3><p class="bd-description">${ia[s]}</p></div>${s==="budget"?te(3,"bd-wallet"):""}</div>${a==="home"&&!P(i.profile.budget)?`<div class="bd-carried-budget"><span>${x(h(i.profile.budget))}</span>${k("Edit budget","budget-edit")}</div>`:""}${K(s)}${m||t?`<div class="bd-question-actions"><div>${m?k("Back","back"):""}</div>${t?k(s==="fuel"?"Share preferences":"Next","next","","primary bd-primary",p?"":"disabled"):""}</div>`:""}<div class="bd-progress" role="progressbar" aria-label="Preference questions" aria-valuemin="1" aria-valuemax="${n.length}" aria-valuenow="${m+1}">${n.map((r,u)=>`<span class="${u<=m?"is-done":""}"></span>`).join("")}</div></section>`}function ne(a){let i=Me[U(a.make)+"|"+D(a.model)],s=l(a),n=i||(/^https?:/.test(s)?null:s);return`<span class="bd-model-media">${n?`<img src="${x(n)}" alt="" loading="lazy" decoding="async">`:te(a.body==="SUV"?1:a.body==="Sedan"?2:0,"bd-model-generic")}</span>`}function Ve(){let a=g(),i=a.profile,s=W(i.make),n=Q(o,{body:a.bodyFilter,makes:s}),m=[...new Set(o.map(r=>r.make))].sort(),t=a.makeQuery||"",p=m.filter(r=>r.toLowerCase().includes(t.toLowerCase()));return`<section class="bd-discovery" aria-labelledby="bd-models-title"><div class="bd-discovery-heading"><div><h2 id="bd-models-title">Explore used cars</h2><p>Use filters to find your car</p></div>${k("View all","makes","","bd-link",`aria-expanded="${!!a.makeOpen}" aria-controls="bd-makes-panel"`)}</div><div class="bd-body-filters" role="group" aria-label="Explore models by body type">${["All","SUV","Hatchback","Sedan"].map(r=>Le(r,"body-filter",r,a.bodyFilter===r)).join("")}</div>${n.length?`<div class="bd-model-rail" tabindex="0" aria-label="Car models, scroll for more">${n.slice(0,15).map(r=>k(`<span class="bd-model-name">${x(r.model.startsWith(r.make+" ")?r.model.slice(r.make.length+1):r.model)}</span><span class="bd-model-make">${x(r.make)}</span>${ne(r)}`,"model",r.id,"bd-model-card",`aria-label="Explore ${x(r.model)}"`)).join("")}</div>`:`<div class="bd-empty"><p>No models match these choices.</p>${k("Clear model filters","clear-models")}</div>`}${a.makeOpen?`<section class="bd-makes-panel" id="bd-makes-panel" aria-label="Choose makes"><label class="sr-only" for="bd-make-search">Search makes</label><turbo-search name="bd-make-search" label="Search makes" value="${x(t)}" controls="bd-make-results"></turbo-search><div class="bd-make-results" id="bd-make-results">${p.length?p.map(r=>k(`<make-logo make="${x(r)}"></make-logo><span>${x(r)}</span>${s.includes(r)?O("check"):""}`,"make",r,"bd-make-choice",`aria-pressed="${s.includes(r)}"`)).join(""):"<p>No makes match your search.</p>"}</div>${Le("Open to all makes","make","Any",!s.length)}</section>`:""}</section>`}function ce(){let a=e.profile||{},i=a.preferenceAnswers||[];return L.every(s=>R(a,i,s))}function me(){let a=g();a.profile=structuredClone(e.profile),a.answered=L.filter(i=>R(a.profile,e.profile.preferenceAnswers||[],i)),a.wizardPending=L.filter(i=>!a.answered.includes(i)),a.wizardStep=L.indexOf(a.wizardPending[0]||"transmission"),a.wizardReviewing=!1,a.wizardEditing=!0}function Z(a,i=!1){let s=(e.retail?.visited||[]).map(t=>o.find(p=>p.id===t)).filter(Boolean),n=a==="new"?Q(o).slice(0,8):s.length?s:i?Q(o).slice(0,3):[];if(!n.length)return"";let m=a==="new"?"New cars added":"Recently viewed";return i&&a!=="new"?`<section class="bd-discovery bd-collection bd-recent"${s.length?"":' data-demo-recent="true"'}><div class="bd-discovery-heading"><h2>${m}</h2></div><div class="bd-recent-rail" tabindex="0" aria-label="${m}">${n.map(t=>`<div class="bd-recent-card">${f(t)}</div>`).join("")}</div></section>`:`<section class="bd-discovery bd-collection"><div class="bd-discovery-heading"><div><h2>${m}</h2></div></div><div class="bd-model-rail" tabindex="0" aria-label="${m}">${n.map(t=>{let p=o.filter(c=>U(c.make)===U(t.make)&&D(c.model)===D(t.model)).length,r=t.model.startsWith(t.make+" ")?t.model.slice(t.make.length+1):t.model,u=k(`<span class="bd-model-top"><span class="bd-model-name">${x(r)}</span>${a==="new"?`<span class="bd-model-count">${p} added</span>`:""}</span><span class="bd-model-make">${x(t.make)}</span>${ne(t)}`,a==="new"?"collection":"model",a==="new"?`${a}:${t.id}`:t.id,"bd-model-card",`aria-label="${m}: ${x(t.model)}${a==="new"?`, ${p} cars`:""}"`);return a==="new"?`<div class="bd-new-model" data-model-count="${p}">${u}</div>`:u}).join("")}</div></section>`}function he(){let a=g(),i=a.wizardStep??0,s=a.profile,n=L.every(w=>R(s,a.answered,w)),m=L,t=m[i],p={...Pe,fuel:"What fuel type do you want?",km:"Kilometres driven"}[t],r=i>0,u=t!=="km"?K(t):`<div class="bd-options bd-km-options" role="group" aria-label="Kilometres driven">${[["10000","Under 10K"],["20000","Under 20K"],["30000","Under 30K"],["50000","Under 50K"]].map(([w,E])=>k(`<span>${E}</span><span class="bd-choice-check">${O("check",{filled:!0})}</span>`,"pick",`km:${w}`,"bd-choice",`aria-pressed="${[s.km].flat().includes(w)}"`)).join("")}</div>`,c=!a.wizardReviewing&&n||i===m.length-1?k(a.wizardSaving?"Saving\u2026":"Save preferences","wizard-save","","primary bd-primary",n&&!a.wizardSaving?"":"disabled"):"";return`<section class="bd-question" aria-label="Preference setup" data-step="${t}"><div class="bd-question-content"><div class="bd-step-heading">${r?k(O("back"),"wizard-back","","bd-step-back",'aria-label="Previous step"'):""}<div><span class="bd-step-label">Step ${i+1} of 5</span><h3>${p}</h3></div></div>${u}</div>${c?`<div class="bd-question-actions">${c}</div>`:""}${a.wizardSaving?'<p class="bd-saving" role="status">Updating your cars\u2026</p>':""}</section>`}function Ke(a){a.wizardStep=Math.min((a.wizardStep??0)+1,L.length-1),a.wizardReviewing=R(a.profile,a.answered,L[a.wizardStep])}function ve(a=!0){let i=document.querySelector(".bd-question");if(!i)return;let s=document.createElement("template");s.innerHTML=he();let n=s.content.firstElementChild;g().wizardSaving&&n.querySelectorAll("button").forEach(m=>{m.disabled=!0}),i.dataset.step=n.dataset.step,y?y(i,n.innerHTML):i.innerHTML=n.innerHTML,a&&v()}function Ne(a="home",i=!1,{firstTime:s=!1,valueProp:n=""}={}){if(a!=="buy"||e.onboarding)return"";let m=g(),t=ce();t&&(m.wizardEditing=!1),!t&&!m.wizardEditing&&me();let p=!t||m.wizardEditing?`<div class="bd-preference-section"><header class="bd-preference-header"><p class="bd-preference-eyebrow"><span aria-hidden="true">\u2726</span> Meet your next car <span aria-hidden="true">\u2726</span></p><h2>Enter your preferences</h2></header>${he()}</div>`:"",r=`<section class="bd-budget-discovery home-reference" aria-labelledby="bd-budget-discovery-title"><div class="bd-discovery-heading"><h2 id="bd-budget-discovery-title">Explore by budget</h2></div><div class="home-discovery-grid">${[{label:"Under \u20B97 Lakh",media:"buy-under-7",value:"under-7"},{label:"\u20B97L - \u20B915L",media:"buy-7-15",value:"7-15"},{label:"\u20B915 Lakhs +",media:"buy-over-15",value:"over-15"}].map(c=>ze({...c,action:"bd-budget-browse"})).join("")}</div></section>`,u=`<section class="bd-body-discovery" aria-labelledby="bd-body-discovery-title"><div class="bd-discovery-heading"><h2 id="bd-body-discovery-title">Explore by body type</h2></div><div class="bd-browse-body-grid">${["Hatchback","SUV","Sedan"].map(c=>k(`<span class="bd-browse-body-image"><span class="onboard-body-art onboard-body-art-${c.toLowerCase()}"><img src="./assets/onboarding/${c.toLowerCase()}.png" alt=""></span><span>${c}</span></span>`,"body-browse",c,"bd-browse-body",`aria-label="Explore ${c} cars"`)).join("")}</div></section>`;return`<div class="bd-root${i?" bd-personalized":""}${s?" bd-first-time":""}" data-buy-discovery="buy">${p}${s?`${n}${r}${u}${Z("new")}`:`${Z("trending",i)}${Z("new")}`}</div>`}function ue(a=null){let i=g(),s={...structuredClone(i.profile),intent:"buy"};a?(s.make=a.make,s.model=a.model):s.model=s.model||"Any",i.profile=structuredClone(s);let n=e.homeTab;if(i.completed=!0,i.conflict=null,e.homeTab="buy",e.profile=s,e.draft=structuredClone(s),e.onboarding=!1,e.onboardingComplete=!0,e.retail.filtersOpen=!1,e.retail.clp={...e.retail.clp,extra:{},seller:"all"},v(),A()==="buy"){e.context={...e.context,searchProfile:structuredClone(s),scrollTop:0},b(),document.querySelector("#l1-scroll")?.scrollTo({top:0,behavior:"instant"});return}z("listings",{legacyComposition:!0,searchProfile:structuredClone(s),discoveryEntry:!0}),e.history.at(-1)&&(e.history.at(-1).homeTab=n),v()}function Re(a,i=""){if(a==="home-budget"&&oa(e)){let r=g();return r.profile.budget=`home-price:${i}`,r.answered.includes("budget")||r.answered.push("budget"),v(),z("listings",{legacyComposition:!0,homePriceEntry:!0,searchProfile:{...structuredClone(r.profile),intent:"buy"}}),!0}if(!a.startsWith("bd-"))return!1;let s=g(),n=A(),m=V(n),t=q(n),p=m.indexOf(t);if(s.wizardSaving)return!0;if(a==="bd-body-browse")return["Hatchback","SUV","Sedan"].includes(i)&&z("listings",{legacyComposition:!0,homeBrowseEntry:!0,searchProfile:{...structuredClone(e.profile),body:[i],clpFilters:{},intent:"buy"}}),!0;if(a==="bd-budget-browse")return["under-7","7-15","over-15"].includes(i)&&z("listings",{legacyComposition:!0,homeBrowseEntry:!0,searchProfile:{...structuredClone(e.profile),budget:`home-price:${i}`,clpFilters:{},intent:"buy"}}),!0;if(a==="bd-edit-preferences")return _(),!0;if(a==="bd-wizard-edit")return me(),C(),!0;if(a==="bd-wizard-back")return s.wizardStep=Math.max(0,(s.wizardStep||0)-1),s.wizardReviewing=!0,ve(),!0;if(a==="bd-wizard-save"){if(s.wizardSaving||!L.every(S=>R(s.profile,s.answered,S)))return!0;s.wizardSaving=!0;let r=document.querySelector("#l1-scroll")?.scrollTop||0;e.profile={...e.profile,...structuredClone(s.profile),intent:"buy",preferenceAnswers:[...s.answered],preferenceListing:!0},e.draft=structuredClone(e.profile),s.wizardEditing=!1,e.retail.clp={...e.retail.clp,extra:{},seller:"all"};let u=e.route==="home"&&e.homeTab==="buy"||e.route==="l1"&&e.context.page==="buy";if(u&&delete e.context.searchProfile,s.wizardSaving=!1,v(),!u)return!0;b();let c=document.querySelector("#l1-scroll"),w=document.querySelector(".clp-personalized-toolbar"),E=document.querySelector(".clp-sticky-filter-anchor");if(c&&w){let S=c.getBoundingClientRect().height/c.clientHeight||1,j=E&&parseFloat(getComputedStyle(E).top)||0,H=Math.max(0,c.scrollTop+(w.getBoundingClientRect().top-c.getBoundingClientRect().top)/S-j-4);if(matchMedia("(prefers-reduced-motion: reduce)").matches)c.scrollTop=H;else{document.querySelectorAll(".clp-results .clp-card").forEach((F,Y)=>{Y<6&&F.animate([{opacity:0,transform:"perspective(900px) translateY(36px) rotateX(6deg) scale(.96)"},{opacity:1,transform:"perspective(900px) translateY(0) rotateX(0deg) scale(1)"}],{duration:600,delay:650+Y*240,easing:"cubic-bezier(.2,.7,.2,1)",fill:"backwards"})});let G=Math.min(r,H);c.scrollTop=G,c.dataset.preferenceScrolling="true";let qe=performance.now(),Be=600,pe=F=>{["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(F.key)&&N()},N=()=>{cancelAnimationFrame(ge),delete c.dataset.preferenceScrolling,c.removeEventListener("touchstart",N),c.removeEventListener("wheel",N),window.removeEventListener("keydown",pe)},ge=requestAnimationFrame(function F(Y){if(!c.isConnected){N();return}let be=Math.min((Y-qe)/Be,1),je=1-Math.pow(1-be,3);c.scrollTop=G+(H-G)*je,be<1?ge=requestAnimationFrame(F):N()});c.addEventListener("touchstart",N,{once:!0,passive:!0}),c.addEventListener("wheel",N,{once:!0,passive:!0}),window.addEventListener("keydown",pe)}}else if(c){let S=document.querySelector(".clp-results"),j=document.querySelector(".clp-toolbar");if(S){let H=c.getBoundingClientRect().height/c.clientHeight||1,G=j&&parseFloat(getComputedStyle(j).top)||0;c.scrollTop+=(S.getBoundingClientRect().top-c.getBoundingClientRect().top)/H-G-(j?.offsetHeight||0)}}return!0}if(a==="bd-collection"){let[r,u]=i.split(":"),c=o.find(w=>w.id===u);if(c){let w={...structuredClone(e.profile),budget:"any",body:"Any",fuel:"Any",km:"Any",transmission:"Any",make:"Any",model:"Any",city:"Any",clpFilters:{}},E=Q(o).slice(0,8).map(S=>({make:S.make,model:S.model}));z("listings",{curatedCollection:r,curatedModel:c.model,curatedMake:c.make,curatedOrder:E,searchProfile:w})}return!0}if(a==="bd-pick"){let[r,...u]=i.split(":"),c=u.join(":");if(!["budget","body","fuel","km","transmission"].includes(r))return!0;if(s.profile[r]=["body","fuel","km","transmission"].includes(r)?[c]:c,s.answered.includes(r)||s.answered.push(r),s.wizardReviewing&&(s.wizardStep??0)<L.length-1)Ke(s);else{let w=s.wizardPending||L,E=w.slice(w.indexOf(r)+1).find(S=>!R(s.profile,s.answered,S))||w.find(S=>!R(s.profile,s.answered,S));E&&(s.wizardStep=L.indexOf(E)),s.wizardReviewing=!1}return ve(),!0}if(a==="bd-next"||a==="bd-skip")return a==="bd-next"&&(!s.answered.includes(t)||P(s.profile[t]))||(a==="bd-skip"&&(s.profile[t]=t==="budget"?"any":"Any",s.answered.includes(t)||s.answered.push(t)),p===m.length-1?ue():(s.active[n]=m[p+1],C("",!0))),!0;if(a==="bd-back")return s.active[n]=m[Math.max(0,p-1)],C("",!0),!0;if(a==="bd-edit")return n==="buy"&&(s.profile=le(),delete s.profile.clpFilters,s.answered=B.filter(r=>!P(s.profile[r]))),s.completed=!1,s.active[n]=m[0],C("",!0),!0;if(a==="bd-finish"){if(n==="buy"&&s.completed){let r=document.querySelector("#l1-scroll"),u=document.querySelector(".clp-toolbar");if(r&&u){let c=r.getBoundingClientRect().height/r.clientHeight;r.scrollTop+=(u.getBoundingClientRect().top-r.getBoundingClientRect().top)/c-(parseFloat(getComputedStyle(u).top)||0)}return!0}return ue(),!0}if(a==="bd-budget-edit")return s.completed=!1,s.editBudget=!0,s.active[n]="budget",C("",!0),!0;if(a==="bd-body-filter"){s.bodyFilter=i,v();let r=document.querySelector(".bd-discovery");if(!r)return C(a+"|"+i),!0;let u=document.createElement("div");u.innerHTML=Ve();let c=u.querySelector(".bd-model-rail,.bd-empty"),w=r.querySelector(".bd-model-rail,.bd-empty");w&&c&&w.replaceWith(c);for(let E of r.querySelectorAll("[data-action=bd-body-filter]")){let S=E.dataset.value===i;E.setAttribute("aria-pressed",String(S)),E.innerHTML=`${O(E.dataset.value==="All"?"all":"car")}${x(E.dataset.value)}${S?O("check"):""}`}return ye(r),!0}if(a==="bd-makes")return s.makeOpen=!s.makeOpen,C(a+"|"),!0;if(a==="bd-make")return s.profile.make=Ee(s.profile.make,i),s.profile.model="Any",C(a+"|"+i),!0;if(a==="bd-clear-models")return s.bodyFilter="All",s.profile.make="Any",C(),!0;if(a==="bd-model"){let r=o.find(u=>u.id===i);return r&&$(r.id),!0}return!0}function Te(a){if(a.name!=="bd-make-search")return!1;let i=a.value,s=a.selectionStart;return g().makeQuery=i,C(),requestAnimationFrame(()=>{let n=document.querySelector('[name="bd-make-search"]');n?.focus({preventScroll:!0}),n?.setSelectionRange(s,s)}),!0}function ye(a){T(),T=xe(a);for(let i of a.querySelectorAll(".bd-model-card img")){let s=()=>{if(i.hidden=!0,!i.parentElement.querySelector(".bd-image-fallback")){let n=document.createElement("span");n.className="bd-image-fallback",n.textContent="Image unavailable",i.parentElement.append(n)}};i.addEventListener("error",s,{once:!0}),i.complete&&!i.naturalWidth&&s()}}return{view:Ne,handle:Re,input:Te,afterRender:ye,setupComplete:ce,snapshot:()=>I?structuredClone(I):null,reset:()=>{e.buyDiscovery=I=null}}}export{ds as createBuyDiscovery,oa as discoveryEligible,Q as discoveryModels,da as discoverySteps};
