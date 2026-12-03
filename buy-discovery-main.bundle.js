var N=new Map;function U(s){let i=[];for(let t of s.querySelectorAll(".bd-model-media img")){let n=t.parentElement,h=()=>{if(!t.naturalWidth)return;let u=N.get(t.src)||{x:0,y:0,w:t.naturalWidth,h:t.naturalHeight};if(!N.has(t.src))try{let c=document.createElement("canvas"),C=Math.min(1,256/Math.max(t.naturalWidth,t.naturalHeight));c.width=Math.round(t.naturalWidth*C),c.height=Math.round(t.naturalHeight*C);let K=c.getContext("2d",{willReadFrequently:!0});K.drawImage(t,0,0,c.width,c.height);let z=K.getImageData(0,0,c.width,c.height).data,y=()=>({l:c.width,t:c.height,r:-1,b:-1}),j=(p,M,w)=>{p.l=Math.min(p.l,M),p.r=Math.max(p.r,M),p.t=Math.min(p.t,w),p.b=Math.max(p.b,w)},B=y(),V=y(),T=!1;for(let p=0;p<c.height;p++)for(let M=0;M<c.width;M++){let w=(p*c.width+M)*4;if(z[w+3]<=16){T=!0;continue}j(B,M,p),Math.min(z[w],z[w+1],z[w+2])<238&&j(V,M,p)}let _=T||V.r<0?B:V;_.r>=_.l&&(u={x:_.l/C,y:_.t/C,w:(_.r-_.l+1)/C,h:(_.b-_.t+1)/C}),N.set(t.src,u)}catch{}let $=parseFloat(getComputedStyle(n).getPropertyValue("--spacing-8"))||0,I=n.clientWidth,x=n.clientHeight,S=Math.min((I-$*2)/u.w,(x-$*2)/u.h);S>0&&(Object.assign(t.style,{width:t.naturalWidth*S+"px",height:t.naturalHeight*S+"px",left:(I-u.w*S)/2-u.x*S+"px",top:(x-u.h*S)/2-u.y*S+"px"}),t.dataset.balanced="true")},A=new ResizeObserver(h);A.observe(n),t.addEventListener("load",h),t.complete&&h(),i.push(()=>{A.disconnect(),t.removeEventListener("load",h)})}return()=>i.forEach(t=>t())}var Se=String.raw`<div data-node-id="2788:69550" data-name=".element" class="home-layer-217">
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
</div>`,Ce={brands:String.raw`<div data-node-id="2916:102662" data-name="asset" class="home-layer-34">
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
</div>`};var Z={"maruti|swift":"./assets/mock-car-cards-50/MOCK-001.png","maruti|baleno":"./assets/mock-car-cards-50/MOCK-002.png","maruti|dzire":"./assets/mock-car-cards-50/MOCK-003.png","maruti|brezza":"./assets/mock-car-cards-50/MOCK-004.png","maruti|vitara brezza":"./assets/mock-car-cards-50/MOCK-005.png","maruti|alto k 10":"./assets/mock-car-cards-50/MOCK-006.png","maruti|alto 800":"./assets/mock-car-cards-50/MOCK-007.png","maruti|celerio":"./assets/mock-car-cards-50/MOCK-008.png","maruti|ciaz":"./assets/mock-car-cards-50/MOCK-009.png","maruti|ertiga":"./assets/mock-car-cards-50/MOCK-010.png","maruti|grand vitara":"./assets/mock-car-cards-50/MOCK-011.png","maruti|new wagon r":"./assets/mock-car-cards-50/MOCK-012.png","maruti|s cross":"./assets/mock-car-cards-50/MOCK-013.png","maruti|s presso":"./assets/mock-car-cards-50/MOCK-014.png","hyundai|creta":"./assets/mock-car-cards-50/MOCK-015.png","hyundai|venue":"./assets/mock-car-cards-50/MOCK-016.png","hyundai|verna":"./assets/mock-car-cards-50/MOCK-017.png","hyundai|elite i 20":"./assets/mock-car-cards-50/MOCK-018.png","hyundai|grand i 10 nios":"./assets/mock-car-cards-50/MOCK-019.png","hyundai|grand i 10":"./assets/mock-car-cards-50/MOCK-020.png","hyundai|aura":"./assets/mock-car-cards-50/MOCK-021.png","hyundai|exter":"./assets/mock-car-cards-50/MOCK-022.png","hyundai|alcazar":"./assets/mock-car-cards-50/MOCK-023.png","honda|amaze":"./assets/mock-car-cards-50/MOCK-024.png","honda|city":"./assets/mock-car-cards-50/MOCK-025.png","honda|wr v":"./assets/mock-car-cards-50/MOCK-026.png","tata|nexon":"./assets/mock-car-cards-50/MOCK-027.png","tata|punch":"./assets/mock-car-cards-50/MOCK-028.png","tata|altroz":"./assets/mock-car-cards-50/MOCK-029.png","tata|tiago":"./assets/mock-car-cards-50/MOCK-030.png","tata|tigor":"./assets/mock-car-cards-50/MOCK-031.png","tata|harrier":"./assets/mock-car-cards-50/MOCK-032.png","tata|safari":"./assets/mock-car-cards-50/MOCK-033.png","tata|nexon ev":"./assets/mock-car-cards-50/MOCK-034.png","tata|tiago ev":"./assets/mock-car-cards-50/MOCK-035.png","mahindra|thar":"./assets/mock-car-cards-50/MOCK-036.png","mahindra|xuv 300":"./assets/mock-car-cards-50/MOCK-037.png","mahindra|xuv 500":"./assets/mock-car-cards-50/MOCK-038.png","mahindra|xuv 700":"./assets/mock-car-cards-50/MOCK-039.png","mahindra|bolero neo":"./assets/mock-car-cards-50/MOCK-040.png","kia|seltos":"./assets/mock-car-cards-50/MOCK-041.png","kia|sonet":"./assets/mock-car-cards-50/MOCK-042.png","kia|carens":"./assets/mock-car-cards-50/MOCK-043.png","mg|hector":"./assets/mock-car-cards-50/MOCK-044.png","mg|astor":"./assets/mock-car-cards-50/MOCK-045.png","skoda|kushaq":"./assets/mock-car-cards-50/MOCK-046.png","skoda|slavia":"./assets/mock-car-cards-50/MOCK-047.png","nissan|magnite":"./assets/mock-car-cards-50/MOCK-048.png","renault|kiger":"./assets/mock-car-cards-50/MOCK-049.png","renault|kwid":"./assets/mock-car-cards-50/MOCK-050.png"};var le=["Maruti Suzuki","Mercedes-Benz","Volkswagen","Mahindra","Hyundai","Renault","Toyota","Datsun","Nissan","Skoda","Honda","Tata","Kia","Ford","Jeep","Lexus","Audi","BMW","MG"],X=s=>String(s||"").toLowerCase().replace(/\bmaruti\s+suzuki\b/g,"maruti").replace(/\b(x)\s+(u)\s+(v)\b/g,"xuv").replace(/\bi\s+ten\b/g,"i10").replace(/([a-z])(\d)/g,"$1 $2").replace(/(\d)([a-z])/g,"$1 $2").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ");var H=s=>X(s);function G(s){let i=X(s),t=le.map(X).sort((n,h)=>h.length-n.length).find(n=>i.startsWith(n+" "));return t?i.slice(t.length+1):i}var D={source:"https://autonaut-icons.vercel.app/",brand:"cars24",retrieved:"2026-11-16",semantic:{buy:"car-front-view",sell:"key-2",loans:"money-hand",checks:"square-checklist-magnifying-glass",challan:"receipt-bill",insurance:"shield-check",ownership:"garage",care:"toolbox",all:"layout-grid-1",home:"home-personal-feed",orders:"receipt-check",garage:"garage",ai:"sparkles-three",search:"magnifying-glass",account:"contacts",back:"arrow-left",close:"cross-large",next:"chevron-right",down:"chevron-down-small",external:"arrow-up-right",forward:"arrow-right",refresh:"arrow-rotate-counter-clockwise",check:"checkmark-1",save:"heart",saved:"heart",location:"map-pin",filter:"filter-1",sort:"sort-arrow-up-down",history:"clock",loan:"money-hand",emi:"calendar-check",gold:"coins",credit:"chart-2",fastag:"tag",pdi:"checklist","vehicle-history":"page-search",rto:"page-text",odometer:"dashboard-middle",roadside:"toolbox",warranty:"shield-check",health:"heart-beat",life:"shield",valuation:"coin-rupees",exchange:"arrows-repeat-right-left",scrap:"arrows-repeat",bike:"bike",car:"car-front-view",wifi:"wifi-full",battery:"battery-full",voice:"microphone","transmission-automatic":"settings-gear-1","transmission-manual":"steering-wheel","fuel-petrol":"gas","fuel-diesel":"drop","fuel-cng":"fire-1","fuel-electric":"lightning",play:"play",recommend:"thumbs-up"},legacy:{"arrow-left-filled":"back","arrow-left-outline":"back","cross-large-outline":"close","cross-large-filled":"close","close-line":"close","chevron-down-small-outline":"down","chevron-right-outline":"next","chevron-small-right-outline":"next","heart-like-outline":"save","magnifying-glass-outline":"search","ownership-line":"account","map-filled":"location","filter-outline":"filter","sparkle-filled":"ai","clock-time-timer-outline":"history","clock-timer-outline":"history","car-outline":"car","car-check-outline":"checks","car-insurance-outline":"insurance","credit-card-2-card-payment-outline":"loans","receipt-bill-purchase-invoice-outline":"challan","home-personal-feed-for-you-filled":"home","receipt-check-outline":"orders","car-front-view":"car","checkmark-1-filled":"check","checkmark-1-outline":"check","microphone-outline":"voice"},rules:[["gold loan","gold"],["credit score","credit"],["emi","emi"],["health insurance","health"],["life insurance","life"],["fastag","fastag"],["roadside","roadside"],["warranty","warranty"],["history","vehicle-history"],["rto","rto"],["odometer","odometer"],["pdi","pdi"],["inspection","pdi"],["challan","challan"],["valuation","valuation"],["exchange","exchange"],["scrap","scrap"],["bike","bike"],["loan","loans"],["insurance","insurance"],["car checks","checks"],["vehicle records","checks"],["care","care"],["ownership","ownership"],["sell","sell"],["buy","buy"],["used cars","buy"],["new cars","buy"]],custom:[]};var me=D.semantic,he=D.legacy;function ue(s){let i=he[s]||s;if(!Object.hasOwn(me,i))throw new Error(`Unmapped icon: ${s}`);return i}function L(s,{filled:i=!1,className:t=""}={}){let n=ue(s),h=String(t).replace(/[^a-zA-Z0-9 _-]/g,"");return`<i class="ui-icon ui-icon-${n}${i?" is-filled":""}${h?" "+h:""}" data-icon="${n}" data-icon-source="autonaut-cars24" aria-hidden="true"></i>`}var O=s=>Array.isArray(s)?s.filter(i=>i!=="Any"):s&&s!=="Any"?[s]:[];function ee(s,i){if(i==="Any")return"Any";let t=O(s),n=t.includes(i)?t.filter(h=>h!==i):[...t,i];return n.length?n:"Any"}var R=s=>[...new Set((Array.isArray(s)?s:[s]).filter(i=>i&&i!=="Any"))];function W(s,i){if(i==="Any")return"Any";let t=R(s),n=t.includes(i)?t.filter(h=>h!==i):[...t,i];return n.length>1?n:n[0]||"Any"}var Y=["Petrol","Diesel","CNG"],P=s=>[...new Set((Array.isArray(s)?s:[s]).filter(i=>i&&i!=="Any"))];var da=Object.freeze([["under-5","Under \u20B95 lakh"],["5-8","\u20B95\u20138 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Over \u20B912 lakh"]]),ta=Object.freeze([{key:"body",title:"Body type",label:"Body types",options:[["Hatchback","Hatchback"],["SUV","SUV"],["Sedan","Sedan"]]},{key:"fuel",title:"Fuel type",label:"Fuel types",options:[["Petrol","Petrol"],["Diesel","Diesel"],["CNG","CNG"],["Electric","Electric"]]},{key:"km",title:"Kilometres driven",label:"Kilometres driven",options:[["10000","Under 10K"],["20000","Under 20K"],["30000","Under 30K"],["50000","Under 50K"]]},{key:"transmission",title:"Transmission",label:"Transmission",options:[["Manual","Manual"],["Automatic","Automatic"]]},{key:"make",title:"Preferred brands",label:"Car brands",options:[["Maruti Suzuki","Maruti"],["Hyundai","Hyundai"],["Honda","Honda"],["Mahindra","Mahindra"],["Renault","Renault"],["Tata","Tata"],["Kia","Kia"],["Toyota","Toyota"],["Audi","Audi"],["Datsun","Datsun"],["Ford","Ford"],["Jeep","Jeep"],["Lexus","Lexus"],["MG","MG"],["Mercedes Benz","Mercedes"],["Nissan","Nissan"],["Skoda","Skoda"],["Vinfast","Vinfast"],["Volkswagen","Volkswagen"]]}]);function pe(s){let i=ve(s).find(t=>["10000","20000","30000","50000"].includes(t));return i?{min:0,max:Number(i)-1}:null}var Q=s=>{let i=pe(s);return i?`Under ${(i.max+1)/1e3}K km`:""};var ve=s=>[...new Set((Array.isArray(s)?s:[s]).filter(i=>i&&i!=="Any"&&i!=="any"))];var ye=s=>String(s??"").replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i]);function ae(s,i){let t=ye(s);return`<turbo-choice-chip data-action="bd-body-filter" data-value="${t}" aria-pressed="${i}">${t}</turbo-choice-chip>`}var v=s=>String(s??"").replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i]),q=["budget","body","transmission","fuel"],E=s=>!s||s==="Any"||s==="any"||Array.isArray(s)&&!s.length;function se(s){let i=["budget","body","make","model","fuel","km","transmission"].some(t=>!E(s.profile?.[t]));return!s.onboarding&&(s.persona==="returning"||s.personaSource==="saved"||!!s.buyDiscovery||!i)}function ge(s){return s==="home"?q.slice(1):q}function fe(s,{body:i="All",makes:t=[],query:n=""}={}){let h=new Set,A=R(t),u=n.trim().toLowerCase();return s.filter($=>{let I=H($.make)+"|"+G($.model);return h.has(I)||i!=="All"&&$.body!==i||A.length&&!A.includes($.make)||u&&!`${$.make} ${$.model}`.toLowerCase().includes(u)?!1:(h.add(I),!0)})}var J=(s,i="")=>`<span class="bd-art ${i}" style="--bd-art-x:${s%3*50}%;--bd-art-y:${Math.floor(s/3)*100/3}%" aria-hidden="true"></span>`,b=(s,i,t="",n="bd-link",h="")=>`<button type="button" class="${n}" data-action="bd-${i}" data-value="${v(t)}" ${h}>${s}</button>`,be=(s,i,t,n=!1)=>b(`${v(s)}${n?L("check"):""}`,i,t,"bd-chip",`aria-pressed="${n}"`),oe={budget:"What\u2019s your budget?",body:"What\u2019s your kind of car?",transmission:"How do you like to drive?",fuel:"What powers your drive?"},$e={budget:"Choose a comfortable price range.",body:"Pick one or more. You can change this later.",transmission:"Choose a gearbox that suits your everyday.",fuel:"Choose one or more fuel types."};function ka({state:s,cars:i,budgets:t,imageFor:n,budgetLabel:h,render:A,persist:u,go:$,onboardSnapshot:I=()=>({})}){let x=s.buyDiscovery||null,S=()=>{};function c(){if(s.buyDiscovery!==x&&(x=s.buyDiscovery||null),!x){let a=structuredClone(s.profile),d=I().answered||[];x=s.buyDiscovery={profile:a,answered:q.filter(e=>d.includes(e)||!E(a[e])),active:{},completed:q.some(e=>d.includes(e)||!E(a[e])),bodyFilter:"All",makeQuery:"",makeOpen:!1}}return x}function C(){return document.querySelector("[data-buy-discovery]")?.dataset.buyDiscovery||"home"}function K(a){return a==="home"&&c().editBudget?q:ge(a)}function z(a){let d=c(),e=K(a);return e.includes(d.active[a])?d.active[a]:e[0]}function y(a="",d=!1){let e=document.querySelector("#page-scroll,#l1-scroll"),r=e?.scrollTop||0,m=e?.id,l=".bd-body-filters,.bd-model-rail",g=[...document.querySelectorAll(l)].map(o=>o.scrollLeft);u(),A(),requestAnimationFrame(()=>{let o=m&&document.getElementById(m);o&&(o.scrollTop=r),document.querySelectorAll(l).forEach((f,k)=>f.scrollLeft=g[k]||0),d?document.querySelector(".bd-question h3")?.focus({preventScroll:!0}):a&&[...document.querySelectorAll("[data-action]")].find(f=>f.dataset.action===a.split("|")[0]&&f.dataset.value===a.split("|").slice(1).join("|"))?.focus({preventScroll:!0}),u()})}function j(a){let d=c().profile;if(a==="budget")return`<div class="bd-budget-options" role="group" aria-label="Budget">${t.filter(l=>l[0]!=="any").map(([l,g],o)=>b(`<img src="./assets/onboarding/${["budget","mid-range","mid-range","premium"][o]}.png" alt=""><span>${v(g)}</span><span class="bd-choice-check">${L("check")}</span>`,"pick",`budget:${l}`,"bd-budget-choice",`aria-pressed="${d.budget===l}"`)).join("")}</div>`;let e=a==="body"?["Hatchback","SUV","Sedan"]:a==="transmission"?["Manual","Automatic"]:Y,r=a==="body"?[0,1,2]:a==="transmission"?[4,5]:[6,7,8],m=a==="body"?O(d.body):a==="fuel"?P(d.fuel):E(d.transmission)?[]:[d.transmission].flat();return`<div class="bd-options" role="group" aria-label="${a==="body"?"Body types":a==="fuel"?"Fuel types":"Transmission"}">${e.map((l,g)=>b(`${J(r[g])}<span>${v(l)}</span><span class="bd-choice-check">${L("check")}</span>`,"pick",`${a}:${l}`,"bd-choice",`aria-pressed="${m.includes(l)}"`)).join("")}</div>`}function B(){let a=c(),d={...a.profile,...C()==="buy"?s.context.searchProfile||s.profile:{}},e=d.clpFilters||{};for(let[r,m]of[["body","body"],["makes","make"],["fuel","fuel"],["transmission","transmission"]])e[r]?.length&&(d[m]=e[r]);return Array.isArray(d.transmission)&&(d.transmission=d.transmission.join(" or ")),e.budget&&(d.budget=`search:${(e.budget.min||0)/1e5}:${(e.budget.max??5e6)/1e5}`),d}function V(){let a=B();return`<section class="bd-summary" aria-label="Your car preferences"><h3>Your car preferences</h3><p>${v([a.model&&a.model!=="Any"?a.model:null,R(a.make).join(" or "),h(a.budget),Q(a.km),O(a.body).join(" or ")||"All body types",a.transmission!=="Any"?a.transmission:"Any transmission",P(a.fuel).join(" or ")||"Any fuel"].filter(Boolean).join(" \xB7 "))}</p><div class="bd-summary-actions">${b("Edit preferences","edit","","bd-link")}${b("View cars","finish","","primary bd-primary")}</div></section>`}function T(a){let d=c(),e=z(a),r=K(a),m=r.indexOf(e),l=["body","fuel"].includes(e),g=d.answered.includes(e)&&!E(d.profile[e]);return d.completed?V():`<section class="bd-question" aria-labelledby="bd-question-title" data-step="${e}" key="${e}"><div class="bd-question-heading"><span class="bd-eyebrow">Your preferences</span><span class="bd-step-count">${m+1} of ${r.length}</span></div><div class="bd-question-intro"><div><h3 id="bd-question-title" tabindex="-1">${oe[e]}</h3><p class="bd-description">${$e[e]}</p></div>${e==="budget"?J(3,"bd-wallet"):""}</div>${a==="home"&&!E(d.profile.budget)?`<div class="bd-carried-budget"><span>${v(h(d.profile.budget))}</span>${b("Edit budget","budget-edit")}</div>`:""}${j(e)}${m||l?`<div class="bd-question-actions"><div>${m?b("Back","back"):""}</div>${l?b(e==="fuel"?"Share preferences":"Next","next","","primary bd-primary",g?"":"disabled"):""}</div>`:""}<div class="bd-progress" role="progressbar" aria-label="Preference questions" aria-valuemin="1" aria-valuemax="${r.length}" aria-valuenow="${m+1}">${r.map((o,f)=>`<span class="${f<=m?"is-done":""}"></span>`).join("")}</div></section>`}function _(a){let d=Z[H(a.make)+"|"+G(a.model)],e=n(a),r=d||(/^https?:/.test(e)?null:e);return`<span class="bd-model-media">${r?`<img src="${v(r)}" alt="" loading="lazy" decoding="async">`:J(a.body==="SUV"?1:a.body==="Sedan"?2:0,"bd-model-generic")}</span>${d||!r?'<span class="bd-model-illustration">Illustration</span>':""}`}function p(){let a=c(),d=a.profile,e=R(d.make),r=fe(i,{body:a.bodyFilter,makes:e}),m=[...new Set(i.map(o=>o.make))].sort(),l=a.makeQuery||"",g=m.filter(o=>o.toLowerCase().includes(l.toLowerCase()));return`<section class="bd-discovery" aria-labelledby="bd-models-title"><div class="bd-discovery-heading"><div><h2 id="bd-models-title">Explore used cars</h2><p>Use filters to find your car</p></div></div><div class="bd-body-filters" role="group" aria-label="Explore models by body type">${["All","SUV","Hatchback","Sedan"].map(o=>ae(o,a.bodyFilter===o)).join("")}</div>${r.length?`<div class="bd-model-rail" tabindex="0" aria-label="Car models, scroll for more">${r.slice(0,15).map(o=>b(`<span class="bd-model-name">${v(o.model.startsWith(o.make+" ")?o.model.slice(o.make.length+1):o.model)}</span><span class="bd-model-make">${v(o.make)}</span>${_(o)}`,"model",o.id,"bd-model-card",`aria-label="Explore ${v(o.model)}"`)).join("")}</div>`:`<div class="bd-empty"><p>No models match these choices.</p>${b("Clear model filters","clear-models")}</div>`}<div class="bd-make-toggle">${b(`${e.length?v(e.join(", ")):"Explore all makes"} ${L("next")}`,"makes","","bd-link",`aria-expanded="${!!a.makeOpen}" aria-controls="bd-makes-panel"`)}</div>${a.makeOpen?`<section class="bd-makes-panel" id="bd-makes-panel" aria-label="Choose makes"><label class="sr-only" for="bd-make-search">Search makes</label><turbo-search name="bd-make-search" label="Search makes" value="${v(l)}" controls="bd-make-results"></turbo-search><div class="bd-make-results" id="bd-make-results">${g.length?g.map(o=>b(`<make-logo make="${v(o)}"></make-logo><span>${v(o)}</span>${e.includes(o)?L("check"):""}`,"make",o,"bd-make-choice",`aria-pressed="${e.includes(o)}"`)).join(""):"<p>No makes match your search.</p>"}</div>${be("Open to all makes","make","Any",!e.length)}</section>`:""}${a.conflict?`<div class="bd-conflict" role="alert"><p>${v(a.conflict.model)} is a ${v(a.conflict.body)}. Update your body preference to explore it?</p>${b("Update body type","resolve-model",a.conflict.id,"secondary")}${b("Keep my preferences","cancel-model")}</div>`:""}</section>`}function M(a="home"){let d=a==="home";if(d?!se(s):s.onboarding)return"";let e=c(),r;return d?r=T(a):e.completed?r=(s.profile.preferenceListing||s.context.searchProfile?V():"")+p():r=p()+T(a),`<div class="bd-root" data-buy-discovery="${a}">${r}<span class="sr-only" role="status" aria-live="polite">${e.notice?v(e.notice):""}</span></div>`}function w(a=null){let d=c(),e={...structuredClone(d.profile),intent:"buy"};a?(e.make=a.make,e.model=a.model):e.model=e.model||"Any",d.profile=structuredClone(e);let r=s.homeTab;if(d.completed=!0,d.conflict=null,s.homeTab="buy",s.profile=e,s.draft=structuredClone(e),s.onboarding=!1,s.onboardingComplete=!0,s.retail.filtersOpen=!1,s.retail.clp={...s.retail.clp,extra:{},seller:"all"},u(),C()==="buy"){s.context={...s.context,searchProfile:structuredClone(e),scrollTop:0},A(),document.querySelector("#l1-scroll")?.scrollTo({top:0,behavior:"instant"});return}$("listings",{legacyComposition:!0,searchProfile:structuredClone(e),discoveryEntry:!0}),s.history.at(-1)&&(s.history.at(-1).homeTab=r),u()}function ie(a,d=""){if(a==="home-budget"&&se(s)){let o=c();return o.profile.budget=`home-price:${d}`,o.answered.includes("budget")||o.answered.push("budget"),u(),$("listings",{legacyComposition:!0,homePriceEntry:!0,searchProfile:{...structuredClone(o.profile),intent:"buy"}}),!0}if(!a.startsWith("bd-"))return!1;let e=c(),r=C(),m=K(r),l=z(r),g=m.indexOf(l);if(a==="bd-pick"){let[o,...f]=d.split(":"),k=f.join(":");if(!q.includes(o))return!0;if(e.profile[o]=o==="body"?ee(e.profile.body,k):o==="fuel"?k==="Any"?"Any":P(e.profile.fuel).includes(k)?P(e.profile.fuel).filter(F=>F!==k):[...P(e.profile.fuel),k]:k,o==="body"&&(e.profile.model="Any"),e.answered.includes(o)||e.answered.push(o),e.notice=`${oe[o]} ${k==="Any"?"Open to all":k}.`,["body","fuel"].includes(o))y(a+"|"+d);else{let F=m.indexOf(o)+1;F>=m.length?w():(e.active[r]=m[F],y("",!0))}return!0}if(a==="bd-next"||a==="bd-skip")return a==="bd-next"&&(!e.answered.includes(l)||E(e.profile[l]))||(a==="bd-skip"&&(e.profile[l]=l==="budget"?"any":"Any",e.answered.includes(l)||e.answered.push(l)),g===m.length-1?w():(e.active[r]=m[g+1],y("",!0))),!0;if(a==="bd-back")return e.active[r]=m[Math.max(0,g-1)],y("",!0),!0;if(a==="bd-edit")return r==="buy"&&(e.profile=B(),delete e.profile.clpFilters,e.answered=q.filter(o=>!E(e.profile[o]))),e.completed=!1,e.active[r]=m[0],y("",!0),!0;if(a==="bd-finish"){if(r==="buy"&&e.completed){let o=document.querySelector("#l1-scroll"),f=document.querySelector(".clp-toolbar");if(o&&f){let k=o.getBoundingClientRect().height/o.clientHeight;o.scrollTop+=(f.getBoundingClientRect().top-o.getBoundingClientRect().top)/k-(parseFloat(getComputedStyle(f).top)||0)}return!0}return w(),!0}if(a==="bd-budget-edit")return e.completed=!1,e.editBudget=!0,e.active[r]="budget",y("",!0),!0;if(a==="bd-body-filter")return e.bodyFilter=d,y(a+"|"+d),!0;if(a==="bd-makes")return e.makeOpen=!e.makeOpen,y(a+"|"),!0;if(a==="bd-make")return e.profile.make=W(e.profile.make,d),e.profile.model="Any",y(a+"|"+d),!0;if(a==="bd-clear-models")return e.bodyFilter="All",e.profile.make="Any",y(),!0;if(a==="bd-cancel-model")return e.conflict=null,y(),!0;if(a==="bd-model"||a==="bd-resolve-model"){let o=i.find(f=>f.id===d);return o&&(a==="bd-model"&&O(e.profile.body).length&&!O(e.profile.body).includes(o.body)?(e.conflict={id:o.id,model:o.model,body:o.body},y()):(a==="bd-resolve-model"&&(e.profile.body=[o.body]),w(o))),!0}return!0}function de(a){if(a.name!=="bd-make-search")return!1;let d=a.value,e=a.selectionStart;return c().makeQuery=d,y(),requestAnimationFrame(()=>{let r=document.querySelector('[name="bd-make-search"]');r?.focus({preventScroll:!0}),r?.setSelectionRange(e,e)}),!0}function te(a){S(),S=U(a);for(let d of a.querySelectorAll(".bd-model-card img")){let e=()=>{if(d.hidden=!0,!d.parentElement.querySelector(".bd-image-fallback")){let r=document.createElement("span");r.className="bd-image-fallback",r.textContent="Image unavailable",d.parentElement.append(r)}};d.addEventListener("error",e,{once:!0}),d.complete&&!d.naturalWidth&&e()}}return{view:M,handle:ie,input:de,afterRender:te,snapshot:()=>x?structuredClone(x):null,reset:()=>{s.buyDiscovery=x=null}}}export{ka as createBuyDiscovery,se as discoveryEligible,fe as discoveryModels,ge as discoverySteps};
