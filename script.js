"use strict";
var INDUSTRY={
tech:{pre:["Nova","Byte","Quantum","Hyper","Meta","Cyber","Pixel","Vector"],suf:["ly","hub","stack","base","loop","forge","mind","ware"],tag:"tech"},
food:{pre:["Golden","Rustic","Fresh","Honey","Spice","Urban","Cozy","Daily"],suf:["Fork","Bite","Kitchen","Table","Cafe","Brew","Crumb","Plate"],tag:"food"},
fitness:{pre:["Iron","Peak","Pulse","Apex","Core","Forge","Vital","Summit"],suf:["Fit","Strong","Motion","Lab","Club","Works","Body","Lift"],tag:"fitness"},
fashion:{pre:["Velvet","Noir","Atelier","Maison","Silk","Ivory","Rouge","Luxe"],suf:["Thread","Wear","Studio","Label","Mode","Chic","Line","Form"],tag:"fashion"},
finance:{pre:["Prime","Trust","Capital","Apex","Secure","North","Crest","Summit"],suf:["Fin","Wealth","Ledger","Vault","Bridge","Point","Group","Partners"],tag:"finance"},
creative:{pre:["Wild","Bright","Paper","Studio","Neon","Craft","Bold","Open"],suf:["Canvas","Works","Lab","Collective","House","Makers","Frame","Spark"],tag:"creative"},
general:{pre:["Bright","Prime","North","Blue","Ever","True","Grand","Clear"],suf:["Works","Point","Bridge","Nest","Path","Mark","Stone","Wave"],tag:"general"}
};
var STYLE={
modern:{pre:["Get","Try","Go","Neo","Zy","Ky","Vy"],suf:["ly","io","fy","zo","ra","mi","qo"],blend:true},
classic:{pre:["The","House of",""],suf:[" & Co."," Brothers"," Group"," Associates"," Sons"],blend:false},
playful:{pre:["Happy","Zippy","Bouncy","Sunny","Wiggly","Peppy"],suf:["Pop","Joy","Bee","Fox","Panda","Loop"],blend:true},
premium:{pre:["Maison","Atelier","Noir","Or","Velours","Aurelia"],suf:["Luxe","Royale","Prestige","Elite","Grande"],blend:false}
};
function el(id){return document.getElementById(id)}
function cap(s){return s?s[0].toUpperCase()+s.slice(1):s}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function clean(s){return s.trim().replace(/[^a-zA-Z0-9 ]/g,"")}
function favorites(){try{return JSON.parse(localStorage.getItem("tousi149")||"[]")}catch(e){return[]}}
function saveFavs(f){localStorage.setItem("tousi149",JSON.stringify(f))}
var current=[];
function generate(){
  var kw=clean(el("keyword").value),kw2=clean(el("keyword2").value);
  if(kw.length<2){el("err").textContent="Enter a keyword of at least 2 letters.";el("keyword").focus();return}
  el("err").textContent="";
  var ind=INDUSTRY[el("industry").value],sty=STYLE[el("style").value],want=Number(el("count").value);
  var names=new Set(),guard=0;
  while(names.size<want&&guard++<600){
    var mode=Math.floor(Math.random()*6),name="";
    var K=cap(kw.replace(/ /g,"")),K2=kw2?cap(kw2.replace(/ /g,"")):"";
    if(mode===0)name=pick(ind.pre)+K;
    else if(mode===1)name=K+pick(ind.suf);
    else if(mode===2)name=pick(sty.pre)+K+pick(sty.suf).trim();
    else if(mode===3&&K2)name=K+K2;
    else if(mode===4&&sty.blend)name=K.slice(0,Math.max(2,Math.ceil(K.length*0.6)))+pick(sty.suf);
    else name=pick(ind.pre)+" "+K+(el("style").value==="classic"?pick(sty.suf):"");
    name=name.replace(/\s+/g," ").trim();
    if(name.length>=3&&name.length<=28)names.add(name);
  }
  current=Array.from(names);
  el("resultsTitle").textContent="Ideas for '"+kw+"' ("+current.length+")";
  render();
}
function render(){
  var favs=favorites(),grid=el("results");grid.innerHTML="";
  current.forEach(function(name){
    var d=document.createElement("div");d.className="name";
    var h=document.createElement("h3");h.textContent=name;
    var p=document.createElement("p");p.textContent=name.toLowerCase().replace(/[^a-z0-9]/g,"")+".com (check availability)";
    var row=document.createElement("div");row.className="row";
    var fb=document.createElement("button");var isFav=favs.indexOf(name)>=0;
    fb.textContent=isFav?"Favorited":"Favorite";if(isFav)fb.className="fav";
    fb.onclick=function(){var f=favorites();if(f.indexOf(name)>=0)f=f.filter(function(x){return x!==name});else f.push(name);saveFavs(f);render()};
    var cb=document.createElement("button");cb.textContent="Copy";
    cb.onclick=function(){
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(name).then(function(){cb.textContent="Copied";setTimeout(function(){cb.textContent="Copy"},1200)});
      else{var ok=false;try{var t=document.createElement("textarea");t.value=name;document.body.appendChild(t);t.select();ok=document.execCommand&&document.execCommand("copy");t.remove()}catch(e){ok=false}cb.textContent=ok?"Copied":"Copy failed - select manually";setTimeout(function(){cb.textContent="Copy"},1600)}
    };
    row.appendChild(fb);row.appendChild(cb);d.appendChild(h);d.appendChild(p);d.appendChild(row);grid.appendChild(d);
  });
  var ul=el("favs");ul.innerHTML="";
  favs.forEach(function(name){
    var li=document.createElement("li");var s=document.createElement("span");s.textContent=name;
    var b=document.createElement("button");b.textContent="Remove";
    b.onclick=function(){saveFavs(favorites().filter(function(x){return x!==name}));render()};
    li.appendChild(s);li.appendChild(b);ul.appendChild(li);
  });
  el("favEmpty").style.display=favs.length?"none":"block";
}
el("generate").onclick=generate;el("regen").onclick=generate;
el("keyword").addEventListener("keydown",function(e){if(e.key==="Enter")generate()});
el("keyword").value="brew";generate();render();
