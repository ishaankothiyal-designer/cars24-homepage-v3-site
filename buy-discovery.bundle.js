var oa=new Map;function Ea(a){let o=[];for(let i of a.querySelectorAll(".bd-model-media img")){let s=i.parentElement,g=()=>{if(!i.naturalWidth)return;let v=oa.get(i.src)||{x:0,y:0,w:i.naturalWidth,h:i.naturalHeight};if(!oa.has(i.src))try{let w=document.createElement("canvas"),I=Math.min(1,256/Math.max(i.naturalWidth,i.naturalHeight));w.width=Math.round(i.naturalWidth*I),w.height=Math.round(i.naturalHeight*I);let R=w.getContext("2d",{willReadFrequently:!0});R.drawImage(i,0,0,w.width,w.height);let q=R.getImageData(0,0,w.width,w.height).data,b=()=>({l:w.width,t:w.height,r:-1,b:-1}),K=(h,_,P)=>{h.l=Math.min(h.l,_),h.r=Math.max(h.r,_),h.t=Math.min(h.t,P),h.b=Math.max(h.b,P)},D=b(),H=b(),C=!1;for(let h=0;h<w.height;h++)for(let _=0;_<w.width;_++){let P=(h*w.width+_)*4;if(q[P+3]<=16){C=!0;continue}K(D,_,h),Math.min(q[P],q[P+1],q[P+2])<238&&K(H,_,h)}let M=C||H.r<0?D:H;M.r>=M.l&&(v={x:M.l/I,y:M.t/I,w:(M.r-M.l+1)/I,h:(M.b-M.t+1)/I}),oa.set(i.src,v)}catch{}let T=parseFloat(getComputedStyle(s).getPropertyValue("--spacing-8"))||0,x=s.clientWidth,B=s.clientHeight,F=Math.min((x-T*2)/v.w,(B-T*2)/v.h);F>0&&(Object.assign(i.style,{width:i.naturalWidth*F+"px",height:i.naturalHeight*F+"px",left:(x-v.w*F)/2-v.x*F+"px",top:(B-v.h*F)/2-v.y*F+"px"}),i.dataset.balanced="true")},p=new ResizeObserver(g);p.observe(s),i.addEventListener("load",g),i.complete&&g(),o.push(()=>{p.disconnect(),i.removeEventListener("load",g)})}return()=>o.forEach(i=>i())}var Za=String.raw`<div data-node-id="2788:69550" data-name=".element" class="home-layer-217">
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
</div>`,ae={brands:String.raw`<div data-node-id="2916:102662" data-name="asset" class="home-layer-34">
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
</div>`};function ra(a){return ae[a].replaceAll("__PIXEL__",Za)}var ee={"buy-under-7":["budget-under-7.png","home-buy-under-7"],"buy-7-15":["budget-7-15.png","home-buy-7-15"],"buy-over-15":["budget-over-15.png","home-buy-over-15"]};function Ra(a){let o=ee[a];if(!o)return"";let i="./assets/all-home-buy-1520/";return`<span class="home-buy-scene ${o[1]}" data-home-media="${a}"><img class="home-buy-stage" src="${i}vehicle-stage.svg" alt="" loading="eager" decoding="sync"><img class="home-buy-car home-card-source-image" src="${i+o[0]}" alt="" loading="eager" decoding="sync"></span>`}var le={"sell-car":[9,19,174.187,174.187],"car-valuation":[2.151,23,190.697,168.047],"scrap-car":[8.303,12,167,167],"car-loan":[15.127,13.372,162.708,162.708],"personal-loan":[20.461,18.831,154.935,154.935],"gold-loan":[15.423,15.423,162.003,162.003],"used-car-check":[31.137,30.133,132.583,132.583],"new-car-check":[0,24.106,192.848,150.663],"car-history":[21.027,19.925,152.321,152.321],challan:[21.808,24.821,149.232,149.232],fastag:[20.827,71.636,157.222,57.961,[0,-47.25,113.54,227.63]],insurance:[17.392,17.392,158.064,158.064],warranty:[18.882,22.4,161.11,148.047,[-9.68,-45.99,119.14,194.48]],roadside:[25.513,23.591,144.408,144.408]};function ia(a,o="",i="",s=""){return`<img src="./assets/home-media-1460/${a}" class="${o}" alt="${i}" loading="lazy" decoding="async" ${s}>`}function Ma(a){let o=Ra(a);if(o)return o;let[i,s,g,p,v]=le[a],T=B=>(B/192.848*100).toFixed(4)+"%",x=v?ia(a+".png","home-card-source-image","",`style="left:${v[0]}%;top:${v[1]}%;width:${v[2]}%;height:${v[3]}%"`):ia(a+".png","home-card-source-image");return`<span class="home-card-media-scene" data-home-media="${a}"><span class="home-card-media-bound" style="left:${T(i)};top:${T(s)};width:${T(g)};height:${T(p)}">${x}</span></span>`}var ta=a=>Array.isArray(a)?a.filter(o=>o!=="Any"):a&&a!=="Any"?[a]:[];var J=a=>[...new Set((Array.isArray(a)?a:[a]).filter(o=>o&&o!=="Any"))];function _a(a,o){if(o==="Any")return"Any";let i=J(a),s=i.includes(o)?i.filter(g=>g!==o):[...i,o];return s.length>1?s:s[0]||"Any"}var La=["Petrol","Diesel","CNG"],da=a=>[...new Set((Array.isArray(a)?a:[a]).filter(o=>o&&o!=="Any"))];var Re=Object.freeze([["under-5","Under \u20B95 lakh"],["5-8","\u20B95\u20138 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Over \u20B912 lakh"]]),Fa=Object.freeze([{key:"body",title:"Body type",label:"Body types",options:[["Hatchback","Hatchback"],["SUV","SUV"],["Sedan","Sedan"]]},{key:"fuel",title:"Fuel type",label:"Fuel types",options:[["Petrol","Petrol"],["Diesel","Diesel"],["CNG","CNG"],["Electric","Electric"]]},{key:"km",title:"Kilometres driven",label:"Kilometres driven",options:[["10000","Under 10K"],["20000","Under 20K"],["30000","Under 30K"],["50000","Under 50K"]]},{key:"transmission",title:"Transmission",label:"Transmission",options:[["Manual","Manual"],["Automatic","Automatic"]]},{key:"make",title:"Preferred brands",label:"Car brands",options:[["Maruti Suzuki","Maruti"],["Hyundai","Hyundai"],["Honda","Honda"],["Mahindra","Mahindra"],["Renault","Renault"],["Tata","Tata"],["Kia","Kia"],["Toyota","Toyota"],["Audi","Audi"],["Datsun","Datsun"],["Ford","Ford"],["Jeep","Jeep"],["Lexus","Lexus"],["MG","MG"],["Mercedes Benz","Mercedes"],["Nissan","Nissan"],["Skoda","Skoda"],["Vinfast","Vinfast"],["Volkswagen","Volkswagen"],["BMW","BMW"],["Citroen","Citroen"],["Chevrolet","Chevrolet"],["Volvo","Volvo"],["Land Rover","Land Rover"],["Porsche","Porsche"]]}]);function Aa(a){let o=oe(a).filter(i=>["10000","20000","30000","50000"].includes(i)).map(Number);return o.length?{min:0,max:Math.max(...o)-1}:null}function ca(a){let o=Aa(a);return o?[String(o.max+1)]:[]}var za=a=>{let o=Aa(a);return o?`Under ${(o.max+1)/1e3}K km`:""};var oe=a=>[...new Set((Array.isArray(a)?a:[a]).filter(o=>o&&o!=="Any"&&o!=="any"))];var ea=a=>String(a??"").replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]),Ia=(a,o="",i="",s="")=>`<img class="${o}" src="${a.startsWith("./")?a:"./assets/flow-home/"+a}" alt="${ea(i)}" loading="${/home-(tier|service|tab)-image/.test(o)?"eager":"lazy"}" decoding="${/home-(tier|service|tab)-image/.test(o)?"sync":"async"}" ${s}>`;function Pa({label:a,art:o,action:i,value:s="",service:g=!1,tier:p=!1,placeholder:v=!1,media:T=""}){return`<button type="button" class="home-discovery-card" data-action="${ea(i)}" data-value="${ea(s)}"><span class="home-card-art${g?" home-service-art":""}${p?" home-tier-art home-tier-"+o:""}${v?" home-media-placeholder":""}" ${v?'data-media-placeholder="card" ':""}aria-hidden="true">${T?Ma(T):v?"":p?Ia("used-source-"+o+".png","home-tier-image"):g?Ia("services-"+o+".png","home-service-image home-service-"+o):ra(o)}</span><span class="home-card-label">${ea(a)}</span></button>`}var na="./assets/video-tour/mock/",Oa=["exterior","tyres","engine","features","driver-pov","dashboard","seats","boot"].map(a=>({src:na+a+".mp4",poster:na+a+".jpg",captions:na+a+".vtt",audio:!0})),fl=Oa.map(a=>Object.fromEntries(Object.entries(a).map(([o,i])=>[o,typeof i=="string"?i.replace("/mock/","/mock-alt/"):i])));var sa={source:"https://autonaut-icons.vercel.app/",brand:"cars24",retrieved:"2026-11-16",semantic:{buy:"car-front-view",sell:"key-2",loans:"money-hand",checks:"square-checklist-magnifying-glass",challan:"receipt-bill",insurance:"shield-check",ownership:"garage",care:"toolbox",all:"layout-grid-1",home:"home-personal-feed",orders:"receipt-check",garage:"garage",ai:"sparkles-three",search:"magnifying-glass",keyboard:"keyboard-up",account:"contacts",back:"arrow-left",edit:"edit-big",close:"cross-large",next:"chevron-right",down:"chevron-down-small",external:"arrow-up-right",forward:"arrow-right",refresh:"arrow-rotate-counter-clockwise",check:"checkmark-1",save:"heart",saved:"heart",location:"map-pin",filter:"filter-1",sort:"sort-arrow-up-down",history:"clock",loan:"money-hand",emi:"calendar-check",gold:"coins",credit:"chart-2",fastag:"tag",pdi:"checklist","vehicle-history":"page-search",rto:"page-text",odometer:"dashboard-middle",roadside:"toolbox",warranty:"shield-check",health:"heart-beat",life:"shield",valuation:"coin-rupees",exchange:"arrows-repeat-right-left",scrap:"arrows-repeat",bike:"bike",car:"car-front-view",wifi:"wifi-full",battery:"battery-full",voice:"microphone","transmission-automatic":"settings-gear-1","transmission-manual":"steering-wheel","fuel-petrol":"gas","fuel-diesel":"drop","fuel-cng":"fire-1","fuel-electric":"lightning",play:"play",recommend:"thumbs-up"},legacy:{"arrow-left-filled":"back","arrow-left-outline":"back","cross-large-outline":"close","cross-large-filled":"close","close-line":"close","chevron-down-small-outline":"down","chevron-right-outline":"next","chevron-small-right-outline":"next","heart-like-outline":"save","magnifying-glass-outline":"search","ownership-line":"account","map-filled":"location","filter-outline":"filter","sparkle-filled":"ai","clock-time-timer-outline":"history","clock-timer-outline":"history","car-outline":"car","car-check-outline":"checks","car-insurance-outline":"insurance","credit-card-2-card-payment-outline":"loans","receipt-bill-purchase-invoice-outline":"challan","home-personal-feed-for-you-filled":"home","receipt-check-outline":"orders","car-front-view":"car","checkmark-1-filled":"check","checkmark-1-outline":"check","microphone-outline":"voice"},rules:[["gold loan","gold"],["credit score","credit"],["emi","emi"],["health insurance","health"],["life insurance","life"],["fastag","fastag"],["roadside","roadside"],["warranty","warranty"],["history","vehicle-history"],["rto","rto"],["odometer","odometer"],["pdi","pdi"],["inspection","pdi"],["challan","challan"],["valuation","valuation"],["exchange","exchange"],["scrap","scrap"],["bike","bike"],["loan","loans"],["insurance","insurance"],["car checks","checks"],["vehicle records","checks"],["care","care"],["ownership","ownership"],["sell","sell"],["buy","buy"],["used cars","buy"],["new cars","buy"]],custom:[]};var te=sa.semantic,de=sa.legacy;function ce(a){let o=de[a]||a;if(!Object.hasOwn(te,o))throw new Error(`Unmapped icon: ${a}`);return o}function z(a,{filled:o=!1,className:i=""}={}){let s=ce(a),g=String(i).replace(/[^a-zA-Z0-9 _-]/g,"");return`<i class="ui-icon ui-icon-${s}${o?" is-filled":""}${g?" "+g:""}" data-icon="${s}" data-icon-source="autonaut-cars24" aria-hidden="true"></i>`}var Z=a=>String(a??"").replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]);var ne=a=>Number.isFinite(a)?"\u20B9"+a.toLocaleString("en-IN",{maximumFractionDigits:2})+" lakh":"Price unavailable";var se=a=>a.photos?.[0]||a.imageUrl||(/^https?:|^\.|^\//.test(a.image||"")?a.image:"./assets/"+a.image);function qa(a){return a.length?`<section class="clp-video-tours" aria-label="Video tours"><header><h2 class="text-label-1-semibold">Video tours</h2><span class="text-label-3-regular">Demo</span></header><div class="clp-video-rail" role="region" aria-label="Car videos, scroll horizontally" tabindex="0">${a.slice(0,8).map(o=>`<button type="button" class="clp-video-card" data-action="video-tour-open" data-value="${Z(o.id)}" aria-label="Watch video of ${Z(o.year+" "+o.model)}"><img class="clp-video-photo" src="${Z(se(o))}" alt="" loading="lazy"><span class="clp-video-shade"></span><span class="clp-video-play">${z("play",{filled:!0})}</span><span class="clp-video-copy"><span class="text-label-3-semibold">Watch video</span><strong class="text-label-2-semibold">${Z(o.year+" "+o.model)}</strong><span class="text-label-2-semibold">${Z(ne(o.price))}</span></span></button>`).join("")}</div></section>`:""}var ua={"maruti|swift":"./assets/mock-car-cards-50/MOCK-001.png","maruti|baleno":"./assets/mock-car-cards-50/MOCK-002.png","maruti|dzire":"./assets/mock-car-cards-50/MOCK-003.png","maruti|brezza":"./assets/mock-car-cards-50/MOCK-004.png","maruti|vitara brezza":"./assets/mock-car-cards-50/MOCK-005.png","maruti|alto k 10":"./assets/mock-car-cards-50/MOCK-006.png","maruti|alto 800":"./assets/mock-car-cards-50/MOCK-007.png","maruti|celerio":"./assets/mock-car-cards-50/MOCK-008.png","maruti|ciaz":"./assets/mock-car-cards-50/MOCK-009.png","maruti|ertiga":"./assets/mock-car-cards-50/MOCK-010.png","maruti|grand vitara":"./assets/mock-car-cards-50/MOCK-011.png","maruti|new wagon r":"./assets/mock-car-cards-50/MOCK-012.png","maruti|s cross":"./assets/mock-car-cards-50/MOCK-013.png","maruti|s presso":"./assets/mock-car-cards-50/MOCK-014.png","hyundai|creta":"./assets/mock-car-cards-50/MOCK-015.png","hyundai|venue":"./assets/mock-car-cards-50/MOCK-016.png","hyundai|verna":"./assets/mock-car-cards-50/MOCK-017.png","hyundai|elite i 20":"./assets/mock-car-cards-50/MOCK-018.png","hyundai|grand i 10 nios":"./assets/mock-car-cards-50/MOCK-019.png","hyundai|grand i 10":"./assets/mock-car-cards-50/MOCK-020.png","hyundai|aura":"./assets/mock-car-cards-50/MOCK-021.png","hyundai|exter":"./assets/mock-car-cards-50/MOCK-022.png","hyundai|alcazar":"./assets/mock-car-cards-50/MOCK-023.png","honda|amaze":"./assets/mock-car-cards-50/MOCK-024.png","honda|city":"./assets/mock-car-cards-50/MOCK-025.png","honda|wr v":"./assets/mock-car-cards-50/MOCK-026.png","tata|nexon":"./assets/mock-car-cards-50/MOCK-027.png","tata|punch":"./assets/mock-car-cards-50/MOCK-028.png","tata|altroz":"./assets/mock-car-cards-50/MOCK-029.png","tata|tiago":"./assets/mock-car-cards-50/MOCK-030.png","tata|tigor":"./assets/mock-car-cards-50/MOCK-031.png","tata|harrier":"./assets/mock-car-cards-50/MOCK-032.png","tata|safari":"./assets/mock-car-cards-50/MOCK-033.png","tata|nexon ev":"./assets/mock-car-cards-50/MOCK-034.png","tata|tiago ev":"./assets/mock-car-cards-50/MOCK-035.png","mahindra|thar":"./assets/mock-car-cards-50/MOCK-036.png","mahindra|xuv 300":"./assets/mock-car-cards-50/MOCK-037.png","mahindra|xuv 500":"./assets/mock-car-cards-50/MOCK-038.png","mahindra|xuv 700":"./assets/mock-car-cards-50/MOCK-039.png","mahindra|bolero neo":"./assets/mock-car-cards-50/MOCK-040.png","kia|seltos":"./assets/mock-car-cards-50/MOCK-041.png","kia|sonet":"./assets/mock-car-cards-50/MOCK-042.png","kia|carens":"./assets/mock-car-cards-50/MOCK-043.png","mg|hector":"./assets/mock-car-cards-50/MOCK-044.png","mg|astor":"./assets/mock-car-cards-50/MOCK-045.png","skoda|kushaq":"./assets/mock-car-cards-50/MOCK-046.png","skoda|slavia":"./assets/mock-car-cards-50/MOCK-047.png","nissan|magnite":"./assets/mock-car-cards-50/MOCK-048.png","renault|kiger":"./assets/mock-car-cards-50/MOCK-049.png","renault|kwid":"./assets/mock-car-cards-50/MOCK-050.png"};var me=["Maruti Suzuki","Mercedes-Benz","Volkswagen","Mahindra","Hyundai","Renault","Toyota","Datsun","Nissan","Skoda","Honda","Tata","Kia","Ford","Jeep","Lexus","Audi","BMW","MG"],ma=a=>String(a||"").toLowerCase().replace(/\bmaruti\s+suzuki\b/g,"maruti").replace(/\b(x)\s+(u)\s+(v)\b/g,"xuv").replace(/\bi\s+ten\b/g,"i10").replace(/\bwagon\s*r\b/g,"wagon r").replace(/([a-z])(\d)/g,"$1 $2").replace(/(\d)([a-z])/g,"$1 $2").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ");var N=a=>ma(a);function G(a){let o=ma(a),i=me.map(ma).sort((s,g)=>g.length-s.length).find(s=>o.startsWith(s+" "));return i?o.slice(i.length+1):o}var U=a=>String(a??"").replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]),X=["budget","body","transmission","fuel"],E=["budget","body","fuel","km","transmission"],ve=Fa.find(({key:a})=>a==="km").options,L=a=>Array.isArray(a)?a.every(L):!a||a==="Any"||a==="any",j=(a,o,i)=>o.includes(i)||!L(a[i]);function ke(a){let o=["budget","body","make","model","fuel","km","transmission"].some(i=>!L(a.profile?.[i]));return!a.onboarding&&(a.persona==="returning"||a.personaSource==="saved"||!!a.buyDiscovery||!o)}function ge(a){return a==="home"?X.slice(1):X}function va(a,{body:o="All",makes:i=[],query:s=""}={}){let g=new Set,p=J(i),v=s.trim().toLowerCase();return a.filter(T=>{let x=N(T.make)+"|"+G(T.model);return g.has(x)||o!=="All"&&T.body!==o||p.length&&!p.includes(T.make)||v&&!`${T.make} ${T.model}`.toLowerCase().includes(v)?!1:(g.add(x),!0)})}var ka=(a,o="")=>`<span class="bd-art ${o}" style="--bd-art-x:${a%3*50}%;--bd-art-y:${Math.floor(a/3)*100/3}%" aria-hidden="true"></span>`,y=(a,o,i="",s="bd-link",g="")=>`<button type="button" class="${s}" data-action="bd-${o}" data-value="${U(i)}" ${g}>${a}</button>`,Va=(a,o,i,s=!1)=>y(`${U(a)}${s?z("check"):""}`,o,i,"bd-chip",`aria-pressed="${s}"`);function Pl(a,o){let i=U(a);return`<turbo-choice-chip data-action="bd-body-filter" data-value="${i}" aria-pressed="${o}">${i}</turbo-choice-chip>`}var ja={budget:"What\u2019s your budget?",body:"What\u2019s your kind of car?",transmission:"How do you like to drive?",fuel:"What powers your drive?"},Te={budget:"Choose a comfortable price range.",body:"Choose a body type. You can change this later.",transmission:"Choose a gearbox that suits your everyday.",fuel:"Choose a fuel type."};function Ba(a){let o=String(a?.model||"").trim(),i=String(a?.make||"").trim(),g=[i,i.split(/\s+/)[0]].filter(Boolean).find(v=>o.toLowerCase().startsWith(v.toLowerCase()+" ")),p=g?o.slice(g.length+1):o;return p===p.toUpperCase()?p.replace(/[A-Z]{4,}/g,v=>v[0]+v.slice(1).toLowerCase()):p}function Ol({state:a,cars:o,budgets:i,imageFor:s,budgetLabel:g,render:p,renderCoreMarkup:v,persist:T,go:x,openCar:B,openPreferences:F,renderCar:w,onboardSnapshot:I=()=>({})}){let R=a.buyDiscovery||null,q=()=>{};function b(){if(a.buyDiscovery!==R&&(R=a.buyDiscovery||null),!R){let e=structuredClone(a.profile),r=I().answered||[];R=a.buyDiscovery={profile:e,answered:X.filter(l=>r.includes(l)||!L(e[l])),active:{},completed:X.some(l=>r.includes(l)||!L(e[l])),bodyFilter:"All",makeQuery:"",makeOpen:!1}}return R}function K(){return document.querySelector("[data-buy-discovery]")?.dataset.buyDiscovery||"home"}function D(e){return e==="home"&&b().editBudget?X:ge(e)}function H(e){let r=b(),l=D(e);return l.includes(r.active[e])?r.active[e]:l[0]}function C(e="",r=!1){let l=document.querySelector("#page-scroll,#l1-scroll"),c=l?.scrollTop||0,u=l?.id,d=".bd-body-filters,.bd-model-rail",f=[...document.querySelectorAll(d)].map(t=>t.scrollLeft);T(),p(),requestAnimationFrame(()=>{let t=u&&document.getElementById(u);t&&(t.scrollTop=c),document.querySelectorAll(d).forEach((k,m)=>k.scrollLeft=f[m]||0),r?document.querySelector(".bd-question h3")?.focus({preventScroll:!0}):e&&[...document.querySelectorAll("[data-action]")].find(k=>k.dataset.action===e.split("|")[0]&&k.dataset.value===e.split("|").slice(1).join("|"))?.focus({preventScroll:!0}),T()})}function M(e){let r=b().profile;if(e==="budget")return`<div class="bd-budget-options" role="group" aria-label="Budget">${i.filter(d=>d[0]!=="any").map(([d,f],t)=>y(`<img src="./assets/onboarding/${["budget","mid-range","mid-range","premium"][t]}.png" alt=""><span>${U(f)}</span><span class="bd-choice-check">${z("check")}</span>`,"pick",`budget:${d}`,"bd-budget-choice",`aria-pressed="${r.budget===d}"`)).join("")}</div>`;let l=e==="body"?["Hatchback","SUV","Sedan"]:e==="transmission"?["Manual","Automatic"]:La,c=e==="body"?[0,1,2]:e==="transmission"?[4,5]:[6,7,8],u=e==="body"?ta(r.body):e==="fuel"?da(r.fuel):L(r.transmission)?[]:[r.transmission].flat();return`<div class="bd-options" role="group" aria-label="${e==="body"?"Body types":e==="fuel"?"Fuel types":"Transmission"}">${l.map((d,f)=>y(`${e==="body"?`<span class="bd-body-art onboard-body-art onboard-body-art-${d.toLowerCase()}"><img src="./assets/onboarding/${d.toLowerCase()}.png" alt=""></span>`:ka(c[f])}<span>${U(d)}</span><span class="bd-choice-check">${z("check")}</span>`,"pick",`${e}:${d}`,"bd-choice",`aria-pressed="${u.includes(d)}"`)).join("")}</div>`}function h(){let e=b(),r={...e.profile,...K()==="buy"?a.context.searchProfile||a.profile:{}},l=r.clpFilters||{};for(let[c,u]of[["body","body"],["makes","make"],["fuel","fuel"],["transmission","transmission"]])l[c]?.length&&(r[u]=l[c]);return Array.isArray(r.transmission)&&(r.transmission=r.transmission.join(" or ")),l.budget&&(r.budget=`search:${(l.budget.min||0)/1e5}:${(l.budget.max??5e6)/1e5}`),r}function _(){let e=h();return`<section class="bd-summary" aria-label="Your car preferences"><h3>Your car preferences</h3><p>${U([e.model&&e.model!=="Any"?e.model:null,J(e.make).join(" or "),g(e.budget),za(e.km),ta(e.body).join(" or ")||"All body types",e.transmission!=="Any"?e.transmission:"Any transmission",da(e.fuel).join(" or ")||"Any fuel"].filter(Boolean).join(" \xB7 "))}</p><div class="bd-summary-actions">${y("Edit preferences","edit","","bd-link")}${y("View cars","finish","","primary bd-primary")}</div></section>`}function P(e){let r=b(),l=H(e),c=D(e),u=c.indexOf(l),d=["body","fuel"].includes(l),f=r.answered.includes(l)&&!L(r.profile[l]);return r.completed?_():`<section class="bd-question" aria-labelledby="bd-question-title" data-step="${l}" key="${l}"><div class="bd-question-heading"><span class="bd-eyebrow">Your preferences</span><span class="bd-step-count">${u+1} of ${c.length}</span></div><div class="bd-question-intro"><div><h3 id="bd-question-title" tabindex="-1">${ja[l]}</h3><p class="bd-description">${Te[l]}</p></div>${l==="budget"?ka(3,"bd-wallet"):""}</div>${e==="home"&&!L(r.profile.budget)?`<div class="bd-carried-budget"><span>${U(g(r.profile.budget))}</span>${y("Edit budget","budget-edit")}</div>`:""}${M(l)}${u||d?`<div class="bd-question-actions"><div>${u?y("Back","back"):""}</div>${d?y(l==="fuel"?"Share preferences":"Next","next","","primary bd-primary",f?"":"disabled"):""}</div>`:""}<div class="bd-progress" role="progressbar" aria-label="Preference questions" aria-valuemin="1" aria-valuemax="${c.length}" aria-valuenow="${u+1}">${c.map((t,k)=>`<span class="${k<=u?"is-done":""}"></span>`).join("")}</div></section>`}let ga=e=>!!ua[N(e.make)+"|"+G(e.model)],Ka=e=>[...e.filter(ga),...e.filter(r=>!ga(r))],Ta=()=>Ka(va(o)).slice(0,8);function fa(e){let r=ua[N(e.make)+"|"+G(e.model)],l=r||s(e)||null;return`<span class="bd-model-media"${l?` data-media="${r?"art":"photo"}"`:""}>${l?`<img src="${U(l)}" alt="" loading="lazy" decoding="async">`:ka(e.body==="SUV"?1:e.body==="Sedan"?2:0,"bd-model-generic")}</span>`}function Da(){let e=b(),r=e.profile,l=J(r.make),c=va(o,{body:e.bodyFilter,makes:l}),u=[...new Set(o.map(t=>t.make))].sort(),d=e.makeQuery||"",f=u.filter(t=>t.toLowerCase().includes(d.toLowerCase()));return`<section class="bd-discovery" aria-labelledby="bd-models-title"><div class="bd-discovery-heading"><div><h2 id="bd-models-title">Explore used cars</h2><p>Use filters to find your car</p></div>${y("View all","makes","","bd-link",`aria-expanded="${!!e.makeOpen}" aria-controls="bd-makes-panel"`)}</div><div class="bd-body-filters" role="group" aria-label="Explore models by body type">${["All","SUV","Hatchback","Sedan"].map(t=>Va(t,"body-filter",t,e.bodyFilter===t)).join("")}</div>${c.length?`<div class="bd-model-rail" tabindex="0" aria-label="Car models, scroll for more">${c.slice(0,15).map(t=>y(`<span class="bd-model-name">${U(Ba(t))}</span><span class="bd-model-make">${U(t.make)}</span>${fa(t)}`,"model",t.id,"bd-model-card",`aria-label="Explore ${U(t.model)}"`)).join("")}</div>`:`<div class="bd-empty"><p>No models match these choices.</p>${y("Clear model filters","clear-models")}</div>`}${e.makeOpen?`<section class="bd-makes-panel" id="bd-makes-panel" aria-label="Choose makes"><label class="sr-only" for="bd-make-search">Search makes</label><turbo-search name="bd-make-search" label="Search makes" value="${U(d)}" controls="bd-make-results"></turbo-search><div class="bd-make-results" id="bd-make-results">${f.length?f.map(t=>y(`<make-logo make="${U(t)}"></make-logo><span>${U(t)}</span>${l.includes(t)?z("check"):""}`,"make",t,"bd-make-choice",`aria-pressed="${l.includes(t)}"`)).join(""):"<p>No makes match your search.</p>"}</div>${Va("Open to all makes","make","Any",!l.length)}</section>`:""}</section>`}function pa(){let e=a.profile||{},r=e.preferenceAnswers||[];return E.every(l=>j(e,r,l))}function ba(){let e=b();e.profile=structuredClone(a.profile),e.answered=E.filter(r=>j(e.profile,a.profile.preferenceAnswers||[],r)),e.wizardPending=E.filter(r=>!e.answered.includes(r)),e.wizardStep=E.indexOf(e.wizardPending[0]||"transmission"),e.wizardReviewing=!1,e.wizardEditing=!0}function la(e,r=!1){if(e!=="new"&&!a.buyerAuthenticated)return"";let l=(a.retail?.visited||[]).map(d=>o.find(f=>f.id===d)).filter(Boolean),c=e==="new"?Ta():l.length?l:r?va(o).slice(0,3):[];if(!c.length)return"";let u=e==="new"?"New cars added":"Recently viewed";return r&&e!=="new"?`<section class="bd-discovery bd-collection bd-recent"${l.length?"":' data-demo-recent="true"'}><div class="bd-discovery-heading"><h2>${u}</h2></div><div class="bd-recent-rail" tabindex="0" aria-label="${u}">${c.map(d=>`<div class="bd-recent-card">${w(d)}</div>`).join("")}</div></section>`:`<section class="bd-discovery bd-collection"><div class="bd-discovery-heading"><div><h2>${u}</h2></div></div><div class="bd-model-rail" tabindex="0" aria-label="${u}">${c.map(d=>{let f=o.filter(m=>N(m.make)===N(d.make)&&G(m.model)===G(d.model)).length,t=Ba(d),k=y(`<span class="bd-model-top"><span class="bd-model-name">${U(t)}</span>${e==="new"?`<span class="bd-model-count">(+${f})</span>`:""}</span><span class="bd-model-make">${U(d.make)}</span>${fa(d)}`,e==="new"?"collection":"model",e==="new"?`${e}:${d.id}`:d.id,"bd-model-card",`aria-label="${u}: ${U(d.model)}${e==="new"?`, ${f} cars`:""}"`);return e==="new"?`<div class="bd-new-model" data-model-count="${f}">${k}</div>`:k}).join("")}</div></section>`}function ha(){let e=b(),r=e.wizardStep??0,l=e.profile,c=E.every(S=>j(l,e.answered,S)),u=E,d=u[r],f={...ja,fuel:"What fuel type do you want?",km:"Kilometres driven"}[d],t=r>0,k=ca(l.km),m=d!=="km"?M(d):`<div class="bd-options bd-km-options" role="group" aria-label="Kilometres driven">${ve.map(([S,$])=>y(`<span>${$}</span><span class="bd-choice-check">${z("check",{filled:!0})}</span>`,"pick",`km:${S}`,"bd-choice",`aria-pressed="${k.includes(S)}"`)).join("")}</div>`,n=!e.wizardReviewing&&c||r===u.length-1?y(e.wizardSaving?"Saving\u2026":"Save preferences","wizard-save","","primary bd-primary",c&&!e.wizardSaving?"":"disabled"):"";return`<section class="bd-question" aria-label="Preference setup" data-step="${d}"><div class="bd-question-content"><div class="bd-step-heading">${t?y(z("back"),"wizard-back","","bd-step-back",'aria-label="Previous step"'):""}<div><span class="bd-step-label">Step ${r+1} of 5</span><h3>${f}</h3></div></div>${m}</div>${n?`<div class="bd-question-actions">${n}</div>`:""}${e.wizardSaving?'<p class="bd-saving" role="status">Updating your cars\u2026</p>':""}</section>`}function Ha(e){e.wizardStep=Math.min((e.wizardStep??0)+1,E.length-1),e.wizardReviewing=j(e.profile,e.answered,E[e.wizardStep])}function ya(e=!0){let r=document.querySelector(".bd-question");if(!r)return;let l=document.createElement("template");l.innerHTML=ha();let c=l.content.firstElementChild;b().wizardSaving&&c.querySelectorAll("button").forEach(u=>{u.disabled=!0}),r.dataset.step=c.dataset.step,v?v(r,c.innerHTML):r.innerHTML=c.innerHTML,e&&T()}function Ua(){let e=b(),r=pa();return r&&(e.wizardEditing=!1),!r&&!e.wizardEditing&&ba(),!r||e.wizardEditing?`<div class="bd-preference-section"><header class="bd-preference-header"><p class="bd-preference-eyebrow"><span aria-hidden="true">\u2726</span> Meet your next car <span aria-hidden="true">\u2726</span></p><h2>Enter your preferences</h2></header>${ha()}</div>`:""}function Na(){if(a.onboarding)return"";let e=Ua();return e?`<div class="bd-root bd-personalized bd-first-time bd-cars-first" data-buy-discovery="buy">${e}</div>`:""}function Ga(e="home",r=!1,{firstTime:l=!1,valueProp:c=""}={}){if(e!=="buy"||a.onboarding)return"";let u=Ua(),d=`<section class="bd-budget-discovery home-reference" aria-labelledby="bd-budget-discovery-title"><div class="bd-discovery-heading"><h2 id="bd-budget-discovery-title">Explore by budget</h2></div><div class="home-discovery-grid">${[{label:"Under \u20B97 Lakh",media:"buy-under-7",value:"under-7"},{label:"\u20B97L - \u20B915L",media:"buy-7-15",value:"7-15"},{label:"\u20B915 Lakhs +",media:"buy-over-15",value:"over-15"}].map(m=>Pa({...m,action:"bd-budget-browse"})).join("")}</div></section>`,f=`<section class="bd-body-discovery" aria-labelledby="bd-body-discovery-title"><div class="bd-discovery-heading"><h2 id="bd-body-discovery-title">Explore by body type</h2></div><div class="bd-browse-body-grid">${["Hatchback","SUV","Sedan"].map(m=>y(`<span class="bd-browse-body-image"><span class="onboard-body-art onboard-body-art-${m.toLowerCase()}"><img src="./assets/onboarding/${m.toLowerCase()}.png" alt=""></span><span>${m}</span></span>`,"body-browse",m,"bd-browse-body",`aria-label="Explore ${m} cars"`)).join("")}</div></section>`,t=`<section class="bd-discovery bd-collection bd-recent bd-budget-cars" aria-label="Cars to get you started"><div class="bd-recent-rail" tabindex="0" aria-label="Cars to get you started">${o.slice(0,4).map(m=>`<div class="bd-recent-card">${w(m)}</div>`).join("")}</div></section>`,k=qa(o);return`<div class="bd-root${r?" bd-personalized":""}${l?" bd-first-time":""}" data-buy-discovery="buy">${u}${l?`${d}${t}${f}${k}${c}${la("new")}`:`${la("trending",r)}${la("new")}`}</div>`}function wa(e=null){let r=b(),l={...structuredClone(r.profile),intent:"buy"};e?(l.make=e.make,l.model=e.model):l.model=l.model||"Any",r.profile=structuredClone(l);let c=a.homeTab;if(r.completed=!0,r.conflict=null,a.homeTab="buy",a.profile=l,a.draft=structuredClone(l),a.onboarding=!1,a.onboardingComplete=!0,a.retail.filtersOpen=!1,a.retail.clp={...a.retail.clp,extra:{},seller:"all"},T(),K()==="buy"){a.context={...a.context,searchProfile:structuredClone(l),scrollTop:0},p(),document.querySelector("#l1-scroll")?.scrollTo({top:0,behavior:"instant"});return}x("listings",{legacyComposition:!0,searchProfile:structuredClone(l),discoveryEntry:!0}),a.history.at(-1)&&(a.history.at(-1).homeTab=c),T()}function Xa(e,r=""){if(e==="home-budget"&&ke(a)){let t=b();return t.profile.budget=`home-price:${r}`,t.answered.includes("budget")||t.answered.push("budget"),T(),x("listings",{legacyComposition:!0,homePriceEntry:!0,searchProfile:{...structuredClone(t.profile),intent:"buy"}}),!0}if(!e.startsWith("bd-"))return!1;let l=b(),c=K(),u=D(c),d=H(c),f=u.indexOf(d);if(l.wizardSaving)return!0;if(e==="bd-body-browse")return["Hatchback","SUV","Sedan"].includes(r)&&x("listings",{legacyComposition:!0,homeBrowseEntry:!0,searchProfile:{...structuredClone(a.profile),body:[r],clpFilters:{},intent:"buy"}}),!0;if(e==="bd-budget-browse")return["under-7","7-15","over-15"].includes(r)&&x("listings",{legacyComposition:!0,homeBrowseEntry:!0,searchProfile:{...structuredClone(a.profile),budget:`home-price:${r}`,clpFilters:{},intent:"buy"}}),!0;if(e==="bd-used-explore")return x("listings",{legacyComposition:!0,homeBrowseEntry:!0,searchProfile:{...structuredClone(a.profile),intent:"buy"}}),!0;if(e==="bd-edit-preferences")return F(),!0;if(e==="bd-wizard-edit")return ba(),C(),!0;if(e==="bd-wizard-back")return l.wizardStep=Math.max(0,(l.wizardStep||0)-1),l.wizardReviewing=!0,ya(),!0;if(e==="bd-wizard-save"){if(l.wizardSaving||!E.every(O=>j(l.profile,l.answered,O)))return!0;l.wizardSaving=!0;let t=ca(l.profile.km);t.length&&(l.profile.km=t);let k=document.querySelector("#l1-scroll")?.scrollTop||0;a.profile={...a.profile,...structuredClone(l.profile),intent:"buy",preferenceAnswers:[...l.answered],preferenceListing:!0},a.draft=structuredClone(a.profile),l.wizardEditing=!1,a.retail.clp={...a.retail.clp,extra:{},seller:"all"};let m=a.route==="home"&&a.homeTab==="buy"||a.route==="l1"&&a.context.page==="buy";if(m&&delete a.context.searchProfile,l.wizardSaving=!1,T(),!m)return!0;p();let n=document.querySelector("#l1-scroll"),S=document.querySelector(".clp-personalized-toolbar"),$=document.querySelector(".clp-sticky-filter-anchor");if(n&&S){let O=n.getBoundingClientRect().height/n.clientHeight||1,A=$&&parseFloat(getComputedStyle($).top)||0,W=Math.max(0,n.scrollTop+(S.getBoundingClientRect().top-n.getBoundingClientRect().top)/O-A-4);if(matchMedia("(prefers-reduced-motion: reduce)").matches)n.scrollTop=W;else{document.querySelectorAll(".clp-results .clp-card").forEach((Q,aa)=>{aa<6&&Q.animate([{opacity:0,transform:"perspective(900px) translateY(36px) rotateX(6deg) scale(.96)"},{opacity:1,transform:"perspective(900px) translateY(0) rotateX(0deg) scale(1)"}],{duration:600,delay:650+aa*240,easing:"cubic-bezier(.2,.7,.2,1)",fill:"backwards"})});let Y=Math.min(k,W);n.scrollTop=Y,n.dataset.preferenceScrolling="true";let Ya=performance.now(),Qa=600,xa=Q=>{["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(Q.key)&&V()},V=()=>{cancelAnimationFrame(Sa),delete n.dataset.preferenceScrolling,n.removeEventListener("touchstart",V),n.removeEventListener("wheel",V),window.removeEventListener("keydown",xa)},Sa=requestAnimationFrame(function Q(aa){if(!n.isConnected){V();return}let Ca=Math.min((aa-Ya)/Qa,1),Ja=1-Math.pow(1-Ca,3);n.scrollTop=Y+(W-Y)*Ja,Ca<1?Sa=requestAnimationFrame(Q):V()});n.addEventListener("touchstart",V,{once:!0,passive:!0}),n.addEventListener("wheel",V,{once:!0,passive:!0}),window.addEventListener("keydown",xa)}}else if(n){let O=document.querySelector(".clp-results"),A=document.querySelector(".clp-toolbar");if(O){let W=n.getBoundingClientRect().height/n.clientHeight||1,Y=A&&parseFloat(getComputedStyle(A).top)||0;n.scrollTop+=(O.getBoundingClientRect().top-n.getBoundingClientRect().top)/W-Y-(A?.offsetHeight||0)}}return!0}if(e==="bd-collection"){let[t,k]=r.split(":"),m=o.find(n=>n.id===k);if(m){let n={...structuredClone(a.profile),budget:"any",body:"Any",fuel:"Any",km:"Any",transmission:"Any",make:"Any",model:"Any",city:"Any",clpFilters:{}},S=Ta().map($=>({make:$.make,model:$.model}));x("listings",{curatedCollection:t,curatedModel:m.model,curatedMake:m.make,curatedOrder:S,searchProfile:n})}return!0}if(e==="bd-pick"){let[t,...k]=r.split(":"),m=k.join(":");if(!["budget","body","fuel","km","transmission"].includes(t))return!0;if(l.profile[t]=["body","fuel","km","transmission"].includes(t)?[m]:m,l.answered.includes(t)||l.answered.push(t),l.wizardReviewing&&(l.wizardStep??0)<E.length-1)Ha(l);else{let n=l.wizardPending||E,S=n.slice(n.indexOf(t)+1).find($=>!j(l.profile,l.answered,$))||n.find($=>!j(l.profile,l.answered,$));S&&(l.wizardStep=E.indexOf(S)),l.wizardReviewing=!1}return ya(),!0}if(e==="bd-next"||e==="bd-skip")return e==="bd-next"&&(!l.answered.includes(d)||L(l.profile[d]))||(e==="bd-skip"&&(l.profile[d]=d==="budget"?"any":"Any",l.answered.includes(d)||l.answered.push(d)),f===u.length-1?wa():(l.active[c]=u[f+1],C("",!0))),!0;if(e==="bd-back")return l.active[c]=u[Math.max(0,f-1)],C("",!0),!0;if(e==="bd-edit")return c==="buy"&&(l.profile=h(),delete l.profile.clpFilters,l.answered=X.filter(t=>!L(l.profile[t]))),l.completed=!1,l.active[c]=u[0],C("",!0),!0;if(e==="bd-finish"){if(c==="buy"&&l.completed){let t=document.querySelector("#l1-scroll"),k=document.querySelector(".clp-toolbar");if(t&&k){let m=t.getBoundingClientRect().height/t.clientHeight;t.scrollTop+=(k.getBoundingClientRect().top-t.getBoundingClientRect().top)/m-(parseFloat(getComputedStyle(k).top)||0)}return!0}return wa(),!0}if(e==="bd-budget-edit")return l.completed=!1,l.editBudget=!0,l.active[c]="budget",C("",!0),!0;if(e==="bd-body-filter"){l.bodyFilter=r,T();let t=document.querySelector('[aria-labelledby="bd-models-title"]');if(!t)return C(e+"|"+r),!0;let k=document.createElement("div");k.innerHTML=Da();let m=k.querySelector(".bd-model-rail,.bd-empty"),n=t.querySelector(".bd-model-rail,.bd-empty");n&&m&&n.replaceWith(m);let S=k.querySelectorAll("[data-action=bd-body-filter]");return t.querySelectorAll("[data-action=bd-body-filter]").forEach(($,O)=>{let A=S[O];$.setAttribute("aria-pressed",A.getAttribute("aria-pressed")),$.className=A.className,$.replaceChildren(...A.childNodes)}),$a(t),!0}if(e==="bd-makes")return l.makeOpen=!l.makeOpen,C(e+"|"),!0;if(e==="bd-make")return l.profile.make=_a(l.profile.make,r),l.profile.model="Any",C(e+"|"+r),!0;if(e==="bd-clear-models")return l.bodyFilter="All",l.profile.make="Any",C(),!0;if(e==="bd-model"){let t=o.find(k=>k.id===r);return t&&B(t.id),!0}return!0}function Wa(e){if(e.name!=="bd-make-search")return!1;let r=e.value,l=e.selectionStart;return b().makeQuery=r,C(),requestAnimationFrame(()=>{let c=document.querySelector('[name="bd-make-search"]');c?.focus({preventScroll:!0}),c?.setSelectionRange(l,l)}),!0}function $a(e){q(),q=Ea(e);for(let r of e.querySelectorAll(".bd-model-card img")){let l=()=>{if(r.hidden=!0,!r.parentElement.querySelector(".bd-image-fallback")){let c=document.createElement("span");c.className="bd-image-fallback",c.textContent="Image unavailable",r.parentElement.append(c)}};r.addEventListener("error",l,{once:!0}),r.complete&&!r.naturalWidth&&l()}}return{view:Ga,carsFirstPreferences:Na,handle:Xa,input:Wa,afterRender:$a,setupComplete:pa,snapshot:()=>R?structuredClone(R):null,reset:()=>{a.buyDiscovery=R=null}}}export{Pl as bodyFilterChip,Ol as createBuyDiscovery,ke as discoveryEligible,va as discoveryModels,ge as discoverySteps,Ba as modelName};
