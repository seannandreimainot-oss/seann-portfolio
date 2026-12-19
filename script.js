const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)'),ease='cubic-bezier(.22,.8,.26,1)';
function entrance(element,distance=14){if(reducedMotion.matches)return;element.getAnimations().forEach(a=>a.cancel());element.animate([{opacity:0,transform:`translateY(${distance}px)`},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:ease});}
// Portfolio entries: category, file slug (thumbnail in assets/thumbs), Google Drive file ID, title, length in seconds.
// All videos are vertical 9:16 ads. Drive files must be shared as "Anyone with the link can view".
const collections={
 ugc:{label:'AI UGC',style:0,description:'Creator-style AI UGC ads with relatable delivery, real-feeling B-roll, and clear product messaging.'},
 animated:{label:'ANIMATED ADS',style:1,description:'3D-animated story ads with consistent characters, voiceover, and captions built around the offer.'},
 song:{label:'AI SONG ADS',style:2,description:'AI music ads: an original song, beat-matched visuals, and karaoke captions that make the message stick.'},
 film:{label:'SHORT FILM ADS',style:3,description:'Cinematic short-film ads with dialogue, drama, and a story arc that leads to the product.'},
 mixed:{label:'MIXED MEDIA',style:4,description:'Mixed-media ads that combine AI animation, UGC, and realistic B-roll in one edit.'},
 vsl:{label:'VSL',style:5,description:'Video sales letters: longer persuasive ads that walk the viewer from problem to offer.'}
};
const projectEntries=[
 ["ugc","pawbright-batch-350-aiugc","1jNVJLij1ZrNYdPR-n0RT4De8rcxRvubA","THE COSTA RICA FARMER",124],
 ["ugc","pawbright-batch-149-mix","1ieJGhFh3BjDtHILABe3JeTzV477h-yoP","THE VET'S HONEST TAKE",96],
 ["ugc","pawbright-batch-621-aiugc","1AMlvL9ZgctPg94DUTBboP1sFBGl1qF_8","POLICE DOG SECRET",152],
 ["ugc","pawbright-batch-607-aiugc","1hn0NW77tN3uv_PMF36H82tihCVLlP3DZ","PINEAPPLE PIZZA",133],
 ["ugc","pawbright-batch-519-aiugc","1641iX72lHBnHty2Fj3jdzoZoApIIqtds","MY BABY",137],
 ["ugc","pawbright-batch-508-aiugc","1wvJ0ifX1P9EAeLTiibh5DvqvocuQVtGx","OUR LAST VIDEO",185],
 ["ugc","pawbright-batch-479-aiugc","1tGxo5HRwrBHI64HCUxJEnMSj2xNS3EL9","GRANDMA'S DISCOVERY",160],
 ["ugc","pawbright-batch-450-aiugc","1zvmYz0lMWugqlQ3mGn65wzML7WP4T961","THE PINEAPPLE FARMER",131],
 ["ugc","pawbright-batch-384-aiugc","1LajtuNpn51yacLl433i5gNeuDP-3mv9h","THE BAD BREATH CLUE",103],
 ["ugc","pawbright-batch-370-aiugc","1NnXTLWbLGhUx2uxtvHLpv1aQp_52PACX","A GROOMER'S WARNING",114],
 ["ugc","pawbright-batch-233-aiugc","1sfqJqUDYPgck65kUZIje7WOT71dMD8fS","THE SHEDDING WARNING",120],
 ["ugc","pawbright-batch-155-aiugc","1YdyYm5lcUT91B95lu6rOUZjxbZvRphPs","NOT JUST OLD AGE",147],
 ["ugc","pawbright-batch-139-aiugc","17rB9qUBJUgJYcjG2CByO7SElXkxIQx1I","WHY DOGS DIE YOUNG",162],
 ["ugc","rovina-ugc","1eWtdAkAw84oVcwWGbXk-6LxiV5NXKYIM","BACKED-UP KIDNEYS",180],
 ["animated","pawbright-batch-1000-animated","13vr3IXOOR4sP0HI4kAAbPWqHmovABrXZ","NO APPETITE",122],
 ["animated","pawbright-batch-983-animated","1TdQkjT2hlGpRidVgUw4C_c0WNOalsff6","IT'S PARASITES",119],
 ["animated","pawbright-batch-965-animated","1gikDtbfQ1ONuykHUBy8IKVfQNc2OfoGf","THE PINEAPPLE CURE",113],
 ["animated","pawbright-batch-889-animated","1In-e1xtN-ZuwlBEl00_FJrorUrfXONu-","INSIDE OUT",71],
 ["animated","pawbright-batch-873-animated","182inONz760ylRAY85vAwIVNVeXdOZCCB","EATEN ALIVE",174],
 ["animated","pawbright-batch-806-animated","1TLFA4rADJ7JvkeSxM-Q1pkeV3hHrLBuk","THE SILENT THIEF",183],
 ["animated","pawbright-batch-747-animatedad","12lYc64uAV32OD8LnifAkryjwkbbvct_O","THE SCRATCHING DOG",228],
 ["animated","pawbright-batch-518-animated","1NqFbJK5aAngpZI54ckdA816JYBnIU53z","RUNNING ON EMPTY",112],
 ["animated","pawbright-batch-208-animated","13U9iREcBnF3Se2pBSDYMmFhkG7CY-ZCa","WORMS KEEP COMING BACK",126],
 ["animated","rovina-animated","1-ItoFfCcHxBudHJQJszjbNt98Kz6K1HN","THE MORNING FOAM",141],
 ["animated","pawbright-batch-148-witch","1Nbikae4AxhLhikX0NL_qFCmmpv24DJOH","THE WITCH'S BREW",178],
 ["song","pawbright-batch-988-song","18bsrztFY4TJ58tQ5lmuXSJaR1AgI0M4C","SICK DAWG",218],
 ["song","pawbright-batch-824-song","1A-SYVBjechP0PJczpd0IEK7uWV3IKTm3","PAW-LICKING BLUES",127],
 ["song","pawbright-batch-737-song","1C9yRhjtmqBb-t869QNDJpjIsbmiqd09u","BEST IN SHOW",217],
 ["song","pawbright-batch-544-song","1DfJy6_riQQ9BQVvWkhlqXyH3r9m1qG0C","I DIDN'T KNOW",276],
 ["song","pawbright-batch-476-song","1FDwi2ZB88z0aIhZHxEkeSjz-SFW25qi-","PAMPERED PUP",206],
 ["song","pawbright-batch-294-song","13P5sFp9xVVReQU_oB3aMbHFv-z9lCxW7","GIRLS' TRIP",231],
 ["song","pawbright-batch-283-song","1VKKfRZTuobLxnL2itB6OYVMSCT7P2XHM","HIS 8TH BIRTHDAY",226],
 ["song","pawbright-batch-258-song","1CaxH2_bahSkDgZ9KfA-rhS-Hl_0l2gKm","GONE TOO SOON",195],
 ["song","pawbright-batch-202-song","1FyhpzwALO5Qnx7loGzwGMn8hiD6Nc3Xo","FAMILY LOVE SONG",202],
 ["song","pawbright-batch-164-animated","1ts5Dib3MGDCc1WyD5wqLo0gAb3YNBQPf","THE FARMYARD FIX",220],
 ["song","pawbright-batch-143-animated","1mVxBBrNs_HJfhKG0iNB5BdGJbBRblEui","THE LAST VET VISIT",219],
 ["song","rovina-hook5","1wG1_tOSN_FfASvd9IGrqC3o03J5Ehuf5","CAME HOME EARLY",455],
 ["film","pawbright-batch-809-cinema","1VcpRiGaKpywa3FzSEgsuadSY1X1AXsml","EARL AND ROCKY",620],
 ["film","pawbright-batch-744-cinema","1AFH8nM2wYk-Sf4_chynUqoTnunUSRxqi","HE DIDN'T MAKE A SOUND",827],
 ["film","pawbright-batch-568-cinema","1GnJsTv3VkJQK1uFP-ieh3MUIS7B5iGZa","DUKE'S COMEBACK",618],
 ["film","pawbright-batch-410-cinema","1IydAvJf1VNRgmUHysWCl_OaG9QX8AOJW","KIDNAPPED",371],
 ["film","rovina-ja467","1I9Lyqjz6TILxc4wBHhReVM2Nk_eCs_yi","BEHIND THE SUNGLASSES",431],
 ["film","rovina-ja468","1C4egaSA6V7ziSSVQSQnRm6t6voSoHtfn","THE $2,000 OFFER",478],
 ["film","rovina-cinema","1Fs53FwcCiDW7WnkQt96MRIC1x0THf-30","DOUBLED OVER",322],
 ["mixed","pawbright-batch-826-mixed","1LGpJ56jMf9ZQr-ITUO-K6CY-_VCmfgfU","PITBULL X-RAY",124],
 ["mixed","pawbright-batch-962-mixed","1EA8B9S22K3663g5GC_Y56WB34cjWsFFh","UNDER THE SKIN",135],
 ["mixed","pawbright-batch-921-mixed","1HCA4Y71-YkheAm7FASViS32aXxYfpGLZ","STREET RESCUE",252],
 ["mixed","pawbright-batch-385-mix","1yOFyYaG84ybxqTotXrJFlGJs-Fo-c0xo","THE WORST DAY",103],
 ["mixed","pawbright-batch-369-mix","14IH9wz9Hai2glm7hUjdFd-IzeRou3DVB","INSIDE THE GUT",117],
 ["mixed","pawbright-batch-148-mix","11kwhlGmMyATyiaG0cLBKrTl0aHA5FqGv","THE RABBI'S REMEDY",168],
 ["vsl","pawbright-batch-211-vsl","1wTg_wGwV8RXOYfY-CCdQz3EcCgPwXnfG","WHAT DEWORMERS MISS",142],
 ["vsl","pawbright-batch-136-vsl","1kESFBG-QCR1R4anw3MvvHcPAw3J2DQhL","THE 9-YEAR-OLD DOG",217],
 ["vsl","pawbright-batch-133-vsl","1Z_iiSc0Nq8IF8pSTOjY2BebpUTOAu_0Z","THE 70-POUND PITBULL",226],
 ["vsl","pawbright-batch-149-pineapple","1uWRUEQ-G9R2aeocqv_qNokSjg18MxPQ-","WHY NOT JUST PINEAPPLE?",83]
];
const projects=projectEntries.filter(([, , driveId])=>driveId).map(([category,slug,driveId,title,seconds])=>({...collections[category],category,driveId,title,short:title,isShort:true,format:`9:16 · ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`,thumbnail:`assets/thumbs/${slug}.webp`,preview:`assets/previews/${slug}.mp4`,id:title.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}));
document.querySelector('#stat-ads').textContent=projects.length;document.querySelector('#stat-formats').textContent=new Set(projects.map(p=>p.category)).size;
let activeFilter='ugc',current=0,displayedFilter=null,cards=[],pointerStart=null,swiped=false,galleryVisible=false;
const filtered=()=>projects.filter(p=>p.category===activeFilter),stage=document.querySelector('#cards'),dialog=document.querySelector('#project-dialog'),closeDialog=()=>window.motionCloseDialog?motionCloseDialog(dialog):dialog.close();
function clearProjectMedia(){dialog.querySelector('video')?.pause();dialog.querySelectorAll('video,.video-player').forEach(media=>media.remove());}
// Every ad has its own link (#ad/<title>), so a single ad can be sent to a client. Opening one adds a history entry, so a phone's back button closes it.
const adHash=p=>`#ad/${p.id}`,adFromHash=()=>{const m=location.hash.match(/^#ad\/([a-z0-9-]+)$/);return m&&projects.find(p=>p.id===m[1]);};
function selectProject(p){if(activeFilter!==p.category){activeFilter=p.category;document.querySelectorAll('[data-filter]').forEach(b=>{const on=b.dataset.filter===p.category;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});}current=filtered().indexOf(p);render(false);}
function openProject(){
  const list=filtered(),p=list[current];if(!p)return;
  const swapping=dialog.open;
  document.querySelector('#dialog-eyebrow').textContent=p.label;
  document.querySelector('#dialog-count').textContent=`${String(current+1).padStart(2,'0')} / ${String(list.length).padStart(2,'0')}`;
  dialog.querySelector('.dialog-steps').hidden=list.length<=1;
  document.querySelector('#dialog-title').textContent=p.title;
  document.querySelector('#dialog-description').textContent=p.description;
  clearProjectMedia();
  dialog.dataset.orientation=p.isShort?'portrait':'landscape';
  if(p.driveId){
    const frame=document.createElement('iframe'),player=document.createElement('div');
    player.className=`video-player ${p.isShort?'portrait':'landscape'}`;
    frame.src=`https://drive.google.com/file/d/${p.driveId}/preview`;
    frame.title=`Play ${p.title}`;
    frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen=true;
    frame.referrerPolicy='strict-origin-when-cross-origin';
    // No allow-popups: Drive's own "open in new window" icon can't leave the site, even in fullscreen. The badge covers that icon.
    frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation');
    const badge=document.createElement('span');badge.className='player-badge';badge.setAttribute('aria-hidden','true');
    player.append(frame,badge);
    document.querySelector('.dialog-pager').before(player);
    // Drive's player crops the video when embedded very small: render it at 360x640 (big enough to frame correctly, small enough that its controls stay tappable) and scale it to the frame.
    player.fit=()=>{if(player.clientWidth)player.style.setProperty('--player-scale',player.clientWidth/(p.isShort?360:960));};
    new ResizeObserver(player.fit).observe(player);
  }else if(p.video){
    const video=document.createElement('video');video.src=p.video;video.controls=true;video.playsInline=true;video.preload='metadata';video.className='project-video';document.querySelector('#dialog-description').before(video);
  }
  if(location.hash!==adHash(p))history[swapping||adFromHash()?'replaceState':'pushState']({ad:p.id,pushed:swapping||adFromHash()?!!history.state?.pushed:true},'',adHash(p));
  if(swapping){dialog.querySelector('.video-player')?.fit();entrance(dialog.querySelector('.video-player'),10);return;}
  dialog.showModal();syncPreviews();syncProcess();dialog.querySelector('.video-player')?.fit();if(window.motionOpenDialog)motionOpenDialog(dialog);else entrance(dialog,20);
}
function buildCards(list){stage.replaceChildren();cards=list.map((p,index)=>{const b=document.createElement('button');b.className=`project-card style-${p.style}${p.isShort?'':' wide-card'}`;b.setAttribute('aria-label',`Select ${p.title}`);for(const[cls,text]of [['card-no',p.format.split('· ')[1]||''],['card-circle','▶'],['card-title',p.short]]){const span=document.createElement('span');span.className=cls;span.textContent=text;if(cls==='card-circle')span.setAttribute('aria-hidden','true');b.append(span);}if(p.thumbnail){const image=document.createElement('img');image.className='craft-thumbnail';image.src=p.thumbnail;image.alt='';image.loading=index===0?'eager':'lazy';image.decoding='async';image.addEventListener('error',()=>image.remove(),{once:true});b.prepend(image);}b.addEventListener('click',event=>{if(swiped&&event.detail>0){swiped=false;return;}if(index===current)openProject();else{current=index;render();}});stage.append(b);return b;});}
function carouselSlot(index,selected,count){if(count<=2)return index-selected;let slot=(index-selected+count)%count;return slot>count/2?slot-count:slot;}
function render(animate=true){const list=filtered(),p=list[current],changed=displayedFilter!==activeFilter;stage.dataset.count=list.length;document.querySelector('.gallery-bottom').hidden=list.length<=1;stage.setAttribute('aria-label',list.length===1?'Open the craft to view project details':'Swipe or use arrow keys to browse crafts');if(changed){buildCards(list);displayedFilter=activeFilter;}if(!list.length){const message=document.createElement('p');message.className='gallery-empty';message.textContent='Crafts coming soon.';stage.replaceChildren(message);return;}cards.forEach((card,index)=>{const slot=carouselSlot(index,current,list.length);const old=Number(card.dataset.slot??slot),teleport=Math.abs(slot-old)>2;if(teleport)card.classList.add('teleport');card.dataset.slot=slot;card.style.setProperty('--slot',slot);card.style.setProperty('--scale',slot===0?1:Math.abs(slot)===1?.82:.66);card.style.setProperty('--shade',slot===0?0:Math.abs(slot)===1?.25:.5);card.style.zIndex=10-Math.abs(slot);card.classList.toggle('current',slot===0);card.classList.toggle('side',slot!==0);card.tabIndex=slot===0?0:-1;card.setAttribute('aria-hidden',String(Math.abs(slot)>2));card.setAttribute('aria-current',String(slot===0));if(teleport){card.getBoundingClientRect();card.classList.remove('teleport');}});document.querySelector('#gallery-count').textContent=`${String(current+1).padStart(2,'0')} / ${String(list.length).padStart(2,'0')}`;if(animate&&changed)entrance(stage,16);syncPreviews();}
function move(direction){if(filtered().length<=1)return;current=(current+direction+filtered().length)%filtered().length;render();}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{if(activeFilter===button.dataset.filter)return;activeFilter=button.dataset.filter;current=0;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});render();}));
document.querySelector('#prev').addEventListener('click',()=>move(-1));document.querySelector('#next').addEventListener('click',()=>move(1));
stage.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);cards[current]?.focus({preventScroll:true});}});
stage.addEventListener('pointerdown',e=>{pointerStart={x:e.clientX,y:e.clientY};swiped=false;});stage.addEventListener('pointerup',e=>{if(!pointerStart)return;const x=e.clientX-pointerStart.x,y=e.clientY-pointerStart.y;if(Math.abs(x)>40&&Math.abs(x)>Math.abs(y)){swiped=true;move(x<0?1:-1);}pointerStart=null;});stage.addEventListener('pointercancel',()=>{pointerStart=null;});
const steps=[
 {label:'STUDY',title:'I study the business before I touch the edit.',description:'I get to know your offer, audience, brand, and customer pain points. The goal is to understand what makes people buy, and what your ad needs to say.',board:'The buyer’s story comes first',items:['Offer and product benefits','Audience and buying objections','Brand voice and positioning']},
 {label:'ANALYZE',title:'I break down the ads already winning.',description:'I study your strongest ads and your competitors’ creatives: their hooks, angles, pacing, proof, and calls to action. Those patterns inform a fresh approach that fits your business.',board:'One ad, beat by beat',items:['Competitor and ad research','Hooks, angles, and structure','What to test in your creative']},
 {label:'BLUEPRINT',title:'Your brief becomes my production blueprint.',description:'I follow the brief, lock in the message, and map the build before creating. Script, scenes, visual references, deliverables, and brand requirements all guide the production.',board:'Cast and locations, locked first',items:['Brief, script, and story beats','Scene plan and visual direction','Formats, deadlines, and requirements']},
 {label:'CREATE',title:'Build the creative around the offer.',description:'I generate the visuals, shape the voice and sound, and assemble the edit. Every scene supports the message — from the opening hook to the product proof and final call to action.',board:'From references to finished scene',items:['AI visuals and character consistency','Voiceover, music, and sound design','Hook, proof, and call to action']},
 {label:'REFINE',title:'Tighten every detail before delivery.',description:'I review the ad for clarity, pacing, captions, visual consistency, and alignment with your brief. Then I use your feedback to sharpen the edit and prepare the approved version.',board:'Cut to the song, line by line',items:['Quality control and brief check','Pacing, captions, and audio polish','Feedback and final revisions']},
 {label:'DELIVER',title:'Hand over creative that’s ready to run.',description:'You receive the approved videos in the agreed formats, organized and ready for your campaign. Each export is checked for aspect ratio, resolution, sound, and final presentation.',board:'One song, three hooks to test',items:['Platform-ready video exports','Agreed versions and formats','Organized files and final checks']}
];
// Process visuals: one real ad (Sick Dawg) followed through every step. Images in assets/process come from its production files.
const processImage=(name,alt='')=>`<img src="assets/process/${name}.webp" alt="${alt}" decoding="async">`;
const processLines=[[0,2.07,'She spit her gum on a dying man’s dog.'],[2.07,4.1,'Said they’d both be better off dead.'],[4.1,5.9,'Then she peeled out of that parking lot'],[5.9,8.07,'and left him wiping it off Rocky’s head.'],[8.07,10.23,'That night, Earl sat on my patio'],[10.23,12.2,'with a photo of his late wife.'],[12.2,13.43,'Said the doctor gave him months,'],[13.43,16.37,'and nobody wants a dog who scratches day and night.']];
const processVisuals=[
 ()=>`<div class="pv pv-pain">${[['pain-itch','The problem','“…a dog who scratches day and night.”'],['pain-vets','What they’ve tried','“Three vets, two years of allergy pills.”'],['pain-shelter','The fear','“He was scared a shelter would put him down.”']].map(([f,label,line])=>`<figure>${processImage(f)}<figcaption><b>${label}</b>${line}</figcaption></figure>`).join('')}</div>`,
 ()=>{const beats=[['beat-hook','Hook',0],['beat-story','Story',8],['beat-cause','Cause',86],['beat-solution','Solution',116],['beat-proof','Proof',131],['beat-offer','Offer',198]];return `<div class="pv pv-beats"><div class="beat-frames">${beats.map(([f,label,t])=>`<figure>${processImage(f)}<figcaption><b>${label}</b>${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}</figcaption></figure>`).join('')}</div><div class="beat-bar" aria-hidden="true">${beats.map(([,,t],i)=>`<i style="flex-grow:${(beats[i+1]?.[2]??218)-t}"></i>`).join('')}</div></div>`;},
 ()=>`<div class="pv pv-sheet">${[['ref-earl','Earl'],['ref-tonya','Tonya'],['ref-danny','Danny'],['ref-rocky','Rocky'],['ref-lot','Parking lot'],['ref-patio','Bar patio, night']].map(([f,label])=>`<figure>${processImage(f)}<figcaption>${label}</figcaption></figure>`).join('')}</div>`,
 ()=>`<div class="pv pv-make"><div class="make-refs">${[['ref-tonya','Character'],['ref-rocky','Dog'],['ref-lot','Location']].map(([f,label])=>`<figure>${processImage(f)}<figcaption>${label}</figcaption></figure>`).join('')}</div><svg class="make-arrow" viewBox="0 0 56 24" aria-hidden="true"><path d="M2 12h48M41 3l10 9-10 9" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg><figure class="make-final"><video src="assets/previews/pawbright-batch-988-song.mp4" poster="assets/process/beat-hook.webp" muted loop playsinline preload="metadata" aria-label="The finished animated scene"></video><figcaption>Final scene</figcaption></figure></div>`,
 ()=>`<div class="pv pv-edit"><div class="edit-ruler" aria-hidden="true">${[0,4,8,12,16].map(t=>`<span style="left:${t/16.37*100}%">0:${String(t).padStart(2,'0')}</span>`).join('')}</div><div class="edit-track edit-video"><picture><source media="(max-width:700px)" srcset="assets/process/filmstrip-small.webp">${processImage('filmstrip','Frames from the first 16 seconds of the edit')}</picture></div><div class="edit-track edit-captions">${processLines.map(([a,b,text])=>`<span style="left:${a/16.37*100}%;width:${(b-a)/16.37*100}%">${text}</span>`).join('')}</div><div class="edit-track edit-audio"><img src="assets/process/waveform.svg" alt="Waveform of the song"></div><p class="edit-now" aria-hidden="true"></p><i class="edit-head" aria-hidden="true"></i></div>`,
 ()=>`<div class="pv pv-deliver"><div class="deliver-set">${[1,2,3].map(n=>`<figure>${processImage(`hook-${n}`)}<figcaption>Hook ${n}</figcaption></figure>`).join('')}</div><p class="deliver-spec"><span>1080 × 1920</span><span>30 fps</span><span>3:38 each</span></p></div>`
];
const processStage=document.querySelector('#process-stage');let processVisible=false,processTimer=0;
// The sample shot and the edit playhead only run while the section is on screen.
function syncProcess(){clearInterval(processTimer);const run=processVisible&&!document.hidden&&!reducedMotion.matches&&!dialog.open,video=processStage.querySelector('video'),edit=processStage.querySelector('.pv-edit');if(video){if(run)video.play().catch(()=>{});else video.pause();}if(edit){const spans=[...edit.querySelectorAll('.edit-captions span')],now=edit.querySelector('.edit-now'),place=t=>{edit.style.setProperty('--t',t/16.37);const i=processLines.findIndex(([a,b])=>t>=a&&t<b);spans.forEach((x,n)=>x.classList.toggle('on',n===i));const line=processLines[i]?.[2]||'';if(now.textContent!==line)now.textContent=line;};let t=Number(edit.dataset.t||6.4);place(t);if(run)processTimer=setInterval(()=>{t=(t+.1)%16.3;edit.dataset.t=t;place(t);},100);}}
document.querySelector('#process-watch').addEventListener('click',()=>{const ad=projects.find(p=>p.id==='sick-dawg');if(ad){selectProject(ad);openProject();}});
const stepButtons=document.querySelector('.steps');stepButtons.replaceChildren(...steps.map((s,index)=>{const b=document.createElement('button');b.id=`step-${index}`;b.dataset.step=index;b.setAttribute('role','tab');b.setAttribute('aria-controls','step-panel');b.append(`${String(index+1).padStart(2,'0')} `);const name=document.createElement('span');name.textContent=s.label[0]+s.label.slice(1).toLowerCase();b.append(name);return b;}));
let activeStep=0;
function showStep(index,focus=false,animate=true){activeStep=index;const s=steps[index];stepButtons.style.setProperty('--active-step',index);document.querySelectorAll('[data-step]').forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1;if(focus&&i===index)b.focus({preventScroll:true});});document.querySelector('#step-panel').setAttribute('aria-labelledby',`step-${index}`);for(const[id,value]of Object.entries({'step-title':s.title,'step-description':s.description,'board-title':s.board}))document.getElementById(id).textContent=value;document.querySelector('#board-list').replaceChildren(...s.items.map(item=>{const li=document.createElement('li');li.textContent=item;return li;}));processStage.innerHTML=processVisuals[index]();syncProcess();if(animate){entrance(document.querySelector('#step-panel>div'),12);entrance(processStage,14);}}
document.querySelectorAll('[data-step]').forEach(b=>{b.addEventListener('click',()=>{if(activeStep!==Number(b.dataset.step))showStep(Number(b.dataset.step));});b.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const i=Number(b.dataset.step);let next;if(e.key==='ArrowRight')next=(i+1)%steps.length;if(e.key==='ArrowLeft')next=(i+steps.length-1)%steps.length;if(e.key==='Home')next=0;if(e.key==='End')next=steps.length-1;if(next!==undefined){e.preventDefault();showStep(next,true);}});});
document.querySelectorAll('.dialog-close,.dialog-done').forEach(b=>b.addEventListener('click',()=>closeDialog()));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();}});document.querySelector('#year').textContent=new Date().getFullYear();
const themeToggle=document.querySelector('#theme-toggle');function updateThemeControl(){const dark=document.documentElement.dataset.theme==='dark';themeToggle.setAttribute('aria-pressed',String(dark));document.querySelector('#theme-icon').textContent=dark?'☀':'☾';document.querySelector('#theme-label').textContent=dark?'Light mode':'Dark mode';themeToggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');}
themeToggle.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';const apply=()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('portfolio-theme',theme);}catch{}updateThemeControl();};if(window.motionTheme)motionTheme(apply,themeToggle);else apply();});updateThemeControl();render(false);showStep(0,false,false);
// Display each supplied logo through its own viewport, omitting the two unwanted icons.
const toolLogos=[['CapCut',60,119],['Higgsfield',283,100],['AI creation tool',390,116],['ElevenLabs',505,78],['HeyGen',588,110],['Slack',703,99],['Notion',803,102],['Zapier',1010,100],['ChatGPT',1110,114],['Google Flow',0,110,'assets/google-flow-logo.webp']];
toolLogos.forEach(([name,x,width,source])=>{const item=document.createElement('div');item.className=source?'tool-logo flow-logo':'tool-logo';item.setAttribute('role','img');item.setAttribute('aria-label',name);item.title=name;item.style.setProperty('--logo-x',x);item.style.setProperty('--logo-width',width);const art=document.createElement('div');art.className=source?'flow-artwork':'logo-artwork';if(source){const image=document.createElement('img');image.src=source;image.alt='';image.width=256;image.height=256;art.append(image);}item.append(art);document.querySelector('.tools-row').append(item);});
if(!reducedMotion.matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entrance(entry.target,22);observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.section-heading,.about,.tools,.footer-main').forEach(e=>observer.observe(e));}


dialog.addEventListener('close',()=>{clearProjectMedia();if(history.state?.pushed)history.back();else if(adFromHash())history.replaceState(null,'',location.pathname+location.search);syncPreviews();});
addEventListener('popstate',()=>{const p=adFromHash();if(p){if(!dialog.open||filtered()[current]!==p){selectProject(p);openProject();}}else if(dialog.open)closeDialog();});
function stepProject(direction){const count=filtered().length;if(count<=1)return;current=(current+direction+count)%count;render();openProject();}
document.querySelector('#dialog-prev').addEventListener('click',()=>stepProject(-1));document.querySelector('#dialog-next').addEventListener('click',()=>stepProject(1));
dialog.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();stepProject(e.key==='ArrowRight'?1:-1);}});
document.querySelector('#copy-link').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(location.origin+location.pathname+location.hash);b.textContent='Link copied';}catch{b.textContent='Copy failed';}clearTimeout(b.reset);b.reset=setTimeout(()=>{b.textContent='Copy link';},2000);});
// Silent hook previews: the centre card loops the first 4 seconds of its ad while the gallery is on screen.
// Skipped for reduced motion and data saver; one ~150 KB clip loads at a time.
function cardPreview(card,p){let v=card.querySelector('.craft-preview');if(!v&&p?.preview){v=document.createElement('video');v.className='craft-thumbnail craft-preview';v.muted=true;v.loop=true;v.playsInline=true;v.disablePictureInPicture=true;v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.preload='auto';v.src=p.preview;v.addEventListener('playing',()=>v.classList.add('is-playing'));v.addEventListener('error',()=>v.remove(),{once:true});const image=card.querySelector('img.craft-thumbnail');if(image)image.after(v);else card.prepend(v);}return v;}
function syncPreviews(){const list=filtered(),live=galleryVisible&&!document.hidden&&!dialog.open&&!reducedMotion.matches&&!navigator.connection?.saveData;cards.forEach((card,index)=>{const play=live&&index===current,v=play?cardPreview(card,list[index]):card.querySelector('.craft-preview');if(!v)return;if(play){if(v.paused)v.play().catch(()=>{});}else if(!v.paused||v.classList.contains('is-playing')){v.pause();v.classList.remove('is-playing');v.currentTime=0;}});}
new IntersectionObserver(([entry])=>{galleryVisible=entry.isIntersecting;syncPreviews();},{threshold:.4}).observe(stage);
new IntersectionObserver(([entry])=>{processVisible=entry.isIntersecting;syncProcess();},{threshold:.25}).observe(processStage);
document.addEventListener('visibilitychange',syncProcess);dialog.addEventListener('close',syncProcess);
// Fetch the other steps' images just before the section is reached, so switching steps is instant.
new IntersectionObserver(([entry],o)=>{if(!entry.isIntersecting)return;o.disconnect();for(const m of processVisuals.map(v=>v()).join('').matchAll(/assets\/process\/[\w.-]+/g))new Image().src=m[0];},{rootMargin:'600px'}).observe(processStage);
document.addEventListener('visibilitychange',syncPreviews);reducedMotion.addEventListener('change',syncPreviews);



const header=document.querySelector('.header'),menuToggle=document.querySelector('#menu-toggle'),navigation=document.querySelector('#site-navigation'),compactNavigation=matchMedia('(max-width: 980px)');
function setMenu(open,returnFocus=false){header.dataset.menuOpen=String(open);menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');document.querySelector('#menu-label').textContent=open?'Close':'Menu';if(open)entrance(navigation,8);if(returnFocus)menuToggle.focus({preventScroll:true});}
header.classList.add('menu-ready');setMenu(false);
menuToggle.addEventListener('click',()=>setMenu(header.dataset.menuOpen!=='true'));
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{if(compactNavigation.matches)setMenu(false,true);}));
header.addEventListener('keydown',event=>{if(event.key==='Escape'&&compactNavigation.matches&&header.dataset.menuOpen==='true'){event.preventDefault();setMenu(false,true);}});
compactNavigation.addEventListener('change',()=>{if(compactNavigation.matches&&navigation.contains(document.activeElement))setMenu(false,true);else setMenu(false);});
document.addEventListener('click',event=>{if(compactNavigation.matches&&header.dataset.menuOpen==='true'&&!header.contains(event.target))setMenu(false);});
// Opened from a shared ad link: show that ad.
{const linked=adFromHash();if(linked){selectProject(linked);document.querySelector('#work').scrollIntoView();openProject();}}
