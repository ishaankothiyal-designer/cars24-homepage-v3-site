var qa=new Map;function ee(a){let o=[];for(let t of a.querySelectorAll(".bd-model-media img")){let s=t.parentElement,f=()=>{if(!t.naturalWidth)return;let T=qa.get(t.src)||{x:0,y:0,w:t.naturalWidth,h:t.naturalHeight};if(!qa.has(t.src))try{let A=document.createElement("canvas"),g=Math.min(1,256/Math.max(t.naturalWidth,t.naturalHeight));A.width=Math.round(t.naturalWidth*g),A.height=Math.round(t.naturalHeight*g);let j=A.getContext("2d",{willReadFrequently:!0});j.drawImage(t,0,0,A.width,A.height);let F=j.getImageData(0,0,A.width,A.height).data,S=()=>({l:A.width,t:A.height,r:-1,b:-1}),K=(L,H,x)=>{L.l=Math.min(L.l,H),L.r=Math.max(L.r,H),L.t=Math.min(L.t,x),L.b=Math.max(L.b,x)},X=S(),W=S(),E=!1;for(let L=0;L<A.height;L++)for(let H=0;H<A.width;H++){let x=(L*A.width+H)*4;if(F[x+3]<=16){E=!0;continue}K(X,H,L),Math.min(F[x],F[x+1],F[x+2])<238&&K(W,H,L)}let V=E||W.r<0?X:W;V.r>=V.l&&(T={x:V.l/g,y:V.t/g,w:(V.r-V.l+1)/g,h:(V.b-V.t+1)/g}),qa.set(t.src,T)}catch{}let v=parseFloat(getComputedStyle(s).getPropertyValue("--spacing-8"))||0,$=s.clientWidth,_=s.clientHeight,M=Math.min(($-v*2)/T.w,(_-v*2)/T.h);M>0&&(Object.assign(t.style,{width:t.naturalWidth*M+"px",height:t.naturalHeight*M+"px",left:($-T.w*M)/2-T.x*M+"px",top:(_-T.h*M)/2-T.y*M+"px"}),t.dataset.balanced="true")},b=new ResizeObserver(f);b.observe(s),t.addEventListener("load",f),t.complete&&f(),o.push(()=>{b.disconnect(),t.removeEventListener("load",f)})}return()=>o.forEach(t=>t())}var Ce=String.raw`<div data-node-id="2788:69550" data-name=".element" class="home-layer-217">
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
</div>`,Ee={brands:String.raw`<div data-node-id="2916:102662" data-name="asset" class="home-layer-34">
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
</div>`};function Oa(a){return Ee[a].replaceAll("__PIXEL__",Ce)}var Me={"buy-under-7":["budget-under-7.png","home-buy-under-7"],"buy-7-15":["budget-7-15.png","home-buy-7-15"],"buy-over-15":["budget-over-15.png","home-buy-over-15"]};function le(a){let o=Me[a];if(!o)return"";let t="./assets/all-home-buy-1520/";return`<span class="home-buy-scene ${o[1]}" data-home-media="${a}"><img class="home-buy-stage" src="${t}vehicle-stage.svg" alt="" loading="eager" decoding="sync"><img class="home-buy-car home-card-source-image" src="${t+o[0]}" alt="" loading="eager" decoding="sync"></span>`}var Le={"sell-car":[9,19,174.187,174.187],"car-valuation":[2.151,23,190.697,168.047],"scrap-car":[8.303,12,167,167],"car-loan":[15.127,13.372,162.708,162.708],"personal-loan":[20.461,18.831,154.935,154.935],"gold-loan":[15.423,15.423,162.003,162.003],"used-car-check":[31.137,30.133,132.583,132.583],"new-car-check":[0,24.106,192.848,150.663],"car-history":[21.027,19.925,152.321,152.321],challan:[21.808,24.821,149.232,149.232],fastag:[20.827,71.636,157.222,57.961,[0,-47.25,113.54,227.63]],insurance:[17.392,17.392,158.064,158.064],warranty:[18.882,22.4,161.11,148.047,[-9.68,-45.99,119.14,194.48]],roadside:[25.513,23.591,144.408,144.408]};function Ba(a,o="",t="",s=""){return`<img src="./assets/home-media-1460/${a}" class="${o}" alt="${t}" loading="lazy" decoding="async" ${s}>`}function oe(a){let o=le(a);if(o)return o;let[t,s,f,b,T]=Le[a],v=_=>(_/192.848*100).toFixed(4)+"%",$=T?Ba(a+".png","home-card-source-image","",`style="left:${T[0]}%;top:${T[1]}%;width:${T[2]}%;height:${T[3]}%"`):Ba(a+".png","home-card-source-image");return`<span class="home-card-media-scene" data-home-media="${a}"><span class="home-card-media-bound" style="left:${v(t)};top:${v(s)};width:${v(f)};height:${v(b)}">${$}</span></span>`}var Va=a=>Array.isArray(a)?a.filter(o=>o!=="Any"):a&&a!=="Any"?[a]:[];var Ma=a=>[...new Set((Array.isArray(a)?a:[a]).filter(o=>o&&o!=="Any"))];function re(a,o){if(o==="Any")return"Any";let t=Ma(a),s=t.includes(o)?t.filter(f=>f!==o):[...t,o];return s.length>1?s:s[0]||"Any"}var ie=["Petrol","Diesel","CNG"],Da=a=>[...new Set((Array.isArray(a)?a:[a]).filter(o=>o&&o!=="Any"))];var pl=Object.freeze([["under-5","Under \u20B95 lakh"],["5-8","\u20B95\u20138 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Over \u20B912 lakh"]]),te=Object.freeze([{key:"body",title:"Body type",label:"Body types",options:[["Hatchback","Hatchback"],["SUV","SUV"],["Sedan","Sedan"]]},{key:"fuel",title:"Fuel type",label:"Fuel types",options:[["Petrol","Petrol"],["Diesel","Diesel"],["CNG","CNG"],["Electric","Electric"]]},{key:"km",title:"Kilometres driven",label:"Kilometres driven",options:[["10000","Under 10K"],["20000","Under 20K"],["30000","Under 30K"],["50000","Under 50K"]]},{key:"transmission",title:"Transmission",label:"Transmission",options:[["Manual","Manual"],["Automatic","Automatic"]]},{key:"make",title:"Preferred brands",label:"Car brands",options:[["Maruti Suzuki","Maruti"],["Hyundai","Hyundai"],["Honda","Honda"],["Mahindra","Mahindra"],["Renault","Renault"],["Tata","Tata"],["Kia","Kia"],["Toyota","Toyota"],["Audi","Audi"],["Datsun","Datsun"],["Ford","Ford"],["Jeep","Jeep"],["Lexus","Lexus"],["MG","MG"],["Mercedes Benz","Mercedes"],["Nissan","Nissan"],["Skoda","Skoda"],["Vinfast","Vinfast"],["Volkswagen","Volkswagen"],["BMW","BMW"],["Citroen","Citroen"],["Chevrolet","Chevrolet"],["Volvo","Volvo"],["Land Rover","Land Rover"],["Porsche","Porsche"],["Jaguar","Jaguar"],["Fiat","Fiat"],["Mitsubishi","Mitsubishi"],["BYD","BYD"]]}]);function de(a){let o=La(a).filter(t=>["10000","20000","30000","50000"].includes(t)).map(Number);return o.length?{min:0,max:Math.max(...o)-1}:null}function Ia(a){let o=de(a);return o?[String(o.max+1)]:[]}var ce=a=>{let o=de(a);return o?`Under ${(o.max+1)/1e3}K km`:""};var La=a=>[...new Set((Array.isArray(a)?a:[a]).filter(o=>o&&o!=="Any"&&o!=="any"))];function ne(a,o){let t=La(a);return t.includes(o)?t.filter(s=>s!==o):[...t,o]}var hl=Object.freeze([{value:"current",label:"Current version",description:"The current Cars24 homepage experience."},{value:"intent",label:"Intent-led trays",description:"A homepage arranged around the user\u2019s current intent."},{value:"new",label:"Homepage - New",description:"The separate Homepage - New exploration."}]);var za=a=>String(a??"").replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]),se=(a,o="",t="",s="")=>`<img class="${o}" src="${a.startsWith("./")?a:"./assets/flow-home/"+a}" alt="${za(t)}" loading="${/home-(tier|service|tab)-image/.test(o)?"eager":"lazy"}" decoding="${/home-(tier|service|tab)-image/.test(o)?"sync":"async"}" ${s}>`;function ue({label:a,art:o,action:t,value:s="",service:f=!1,tier:b=!1,placeholder:T=!1,media:v=""}){return`<button type="button" class="home-discovery-card" data-action="${za(t)}" data-value="${za(s)}"><span class="home-card-art${f?" home-service-art":""}${b?" home-tier-art home-tier-"+o:""}${T?" home-media-placeholder":""}" ${T?'data-media-placeholder="card" ':""}aria-hidden="true">${v?oe(v):T?"":b?se("used-source-"+o+".png","home-tier-image"):f?se("services-"+o+".png","home-service-image home-service-"+o):Oa(o)}</span><span class="home-card-label">${za(a)}</span></button>`}var Ha="./assets/video-tour/mock/",me=["exterior","tyres","engine","features","driver-pov","dashboard","seats","boot"].map(a=>({src:Ha+a+".mp4",poster:Ha+a+".jpg",captions:Ha+a+".vtt",audio:!0})),co=me.map(a=>Object.fromEntries(Object.entries(a).map(([o,t])=>[o,typeof t=="string"?t.replace("/mock/","/mock-alt/"):t])));var ja={source:"https://autonaut-icons.vercel.app/",brand:"cars24",retrieved:"2026-11-16",semantic:{buy:"car-front-view",sell:"key-2",loans:"money-hand",checks:"square-checklist-magnifying-glass",challan:"receipt-bill",insurance:"shield-check",ownership:"garage",care:"toolbox",all:"layout-grid-1",home:"home-personal-feed",orders:"receipt-check",garage:"garage",ai:"sparkles-three",search:"magnifying-glass",keyboard:"keyboard-up",account:"contacts",back:"arrow-left",edit:"edit-big",close:"cross-large",next:"chevron-right",down:"chevron-down-small",external:"arrow-up-right",forward:"arrow-right",refresh:"arrow-rotate-counter-clockwise",check:"checkmark-1",save:"heart",saved:"heart",location:"map-pin",filter:"filter-1",sort:"sort-arrow-up-down",history:"clock",loan:"money-hand",emi:"calendar-check",gold:"coins",credit:"chart-2",fastag:"tag",pdi:"checklist","vehicle-history":"page-search",rto:"page-text",odometer:"dashboard-middle",roadside:"toolbox",warranty:"shield-check",health:"heart-beat",life:"shield",valuation:"coin-rupees",exchange:"arrows-repeat-right-left",scrap:"arrows-repeat",bike:"bike",car:"car-front-view",wifi:"wifi-full",battery:"battery-full",voice:"microphone","transmission-automatic":"settings-gear-1","transmission-manual":"steering-wheel","fuel-petrol":"gas","fuel-diesel":"drop","fuel-cng":"fire-1","fuel-electric":"lightning",play:"play",recommend:"thumbs-up"},legacy:{"arrow-left-filled":"back","arrow-left-outline":"back","cross-large-outline":"close","cross-large-filled":"close","close-line":"close","chevron-down-small-outline":"down","chevron-right-outline":"next","chevron-small-right-outline":"next","heart-like-outline":"save","magnifying-glass-outline":"search","ownership-line":"account","map-filled":"location","filter-outline":"filter","sparkle-filled":"ai","clock-time-timer-outline":"history","clock-timer-outline":"history","car-outline":"car","car-check-outline":"checks","car-insurance-outline":"insurance","credit-card-2-card-payment-outline":"loans","receipt-bill-purchase-invoice-outline":"challan","home-personal-feed-for-you-filled":"home","receipt-check-outline":"orders","car-front-view":"car","checkmark-1-filled":"check","checkmark-1-outline":"check","microphone-outline":"voice"},rules:[["gold loan","gold"],["credit score","credit"],["emi","emi"],["health insurance","health"],["life insurance","life"],["fastag","fastag"],["roadside","roadside"],["warranty","warranty"],["history","vehicle-history"],["rto","rto"],["odometer","odometer"],["pdi","pdi"],["inspection","pdi"],["challan","challan"],["valuation","valuation"],["exchange","exchange"],["scrap","scrap"],["bike","bike"],["loan","loans"],["insurance","insurance"],["car checks","checks"],["vehicle records","checks"],["care","care"],["ownership","ownership"],["sell","sell"],["buy","buy"],["used cars","buy"],["new cars","buy"]],custom:[]};var _e=ja.semantic,Ie=ja.legacy;function ze(a){let o=Ie[a]||a;if(!Object.hasOwn(_e,o))throw new Error(`Unmapped icon: ${a}`);return o}function la(a,{filled:o=!1,className:t=""}={}){let s=ze(a),f=String(t).replace(/[^a-zA-Z0-9 _-]/g,"");return`<i class="ui-icon ui-icon-${s}${o?" is-filled":""}${f?" "+f:""}" data-icon="${s}" data-icon-source="autonaut-cars24" aria-hidden="true"></i>`}var Ra=a=>String(a??"").replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]);var Fe=a=>Number.isFinite(a)?"\u20B9"+a.toLocaleString("en-IN",{maximumFractionDigits:2})+" lakh":"Price unavailable";var Pe=a=>a.photos?.[0]||a.imageUrl||(/^https?:|^\.|^\//.test(a.image||"")?a.image:"./assets/"+a.image);function ve(a){return a.length?`<section class="clp-video-tours" aria-label="Video tours"><header><h2 class="text-label-1-semibold">Video tours</h2><span class="text-label-3-regular">Demo</span></header><div class="clp-video-rail" role="region" aria-label="Car videos, scroll horizontally" tabindex="0">${a.slice(0,8).map(o=>`<button type="button" class="clp-video-card" data-action="video-tour-open" data-value="${Ra(o.id)}" aria-label="Watch video of ${Ra(o.year+" "+o.model)}"><img class="clp-video-photo" src="${Ra(Pe(o))}" alt="" loading="lazy"><span class="clp-video-shade"></span><span class="clp-video-play">${la("play",{filled:!0})}</span><span class="clp-video-copy"><span class="text-label-3-semibold">Watch video</span><strong class="text-label-2-semibold">${Ra(o.year+" "+o.model)}</strong><span class="text-label-2-semibold">${Ra(Fe(o.price))}</span></span></button>`).join("")}</div></section>`:""}var Ka={"maruti|swift":"./assets/mock-car-cards-50/MOCK-001.png","maruti|baleno":"./assets/mock-car-cards-50/MOCK-002.png","maruti|dzire":"./assets/mock-car-cards-50/MOCK-003.png","maruti|brezza":"./assets/mock-car-cards-50/MOCK-004.png","maruti|vitara brezza":"./assets/mock-car-cards-50/MOCK-005.png","maruti|alto k 10":"./assets/mock-car-cards-50/MOCK-006.png","maruti|alto 800":"./assets/mock-car-cards-50/MOCK-007.png","maruti|celerio":"./assets/mock-car-cards-50/MOCK-008.png","maruti|ciaz":"./assets/mock-car-cards-50/MOCK-009.png","maruti|ertiga":"./assets/mock-car-cards-50/MOCK-010.png","maruti|grand vitara":"./assets/mock-car-cards-50/MOCK-011.png","maruti|new wagon r":"./assets/mock-car-cards-50/MOCK-012.png","maruti|s cross":"./assets/mock-car-cards-50/MOCK-013.png","maruti|s presso":"./assets/mock-car-cards-50/MOCK-014.png","hyundai|creta":"./assets/mock-car-cards-50/MOCK-015.png","hyundai|venue":"./assets/mock-car-cards-50/MOCK-016.png","hyundai|verna":"./assets/mock-car-cards-50/MOCK-017.png","hyundai|elite i 20":"./assets/mock-car-cards-50/MOCK-018.png","hyundai|grand i 10 nios":"./assets/mock-car-cards-50/MOCK-019.png","hyundai|grand i 10":"./assets/mock-car-cards-50/MOCK-020.png","hyundai|aura":"./assets/mock-car-cards-50/MOCK-021.png","hyundai|exter":"./assets/mock-car-cards-50/MOCK-022.png","hyundai|alcazar":"./assets/mock-car-cards-50/MOCK-023.png","honda|amaze":"./assets/mock-car-cards-50/MOCK-024.png","honda|city":"./assets/mock-car-cards-50/MOCK-025.png","honda|wr v":"./assets/mock-car-cards-50/MOCK-026.png","tata|nexon":"./assets/mock-car-cards-50/MOCK-027.png","tata|punch":"./assets/mock-car-cards-50/MOCK-028.png","tata|altroz":"./assets/mock-car-cards-50/MOCK-029.png","tata|tiago":"./assets/mock-car-cards-50/MOCK-030.png","tata|tigor":"./assets/mock-car-cards-50/MOCK-031.png","tata|harrier":"./assets/mock-car-cards-50/MOCK-032.png","tata|safari":"./assets/mock-car-cards-50/MOCK-033.png","tata|nexon ev":"./assets/mock-car-cards-50/MOCK-034.png","tata|tiago ev":"./assets/mock-car-cards-50/MOCK-035.png","mahindra|thar":"./assets/mock-car-cards-50/MOCK-036.png","mahindra|xuv 300":"./assets/mock-car-cards-50/MOCK-037.png","mahindra|xuv 500":"./assets/mock-car-cards-50/MOCK-038.png","mahindra|xuv 700":"./assets/mock-car-cards-50/MOCK-039.png","mahindra|bolero neo":"./assets/mock-car-cards-50/MOCK-040.png","kia|seltos":"./assets/mock-car-cards-50/MOCK-041.png","kia|sonet":"./assets/mock-car-cards-50/MOCK-042.png","kia|carens":"./assets/mock-car-cards-50/MOCK-043.png","mg|hector":"./assets/mock-car-cards-50/MOCK-044.png","mg|astor":"./assets/mock-car-cards-50/MOCK-045.png","skoda|kushaq":"./assets/mock-car-cards-50/MOCK-046.png","skoda|slavia":"./assets/mock-car-cards-50/MOCK-047.png","nissan|magnite":"./assets/mock-car-cards-50/MOCK-048.png","renault|kiger":"./assets/mock-car-cards-50/MOCK-049.png","renault|kwid":"./assets/mock-car-cards-50/MOCK-050.png"};var Oe=["Maruti Suzuki","Mercedes-Benz","Volkswagen","Mahindra","Hyundai","Renault","Toyota","Datsun","Nissan","Skoda","Honda","Tata","Kia","Ford","Jeep","Lexus","Audi","BMW","MG"],Na=a=>String(a||"").toLowerCase().replace(/\bmaruti\s+suzuki\b/g,"maruti").replace(/\b(x)\s+(u)\s+(v)\b/g,"xuv").replace(/\bi\s+ten\b/g,"i10").replace(/\bwagon\s*r\b/g,"wagon r").replace(/([a-z])(\d)/g,"$1 $2").replace(/(\d)([a-z])/g,"$1 $2").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ");var ga=a=>Na(a);function pa(a){let o=Na(a),t=Oe.map(Na).sort((s,f)=>f.length-s.length).find(s=>o.startsWith(s+" "));return t?o.slice(t.length+1):o}function ca(a,o=0){let t=2*Math.PI/a,s=1-o,f=s>=1?$=>1-(1+t*$)*Math.exp(-t*$):$=>{let _=t*Math.sqrt(1-s**2);return 1-Math.exp(-s*t*$)*(Math.cos(_*$)+s*t/_*Math.sin(_*$))},b=(s>=1?9.23:Math.log(1/.001)/s)/t,T=32;return{easing:`linear(${Array.from({length:T+1},($,_)=>_===T?1:Number(f(b*_/T).toFixed(4))).join(",")})`,ms:Math.round(b*1e3)}}var Be={unfold:ca(.38),appear:ca(.6),"appear-quickly":ca(.34),"press-in":ca(.18),"spring-out":ca(.42,.5),touch:ca(.28,.2),pop:ca(.46,.26)},ke=Object.freeze(Object.fromEntries(Object.entries(Be).flatMap(([a,{easing:o,ms:t}])=>[[`--ob-ease-${a}`,o],[`--ob-time-${a}`,`${t}ms`]]))),ge=Object.freeze({shortestPress:100,betweenRows:100,page:500,cover:500,waitAfterOne:120,afterScroll:60,scroll:380,seeCars:200});var fa=(a,o,t)=>Math.min(t,Math.max(o,a));function Ve(a,o){let t=a.querySelector(".bd-stack-brand-track"),s=[...t.children],f=s[0].offsetWidth+parseFloat(getComputedStyle(t).columnGap),b=3,T=s.length-b,v=null,$=!1;function _(){s.forEach((g,j)=>{g.style.order=String((j-T+s.length)%s.length)})}function M(g){let j=a.scrollLeft;T=(T+g+s.length)%s.length,_(),a.scrollLeft=j-g*f}_(),a.scrollLeft=b*f,o(a,"scroll",()=>{a.scrollLeft<=f?M(-b):a.scrollLeft>=a.scrollWidth-a.clientWidth-f&&M(b)},{passive:!0}),o(a,"pointerdown",g=>{!g.isPrimary||g.button!==0||($=!1,g.pointerType==="mouse"&&(v={id:g.pointerId,x:g.clientX,y:g.clientY}))}),o(a,"pointermove",g=>{if(v?.id!==g.pointerId)return;let j=g.clientX-v.x;if(!v.scale){if(Math.max(Math.abs(j),Math.abs(g.clientY-v.y))<6)return;if(Math.abs(j)<Math.abs(g.clientY-v.y)){v=null;return}v.scale=a.getBoundingClientRect().width/a.clientWidth||1,a.setPointerCapture(g.pointerId),a.dataset.dragging="",$=!0}g.preventDefault(),a.scrollLeft-=j/v.scale,v.x=g.clientX});let A=g=>{v?.id===g.pointerId&&(v=null,delete a.dataset.dragging)};o(window,"pointerup",A),o(window,"pointercancel",A),o(a,"lostpointercapture",A),o(a,"click",g=>{!$||g.detail===0||(g.preventDefault(),g.stopImmediatePropagation(),$=!1)},{capture:!0}),o(a,"keydown",g=>{g.altKey||g.ctrlKey||g.metaKey||g.shiftKey||g.key!=="ArrowLeft"&&g.key!=="ArrowRight"||(g.preventDefault(),a.scrollBy({left:g.key==="ArrowLeft"?-f:f,behavior:"instant"}))})}function pe(a,{onStep:o,onPick:t,holdBottomNav:s}){let f=a.classList.contains("bd-inline-quiz"),b=a.querySelector(".bd-stack-viewport"),T=a.querySelector(".bd-stack-brand-rail"),v=a.closest(".l1-scroll"),$=a.closest("#app")?.querySelector(".bottom-nav"),_=$?.querySelector(".bottom-nav-pill"),M=[...b.querySelectorAll(".bd-stack-card")],A=M.length-1,g=matchMedia("(prefers-reduced-motion: reduce)"),j=new AbortController,F=(i,u,k,h={})=>i.addEventListener(u,k,{...h,signal:j.signal}),S=fa(Number(a.dataset.stackIndex)||0,0,A),K=S,X=1,W=0,E=0,V=0,L=null,H=!1,x=null,na=0,Z=null;for(let[i,u]of Object.entries(ke))a.style.setProperty(i,u);function ia(){clearTimeout(na),x&&delete x.button.dataset.pressed,x=null}function Fa(i,u){ia(),x={button:i,pointerId:u,start:performance.now()},i.dataset.pressed=""}function sa(){x&&(clearTimeout(na),na=setTimeout(ia,Math.max(0,ge.shortestPress-(performance.now()-x.start))))}function ua(){M.forEach((i,u)=>{let k=u-K,h=k>=0,I=k>=-1.08&&k<3,P=h?k*8:k*X,R=fa(k,0,1),N=4*R*(1-R),Q=h?k*7+N*3:0,e=h?fa(3-k,0,1):1;i.style.transform=`translate3d(${P}px,${Q}px,0) scale(${1-N*.024})`,i.style.opacity=String(e);let r=String(h?M.length-u:M.length+1);i.style.zIndex!==r&&(i.style.zIndex=r);let l=I?"visible":"hidden";i.style.visibility!==l&&(i.style.visibility=l)})}function Ta(){f||(X=M[0].offsetWidth+8,ua())}function ha(i=!1){M.forEach((k,h)=>{k.inert=h!==S}),a.dataset.stackIndex=String(S),a.querySelector("[data-stack-progress]").textContent=`${S+1} of ${M.length}`;let u=a.querySelector(".bd-stack-previous");u&&(u.hidden=S===0),i&&M[S].querySelector("h3").focus({preventScroll:!0})}function ya(){cancelAnimationFrame(E),E=0}function Ua(i,{velocity:u=W,instant:k=!1,fromDrag:h=!1}={}){if(ya(),k||g.matches||Math.abs(K-i)<.001){K=i,W=0,ua();return}let I=performance.now(),P=K-i,R=h?28:24,N=fa(u,-8,8)+R*P;function Q(e){let r=(e-I)/1e3,l=Math.exp(-R*r),d=P+N*r;K=i+d*l,W=(N-R*d)*l,r>=.42||Math.abs(K-i)*X<.25&&Math.abs(W)*X<12?(K=i,W=0,E=0):E=requestAnimationFrame(Q),ua()}E=requestAnimationFrame(Q)}function ta({holdTiles:i=!1}={}){if(!Z)return[];let{enter:u,exit:k,leaving:h,tiles:I,departingTiles:P}=Z;return u.cancel(),k.cancel(),delete h.dataset.leaving,P.forEach(R=>R.cancel()),Z=null,I.filter(R=>i&&R.playState==="running"?(R.pause(),!0):(R.cancel(),!1))}function wa(i,u){if(u||g.matches){ta();return}let k=Math.sign(S-i),h=M[i],I=M[S],P=h.querySelector(".bd-quiz-question"),R=I.querySelector(".bd-quiz-question"),N=c=>{let{transform:p,opacity:y}=getComputedStyle(c);return{transform:p,opacity:y}},Q=N(P),e=Z?.leaving===I&&Z.exit.playState==="running"?N(R):{transform:`translateX(${k*20}px)`,opacity:0},r=ta({holdTiles:!0}),l=[...R.querySelectorAll(".bd-stack-choice")];if(R.contains(T)){let c=T.getBoundingClientRect();l=l.map(p=>({tile:p,rect:p.getBoundingClientRect()})).filter(({rect:p})=>p.right>c.left+2&&p.left<c.right-2).sort((p,y)=>p.rect.left-y.rect.left).map(({tile:p})=>p)}k<0&&l.reverse(),h.dataset.leaving="";let d="cubic-bezier(.25,.46,.45,.94)",m=P.animate([Q,{transform:`translateX(${-k*16}px)`,opacity:0}],{duration:180,easing:d,fill:"backwards"}),n=R.animate([e,{transform:"translateX(0)",opacity:1}],{duration:320,easing:d,fill:"backwards"}),w=l.map((c,p)=>c.animate([{opacity:.15,translate:`${k*12}px 0`},{opacity:1,translate:"0 0"}],{duration:200,delay:p*30,easing:d,fill:"backwards"}));m.onfinish=()=>{Z?.exit===m&&(delete h.dataset.leaving,r.forEach(c=>c.cancel()))},Z={enter:n,exit:m,leaving:h,tiles:w,departingTiles:r}}function ma(i,u={}){let k=fa(i,0,A),h=S;if(h!==k){let I=M[h].contains(document.activeElement);S=k,o(S),ha(u.focus||I)}f?h!==k&&wa(h,u.instant):Ua(S,u)}function Pa(i){if(L||!i.isPrimary||i.button!==0)return;H=!1;let u=i.target.closest(".bd-stack-choice,.bd-stack-action");u&&!u.disabled&&!g.matches&&Fa(u,i.pointerId),!(f||T.contains(i.target))&&(L={id:i.pointerId,x:i.clientX,y:i.clientY,time:i.timeStamp,tracking:!1})}function Aa(i){x&&T.hasAttribute("data-dragging")&&ia();let u=L;if(!u||u.id!==i.pointerId)return;let k=i.clientX-u.x,h=i.clientY-u.y;if(u.tracking)u.samples=u.samples.filter(([,N])=>i.timeStamp-N<95),u.samples.push([i.clientX,i.timeStamp]);else{if(Math.max(Math.abs(k),Math.abs(h))<7)return;if(ia(),Math.abs(k)<Math.abs(h)*1.15){L=null;return}ya(),W=0,u.tracking=!0,u.start=K,u.anchor=S,u.scale=b.getBoundingClientRect().width/b.clientWidth||1,u.samples=[[u.x,u.time],[i.clientX,i.timeStamp]],b.setPointerCapture(i.pointerId),b.dataset.dragging=""}i.preventDefault();let I=u.start-k/(X*u.scale),P=fa(I,Math.max(0,u.anchor-1),u.anchor),R=I-P;K=P+R*.24/(1+Math.abs(R)*1.5),ua()}function $a(i,u=!1){let k=L;if(!k||k.id!==i.pointerId||(L=null,!k.tracking))return;delete b.dataset.dragging,b.hasPointerCapture(i.pointerId)&&b.releasePointerCapture(i.pointerId),H=!0;let h=(k.x-i.clientX)/k.scale,I=k.samples.find(([,e])=>i.timeStamp-e<105),P=I?(I[0]-i.clientX)/(Math.max(12,i.timeStamp-I[1])*k.scale):0,R=h<=-X*.29,N=h<=-16&&P<-.48,Q=!u&&(R||N)?k.anchor-1:k.anchor;ma(Q,{velocity:u?0:P*1e3/X,fromDrag:!0})}F(b,"pointerdown",Pa),F(b,"pointermove",Aa),F(window,"pointerup",i=>{x?.pointerId===i.pointerId&&sa(),$a(i)}),F(window,"pointercancel",i=>{x?.pointerId===i.pointerId&&ia(),$a(i,!0)}),F(b,"pointerout",i=>{i.pointerType==="mouse"&&x?.button.contains(i.target)&&!x.button.contains(i.relatedTarget)&&sa()}),F(b,"lostpointercapture",i=>{i.target===b&&$a(i,!0)}),F(b,"dragstart",i=>i.preventDefault()),F(b,"click",i=>{!H||i.detail===0||(i.preventDefault(),i.stopImmediatePropagation(),H=!1)},{capture:!0}),F(a,"click",i=>{let u=i.target.closest("[data-stack-nav]"),k=i.target.closest("[data-stack-choice]"),h=k||i.target.closest(".bd-stack-action");h&&!h.disabled&&!g.matches&&x?.button!==h&&(Fa(h),sa()),u&&!u.disabled&&ma(S+Number(u.dataset.stackNav),{instant:i.detail===0,focus:i.detail===0}),k&&M[S].contains(k)&&t(k.dataset.stackChoice)}),F(a,"keydown",i=>{i.altKey||i.ctrlKey||i.metaKey||i.shiftKey||i.key!=="ArrowLeft"||T.contains(i.target)||(i.preventDefault(),ma(S-1,{instant:!0,focus:!0}))});function va(){!v||!_||V||(V=requestAnimationFrame(()=>{if(V=0,$.inert)return;let i=M[S].querySelector(".bd-stack-action:not(.bd-quiz-back)").getBoundingClientRect(),u=v.getBoundingClientRect(),k=i.bottom-_.getBoundingClientRect().top;if(k<=0||i.top>=u.bottom)return;let h=u.height/v.offsetHeight||1;s(),v.scrollBy({top:Math.ceil(k/h)+8,behavior:"instant"})}))}let ka=new ResizeObserver(()=>{Ta(),va()});return ka.observe(b),v&&ka.observe(v),$&&ka.observe($),Ve(T,F),ha(),Ta(),va(),()=>{ya(),ta(),ia(),cancelAnimationFrame(V),j.abort(),ka.disconnect()}}var G=(a,o,t,s,f=0)=>({src:`./assets/onboarding-ios/buy/${a}.webp`,width:o,height:t,top:s,cutOff:f}),D=(a,o,t,s,f={})=>({value:a,title:o,share:t,artwork:s,...f}),C=(a,o,{label:t=a,file:s=a.toLowerCase(),type:f="webp"}={})=>({value:a,title:t,share:o,logo:`./assets/onboarding-ios/brands/${s}.${f}`});var De="any",fe=Object.freeze([{key:"budget",title:"Select budget",options:[D("under-5","Under \u20B95 lakh",.91,G("under-5",118.18,84.674,74.66,6),{emi:"\u20B98,000"}),D("5-8","\u20B95\u20138 lakh",.96,G("from-5-to-8",109.83,86,71),{emi:"\u20B912,000"}),D("8-12","\u20B98\u201312 lakh",.93,G("from-8-to-12",116,93,65),{emi:"\u20B98,000"}),D("over-12","Above \u20B912 lakh",.88,G("above-12",116,86,74,6),{emi:"\u20B912,000"}),D(De,`I need help
financing my car`,1,G("pre-approved-financing",136,136,-18,21))]},{key:"body",title:"Select body type",several:!0,columns:3,height:100,options:[D("Hatchback","Hatchback",.8,G("body-type-hatchback",88,37,21)),D("SUV","SUV",.82,G("body-type-suv",84,43,18)),D("Sedan","Sedan",.77,G("body-type-sedan",83,38,23))]},{key:"make",title:"Select brand",several:!0,columns:4,options:[C("Maruti Suzuki",.74,{label:"Maruti",file:"maruti"}),C("Hyundai",.73),C("Honda",.69),C("Mahindra",.7),C("Renault",.65),C("Tata",.72),C("Kia",.68,{type:"svg"}),C("Ford",.63),C("Toyota",.71,{type:"svg"}),C("Volkswagen",.67,{type:"svg"}),C("Skoda",.64,{type:"svg"}),C("MG",.66,{type:"svg"}),C("Nissan",.62),C("Jeep",.61),C("BMW",.6),C("Mercedes Benz",.59,{label:"Mercedes",file:"mercedes-benz"}),C("Audi",.585),C("Datsun",.58),C("Citroen",.575),C("Chevrolet",.57),C("Volvo",.565),C("Land Rover",.56,{file:"land-rover"}),C("Lexus",.555),C("Porsche",.55),C("Jaguar",.545),C("Fiat",.54),C("Mitsubishi",.535),C("Vinfast",.53),C("BYD",.525)]},{key:"km",title:"Select kilometres driven",columns:3,height:100,options:[D("10000","Under 10k km",.55),D("30000","Under 30k km",.7),D("50000","Under 50k km",.85)]},{key:"fuel",title:"Select fuel type",several:!0,columns:2,height:120,padding:16,options:[D("Petrol","Petrol",.81,G("petrol",122.75,96.75,23.25)),D("Diesel","Diesel",.78,G("diesel",122.75,91.75,28.25)),D("CNG","CNG",.75,G("cng",138,107,13)),D("Electric","Electric",.73,G("electric",132,102,18))]},{key:"transmission",title:"Select transmission",several:!0,columns:2,height:120,padding:16,options:[D("Manual","Manual",.82,G("manual",97,99,21)),D("Automatic","Automatic",.78,G("automatic",91,98,22))]}]);var $o=fe.map(({key:a})=>a),be=a=>fe.find(o=>o.key===a);var z=a=>String(a??"").replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]),ba=["budget","body","transmission","fuel"],Y=["budget","body","fuel","km","transmission"],oa=["budget","body","fuel","transmission","make"],He={budget:"What is your budget?",body:"What\u2019s your car type?",fuel:"What\u2019s the fuel type you want",transmission:"How do you like the drive?",make:"Select the car brand"},Ya=Object.fromEntries(te.map(({key:a,options:o})=>[a,o])),we=new Map(be("make").options.map(({value:a,logo:o})=>[a,o]));we.set("Vinfast","./assets/clp/brand-logos/vinfast.png");var je=new Set(["Maruti Suzuki","Hyundai","Honda","Mahindra"]),Qa={budget:[["under-5","Under \u20B95 lakhs"],["5-8","\u20B95-\u20B98 lakh"],["8-12","\u20B98\u201312 lakh"],["over-12","Above \u20B912 lakh"]],body:[["Sedan","Sedan"],["SUV","SUV"],["Hatchback","Hatchback"]],fuel:Ya.fuel,transmission:[["Manual","Manual"],["Automatic","Automatic"]],make:Ya.make},Ga="./assets/buy-preference-stack/",Ke={budget:"Select budget",body:"Select body type",fuel:"Select fuel type",transmission:"Select transmission",make:"Select brand"},Ne={...Qa,budget:[["under-5","Under \u20B95L"],["5-8","\u20B95-\u20B98L"],["8-12","\u20B98-\u20B912L"],["over-12","Above \u20B912L"]],body:[["Hatchback","Hatchback"],["Sedan","Sedan"],["SUV","SUV"]]},Ge=new Set(["budget-under-5","budget-8-12","fuel-petrol","fuel-diesel","fuel-cng","fuel-electric"]),Te=(a,o,t)=>o==="budget"?a.profile.budget===t:La(a.profile[o]).includes(t),Xe=Ya.km,J=a=>Array.isArray(a)?a.every(J):!a||a==="Any"||a==="any",ra=(a,o,t)=>o.includes(t)||!J(a[t]);function We(a){let o=["budget","body","make","model","fuel","km","transmission"].some(t=>!J(a.profile?.[t]));return!a.onboarding&&(a.persona==="returning"||a.personaSource==="saved"||!!a.buyDiscovery||!o)}function Ye(a){return a==="home"?ba.slice(1):ba}function Xa(a,{body:o="All",makes:t=[],query:s=""}={}){let f=new Set,b=Ma(t),T=s.trim().toLowerCase();return a.filter(v=>{let $=ga(v.make)+"|"+pa(v.model);return f.has($)||o!=="All"&&v.body!==o||b.length&&!b.includes(v.make)||T&&!`${v.make} ${v.model}`.toLowerCase().includes(T)?!1:(f.add($),!0)})}var Wa=(a,o="")=>`<span class="bd-art ${o}" style="--bd-art-x:${a%3*50}%;--bd-art-y:${Math.floor(a/3)*100/3}%" aria-hidden="true"></span>`,B=(a,o,t="",s="bd-link",f="")=>`<button type="button" class="${s}" data-action="bd-${o}" data-value="${z(t)}" ${f}>${a}</button>`,he=(a,o,t,s=!1)=>B(`${z(a)}${s?la("check"):""}`,o,t,"bd-chip",`aria-pressed="${s}"`);function Fo(a,o){let t=z(a);return`<turbo-choice-chip data-action="bd-body-filter" data-value="${t}" aria-pressed="${o}">${t}</turbo-choice-chip>`}var ye={budget:"What\u2019s your budget?",body:"What\u2019s your kind of car?",transmission:"How do you like to drive?",fuel:"What powers your drive?"},Qe={budget:"Choose a comfortable price range.",body:"Choose a body type. You can change this later.",transmission:"Choose a gearbox that suits your everyday.",fuel:"Choose a fuel type."};function Ue(a){let o=String(a?.model||"").trim(),t=String(a?.make||"").trim(),f=[t,t.split(/\s+/)[0]].filter(Boolean).find(T=>o.toLowerCase().startsWith(T.toLowerCase()+" ")),b=f?o.slice(f.length+1):o;return b===b.toUpperCase()?b.replace(/[A-Z]{4,}/g,T=>T[0]+T.slice(1).toLowerCase()):b}function Po({state:a,cars:o,budgets:t,imageFor:s,budgetLabel:f,render:b,renderCoreMarkup:T,persist:v,go:$,openCar:_,openPreferences:M,renderCar:A,showBuyListings:g,holdBottomNav:j,onboardSnapshot:F=()=>({})}){let S=a.buyDiscovery||null,K=()=>{},X=null,W=()=>{};function E(){if(a.buyDiscovery!==S&&(S=a.buyDiscovery||null),!S){let e=structuredClone(a.profile),r=F().answered||[];S=a.buyDiscovery={profile:e,answered:ba.filter(l=>r.includes(l)||!J(e[l])),active:{},completed:ba.some(l=>r.includes(l)||!J(e[l])),bodyFilter:"All",makeQuery:"",makeOpen:!1}}return S}function V(){return document.querySelector("[data-buy-discovery]")?.dataset.buyDiscovery||"home"}function L(e){return e==="home"&&E().editBudget?ba:Ye(e)}function H(e){let r=E(),l=L(e);return l.includes(r.active[e])?r.active[e]:l[0]}function x(e="",r=!1){let l=document.querySelector("#page-scroll,#l1-scroll"),d=l?.scrollTop||0,m=l?.id,n=".bd-body-filters,.bd-model-rail",w=[...document.querySelectorAll(n)].map(c=>c.scrollLeft);v(),b(),requestAnimationFrame(()=>{let c=m&&document.getElementById(m);c&&(c.scrollTop=d),document.querySelectorAll(n).forEach((p,y)=>p.scrollLeft=w[y]||0),r?document.querySelector(".bd-question h3")?.focus({preventScroll:!0}):e&&[...document.querySelectorAll("[data-action]")].find(p=>p.dataset.action===e.split("|")[0]&&p.dataset.value===e.split("|").slice(1).join("|"))?.focus({preventScroll:!0}),v()})}function na(e){let r=E().profile;if(e==="budget")return`<div class="bd-budget-options" role="group" aria-label="Budget">${t.filter(n=>n[0]!=="any").map(([n,w],c)=>B(`<img src="./assets/onboarding/${["budget","mid-range","mid-range","premium"][c]}.png" alt=""><span>${z(w)}</span><span class="bd-choice-check">${la("check")}</span>`,"pick",`budget:${n}`,"bd-budget-choice",`aria-pressed="${r.budget===n}"`)).join("")}</div>`;let l=e==="body"?["Hatchback","SUV","Sedan"]:e==="transmission"?["Manual","Automatic"]:ie,d=e==="body"?[0,1,2]:e==="transmission"?[4,5]:[6,7,8],m=e==="body"?Va(r.body):e==="fuel"?Da(r.fuel):J(r.transmission)?[]:[r.transmission].flat();return`<div class="bd-options" role="group" aria-label="${e==="body"?"Body types":e==="fuel"?"Fuel types":"Transmission"}">${l.map((n,w)=>B(`${e==="body"?`<span class="bd-body-art onboard-body-art onboard-body-art-${n.toLowerCase()}"><img src="./assets/onboarding/${n.toLowerCase()}.png" alt=""></span>`:Wa(d[w])}<span>${z(n)}</span><span class="bd-choice-check">${la("check")}</span>`,"pick",`${e}:${n}`,"bd-choice",`aria-pressed="${m.includes(n)}"`)).join("")}</div>`}function Z(){let e=E(),r={...e.profile,...V()==="buy"?a.context.searchProfile||a.profile:{}},l=r.clpFilters||{};for(let[d,m]of[["body","body"],["makes","make"],["fuel","fuel"],["transmission","transmission"]])l[d]?.length&&(r[m]=l[d]);return Array.isArray(r.transmission)&&(r.transmission=r.transmission.join(" or ")),l.budget&&(r.budget=`search:${(l.budget.min||0)/1e5}:${(l.budget.max??5e6)/1e5}`),r}function ia(){let e=Z();return`<section class="bd-summary" aria-label="Your car preferences"><h3>Your car preferences</h3><p>${z([e.model&&e.model!=="Any"?e.model:null,Ma(e.make).join(" or "),f(e.budget),ce(e.km),Va(e.body).join(" or ")||"All body types",e.transmission!=="Any"?e.transmission:"Any transmission",Da(e.fuel).join(" or ")||"Any fuel"].filter(Boolean).join(" \xB7 "))}</p><div class="bd-summary-actions">${B("Edit preferences","edit","","bd-link")}${B("View cars","finish","","primary bd-primary")}</div></section>`}function Fa(e){let r=E(),l=H(e),d=L(e),m=d.indexOf(l),n=["body","fuel"].includes(l),w=r.answered.includes(l)&&!J(r.profile[l]);return r.completed?ia():`<section class="bd-question" aria-labelledby="bd-question-title" data-step="${l}" key="${l}"><div class="bd-question-heading"><span class="bd-eyebrow">Your preferences</span><span class="bd-step-count">${m+1} of ${d.length}</span></div><div class="bd-question-intro"><div><h3 id="bd-question-title" tabindex="-1">${ye[l]}</h3><p class="bd-description">${Qe[l]}</p></div>${l==="budget"?Wa(3,"bd-wallet"):""}</div>${e==="home"&&!J(r.profile.budget)?`<div class="bd-carried-budget"><span>${z(f(r.profile.budget))}</span>${B("Edit budget","budget-edit")}</div>`:""}${na(l)}${m||n?`<div class="bd-question-actions"><div>${m?B("Back","back"):""}</div>${n?B(l==="fuel"?"Share preferences":"Next","next","","primary bd-primary",w?"":"disabled"):""}</div>`:""}<div class="bd-progress" role="progressbar" aria-label="Preference questions" aria-valuemin="1" aria-valuemax="${d.length}" aria-valuenow="${m+1}">${d.map((c,p)=>`<span class="${p<=m?"is-done":""}"></span>`).join("")}</div></section>`}let sa=e=>!!Ka[ga(e.make)+"|"+pa(e.model)],ua=e=>[...e.filter(sa),...e.filter(r=>!sa(r))],Ta=()=>ua(Xa(o)).slice(0,8);function ha(e){let r=Ka[ga(e.make)+"|"+pa(e.model)],l=r||s(e)||null;return`<span class="bd-model-media"${l?` data-media="${r?"art":"photo"}"`:""}>${l?`<img src="${z(l)}" alt="" loading="lazy" decoding="async">`:Wa(e.body==="SUV"?1:e.body==="Sedan"?2:0,"bd-model-generic")}</span>`}function ya(){let e=E(),r=e.profile,l=Ma(r.make),d=Xa(o,{body:e.bodyFilter,makes:l}),m=[...new Set(o.map(c=>c.make))].sort(),n=e.makeQuery||"",w=m.filter(c=>c.toLowerCase().includes(n.toLowerCase()));return`<section class="bd-discovery" aria-labelledby="bd-models-title"><div class="bd-discovery-heading"><div><h2 id="bd-models-title">Explore used cars</h2><p>Use filters to find your car</p></div>${B("View all","makes","","bd-link",`aria-expanded="${!!e.makeOpen}" aria-controls="bd-makes-panel"`)}</div><div class="bd-body-filters" role="group" aria-label="Explore models by body type">${["All","SUV","Hatchback","Sedan"].map(c=>he(c,"body-filter",c,e.bodyFilter===c)).join("")}</div>${d.length?`<div class="bd-model-rail" tabindex="0" aria-label="Car models, scroll for more">${d.slice(0,15).map(c=>B(`<span class="bd-model-name">${z(Ue(c))}</span><span class="bd-model-make">${z(c.make)}</span>${ha(c)}`,"model",c.id,"bd-model-card",`aria-label="Explore ${z(c.model)}"`)).join("")}</div>`:`<div class="bd-empty"><p>No models match these choices.</p>${B("Clear model filters","clear-models")}</div>`}${e.makeOpen?`<section class="bd-makes-panel" id="bd-makes-panel" aria-label="Choose makes"><label class="sr-only" for="bd-make-search">Search makes</label><turbo-search name="bd-make-search" label="Search makes" value="${z(n)}" controls="bd-make-results"></turbo-search><div class="bd-make-results" id="bd-make-results">${w.length?w.map(c=>B(`<make-logo make="${z(c)}"></make-logo><span>${z(c)}</span>${l.includes(c)?la("check"):""}`,"make",c,"bd-make-choice",`aria-pressed="${l.includes(c)}"`)).join(""):"<p>No makes match your search.</p>"}</div>${he("Open to all makes","make","Any",!l.length)}</section>`:""}</section>`}function Ua(e=Y){let r=a.profile||{},l=r.preferenceAnswers||[];return e.every(d=>ra(r,l,d))}function ta(){let e=E();e.profile=structuredClone(a.profile),e.answered=Y.filter(r=>ra(e.profile,a.profile.preferenceAnswers||[],r)),e.wizardPending=Y.filter(r=>!e.answered.includes(r)),e.wizardStep=Y.indexOf(e.wizardPending[0]||"transmission"),delete e.stackStep,e.wizardReviewing=!1,e.wizardEditing=!0}function wa(e,r=!1){if(e!=="new"&&!a.buyerAuthenticated)return"";let l=(a.retail?.visited||[]).map(n=>o.find(w=>w.id===n)).filter(Boolean),d=e==="new"?Ta():l.length?l:r?Xa(o).slice(0,3):[];if(!d.length)return"";let m=e==="new"?"New cars added":"Recently viewed";return r&&e!=="new"?`<section class="bd-discovery bd-collection bd-recent"${l.length?"":' data-demo-recent="true"'}><div class="bd-discovery-heading"><h2>${m}</h2></div><div class="bd-recent-rail" tabindex="0" aria-label="${m}">${d.map(n=>`<div class="bd-recent-card">${A(n)}</div>`).join("")}</div></section>`:`<section class="bd-discovery bd-collection"><div class="bd-discovery-heading"><div><h2>${m}</h2></div></div><div class="bd-model-rail" tabindex="0" aria-label="${m}">${d.map(n=>{let w=o.filter(y=>ga(y.make)===ga(n.make)&&pa(y.model)===pa(n.model)).length,c=Ue(n),p=B(`<span class="bd-model-top"><span class="bd-model-name">${z(c)}</span>${e==="new"?`<span class="bd-model-count">(+${w})</span>`:""}</span><span class="bd-model-make">${z(n.make)}</span>${ha(n)}`,e==="new"?"collection":"model",e==="new"?`${e}:${n.id}`:n.id,"bd-model-card",`aria-label="${m}: ${z(n.model)}${e==="new"?`, ${w} cars`:""}"`);return e==="new"?`<div class="bd-new-model" data-model-count="${w}">${p}</div>`:p}).join("")}</div></section>`}function ma(){let e=E(),r=e.wizardStep??0,l=e.profile,d=Y.every(U=>ra(l,e.answered,U)),m=Y,n=m[r],w={...ye,fuel:"What fuel type do you want?",km:"Kilometres driven"}[n],c=r>0,p=Ia(l.km),y=n!=="km"?na(n):`<div class="bd-options bd-km-options" role="group" aria-label="Kilometres driven">${Xe.map(([U,O])=>B(`<span>${O}</span><span class="bd-choice-check">${la("check",{filled:!0})}</span>`,"pick",`km:${U}`,"bd-choice",`aria-pressed="${p.includes(U)}"`)).join("")}</div>`,q=!e.wizardReviewing&&d||r===m.length-1?B(e.wizardSaving?"Saving\u2026":"Save preferences","wizard-save","","primary bd-primary",d&&!e.wizardSaving?"":"disabled"):"";return`<section class="bd-question" aria-label="Preference setup" data-step="${n}"><div class="bd-question-content"><div class="bd-step-heading">${c?B(la("back"),"wizard-back","","bd-step-back",'aria-label="Previous step"'):""}<div><span class="bd-step-label">Step ${r+1} of 5</span><h3>${w}</h3></div></div>${y}</div>${q?`<div class="bd-question-actions">${q}</div>`:""}${e.wizardSaving?'<p class="bd-saving" role="status">Updating your cars\u2026</p>':""}</section>`}function Pa(e){e.wizardStep=Math.min((e.wizardStep??0)+1,Y.length-1),e.wizardReviewing=ra(e.profile,e.answered,Y[e.wizardStep])}function Aa(e=!0){let r=document.querySelector(".bd-question");if(!r)return;let l=document.createElement("template");l.innerHTML=ma();let d=l.content.firstElementChild;E().wizardSaving&&d.querySelectorAll("button").forEach(m=>{m.disabled=!0}),r.dataset.step=d.dataset.step,T?T(r,d.innerHTML):r.innerHTML=d.innerHTML,e&&v()}function $a(e,r,l,d,m){let n=`${e}-${r.toLowerCase()}`,w=e!=="make"?`${Ga}${m&&Ge.has(n)?"inline/":""}${n}.png`:je.has(r)?`${Ga}brand-${l.toLowerCase()}.png`:we.get(r),c=m&&e!=="make"?"bd-quiz-art":"bd-stack-art";return`<button type="button" class="bd-stack-choice" data-stack-choice="${e}:${z(r)}" aria-pressed="${Te(d,e,r)}"><span class="bd-stack-face"><span class="${c}"><img src="${w}" alt="" draggable="false"></span><span class="bd-stack-label">${z(l)}</span></span></button>`}function va(e,r){return(r==="make"?oa:[r]).every(d=>ra(e.profile,e.answered,d))}function ka(e,r,l){let d=(l?Ne:Qa)[e].map(([O,ea])=>$a(e,O,ea,r,l)),m=va(r,e)?"":" disabled",n=`bd-stack-title-${e}`,w=e==="make"?B("Submit","stack-submit","","bd-stack-action",m):`<button class="bd-stack-action" type="button" data-stack-nav="1"${m}>Next</button>`,c=l&&e!=="budget"?"<turbo-buy-quiz-back></turbo-buy-quiz-back>":"",p=l?d.length:Math.ceil(d.length/2),y=e==="make"?`<div class="bd-stack-brand-rail" tabindex="0" role="group" aria-labelledby="${n}"><div class="bd-stack-brand-track">${Array.from({length:p},(O,ea)=>`<div class="bd-stack-brand-column">${d[ea]}${d[ea+p]||""}</div>`).join("")}</div></div>`:`<div class="bd-stack-options" role="group" aria-labelledby="${n}">${d.join("")}</div>`,q=(l?Ke:He)[e],U=`<div class="bd-stack-question"><h3 id="${n}" tabindex="-1">${q}</h3></div>${y}`;return`<section class="bd-stack-card" data-step="${e}" aria-labelledby="${n}"${e===r.stackStep?"":" inert"}>${l?`<div class="bd-quiz-question">${U}</div>`:U}<div class="bd-stack-continue">${c}${w}</div></section>`}function i(e){let r=E();oa.includes(r.stackStep)||(r.stackStep=oa.find(n=>!ra(r.profile,r.answered,n))||"make");let l=oa.indexOf(r.stackStep),d=(n,w="")=>`<img class="${w}" src="${Ga}${n}.svg" alt="" draggable="false">`,m=e?"":`<button type="button" class="bd-stack-previous" data-stack-nav="-1" aria-label="Previous question"${l===0?" hidden":""}></button>`;return`<section class="bd-stack${e?" bd-inline-quiz":""}" data-stack-index="${l}" aria-labelledby="bd-stack-heading"><div class="bd-stack-surface"><header class="bd-stack-header"><div class="bd-stack-eyebrow">${d("header-left","bd-stack-rule")}${d("sparkle")}<span>Let\u2019s find you a perfect car</span>${d("sparkle")}${d("header-right","bd-stack-rule")}</div><h2 id="bd-stack-heading">Enter your Preferences</h2><span class="sr-only" data-stack-progress aria-live="polite">${l+1} of ${oa.length}</span></header><div class="bd-stack-viewport">${oa.map(n=>ka(n,r,e)).join("")}${m}</div></div><div class="bd-stack-wave" aria-hidden="true">${d("wave")}</div></section>`}function u(e,r){let l=E(),[d,m]=r.split(":");if(!(d!==l.stackStep||!Qa[d].some(([n])=>n===m))){l.profile[d]=d==="budget"?m:ne(l.profile[d],m),d==="make"&&(l.profile.model="Any"),l.answered=l.answered.filter(n=>n!==d),(d==="budget"||!J(l.profile[d]))&&l.answered.push(d);for(let n of e.querySelectorAll("[data-stack-choice]")){let[w,c]=n.dataset.stackChoice.split(":");w===d&&n.setAttribute("aria-pressed",String(Te(l,d,c)))}for(let n of oa)e.querySelector(`[data-step="${n}"] .bd-stack-action:not(.bd-quiz-back)`).disabled=!va(l,n);v()}}function k(){let e=E(),r=Ua();return r&&(e.wizardEditing=!1),!r&&!e.wizardEditing&&ta(),!r||e.wizardEditing?`<div class="bd-preference-section"><header class="bd-preference-header"><p class="bd-preference-eyebrow"><span aria-hidden="true">\u2726</span> Meet your next car <span aria-hidden="true">\u2726</span></p><h2>Enter your preferences</h2></header>${ma()}</div>`:""}function h({inline:e=!1}={}){if(a.onboarding||Ua(oa))return"";E().wizardEditing||ta();let r=i(e);return r?`<div class="bd-root bd-personalized bd-first-time bd-cars-first" data-buy-discovery="buy">${r}</div>`:""}function I(e="home",r=!1,{firstTime:l=!1,valueProp:d=""}={}){if(e!=="buy"||a.onboarding)return"";let m=k(),n=`<section class="bd-budget-discovery home-reference" aria-labelledby="bd-budget-discovery-title"><div class="bd-discovery-heading"><h2 id="bd-budget-discovery-title">Explore by budget</h2></div><div class="home-discovery-grid">${[{label:"Under \u20B97 Lakh",media:"buy-under-7",value:"under-7"},{label:"\u20B97L - \u20B915L",media:"buy-7-15",value:"7-15"},{label:"\u20B915 Lakhs +",media:"buy-over-15",value:"over-15"}].map(y=>ue({...y,action:"bd-budget-browse"})).join("")}</div></section>`,w=`<section class="bd-body-discovery" aria-labelledby="bd-body-discovery-title"><div class="bd-discovery-heading"><h2 id="bd-body-discovery-title">Explore by body type</h2></div><div class="bd-browse-body-grid">${["Hatchback","SUV","Sedan"].map(y=>B(`<span class="bd-browse-body-image"><span class="onboard-body-art onboard-body-art-${y.toLowerCase()}"><img src="./assets/onboarding/${y.toLowerCase()}.png" alt=""></span><span>${y}</span></span>`,"body-browse",y,"bd-browse-body",`aria-label="Explore ${y} cars"`)).join("")}</div></section>`,c=`<section class="bd-discovery bd-collection bd-recent bd-budget-cars" aria-label="Cars to get you started"><div class="bd-recent-rail" tabindex="0" aria-label="Cars to get you started">${o.slice(0,4).map(y=>`<div class="bd-recent-card">${A(y)}</div>`).join("")}</div></section>`,p=ve(o);return`<div class="bd-root${r?" bd-personalized":""}${l?" bd-first-time":""}" data-buy-discovery="buy">${m}${l?`${n}${c}${w}${p}${d}${wa("new")}`:`${wa("trending",r)}${wa("new")}`}</div>`}function P(e=null){let r=E(),l={...structuredClone(r.profile),intent:"buy"};e?(l.make=e.make,l.model=e.model):l.model=l.model||"Any",r.profile=structuredClone(l);let d=a.homeTab;if(r.completed=!0,r.conflict=null,a.homeTab="buy",a.profile=l,a.draft=structuredClone(l),a.onboarding=!1,a.onboardingComplete=!0,a.retail.filtersOpen=!1,a.retail.clp={...a.retail.clp,extra:{},seller:"all"},v(),V()==="buy"){a.context={...a.context,searchProfile:structuredClone(l),scrollTop:0},b(),document.querySelector("#l1-scroll")?.scrollTo({top:0,behavior:"instant"});return}$("listings",{legacyComposition:!0,searchProfile:structuredClone(l),discoveryEntry:!0}),a.history.at(-1)&&(a.history.at(-1).homeTab=d),v()}function R(e,r=""){if(e==="home-budget"&&We(a)){let c=E();return c.profile.budget=`home-price:${r}`,c.answered.includes("budget")||c.answered.push("budget"),v(),$("listings",{legacyComposition:!0,homePriceEntry:!0,searchProfile:{...structuredClone(c.profile),intent:"buy"}}),!0}if(!e.startsWith("bd-"))return!1;let l=E(),d=V(),m=L(d),n=H(d),w=m.indexOf(n);if(l.wizardSaving)return!0;if(e==="bd-body-browse")return["Hatchback","SUV","Sedan"].includes(r)&&$("listings",{legacyComposition:!0,homeBrowseEntry:!0,searchProfile:{...structuredClone(a.profile),body:[r],clpFilters:{},intent:"buy"}}),!0;if(e==="bd-budget-browse")return["under-7","7-15","over-15"].includes(r)&&$("listings",{legacyComposition:!0,homeBrowseEntry:!0,searchProfile:{...structuredClone(a.profile),budget:`home-price:${r}`,clpFilters:{},intent:"buy"}}),!0;if(e==="bd-used-explore")return $("listings",{legacyComposition:!0,homeBrowseEntry:!0,searchProfile:{...structuredClone(a.profile),intent:"buy"}}),!0;if(e==="bd-edit-preferences")return M(),!0;if(e==="bd-wizard-edit")return ta(),x(),!0;if(e==="bd-wizard-back")return l.wizardStep=Math.max(0,(l.wizardStep||0)-1),l.wizardReviewing=!0,Aa(),!0;if(e==="bd-wizard-save"||e==="bd-stack-submit"){let c=e==="bd-stack-submit"?va(l,"make"):Y.every(aa=>ra(l.profile,l.answered,aa));if(l.wizardSaving||!c)return!0;l.wizardSaving=!0;let p=Ia(l.profile.km);p.length&&(l.profile.km=p);let y=document.querySelector("#l1-scroll")?.scrollTop||0;a.profile={...a.profile,...structuredClone(l.profile),intent:"buy",preferenceAnswers:[...l.answered],preferenceListing:!0},a.draft=structuredClone(a.profile),l.wizardEditing=!1,a.retail.clp={...a.retail.clp,extra:{},seller:"all"};let q=a.route==="home"&&a.homeTab==="buy"||a.route==="l1"&&a.context.page==="buy";if(q&&delete a.context.searchProfile,l.wizardSaving=!1,v(),!q)return!0;if(b(),e==="bd-stack-submit")return g(y),!0;let U=document.querySelector("#l1-scroll"),O=document.querySelector(".clp-personalized-toolbar"),ea=document.querySelector(".clp-sticky-filter-anchor");if(U&&O){let aa=U.getBoundingClientRect().height/U.clientHeight||1,xa=ea&&parseFloat(getComputedStyle(ea).top)||0,Sa=Math.max(0,U.scrollTop+(O.getBoundingClientRect().top-U.getBoundingClientRect().top)/aa-xa-4);if(matchMedia("(prefers-reduced-motion: reduce)").matches)U.scrollTop=Sa;else{document.querySelectorAll(".clp-results .clp-card").forEach((Ea,_a)=>{_a<6&&Ea.animate([{opacity:0,transform:"perspective(900px) translateY(36px) rotateX(6deg) scale(.96)"},{opacity:1,transform:"perspective(900px) translateY(0) rotateX(0deg) scale(1)"}],{duration:600,delay:650+_a*240,easing:"cubic-bezier(.2,.7,.2,1)",fill:"backwards"})});let Ca=Math.min(y,Sa);U.scrollTop=Ca,U.dataset.preferenceScrolling="true";let $e=performance.now(),xe=600,Ja=Ea=>{["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(Ea.key)&&da()},da=()=>{cancelAnimationFrame(Za),delete U.dataset.preferenceScrolling,U.removeEventListener("touchstart",da),U.removeEventListener("wheel",da),window.removeEventListener("keydown",Ja)},Za=requestAnimationFrame(function Ea(_a){if(!U.isConnected){da();return}let ae=Math.min((_a-$e)/xe,1),Se=1-Math.pow(1-ae,3);U.scrollTop=Ca+(Sa-Ca)*Se,ae<1?Za=requestAnimationFrame(Ea):da()});U.addEventListener("touchstart",da,{once:!0,passive:!0}),U.addEventListener("wheel",da,{once:!0,passive:!0}),window.addEventListener("keydown",Ja)}}else if(U){let aa=document.querySelector(".clp-results"),xa=document.querySelector(".clp-toolbar");if(aa){let Sa=U.getBoundingClientRect().height/U.clientHeight||1,Ca=xa&&parseFloat(getComputedStyle(xa).top)||0;U.scrollTop+=(aa.getBoundingClientRect().top-U.getBoundingClientRect().top)/Sa-Ca-(xa?.offsetHeight||0)}}return!0}if(e==="bd-collection"){let[c,p]=r.split(":"),y=o.find(q=>q.id===p);if(y){let q={...structuredClone(a.profile),budget:"any",body:"Any",fuel:"Any",km:"Any",transmission:"Any",make:"Any",model:"Any",city:"Any",clpFilters:{}},U=Ta().map(O=>({make:O.make,model:O.model}));$("listings",{curatedCollection:c,curatedModel:y.model,curatedMake:y.make,curatedOrder:U,searchProfile:q})}return!0}if(e==="bd-pick"){let[c,...p]=r.split(":"),y=p.join(":");if(!["budget","body","fuel","km","transmission"].includes(c))return!0;if(l.profile[c]=["body","fuel","km","transmission"].includes(c)?[y]:y,l.answered.includes(c)||l.answered.push(c),l.wizardReviewing&&(l.wizardStep??0)<Y.length-1)Pa(l);else{let q=l.wizardPending||Y,U=q.slice(q.indexOf(c)+1).find(O=>!ra(l.profile,l.answered,O))||q.find(O=>!ra(l.profile,l.answered,O));U&&(l.wizardStep=Y.indexOf(U)),l.wizardReviewing=!1}return Aa(),!0}if(e==="bd-next"||e==="bd-skip")return e==="bd-next"&&(!l.answered.includes(n)||J(l.profile[n]))||(e==="bd-skip"&&(l.profile[n]=n==="budget"?"any":"Any",l.answered.includes(n)||l.answered.push(n)),w===m.length-1?P():(l.active[d]=m[w+1],x("",!0))),!0;if(e==="bd-back")return l.active[d]=m[Math.max(0,w-1)],x("",!0),!0;if(e==="bd-edit")return d==="buy"&&(l.profile=Z(),delete l.profile.clpFilters,l.answered=ba.filter(c=>!J(l.profile[c]))),l.completed=!1,l.active[d]=m[0],x("",!0),!0;if(e==="bd-finish"){if(d==="buy"&&l.completed){let c=document.querySelector("#l1-scroll"),p=document.querySelector(".clp-toolbar");if(c&&p){let y=c.getBoundingClientRect().height/c.clientHeight;c.scrollTop+=(p.getBoundingClientRect().top-c.getBoundingClientRect().top)/y-(parseFloat(getComputedStyle(p).top)||0)}return!0}return P(),!0}if(e==="bd-budget-edit")return l.completed=!1,l.editBudget=!0,l.active[d]="budget",x("",!0),!0;if(e==="bd-body-filter"){l.bodyFilter=r,v();let c=document.querySelector('[aria-labelledby="bd-models-title"]');if(!c)return x(e+"|"+r),!0;let p=document.createElement("div");p.innerHTML=ya();let y=p.querySelector(".bd-model-rail,.bd-empty"),q=c.querySelector(".bd-model-rail,.bd-empty");q&&y&&q.replaceWith(y);let U=p.querySelectorAll("[data-action=bd-body-filter]");return c.querySelectorAll("[data-action=bd-body-filter]").forEach((O,ea)=>{let aa=U[ea];O.setAttribute("aria-pressed",aa.getAttribute("aria-pressed")),O.className=aa.className,O.replaceChildren(...aa.childNodes)}),Q(c),!0}if(e==="bd-makes")return l.makeOpen=!l.makeOpen,x(e+"|"),!0;if(e==="bd-make")return l.profile.make=re(l.profile.make,r),l.profile.model="Any",x(e+"|"+r),!0;if(e==="bd-clear-models")return l.bodyFilter="All",l.profile.make="Any",x(),!0;if(e==="bd-model"){let c=o.find(p=>p.id===r);return c&&_(c.id),!0}return!0}function N(e){if(e.name!=="bd-make-search")return!1;let r=e.value,l=e.selectionStart;return E().makeQuery=r,x(),requestAnimationFrame(()=>{let d=document.querySelector('[name="bd-make-search"]');d?.focus({preventScroll:!0}),d?.setSelectionRange(l,l)}),!0}function Q(e){let r=e.querySelector(".bd-stack");r!==X&&(W(),X=r,W=r?pe(r,{holdBottomNav:j,onStep:l=>{E().stackStep=oa[l],v()},onPick:l=>u(r,l)}):()=>{}),K(),K=ee(e);for(let l of e.querySelectorAll(".bd-model-card img")){let d=()=>{if(l.hidden=!0,!l.parentElement.querySelector(".bd-image-fallback")){let m=document.createElement("span");m.className="bd-image-fallback",m.textContent="Image unavailable",l.parentElement.append(m)}};l.addEventListener("error",d,{once:!0}),l.complete&&!l.naturalWidth&&d()}}return{view:I,carsFirstPreferences:h,handle:R,input:N,afterRender:Q,setupComplete:Ua,snapshot:()=>S?structuredClone(S):null,reset:()=>{a.buyDiscovery=S=null}}}export{Fo as bodyFilterChip,Po as createBuyDiscovery,We as discoveryEligible,Xa as discoveryModels,Ye as discoverySteps,Ue as modelName};
