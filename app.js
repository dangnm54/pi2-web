let S;
// Prices and flavours from maisonmarou.com, checked 29 Dec 2026
const BARS=[
 {id:"bt",file:"ben-tre",name:"Bến Tre 55%",fl:"Coconut milk",region:"Mekong Delta",taste:["Sweet"],extra:["Creamy coconut"],note:"Creamy and sweet, an easy first dark bar.",col:"#8ea83a"},
 {id:"ld",file:"lam-dong",name:"Lâm Đồng 64%",fl:"Arabica coffee",region:"Central Highlands",taste:["Bitter"],extra:["Coffee"],note:"Cacao with Dalat Arabica, for coffee drinkers.",col:"#1d7f86"},
 {id:"dl",file:"dak-lak",name:"Đắk Lắk 66%",fl:"Pepper & pinch of salt",region:"Central Highlands",taste:["Spicy","Adventurous","Bitter"],extra:["Spice & salt"],note:"Nutty cacao with white pepper and sea salt.",col:"#8a6ba8"},
 {id:"tg",file:"tien-giang",name:"Tiền Giang 68%",fl:"Mekong kumquat",region:"Mekong Delta",taste:["Tangy","Sweet"],extra:["Fruit"],note:"Bright kumquat with warm spicy cacao.",col:"#d9822b"},
 {id:"dn",file:"dong-nai",name:"Đồng Nai 68%",fl:"Mint & orange",region:"Southeast Vietnam",taste:["Tangy","Adventurous"],extra:["Fresh mint","Fruit"],note:"Sweet orange and fresh mint, smooth finish.",col:"#4f8f3a"},
 {id:"br",file:"ba-ria",name:"Bà Rịa 69%",fl:"Ginger & lime",region:"Southeast coast",taste:["Spicy","Tangy","Adventurous"],extra:["Spice & salt","Fruit"],note:"Ginger heat with a sharp lime lift.",col:"#c9453a"}
].map(b=>({...b,price:170000,img:`assets/${b.file}.webp`}));
const BOX={id:"box",name:"6-Flavour Gift Box",fl:"All six bars, 6 × 80g",price:1080000,img:"assets/box-xmas.jpg",note:"All six origins and flavours in one box."};
const pimg=p=>`<img src="${p.img}" alt="${p.name}" loading="lazy">`;

const AGE=["< 25","25 – 34","35 – 44","45+"], GENDER=["Male","Female","Prefer not to say"];
const LIFE={"Cosy homebody":["Sweet","Bitter"],"Adventurous traveller":["Spicy","Tangy","Adventurous"]};
const TASTE=["Sweet","Bitter","Tangy","Spicy","Adventurous","Not sure"];
const EXTRA=["Fruit","Creamy coconut","Coffee","Spice & salt","Fresh mint","Surprise me"];
const BOXES=["Navy","Red","Green","Cream"];
const RIBBON={Red:"#d2453b",Gold:"#d9a520",Green:"#3c8a4e",Navy:"#2b3270",Cream:"#f3e6c4"};
const TAGS=["All the best!","Happy birthday!","Much love!"];
const GREET=["Coucou, c'est Cacou!","Hi, I'm Cacou!","Xin chào, mình là Cacou!"];

/* ---------- art ---------- */
const svg=(vb,body,cls="")=>`<svg viewBox="${vb}" ${cls} aria-hidden="true">${body}</svg>`;
const art=(n,cls="")=>`<img src="assets/art/${n}.webp" alt="" ${cls?`class="${cls}"`:""}>`;
const ART={Sweet:"sweet",Bitter:"bitter",Tangy:"tangy",Spicy:"spicy",Adventurous:"adventurous",Fruit:"fruit","Creamy coconut":"coconut",Coffee:"coffee","Spice & salt":"salt","Fresh mint":"mint","Surprise me":"gift",treat:"treat",gift:"box-stack",chef:"chef",parcel:"parcel",truck:"truck",card:"card",wallet:"wallet",bank:"bank"};
const icon=k=>ART[k]?art(ART[k],"ic-art"):svg("0 0 64 64",`<path d="M23 24a9 9 0 1 1 13 8c-3 2-4 4-4 9" fill="none" stroke="#1f2456" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="50" r="3.5" fill="#1f2456"/>`);
const UI={person:"M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM3 22c0-5 4-7 9-7s9 2 9 7",phone:"M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z",mail:"M3 5h18v14H3ZM3 6l9 7 9-7",pin:"M12 22c-5-6-7-9-7-13a7 7 0 0 1 14 0c0 4-2 7-7 13ZM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",cal:"M4 5h16v16H4ZM4 10h16M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2M14 17h2",help:"M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H4ZM20 13h-3v6h3ZM18 19c0 2-2 3-5 3",chat:"M4 20l1.500-4.500A8 8 0 1 1 8.500 18.500ZM9 10c0 3 3 5.500 5 5.500l1-1.500",lock:"M5 11h14v10H5ZM8 11V8a4 4 0 0 1 8 0v3M12 15v3",leaf:"M5 19C3 10 10 4 20 4c0 10-6 17-15 15ZM5 19L15 9",ribbon:"M12 10C6 2 2 9 8 11M12 10c6-8 10-1 4 1M11 11L6 21M13 11l5 10M12 12a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3Z",tag:"M3 12V3h9l9 9-9 9ZM8 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",edit:"M4 20l1-5L16 4l4 4L9 19ZM13 7l4 4"};
const ui=k=>svg("0 0 24 24",`<path d="${UI[k]}"/>`,'class="u"');
const SCENE={"Cosy homebody":"life-home","Adventurous traveller":"life-travel"};
/* gift mock-ups (locked design): one ready picture per box + ribbon colour; only the chosen bar and the tag text are drawn on top */
const barBox=b=>`<svg viewBox="580 234 848 1586" width="1" height="1" preserveAspectRatio="none"><image href="${b.img}" width="2048" height="2048"/></svg>`;
const onFace=(tl,tr,bl,b)=>{const d="M"+[tl,tr,[tr[0]+bl[0]-tl[0],tr[1]+bl[1]-tl[1]],bl].join("L")+"Z";return `<path d="${d}" fill="#0006" transform="translate(4 4)"/><g transform="matrix(${tr[0]-tl[0]} ${tr[1]-tl[1]} ${bl[0]-tl[0]} ${bl[1]-tl[1]} ${tl[0]} ${tl[1]})">${barBox(b)}</g>`};
const tagText=(s,x,y,rot,size)=>{if(s.length>=12)size*=.8;const w=s.split(" "),m=Math.ceil(w.length/2),l=[w.slice(0,m).join(" "),w.slice(m).join(" ")].filter(Boolean);return `<g transform="translate(${x} ${y}) rotate(${rot})" font-family="Patrick Hand,cursive" font-size="${size}" fill="#3a1a12" text-anchor="middle">${l.map((s,i)=>`<text y="${(i-(l.length-1)/2)*size*.95+size*.3}">${s}</text>`).join("")}</g>`};
function mockArt(six,box,rib,tag,p){
 const [w,h]=six?[530,444]:[404,396];
 let s=`<image href="assets/gift/${six?"box":"bar"}-${box.toLowerCase()}-${rib.toLowerCase()}.webp" width="${w}" height="${h}"/>`;
 if(six)s+=tagText(tag,454,248,-18,22);
 else s+=onFace([13,41],[169,21],[62,340],p)+`<defs><linearGradient id="sheen" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a1800" stop-opacity=".3"/></linearGradient></defs><path d="M13 41L169 21L218 320L62 340Z" fill="url(#sheen)"/>`+tagText(tag,322,158,-22,17);
 return svg(`0 0 ${w} ${h}`,s);
}
const giftArt=(p=item())=>mockArt(p===BOX,S.sleeve,S.ribbon,S.tag,p);
/* ---------- app ---------- */
const fresh=()=>({step:0,ask:false,order:"",placed:null,pay:"card",age:"25 – 34",gender:"Prefer not to say",life:"Cosy homebody",taste:"Sweet",extra:"Surprise me",budget:500000,pick:null,sleeve:"Navy",ribbon:"Red",tag:TAGS[0],msg:""});
S=fresh();
const vnd=n=>n.toLocaleString("en-US")+" VND";
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// Simulated recommender: taste +3, extra +2, lifestyle +1
const lifeHit=b=>b.taste.some(x=>LIFE[S.life].includes(x));
const score=b=>(b.taste.includes(S.taste)?3:0)+(b.extra.includes(S.extra)?2:0)+(lifeHit(b)?1:0);
const ranked=()=>[...BARS].sort((a,b)=>score(b)-score(a));
const best=()=>S.budget>=BOX.price?BOX:ranked()[0];
const item=()=>S.pick?[...BARS,BOX].find(p=>p.id===S.pick):best();
const fee=p=>p.price>800000?0:15000;
const date=()=>new Date(Date.now()+864e5).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});

const btn=(k,v,body,cls="opt")=>`<button class="${cls}" data-k="${k}" data-v="${v}" aria-pressed="${String(S[k])===String(v)}">${body}</button>`;
const chips=(k,list,art,cls="opt")=>`<div class="row${art===icon?" icons":""}">${list.map(v=>btn(k,v,(art?art(v):"")+v,cls)).join("")}</div>`;
const swatches=()=>`<div class="row">${BOXES.map(n=>`<button class="swatch" data-k="sleeve" data-v="${n}" aria-label="${n}" aria-pressed="${S.sleeve===n}">${art("wrap-"+n.toLowerCase())}</button>`).join("")}</div>`;
const ribbons=()=>`<div class="row">${Object.keys(RIBBON).map(n=>`<button class="swatch rb" data-k="ribbon" data-v="${n}" aria-label="${n}" aria-pressed="${S.ribbon===n}">${art("ribbon-"+n.toLowerCase())}</button>`).join("")}</div>`;
const nav=(label,cls="")=>`<div class="actions"><button class="back" data-go="${S.step-1}">← Back</button><button class="btn ${cls}" data-go="${S.step+1}">${label||"Next →"}</button></div>`;
const STEPS=["Discover","Budget","Gift Shape","Personalise","Preview","Confirm"];
const bar=()=>{const now=Math.min(S.step,6);return `<ol class="steps">${STEPS.map((n,i)=>`<li data-n="${i+1}" class="${i+1<now?"done":i+1===now?"now":""}">${n}</li>`).join("")}</ol>`};
const exit=()=>`<div class="exit">${S.ask?`<span>Exit and clear your choices?</span><button class="yes" data-go="0">Yes, exit</button><button data-ask="">Keep going</button>`:`<button ${S.step>6?'data-go="0"':'data-ask="1"'}>✕ Exit</button>`}</div>`;
const BUBBLE=[null,"A few easy questions about them!","A little treat or a grand gesture?","Voilà, I've found matches for your special someone!","Now let's dress up your chocolate!","A gift chosen for them, with a story in every bar!","Almost there! One last check.","Merci! Your demo gift is on its way!"];
const frame=(title,sub,body)=>`${art("corner-r","deco l")}${art("corner-r","deco r")}${exit()}${bar()}<div class="layout"><aside class="side"><h1>${title}</h1><p>${sub}</p><div class="bubble"><span>${BUBBLE[S.step]}</span></div><img class="mascot" src="assets/art/cacou.webp" alt="Cacou"></aside><section>${body}</section></div>`;
const card=(p,rec)=>`<button class="card" data-k="pick" data-v="${p.id}" aria-pressed="${item().id===p.id}">${rec?`<span class="tag">★ Recommended</span>`:""}${pimg(p)}<h3>${p.name}</h3><small><b>${p.fl}</b></small><small>${p.note}</small><b>${vnd(p.price)}</b><span class="sel">${item().id===p.id?"✓ Selected":"Select"}</span></button>`;
const why=p=>{
 if(p===BOX)return "Your budget covers the full box, so they can try all six flavours and find a favourite.";
 const r=[];
 if(p.taste.includes(S.taste))r.push(`they like ${S.taste.toLowerCase()} flavours`);
 if(p.extra.includes(S.extra))r.push(`you added “${S.extra.toLowerCase()}”`);
 if(lifeHit(p))r.push(`it suits the “${S.life.toLowerCase()}” type`);
 return r.length?`${p.name} fits because ${r.join(" and ")}.`:`${p.name} is your own pick. A nice surprise!`;
};
const row=b=>`<div class="choco">${svg("538 219 898 1644",`<image href="${b.img}" width="2048" height="2048"/>`)}<div><b style="color:${b.col}">${b.name} · ${b.fl}</b><br>${b.note}</div><ul><li>📍 ${b.region}</li><li>🌱 ${b.fl}</li><li>🍫 ${b.name.split(" ").pop()} cacao</li></ul></div>`;

const VIEWS=[
()=>`<div class="banner">${art("hero-hills","hills")}${art("hero-left","side-l")}${art("hero-right","side-r")}<div class="hero"><img class="mascot" src="assets/art/cacou.webp" alt="Cacou"><div class="bubble" id="greet"><span>${GREET[greet]}</span></div><div><p class="lead">You know them, I know chocolate.<br>Together, let's find the perfect gift!</p><button class="btn brown" data-go="1">✦ Find Their Chocolate Match →</button></div></div></div>
<div class="grid">${[BOX,...BARS].map(p=>`<div class="card">${pimg(p)}<h3>${p.name}</h3><small>${p.fl}</small><b>${vnd(p.price)}</b></div>`).join("")}</div>`,

()=>frame("Find their chocolate match","A few simple questions, and Cacou will help you create a thoughtful gift.",
`<div class="two"><div><h2>1. Who are we surprising?</h2><p>Age group</p>${chips("age",AGE)}<p>Gender (optional)</p>${chips("gender",GENDER,v=>({Male:"♂ ",Female:"♀ "})[v]||"")}</div><div><h2>2. What's their lifestyle like?</h2>${chips("life",Object.keys(LIFE),v=>art(SCENE[v]),"opt scene")}</div></div>
<div class="two"><div><h2>3. What's their taste?</h2>${chips("taste",TASTE,icon)}</div><div><h2>4. A little something extra?</h2>${chips("extra",EXTRA,icon)}</div></div>${nav()}`),

()=>frame("Your gifting budget","We'll recommend within your range.",
`<div class="center"><h2>What's your gifting budget?</h2><div class="row">${[[170000,"treat","One bar: a sweet treat",S.budget<BOX.price],[BOX.price,"gift","6-bar box: a grand gesture",S.budget>=BOX.price]].map(([v,k,l,on])=>`<button class="opt big" data-k="budget" data-v="${v}" aria-pressed="${on}">${icon(k)}<b>${vnd(v)}</b><br>${l}</button>`).join("")}</div>
<input type="range" min="170000" max="1500000" step="10000" value="${S.budget}" aria-label="Budget in VND"><p><span class="amount" id="amt">${vnd(S.budget)}</span></p></div>${nav()}`),

()=>frame("Your chocolate matches","Ranked for their taste, lifestyle and your budget.",
`<div class="grid">${(S.budget>=BOX.price?[BOX,...ranked()]:[...ranked(),BOX]).map(p=>card(p,p.id===best().id)).join("")}</div>${nav()}`),

()=>frame("Make it personal","Add a personal touch to make the gift more special.",
`<div class="two"><div><div class="stage">${giftArt()}</div></div><div><h2>1. Box design colour</h2>${swatches()}<h2>2. Ribbon</h2>${ribbons()}<h2>3. Gift tag</h2>${chips("tag",TAGS,null,"opt gt")}<h2><label for="msg">4. Your message</label></h2><textarea id="msg" rows="3" maxlength="120" placeholder="Write a short message (up to 120 characters)">${esc(S.msg)}</textarea></div></div>${nav()}`),

()=>{const p=item();return frame("Unbox your gift","Your personalised recommendation, with flavour notes, cacao origins and why it suits them.",
`<div class="two"><div><div class="stage">${giftArt()}</div>${S.msg?`<div class="panel">“${esc(S.msg)}”</div>`:""}</div><div><div class="panel why"><div><h2>✦ Why this gift is a great match</h2><p>${why(p)}</p></div>${art("why")}</div><div class="panel"><h2>Your chocolate selection</h2>${(p===BOX?BARS:[p]).map(row).join("")}</div><div class="panel heritage">${art("heritage")}<div><h2>Our cacao heritage</h2><p>Single-origin cacao from southern Vietnam, made into bars by Maison Marou.</p></div></div></div></div>${nav("Next: Confirm & Deliver →","brown")}`)},

()=>{const p=item(),field=(i,v)=>`<div class="field">${ui(i)}<span>${v}</span></div>`;
const person=(h,n,ph,m)=>`<div><h2>${h}</h2>${field("person",n)}${field("phone",ph)}${field("mail",m)}</div>`;
return frame("Confirm & deliver","Review the gift and send it on its way.",
`<div class="conf"><div class="panel sum"><div class="head"><h2>Your Marou gift</h2><button class="edit" data-go="4">${ui("edit")}Edit</button></div><hr>
<div class="prod">${giftArt()}<div><h3>${p.name}</h3><b class="price">${vnd(p.price)}</b><div class="chip">${p===BOX?"All six origins to discover":p.note}</div>
<div class="info">${ui("leaf")}<div><b>Flavour:</b><br>${p.fl}</div></div><div class="info"><i class="dot" style="background:${RIBBON[S.ribbon]}"></i><div><b>Personalisation:</b><br>Box: ${S.sleeve}<br>Ribbon: ${S.ribbon}<br>Gift tag: “${S.tag}”</div></div></div></div><hr>
<div class="money"><span>Subtotal</span><span>${vnd(p.price)}</span><span>Delivery (Hồ Chí Minh)</span><span>${fee(p)?vnd(fee(p)):"Free"}</span></div><hr><div class="total"><span>Total</span><span>${vnd(p.price+fee(p))}</span></div></div>
<div><div class="panel ppl">${person("1. Sender (you)","Nguyễn Minh Anh","09xx xxx 001","minhanh@example.com")}${person("2. Recipient","Trần Thu Hà","09xx xxx 002","thuha@example.com")}</div>
<div class="panel"><h2>3. Delivery details</h2>${field("pin","123 Nguyen Hue, District 1, HCMC")}${field("cal",date())}</div>
<div class="panel payp"><h2>4. Payment</h2><div class="pays">${[["card","Credit / Debit card"],["wallet","E-wallet (MoMo, ZaloPay)"],["bank","Bank transfer"]].map(([k,l])=>btn("pay",k,`<i class="radio"></i>`+icon(k)+l,"")).join("")}</div>
<div class="secure">${art("cards")}<span>${ui("lock")}Secure payment & data protection</span></div></div></div></div>${nav("Confirm demo order →","red")}`)},

()=>{const p=item(),line=(i,h)=>`<div class="info">${ui(i)}<div>${h}</div></div>`;
const placed=S.placed.toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",hour12:true});
return frame("Order confirmed!","Thank you for choosing a Marou gift. This is a demo: nothing was ordered or charged.",
`<div class="panel done"><div class="okhead"><i class="tick">✓</i><div><h2>Your demo order has been confirmed!</h2><span class="ono">Order no. <b>${S.order}</b></span><span>Placed on ${placed}</span></div></div>
<div class="dgrid"><div class="box prod">${giftArt()}<div><h3>${p.name}</h3><b class="price">${vnd(p.price+fee(p))}</b>${line("leaf",`<b>Box:</b> ${S.sleeve}`)}${line("ribbon",`<b>Ribbon:</b> ${S.ribbon}`)}${line("tag",`<b>Gift tag:</b> “${S.tag}”`)}</div></div>
<div class="box"><ul class="track">${[["chef","Preparing your order",1],["parcel","Order completed & packed",1],["truck","Your order is on the way!",0]].map(([k,l,ok],i)=>`<li class="${ok?"ok":""}">${icon(k)}${l}<b>${ok?"✓":""}</b></li>`).join("")}</ul></div>
<div><h3 class="ih">${ui("pin")}Delivery to</h3><p class="who">Trần Thu Hà</p><p class="who">123 Nguyen Hue, District 1, HCMC</p><h3 class="ih">${ui("cal")}Estimated arrival</h3><div class="when"><div><b>${date()}</b><br>(10:00 AM – 6:00 PM)</div></div></div>
<img class="map" src="assets/art/map.svg" alt="Delivery route"></div></div>
<div class="panel help">${ui("help")}<b>Need help?</b><span>Our team can help with your order, delivery or gifting questions.</span><button data-toast>${ui("mail")}Contact Support</button><button data-toast>${ui("chat")}Chat with Us</button></div>
<div class="actions end"><button class="back" data-go="6">← Back</button><button class="btn line" data-go="0">Continue shopping</button><button class="btn brown" data-toast>Track order →</button></div>`)}
];

let greet=0;
setInterval(()=>{greet=(greet+1)%3;const g=document.querySelector("#greet span");if(g)g.textContent=GREET[greet]},2500);
const app=document.getElementById("app");
function render(){app.className=S.step?"":"home";app.innerHTML=VIEWS[S.step]()}
/* one "demo only" panel for every mock button: sits above the footer, replays a bump on each click */
const box=document.getElementById("toast"),foot=document.querySelector("footer");
const lift=()=>{box.style.bottom=Math.max(0,innerHeight-foot.getBoundingClientRect().top)+14+"px"};
const hide=()=>box.classList.remove("on");
function toast(){
 box.querySelector("span").textContent="Demo only";lift();
 box.classList.remove("bump");void box.offsetWidth;box.classList.add("on","bump");
 clearTimeout(box.timer);box.timer=setTimeout(hide,3500);
}
box.querySelector("button").addEventListener("click",hide);
addEventListener("scroll",lift,{passive:true});addEventListener("resize",lift);
document.querySelector(".nav").addEventListener("click",e=>{if(e.target.closest(".menu>*,.pill,.tools>*"))toast()});
app.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 const d=b.dataset;
 if(d.toast!==undefined)return toast();
 if(d.go!==undefined){S.step=+d.go;S.ask=false;if(!S.step)S=fresh();if(S.step===7){S.order="MR-"+Math.floor(1e5+Math.random()*9e5);S.placed=new Date()}render();scrollTo(0,0);return}
 const y=scrollY;
 if(d.ask!==undefined){S.ask=!!d.ask;render();scrollTo(0,y);return}
 if(!d.k)return;
 S[d.k]=d.k==="budget"?+d.v:d.v;
 if(["budget","taste","extra","life"].includes(d.k))S.pick=null;
 render();scrollTo(0,y);
 app.querySelector(`[data-k="${d.k}"][data-v="${d.v}"]`)?.focus({preventScroll:true});
});
app.addEventListener("input",e=>{
 if(e.target.id==="msg")S.msg=e.target.value;
 if(e.target.type==="range"){S.budget=+e.target.value;S.pick=null;document.getElementById("amt").textContent=vnd(S.budget);
  app.querySelectorAll('[data-k="budget"]').forEach(b=>b.setAttribute("aria-pressed",(+b.dataset.v>=BOX.price)===(S.budget>=BOX.price)))}
});
render();
