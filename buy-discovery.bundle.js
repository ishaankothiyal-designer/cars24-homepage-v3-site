var ae=new Map;function xe(a){let o=[];for(let r of a.querySelectorAll(".bd-model-media img")){let m=r.parentElement,u=()=>{if(!r.naturalWidth)return;let v=ae.get(r.src)||{x:0,y:0,w:r.naturalWidth,h:r.naturalHeight};if(!ae.has(r.src))try{let S=document.createElement("canvas"),R=Math.min(1,256/Math.max(r.naturalWidth,r.naturalHeight));S.width=Math.round(r.naturalWidth*R),S.height=Math.round(r.naturalHeight*R);let E=S.getContext("2d",{willReadFrequently:!0});E.drawImage(r,0,0,S.width,S.height);let V=E.getImageData(0,0,S.width,S.height).data,b=()=>({l:S.width,t:S.height,r:-1,b:-1}),G=(w,A,K)=>{w.l=Math.min(w.l,A),w.r=Math.max(w.r,A),w.t=Math.min(w.t,K),w.b=Math.max(w.b,K)},F=b(),X=b(),_=!1;for(let w=0;w<S.height;w++)for(let A=0;A<S.width;A++){let K=(w*S.width+A)*4;if(V[K+3]<=16){_=!0;continue}G(F,A,w),Math.min(V[K],V[K+1],V[K+2])<238&&G(X,A,w)}let z=_||X.r<0?F:X;z.r>=z.l&&(v={x:z.l/R,y:z.t/R,w:(z.r-z.l+1)/R,h:(z.b-z.t+1)/R}),ae.set(r.src,v)}catch{}let p=parseFloat(getComputedStyle(m).getPropertyValue("--spacing-8"))||0,C=m.clientWidth,j=m.clientHeight,P=Math.min((C-p*2)/v.w,(j-p*2)/v.h);P>0&&(Object.assign(r.style,{width:r.naturalWidth*P+"px",height:r.naturalHeight*P+"px",left:(C-v.w*P)/2-v.x*P+"px",top:(j-v.h*P)/2-v.y*P+"px"}),r.dataset.balanced="true")},g=new ResizeObserver(u);g.observe(m),r.addEventListener("load",u),r.complete&&u(),o.push(()=>{g.disconnect(),r.removeEventListener("load",u)})}return()=>o.forEach(r=>r())}var Ge=String.raw`<div data-node-id="2788:69550" data-name=".element" class="home-layer-217">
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
</div>`,Fe={brands:String.raw`<div data-node-id="2916:102662" data-name="asset" class="home-layer-34">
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
</div>`};function se(a){return Fe[a].replaceAll("__PIXEL__",Ge)}var Xe={"buy-under-7":["budget-under-7.png","home-buy-under-7"],"buy-7-15":["budget-7-15.png","home-buy-7-15"],"buy-over-15":["budget-over-15.png","home-buy-over-15"]};function Ce(a){let o=Xe[a];if(!o)return"";let r="./assets/all-home-buy-1520/";return`<span class="home-buy-scene ${o[1]}" data-home-media="${a}"><img class="home-buy-stage" src="${r}vehicle-stage.svg" alt="" loading="eager" decoding="sync"><img class="home-buy-car home-card-source-image" src="${r+o[0]}" alt="" loading="eager" decoding="sync"></span>`}var Ne={"sell-car":[9,19,174.187,174.187],"car-valuation":[2.151,23,190.697,168.047],"scrap-car":[8.303,12,167,167],"car-loan":[15.127,13.372,162.708,162.708],"personal-loan":[20.461,18.831,154.935,154.935],"gold-loan":[15.423,15.423,162.003,162.003],"used-car-check":[31.137,30.133,132.583,132.583],"new-car-check":[0,24.106,192.848,150.663],"car-history":[21.027,19.925,152.321,152.321],challan:[21.808,24.821,149.232,149.232],fastag:[20.827,71.636,157.222,57.961,[0,-47.25,113.54,227.63]],insurance:[17.392,17.392,158.064,158.064],warranty:[18.882,22.4,161.11,148.047,[-9.68,-45.99,119.14,194.48]],roadside:[25.513,23.591,144.408,144.408]};function oe(a,o="",r="",m=""){return`<img src="./assets/home-media-1460/${a}" class="${o}" alt="${r}" loading="lazy" decoding="async" ${m}>`}function Se(a){let o=Ce(a);if(o)return o;let[r,m,u,g,v]=Ne[a],p=j=>(j/192.848*100).toFixed(4)+"%",C=v?oe(a+".png","home-card-source-image","",`style="left:${v[0]}%;top:${v[1]}%;width:${v[2]}%;height:${v[3]}%"`):oe(a+".png","home-card-source-image");return`<span class="home-card-media-scene" data-home-media="${a}"><span class="home-card-media-bound" style="left:${p(r)};top:${p(m)};width:${p(u)};height:${p(g)}">${C}</span></span>`}var de=a=>Array.isArray(a)?a.filter(o=>o!=="Any"):a&&a!=="Any"?[a]:[];var J=a=>[...new Set((Array.isArray(a)?a:[a]).filter(o=>o&&o!=="Any"))];function _e(a,o){if(o==="Any")return"Any";let r=J(a),m=r.includes(o)?r.filter(u=>u!==o):[...r,o];return m.length>1?m:m[0]||"Any"}var Me=["Petrol","Diesel","CNG"],ie=a=>[...new Set((Array.isArray(a)?a:[a]).filter(o=>o&&o!=="Any"))];var ba=Object.freeze([["under-5","Under \u20B95 lakh"],["5-8","\u20B95\u20138 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Over \u20B912 lakh"]]),wa=Object.freeze([{key:"body",title:"Body type",label:"Body types",options:[["Hatchback","Hatchback"],["SUV","SUV"],["Sedan","Sedan"]]},{key:"fuel",title:"Fuel type",label:"Fuel types",options:[["Petrol","Petrol"],["Diesel","Diesel"],["CNG","CNG"],["Electric","Electric"]]},{key:"km",title:"Kilometres driven",label:"Kilometres driven",options:[["10000","Under 10K"],["20000","Under 20K"],["30000","Under 30K"],["50000","Under 50K"]]},{key:"transmission",title:"Transmission",label:"Transmission",options:[["Manual","Manual"],["Automatic","Automatic"]]},{key:"make",title:"Preferred brands",label:"Car brands",options:[["Maruti Suzuki","Maruti"],["Hyundai","Hyundai"],["Honda","Honda"],["Mahindra","Mahindra"],["Renault","Renault"],["Tata","Tata"],["Kia","Kia"],["Toyota","Toyota"],["Audi","Audi"],["Datsun","Datsun"],["Ford","Ford"],["Jeep","Jeep"],["Lexus","Lexus"],["MG","MG"],["Mercedes Benz","Mercedes"],["Nissan","Nissan"],["Skoda","Skoda"],["Vinfast","Vinfast"],["Volkswagen","Volkswagen"]]}]);function Ue(a){let o=De(a).find(r=>["10000","20000","30000","50000"].includes(r));return o?{min:0,max:Number(o)-1}:null}var Ee=a=>{let o=Ue(a);return o?`Under ${(o.max+1)/1e3}K km`:""};var De=a=>[...new Set((Array.isArray(a)?a:[a]).filter(o=>o&&o!=="Any"&&o!=="any"))];var Z=a=>String(a??"").replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]),ze=(a,o="",r="",m="")=>`<img class="${o}" src="${a.startsWith("./")?a:"./assets/flow-home/"+a}" alt="${Z(r)}" loading="${/home-(tier|service|tab)-image/.test(o)?"eager":"lazy"}" decoding="${/home-(tier|service|tab)-image/.test(o)?"sync":"async"}" ${m}>`;function Ie({label:a,art:o,action:r,value:m="",service:u=!1,tier:g=!1,placeholder:v=!1,media:p=""}){return`<button type="button" class="home-discovery-card" data-action="${Z(r)}" data-value="${Z(m)}"><span class="home-card-art${u?" home-service-art":""}${g?" home-tier-art home-tier-"+o:""}${v?" home-media-placeholder":""}" ${v?'data-media-placeholder="card" ':""}aria-hidden="true">${p?Se(p):v?"":g?ze("used-source-"+o+".png","home-tier-image"):u?ze("services-"+o+".png","home-service-image home-service-"+o):se(o)}</span><span class="home-card-label">${Z(a)}</span></button>`}var re={"maruti|swift":"./assets/mock-car-cards-50/MOCK-001.png","maruti|baleno":"./assets/mock-car-cards-50/MOCK-002.png","maruti|dzire":"./assets/mock-car-cards-50/MOCK-003.png","maruti|brezza":"./assets/mock-car-cards-50/MOCK-004.png","maruti|vitara brezza":"./assets/mock-car-cards-50/MOCK-005.png","maruti|alto k 10":"./assets/mock-car-cards-50/MOCK-006.png","maruti|alto 800":"./assets/mock-car-cards-50/MOCK-007.png","maruti|celerio":"./assets/mock-car-cards-50/MOCK-008.png","maruti|ciaz":"./assets/mock-car-cards-50/MOCK-009.png","maruti|ertiga":"./assets/mock-car-cards-50/MOCK-010.png","maruti|grand vitara":"./assets/mock-car-cards-50/MOCK-011.png","maruti|new wagon r":"./assets/mock-car-cards-50/MOCK-012.png","maruti|s cross":"./assets/mock-car-cards-50/MOCK-013.png","maruti|s presso":"./assets/mock-car-cards-50/MOCK-014.png","hyundai|creta":"./assets/mock-car-cards-50/MOCK-015.png","hyundai|venue":"./assets/mock-car-cards-50/MOCK-016.png","hyundai|verna":"./assets/mock-car-cards-50/MOCK-017.png","hyundai|elite i 20":"./assets/mock-car-cards-50/MOCK-018.png","hyundai|grand i 10 nios":"./assets/mock-car-cards-50/MOCK-019.png","hyundai|grand i 10":"./assets/mock-car-cards-50/MOCK-020.png","hyundai|aura":"./assets/mock-car-cards-50/MOCK-021.png","hyundai|exter":"./assets/mock-car-cards-50/MOCK-022.png","hyundai|alcazar":"./assets/mock-car-cards-50/MOCK-023.png","honda|amaze":"./assets/mock-car-cards-50/MOCK-024.png","honda|city":"./assets/mock-car-cards-50/MOCK-025.png","honda|wr v":"./assets/mock-car-cards-50/MOCK-026.png","tata|nexon":"./assets/mock-car-cards-50/MOCK-027.png","tata|punch":"./assets/mock-car-cards-50/MOCK-028.png","tata|altroz":"./assets/mock-car-cards-50/MOCK-029.png","tata|tiago":"./assets/mock-car-cards-50/MOCK-030.png","tata|tigor":"./assets/mock-car-cards-50/MOCK-031.png","tata|harrier":"./assets/mock-car-cards-50/MOCK-032.png","tata|safari":"./assets/mock-car-cards-50/MOCK-033.png","tata|nexon ev":"./assets/mock-car-cards-50/MOCK-034.png","tata|tiago ev":"./assets/mock-car-cards-50/MOCK-035.png","mahindra|thar":"./assets/mock-car-cards-50/MOCK-036.png","mahindra|xuv 300":"./assets/mock-car-cards-50/MOCK-037.png","mahindra|xuv 500":"./assets/mock-car-cards-50/MOCK-038.png","mahindra|xuv 700":"./assets/mock-car-cards-50/MOCK-039.png","mahindra|bolero neo":"./assets/mock-car-cards-50/MOCK-040.png","kia|seltos":"./assets/mock-car-cards-50/MOCK-041.png","kia|sonet":"./assets/mock-car-cards-50/MOCK-042.png","kia|carens":"./assets/mock-car-cards-50/MOCK-043.png","mg|hector":"./assets/mock-car-cards-50/MOCK-044.png","mg|astor":"./assets/mock-car-cards-50/MOCK-045.png","skoda|kushaq":"./assets/mock-car-cards-50/MOCK-046.png","skoda|slavia":"./assets/mock-car-cards-50/MOCK-047.png","nissan|magnite":"./assets/mock-car-cards-50/MOCK-048.png","renault|kiger":"./assets/mock-car-cards-50/MOCK-049.png","renault|kwid":"./assets/mock-car-cards-50/MOCK-050.png"};var Ye=["Maruti Suzuki","Mercedes-Benz","Volkswagen","Mahindra","Hyundai","Renault","Toyota","Datsun","Nissan","Skoda","Honda","Tata","Kia","Ford","Jeep","Lexus","Audi","BMW","MG"],te=a=>String(a||"").toLowerCase().replace(/\bmaruti\s+suzuki\b/g,"maruti").replace(/\b(x)\s+(u)\s+(v)\b/g,"xuv").replace(/\bi\s+ten\b/g,"i10").replace(/([a-z])(\d)/g,"$1 $2").replace(/(\d)([a-z])/g,"$1 $2").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ");var N=a=>te(a);function U(a){let o=te(a),r=Ye.map(te).sort((m,u)=>u.length-m.length).find(m=>o.startsWith(m+" "));return r?o.slice(r.length+1):o}var ne={source:"https://autonaut-icons.vercel.app/",brand:"cars24",retrieved:"2026-11-16",semantic:{buy:"car-front-view",sell:"key-2",loans:"money-hand",checks:"square-checklist-magnifying-glass",challan:"receipt-bill",insurance:"shield-check",ownership:"garage",care:"toolbox",all:"layout-grid-1",home:"home-personal-feed",orders:"receipt-check",garage:"garage",ai:"sparkles-three",search:"magnifying-glass",keyboard:"keyboard-up",account:"contacts",back:"arrow-left",close:"cross-large",next:"chevron-right",down:"chevron-down-small",external:"arrow-up-right",forward:"arrow-right",refresh:"arrow-rotate-counter-clockwise",check:"checkmark-1",save:"heart",saved:"heart",location:"map-pin",filter:"filter-1",sort:"sort-arrow-up-down",history:"clock",loan:"money-hand",emi:"calendar-check",gold:"coins",credit:"chart-2",fastag:"tag",pdi:"checklist","vehicle-history":"page-search",rto:"page-text",odometer:"dashboard-middle",roadside:"toolbox",warranty:"shield-check",health:"heart-beat",life:"shield",valuation:"coin-rupees",exchange:"arrows-repeat-right-left",scrap:"arrows-repeat",bike:"bike",car:"car-front-view",wifi:"wifi-full",battery:"battery-full",voice:"microphone","transmission-automatic":"settings-gear-1","transmission-manual":"steering-wheel","fuel-petrol":"gas","fuel-diesel":"drop","fuel-cng":"fire-1","fuel-electric":"lightning",play:"play",recommend:"thumbs-up"},legacy:{"arrow-left-filled":"back","arrow-left-outline":"back","cross-large-outline":"close","cross-large-filled":"close","close-line":"close","chevron-down-small-outline":"down","chevron-right-outline":"next","chevron-small-right-outline":"next","heart-like-outline":"save","magnifying-glass-outline":"search","ownership-line":"account","map-filled":"location","filter-outline":"filter","sparkle-filled":"ai","clock-time-timer-outline":"history","clock-timer-outline":"history","car-outline":"car","car-check-outline":"checks","car-insurance-outline":"insurance","credit-card-2-card-payment-outline":"loans","receipt-bill-purchase-invoice-outline":"challan","home-personal-feed-for-you-filled":"home","receipt-check-outline":"orders","car-front-view":"car","checkmark-1-filled":"check","checkmark-1-outline":"check","microphone-outline":"voice"},rules:[["gold loan","gold"],["credit score","credit"],["emi","emi"],["health insurance","health"],["life insurance","life"],["fastag","fastag"],["roadside","roadside"],["warranty","warranty"],["history","vehicle-history"],["rto","rto"],["odometer","odometer"],["pdi","pdi"],["inspection","pdi"],["challan","challan"],["valuation","valuation"],["exchange","exchange"],["scrap","scrap"],["bike","bike"],["loan","loans"],["insurance","insurance"],["car checks","checks"],["vehicle records","checks"],["care","care"],["ownership","ownership"],["sell","sell"],["buy","buy"],["used cars","buy"],["new cars","buy"]],custom:[]};var Qe=ne.semantic,Ze=ne.legacy;function ea(a){let o=Ze[a]||a;if(!Object.hasOwn(Qe,o))throw new Error(`Unmapped icon: ${a}`);return o}function B(a,{filled:o=!1,className:r=""}={}){let m=ea(a),u=String(r).replace(/[^a-zA-Z0-9 _-]/g,"");return`<i class="ui-icon ui-icon-${m}${o?" is-filled":""}${u?" "+u:""}" data-icon="${m}" data-icon-source="autonaut-cars24" aria-hidden="true"></i>`}var x=a=>String(a??"").replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]),D=["budget","body","transmission","fuel"],M=["budget","body","fuel","km","transmission"],L=a=>Array.isArray(a)?a.every(L):!a||a==="Any"||a==="any",H=(a,o,r)=>o.includes(r)||!L(a[r]);function aa(a){let o=["budget","body","make","model","fuel","km","transmission"].some(r=>!L(a.profile?.[r]));return!a.onboarding&&(a.persona==="returning"||a.personaSource==="saved"||!!a.buyDiscovery||!o)}function sa(a){return a==="home"?D.slice(1):D}function le(a,{body:o="All",makes:r=[],query:m=""}={}){let u=new Set,g=J(r),v=m.trim().toLowerCase();return a.filter(p=>{let C=N(p.make)+"|"+U(p.model);return u.has(C)||o!=="All"&&p.body!==o||g.length&&!g.includes(p.make)||v&&!`${p.make} ${p.model}`.toLowerCase().includes(v)?!1:(u.add(C),!0)})}var ce=(a,o="")=>`<span class="bd-art ${o}" style="--bd-art-x:${a%3*50}%;--bd-art-y:${Math.floor(a/3)*100/3}%" aria-hidden="true"></span>`,k=(a,o,r="",m="bd-link",u="")=>`<button type="button" class="${m}" data-action="bd-${o}" data-value="${x(r)}" ${u}>${a}</button>`,Ae=(a,o,r,m=!1)=>k(`${x(a)}${m?B("check"):""}`,o,r,"bd-chip",`aria-pressed="${m}"`);function ts(a,o){let r=x(a);return`<turbo-choice-chip data-action="bd-body-filter" data-value="${r}" aria-pressed="${o}">${r}</turbo-choice-chip>`}var Le={budget:"What\u2019s your budget?",body:"What\u2019s your kind of car?",transmission:"How do you like to drive?",fuel:"What powers your drive?"},oa={budget:"Choose a comfortable price range.",body:"Choose a body type. You can change this later.",transmission:"Choose a gearbox that suits your everyday.",fuel:"Choose a fuel type."};function Pe(a){let o=String(a?.model||"").trim(),r=String(a?.make||"").trim(),u=[r,r.split(/\s+/)[0]].filter(Boolean).find(v=>o.toLowerCase().startsWith(v.toLowerCase()+" ")),g=u?o.slice(u.length+1):o;return g===g.toUpperCase()?g.replace(/[A-Z]{4,}/g,v=>v[0]+v.slice(1).toLowerCase()):g}function ns({state:a,cars:o,budgets:r,imageFor:m,budgetLabel:u,render:g,renderCoreMarkup:v,persist:p,go:C,openCar:j,openPreferences:P,renderCar:S,onboardSnapshot:R=()=>({})}){let E=a.buyDiscovery||null,V=()=>{};function b(){if(a.buyDiscovery!==E&&(E=a.buyDiscovery||null),!E){let e=structuredClone(a.profile),d=R().answered||[];E=a.buyDiscovery={profile:e,answered:D.filter(s=>d.includes(s)||!L(e[s])),active:{},completed:D.some(s=>d.includes(s)||!L(e[s])),bodyFilter:"All",makeQuery:"",makeOpen:!1}}return E}function G(){return document.querySelector("[data-buy-discovery]")?.dataset.buyDiscovery||"home"}function F(e){return e==="home"&&b().editBudget?D:sa(e)}function X(e){let d=b(),s=F(e);return s.includes(d.active[e])?d.active[e]:s[0]}function _(e="",d=!1){let s=document.querySelector("#page-scroll,#l1-scroll"),l=s?.scrollTop||0,c=s?.id,t=".bd-body-filters,.bd-model-rail",y=[...document.querySelectorAll(t)].map(i=>i.scrollLeft);p(),g(),requestAnimationFrame(()=>{let i=c&&document.getElementById(c);i&&(i.scrollTop=l),document.querySelectorAll(t).forEach((h,n)=>h.scrollLeft=y[n]||0),d?document.querySelector(".bd-question h3")?.focus({preventScroll:!0}):e&&[...document.querySelectorAll("[data-action]")].find(h=>h.dataset.action===e.split("|")[0]&&h.dataset.value===e.split("|").slice(1).join("|"))?.focus({preventScroll:!0}),p()})}function z(e){let d=b().profile;if(e==="budget")return`<div class="bd-budget-options" role="group" aria-label="Budget">${r.filter(t=>t[0]!=="any").map(([t,y],i)=>k(`<img src="./assets/onboarding/${["budget","mid-range","mid-range","premium"][i]}.png" alt=""><span>${x(y)}</span><span class="bd-choice-check">${B("check")}</span>`,"pick",`budget:${t}`,"bd-budget-choice",`aria-pressed="${d.budget===t}"`)).join("")}</div>`;let s=e==="body"?["Hatchback","SUV","Sedan"]:e==="transmission"?["Manual","Automatic"]:Me,l=e==="body"?[0,1,2]:e==="transmission"?[4,5]:[6,7,8],c=e==="body"?de(d.body):e==="fuel"?ie(d.fuel):L(d.transmission)?[]:[d.transmission].flat();return`<div class="bd-options" role="group" aria-label="${e==="body"?"Body types":e==="fuel"?"Fuel types":"Transmission"}">${s.map((t,y)=>k(`${e==="body"?`<span class="bd-body-art onboard-body-art onboard-body-art-${t.toLowerCase()}"><img src="./assets/onboarding/${t.toLowerCase()}.png" alt=""></span>`:ce(l[y])}<span>${x(t)}</span><span class="bd-choice-check">${B("check")}</span>`,"pick",`${e}:${t}`,"bd-choice",`aria-pressed="${c.includes(t)}"`)).join("")}</div>`}function w(){let e=b(),d={...e.profile,...G()==="buy"?a.context.searchProfile||a.profile:{}},s=d.clpFilters||{};for(let[l,c]of[["body","body"],["makes","make"],["fuel","fuel"],["transmission","transmission"]])s[l]?.length&&(d[c]=s[l]);return Array.isArray(d.transmission)&&(d.transmission=d.transmission.join(" or ")),s.budget&&(d.budget=`search:${(s.budget.min||0)/1e5}:${(s.budget.max??5e6)/1e5}`),d}function A(){let e=w();return`<section class="bd-summary" aria-label="Your car preferences"><h3>Your car preferences</h3><p>${x([e.model&&e.model!=="Any"?e.model:null,J(e.make).join(" or "),u(e.budget),Ee(e.km),de(e.body).join(" or ")||"All body types",e.transmission!=="Any"?e.transmission:"Any transmission",ie(e.fuel).join(" or ")||"Any fuel"].filter(Boolean).join(" \xB7 "))}</p><div class="bd-summary-actions">${k("Edit preferences","edit","","bd-link")}${k("View cars","finish","","primary bd-primary")}</div></section>`}function K(e){let d=b(),s=X(e),l=F(e),c=l.indexOf(s),t=["body","fuel"].includes(s),y=d.answered.includes(s)&&!L(d.profile[s]);return d.completed?A():`<section class="bd-question" aria-labelledby="bd-question-title" data-step="${s}" key="${s}"><div class="bd-question-heading"><span class="bd-eyebrow">Your preferences</span><span class="bd-step-count">${c+1} of ${l.length}</span></div><div class="bd-question-intro"><div><h3 id="bd-question-title" tabindex="-1">${Le[s]}</h3><p class="bd-description">${oa[s]}</p></div>${s==="budget"?ce(3,"bd-wallet"):""}</div>${e==="home"&&!L(d.profile.budget)?`<div class="bd-carried-budget"><span>${x(u(d.profile.budget))}</span>${k("Edit budget","budget-edit")}</div>`:""}${z(s)}${c||t?`<div class="bd-question-actions"><div>${c?k("Back","back"):""}</div>${t?k(s==="fuel"?"Share preferences":"Next","next","","primary bd-primary",y?"":"disabled"):""}</div>`:""}<div class="bd-progress" role="progressbar" aria-label="Preference questions" aria-valuemin="1" aria-valuemax="${l.length}" aria-valuenow="${c+1}">${l.map((i,h)=>`<span class="${h<=c?"is-done":""}"></span>`).join("")}</div></section>`}let me=e=>!!re[N(e.make)+"|"+U(e.model)],Oe=e=>[...e.filter(me),...e.filter(d=>!me(d))],he=()=>Oe(le(o)).slice(0,8);function ve(e){let d=re[N(e.make)+"|"+U(e.model)],s=d||m(e)||null;return`<span class="bd-model-media"${s?` data-media="${d?"art":"photo"}"`:""}>${s?`<img src="${x(s)}" alt="" loading="lazy" decoding="async">`:ce(e.body==="SUV"?1:e.body==="Sedan"?2:0,"bd-model-generic")}</span>`}function Re(){let e=b(),d=e.profile,s=J(d.make),l=le(o,{body:e.bodyFilter,makes:s}),c=[...new Set(o.map(i=>i.make))].sort(),t=e.makeQuery||"",y=c.filter(i=>i.toLowerCase().includes(t.toLowerCase()));return`<section class="bd-discovery" aria-labelledby="bd-models-title"><div class="bd-discovery-heading"><div><h2 id="bd-models-title">Explore used cars</h2><p>Use filters to find your car</p></div>${k("View all","makes","","bd-link",`aria-expanded="${!!e.makeOpen}" aria-controls="bd-makes-panel"`)}</div><div class="bd-body-filters" role="group" aria-label="Explore models by body type">${["All","SUV","Hatchback","Sedan"].map(i=>Ae(i,"body-filter",i,e.bodyFilter===i)).join("")}</div>${l.length?`<div class="bd-model-rail" tabindex="0" aria-label="Car models, scroll for more">${l.slice(0,15).map(i=>k(`<span class="bd-model-name">${x(Pe(i))}</span><span class="bd-model-make">${x(i.make)}</span>${ve(i)}`,"model",i.id,"bd-model-card",`aria-label="Explore ${x(i.model)}"`)).join("")}</div>`:`<div class="bd-empty"><p>No models match these choices.</p>${k("Clear model filters","clear-models")}</div>`}${e.makeOpen?`<section class="bd-makes-panel" id="bd-makes-panel" aria-label="Choose makes"><label class="sr-only" for="bd-make-search">Search makes</label><turbo-search name="bd-make-search" label="Search makes" value="${x(t)}" controls="bd-make-results"></turbo-search><div class="bd-make-results" id="bd-make-results">${y.length?y.map(i=>k(`<make-logo make="${x(i)}"></make-logo><span>${x(i)}</span>${s.includes(i)?B("check"):""}`,"make",i,"bd-make-choice",`aria-pressed="${s.includes(i)}"`)).join(""):"<p>No makes match your search.</p>"}</div>${Ae("Open to all makes","make","Any",!s.length)}</section>`:""}</section>`}function ue(){let e=a.profile||{},d=e.preferenceAnswers||[];return M.every(s=>H(e,d,s))}function pe(){let e=b();e.profile=structuredClone(a.profile),e.answered=M.filter(d=>H(e.profile,a.profile.preferenceAnswers||[],d)),e.wizardPending=M.filter(d=>!e.answered.includes(d)),e.wizardStep=M.indexOf(e.wizardPending[0]||"transmission"),e.wizardReviewing=!1,e.wizardEditing=!0}function ee(e,d=!1){if(e!=="new"&&!a.buyerAuthenticated)return"";let s=(a.retail?.visited||[]).map(t=>o.find(y=>y.id===t)).filter(Boolean),l=e==="new"?he():s.length?s:d?le(o).slice(0,3):[];if(!l.length)return"";let c=e==="new"?"New cars added":"Recently viewed";return d&&e!=="new"?`<section class="bd-discovery bd-collection bd-recent"${s.length?"":' data-demo-recent="true"'}><div class="bd-discovery-heading"><h2>${c}</h2></div><div class="bd-recent-rail" tabindex="0" aria-label="${c}">${l.map(t=>`<div class="bd-recent-card">${S(t)}</div>`).join("")}</div></section>`:`<section class="bd-discovery bd-collection"><div class="bd-discovery-heading"><div><h2>${c}</h2></div></div><div class="bd-model-rail" tabindex="0" aria-label="${c}">${l.map(t=>{let y=o.filter(n=>N(n.make)===N(t.make)&&U(n.model)===U(t.model)).length,i=Pe(t),h=k(`<span class="bd-model-top"><span class="bd-model-name">${x(i)}</span>${e==="new"?`<span class="bd-model-count">(+${y})</span>`:""}</span><span class="bd-model-make">${x(t.make)}</span>${ve(t)}`,e==="new"?"collection":"model",e==="new"?`${e}:${t.id}`:t.id,"bd-model-card",`aria-label="${c}: ${x(t.model)}${e==="new"?`, ${y} cars`:""}"`);return e==="new"?`<div class="bd-new-model" data-model-count="${y}">${h}</div>`:h}).join("")}</div></section>`}function ye(){let e=b(),d=e.wizardStep??0,s=e.profile,l=M.every(f=>H(s,e.answered,f)),c=M,t=c[d],y={...Le,fuel:"What fuel type do you want?",km:"Kilometres driven"}[t],i=d>0,h=t!=="km"?z(t):`<div class="bd-options bd-km-options" role="group" aria-label="Kilometres driven">${[["10000","Under 10K"],["20000","Under 20K"],["30000","Under 30K"],["50000","Under 50K"]].map(([f,I])=>k(`<span>${I}</span><span class="bd-choice-check">${B("check",{filled:!0})}</span>`,"pick",`km:${f}`,"bd-choice",`aria-pressed="${[s.km].flat().includes(f)}"`)).join("")}</div>`,n=!e.wizardReviewing&&l||d===c.length-1?k(e.wizardSaving?"Saving\u2026":"Save preferences","wizard-save","","primary bd-primary",l&&!e.wizardSaving?"":"disabled"):"";return`<section class="bd-question" aria-label="Preference setup" data-step="${t}"><div class="bd-question-content"><div class="bd-step-heading">${i?k(B("back"),"wizard-back","","bd-step-back",'aria-label="Previous step"'):""}<div><span class="bd-step-label">Step ${d+1} of 5</span><h3>${y}</h3></div></div>${h}</div>${n?`<div class="bd-question-actions">${n}</div>`:""}${e.wizardSaving?'<p class="bd-saving" role="status">Updating your cars\u2026</p>':""}</section>`}function Ke(e){e.wizardStep=Math.min((e.wizardStep??0)+1,M.length-1),e.wizardReviewing=H(e.profile,e.answered,M[e.wizardStep])}function ge(e=!0){let d=document.querySelector(".bd-question");if(!d)return;let s=document.createElement("template");s.innerHTML=ye();let l=s.content.firstElementChild;b().wizardSaving&&l.querySelectorAll("button").forEach(c=>{c.disabled=!0}),d.dataset.step=l.dataset.step,v?v(d,l.innerHTML):d.innerHTML=l.innerHTML,e&&p()}function Ve(e="home",d=!1,{firstTime:s=!1,valueProp:l=""}={}){if(e!=="buy"||a.onboarding)return"";let c=b(),t=ue();t&&(c.wizardEditing=!1),!t&&!c.wizardEditing&&pe();let y=!t||c.wizardEditing?`<div class="bd-preference-section"><header class="bd-preference-header"><p class="bd-preference-eyebrow"><span aria-hidden="true">\u2726</span> Meet your next car <span aria-hidden="true">\u2726</span></p><h2>Enter your preferences</h2></header>${ye()}</div>`:"",i=`<section class="bd-budget-discovery home-reference" aria-labelledby="bd-budget-discovery-title"><div class="bd-discovery-heading"><h2 id="bd-budget-discovery-title">Explore by budget</h2></div><div class="home-discovery-grid">${[{label:"Under \u20B97 Lakh",media:"buy-under-7",value:"under-7"},{label:"\u20B97L - \u20B915L",media:"buy-7-15",value:"7-15"},{label:"\u20B915 Lakhs +",media:"buy-over-15",value:"over-15"}].map(n=>Ie({...n,action:"bd-budget-browse"})).join("")}</div></section>`,h=`<section class="bd-body-discovery" aria-labelledby="bd-body-discovery-title"><div class="bd-discovery-heading"><h2 id="bd-body-discovery-title">Explore by body type</h2></div><div class="bd-browse-body-grid">${["Hatchback","SUV","Sedan"].map(n=>k(`<span class="bd-browse-body-image"><span class="onboard-body-art onboard-body-art-${n.toLowerCase()}"><img src="./assets/onboarding/${n.toLowerCase()}.png" alt=""></span><span>${n}</span></span>`,"body-browse",n,"bd-browse-body",`aria-label="Explore ${n} cars"`)).join("")}</div></section>`;return`<div class="bd-root${d?" bd-personalized":""}${s?" bd-first-time":""}" data-buy-discovery="buy">${y}${s?`${l}${i}${h}${ee("new")}`:`${ee("trending",d)}${ee("new")}`}</div>`}function fe(e=null){let d=b(),s={...structuredClone(d.profile),intent:"buy"};e?(s.make=e.make,s.model=e.model):s.model=s.model||"Any",d.profile=structuredClone(s);let l=a.homeTab;if(d.completed=!0,d.conflict=null,a.homeTab="buy",a.profile=s,a.draft=structuredClone(s),a.onboarding=!1,a.onboardingComplete=!0,a.retail.filtersOpen=!1,a.retail.clp={...a.retail.clp,extra:{},seller:"all"},p(),G()==="buy"){a.context={...a.context,searchProfile:structuredClone(s),scrollTop:0},g(),document.querySelector("#l1-scroll")?.scrollTo({top:0,behavior:"instant"});return}C("listings",{legacyComposition:!0,searchProfile:structuredClone(s),discoveryEntry:!0}),a.history.at(-1)&&(a.history.at(-1).homeTab=l),p()}function Te(e,d=""){if(e==="home-budget"&&aa(a)){let i=b();return i.profile.budget=`home-price:${d}`,i.answered.includes("budget")||i.answered.push("budget"),p(),C("listings",{legacyComposition:!0,homePriceEntry:!0,searchProfile:{...structuredClone(i.profile),intent:"buy"}}),!0}if(!e.startsWith("bd-"))return!1;let s=b(),l=G(),c=F(l),t=X(l),y=c.indexOf(t);if(s.wizardSaving)return!0;if(e==="bd-body-browse")return["Hatchback","SUV","Sedan"].includes(d)&&C("listings",{legacyComposition:!0,homeBrowseEntry:!0,searchProfile:{...structuredClone(a.profile),body:[d],clpFilters:{},intent:"buy"}}),!0;if(e==="bd-budget-browse")return["under-7","7-15","over-15"].includes(d)&&C("listings",{legacyComposition:!0,homeBrowseEntry:!0,searchProfile:{...structuredClone(a.profile),budget:`home-price:${d}`,clpFilters:{},intent:"buy"}}),!0;if(e==="bd-used-explore")return C("listings",{legacyComposition:!0,homeBrowseEntry:!0,searchProfile:{...structuredClone(a.profile),intent:"buy"}}),!0;if(e==="bd-edit-preferences")return P(),!0;if(e==="bd-wizard-edit")return pe(),_(),!0;if(e==="bd-wizard-back")return s.wizardStep=Math.max(0,(s.wizardStep||0)-1),s.wizardReviewing=!0,ge(),!0;if(e==="bd-wizard-save"){if(s.wizardSaving||!M.every($=>H(s.profile,s.answered,$)))return!0;s.wizardSaving=!0;let i=document.querySelector("#l1-scroll")?.scrollTop||0;a.profile={...a.profile,...structuredClone(s.profile),intent:"buy",preferenceAnswers:[...s.answered],preferenceListing:!0},a.draft=structuredClone(a.profile),s.wizardEditing=!1,a.retail.clp={...a.retail.clp,extra:{},seller:"all"};let h=a.route==="home"&&a.homeTab==="buy"||a.route==="l1"&&a.context.page==="buy";if(h&&delete a.context.searchProfile,s.wizardSaving=!1,p(),!h)return!0;g();let n=document.querySelector("#l1-scroll"),f=document.querySelector(".clp-personalized-toolbar"),I=document.querySelector(".clp-sticky-filter-anchor");if(n&&f){let $=n.getBoundingClientRect().height/n.clientHeight||1,T=I&&parseFloat(getComputedStyle(I).top)||0,O=Math.max(0,n.scrollTop+(f.getBoundingClientRect().top-n.getBoundingClientRect().top)/$-T-4);if(matchMedia("(prefers-reduced-motion: reduce)").matches)n.scrollTop=O;else{document.querySelectorAll(".clp-results .clp-card").forEach((Y,Q)=>{Q<6&&Y.animate([{opacity:0,transform:"perspective(900px) translateY(36px) rotateX(6deg) scale(.96)"},{opacity:1,transform:"perspective(900px) translateY(0) rotateX(0deg) scale(1)"}],{duration:600,delay:650+Q*240,easing:"cubic-bezier(.2,.7,.2,1)",fill:"backwards"})});let W=Math.min(i,O);n.scrollTop=W,n.dataset.preferenceScrolling="true";let Be=performance.now(),He=600,we=Y=>{["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(Y.key)&&q()},q=()=>{cancelAnimationFrame($e),delete n.dataset.preferenceScrolling,n.removeEventListener("touchstart",q),n.removeEventListener("wheel",q),window.removeEventListener("keydown",we)},$e=requestAnimationFrame(function Y(Q){if(!n.isConnected){q();return}let ke=Math.min((Q-Be)/He,1),je=1-Math.pow(1-ke,3);n.scrollTop=W+(O-W)*je,ke<1?$e=requestAnimationFrame(Y):q()});n.addEventListener("touchstart",q,{once:!0,passive:!0}),n.addEventListener("wheel",q,{once:!0,passive:!0}),window.addEventListener("keydown",we)}}else if(n){let $=document.querySelector(".clp-results"),T=document.querySelector(".clp-toolbar");if($){let O=n.getBoundingClientRect().height/n.clientHeight||1,W=T&&parseFloat(getComputedStyle(T).top)||0;n.scrollTop+=($.getBoundingClientRect().top-n.getBoundingClientRect().top)/O-W-(T?.offsetHeight||0)}}return!0}if(e==="bd-collection"){let[i,h]=d.split(":"),n=o.find(f=>f.id===h);if(n){let f={...structuredClone(a.profile),budget:"any",body:"Any",fuel:"Any",km:"Any",transmission:"Any",make:"Any",model:"Any",city:"Any",clpFilters:{}},I=he().map($=>({make:$.make,model:$.model}));C("listings",{curatedCollection:i,curatedModel:n.model,curatedMake:n.make,curatedOrder:I,searchProfile:f})}return!0}if(e==="bd-pick"){let[i,...h]=d.split(":"),n=h.join(":");if(!["budget","body","fuel","km","transmission"].includes(i))return!0;if(s.profile[i]=["body","fuel","km","transmission"].includes(i)?[n]:n,s.answered.includes(i)||s.answered.push(i),s.wizardReviewing&&(s.wizardStep??0)<M.length-1)Ke(s);else{let f=s.wizardPending||M,I=f.slice(f.indexOf(i)+1).find($=>!H(s.profile,s.answered,$))||f.find($=>!H(s.profile,s.answered,$));I&&(s.wizardStep=M.indexOf(I)),s.wizardReviewing=!1}return ge(),!0}if(e==="bd-next"||e==="bd-skip")return e==="bd-next"&&(!s.answered.includes(t)||L(s.profile[t]))||(e==="bd-skip"&&(s.profile[t]=t==="budget"?"any":"Any",s.answered.includes(t)||s.answered.push(t)),y===c.length-1?fe():(s.active[l]=c[y+1],_("",!0))),!0;if(e==="bd-back")return s.active[l]=c[Math.max(0,y-1)],_("",!0),!0;if(e==="bd-edit")return l==="buy"&&(s.profile=w(),delete s.profile.clpFilters,s.answered=D.filter(i=>!L(s.profile[i]))),s.completed=!1,s.active[l]=c[0],_("",!0),!0;if(e==="bd-finish"){if(l==="buy"&&s.completed){let i=document.querySelector("#l1-scroll"),h=document.querySelector(".clp-toolbar");if(i&&h){let n=i.getBoundingClientRect().height/i.clientHeight;i.scrollTop+=(h.getBoundingClientRect().top-i.getBoundingClientRect().top)/n-(parseFloat(getComputedStyle(h).top)||0)}return!0}return fe(),!0}if(e==="bd-budget-edit")return s.completed=!1,s.editBudget=!0,s.active[l]="budget",_("",!0),!0;if(e==="bd-body-filter"){s.bodyFilter=d,p();let i=document.querySelector('[aria-labelledby="bd-models-title"]');if(!i)return _(e+"|"+d),!0;let h=document.createElement("div");h.innerHTML=Re();let n=h.querySelector(".bd-model-rail,.bd-empty"),f=i.querySelector(".bd-model-rail,.bd-empty");f&&n&&f.replaceWith(n);let I=h.querySelectorAll("[data-action=bd-body-filter]");return i.querySelectorAll("[data-action=bd-body-filter]").forEach(($,T)=>{let O=I[T];$.setAttribute("aria-pressed",O.getAttribute("aria-pressed")),$.className=O.className,$.replaceChildren(...O.childNodes)}),be(i),!0}if(e==="bd-makes")return s.makeOpen=!s.makeOpen,_(e+"|"),!0;if(e==="bd-make")return s.profile.make=_e(s.profile.make,d),s.profile.model="Any",_(e+"|"+d),!0;if(e==="bd-clear-models")return s.bodyFilter="All",s.profile.make="Any",_(),!0;if(e==="bd-model"){let i=o.find(h=>h.id===d);return i&&j(i.id),!0}return!0}function qe(e){if(e.name!=="bd-make-search")return!1;let d=e.value,s=e.selectionStart;return b().makeQuery=d,_(),requestAnimationFrame(()=>{let l=document.querySelector('[name="bd-make-search"]');l?.focus({preventScroll:!0}),l?.setSelectionRange(s,s)}),!0}function be(e){V(),V=xe(e);for(let d of e.querySelectorAll(".bd-model-card img")){let s=()=>{if(d.hidden=!0,!d.parentElement.querySelector(".bd-image-fallback")){let l=document.createElement("span");l.className="bd-image-fallback",l.textContent="Image unavailable",d.parentElement.append(l)}};d.addEventListener("error",s,{once:!0}),d.complete&&!d.naturalWidth&&s()}}return{view:Ve,handle:Te,input:qe,afterRender:be,setupComplete:ue,snapshot:()=>E?structuredClone(E):null,reset:()=>{a.buyDiscovery=E=null}}}export{ts as bodyFilterChip,ns as createBuyDiscovery,aa as discoveryEligible,le as discoveryModels,sa as discoverySteps,Pe as modelName};
