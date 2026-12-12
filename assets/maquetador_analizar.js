/* Maquetador de documentos · Análisis
   Convierte lo leído en un modelo editable:
   {cover:{title,sub,data[],img}, blocks:[ {k:'p',role,t} | {k:'fig',layout,cols,items[]} | {k:'table',rows} ], ...}
   role: h1 (Titular), h2 (Subtítulo), text, list, olist, web (enlace), del (eliminado) */
'use strict';
var Analizar=(function(){

function wmode(vals){var c={},best=null;vals.forEach(function(v){var k=Math.round(v[0]*2)/2;c[k]=(c[k]||0)+v[1];if(best===null||c[k]>c[best])best=k});return best}
function pct(a,p){if(!a.length)return 0;a=a.slice().sort(function(x,y){return x-y});return a[Math.min(a.length-1,Math.floor(a.length*p))]}
var URLRX=/^(https?:\/\/|www\.)\S+$/i;
var BUL=/^\s*[-–—•·▪●○◦*►✓]\s*(?=\S)/,NUM=/^\s*\(?\d{1,2}[.)º]\s+\S/,HNUM=/^\s*(\d{1,2}(?:\.\d{1,2})*)\s*[.)º]?\s*[-–:]?\s*(?=[^\d\s.,])/;
var ACR=['CNC','MDF','DM','PVC','ABS','HPL','LED','IVA','ISO','CAD','CAM','ENG','UE','PDF','EEUU','DIN','UNE','EPI','EPIS','ESO','FP','CFGS','CFGM','IA','3D','2D'];
function fixCaps(t){
  if(/[a-záéíóúñü]/.test(t)||!/[A-ZÁÉÍÓÚÑÜ]{3}/.test(t))return t;
  var s=t.toLowerCase().replace(/[a-záéíóúñü0-9]+/gi,function(w){var u=w.toUpperCase();return ACR.indexOf(u)>=0?u:w});
  return s.replace(/^([^a-záéíóúñü]*)([a-záéíóúñü])/,function(m,a,b){return a+b.toUpperCase()});
}
function cleanHead(t){return t.replace(/\s*[–—-]\s*/g,function(m){return m.trim()==='-'?' - ':' – '}).replace(/\s+/g,' ').replace(/\s*:$/,'').trim()}

/* ---------- formato dentro del párrafo ---------- */
/* runs = [{s,b,i,href}] */
function normRuns(segs,paraBold){
  if(!segs||!segs.length)return null;
  var out=[];
  segs.forEach(function(g){
    var t=String(g.s||'').replace(/\s+/g,' ');if(!t)return;
    var r={s:t,b:!!g.b&&!paraBold,i:!!g.i,href:g.href||null},p=out[out.length-1];
    if(p&&/ $/.test(p.s)&&/^ /.test(r.s))r.s=r.s.slice(1);
    if(!r.s)return;
    if(p&&p.b===r.b&&p.i===r.i&&p.href===r.href)p.s+=r.s;else out.push(r);
  });
  if(out.length){out[0].s=out[0].s.replace(/^ +/,'');out[out.length-1].s=out[out.length-1].s.replace(/ +$/,'')}
  return out.filter(function(r){return r.s});
}
function runsText(r){return r.map(function(x){return x.s}).join('')}
function hasFmt(r){return !!r&&r.some(function(x){return x.b||x.i||x.href})}
function cutRuns(r,n){r=r.map(function(x){return Object.assign({},x)});while(n>0&&r.length){var x=r[0];if(x.s.length<=n){n-=x.s.length;r.shift()}else{x.s=x.s.slice(n);n=0}}return r}
function words(t){return (t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(function(w){return w.length>=3})}
function sim(a,b){var A=words(a),B=words(b);if(!A.length||!B.length)return 0;var n=0;A.forEach(function(w){if(B.indexOf(w)>=0)n++});return n/Math.min(A.length,B.length)}

/* ---------- PDF: piezas → líneas → párrafos ---------- */
function pdfToStream(R,warn){
  var pages=R.pages.map(function(P){return Object.assign({},P,{imgs:P.imgs.map(function(i){return Object.assign({},i)})})}),allLines=[];
  pages.forEach(function(P){
    var it=P.items.slice().sort(function(a,b){return a.base-b.base||a.x0-b.x0}),groups=[];
    it.forEach(function(i){var g=groups[groups.length-1];if(g&&Math.abs(i.base-g.base)<=Math.max(2,i.size*.35))g.items.push(i);else groups.push({base:i.base,items:[i]})});
    var lines=[];
    groups.forEach(function(g){
      g.items.sort(function(a,b){return a.x0-b.x0});
      var cur=null;
      g.items.forEach(function(i){
        if(/^\s*$/.test(i.s)){if(cur&&!/\s$/.test(cur.text)){cur.text+=' ';cur.segs.push({s:' '})}return}
        if(cur&&i.x0-cur.x1<i.size*2.2){var gap=i.x0-cur.x1;if(gap>i.size*.12&&!/\s$/.test(cur.text)&&!/^\s/.test(i.s)){cur.text+=' ';cur.segs.push({s:' '})}cur.text+=i.s;cur.segs.push({s:i.s,b:i.bold,i:i.ital,href:i.href});cur.x1=Math.max(cur.x1,i.x1);cur.w.push([i.size,i.s.length]);cur.bc+=i.bold?i.s.length:0;cur.n+=i.s.length}
        else{cur={pg:P.pg,text:i.s,segs:[{s:i.s,b:i.bold,i:i.ital,href:i.href}],x0:i.x0,x1:i.x1,base:g.base,w:[[i.size,i.s.length]],bc:i.bold?i.s.length:0,n:i.s.length};lines.push(cur)}
      });
    });
    lines.forEach(function(l){l.text=l.text.replace(/\s+/g,' ').trim();l.size=wmode(l.w)||10;l.bold=l.bc>l.n/2;l.top=l.base-l.size*.8;l.bot=l.base+l.size*.25});
    P.lines=lines.filter(function(l){return l.text});
    allLines=allLines.concat(P.lines);
  });
  if(!allLines.length){warn.push('El PDF no tiene texto seleccionable: parece escaneado. Solo se pueden recuperar las imágenes.');}
  var body=wmode(allLines.map(function(l){return [l.size,l.text.length]}))||11;
  var bodyLines=allLines.filter(function(l){return Math.abs(l.size-body)<1});
  var left=pct(bodyLines.map(function(l){return l.x0}),.1),right=pct(bodyLines.map(function(l){return l.x1}),.9);
  if(right-left<100){left=72;right=pages[0]?pages[0].w-72:523}
  /* cabeceras y pies repetidos, y números de página sueltos */
  var rep={};
  pages.forEach(function(P){P.lines.forEach(function(l){if(l.top<P.h*.08||l.bot>P.h*.92){var k=l.text.replace(/\d+/g,'#').toLowerCase();(rep[k]=rep[k]||{}).n=((rep[k]||{}).n||0)+1}})});
  pages.forEach(function(P){P.lines=P.lines.filter(function(l){
    var edge=l.top<P.h*.08||l.bot>P.h*.92;if(!edge)return true;
    var k=l.text.replace(/\d+/g,'#').toLowerCase();
    if(/^#?\s*(p[aá]g(ina)?\.?)?\s*#(\s*(de|\/)\s*#)?$/.test(k))return false;
    return !(pages.length>=3&&rep[k].n>=Math.max(3,pages.length*.4));
  })});
  var stream=[],W=right-left;
  pages.forEach(function(P){
    /* texto dibujado encima de una imagen: si la imagen es la original pasa a ser su pie; si es un recorte ya va dentro */
    P.lines=P.lines.filter(function(l){
      var cx=(l.x0+l.x1)/2,cy=(l.top+l.bot)/2,im=null;
      P.imgs.forEach(function(q){if(cx>q.x0+2&&cx<q.x1-2&&cy>q.top+2&&cy<q.bot-2&&l.x0>=q.x0-4&&l.x1<=q.x1+4)im=q});
      if(!im)return true;
      if(im.orig)im.capIn=(im.capIn?im.capIn+' ':'')+l.text;
      return false;
    });
    /* rótulos cortos justo encima de una imagen (p. ej. «RECIBIDOR», «ESPEJO») */
    P.lines=P.lines.filter(function(l){
      if(l.text.length>40||l.bold||l.size>body*1.15||BUL.test(l.text))return true;
      var cx=(l.x0+l.x1)/2,best=null,bg=1e9,lim=l.text.length<=25?40:16;
      P.imgs.forEach(function(im){var gap=im.top-l.bot;if(gap>=-3&&gap<=lim&&gap<bg&&cx>=im.x0-5&&cx<=im.x1+5&&!im.capAbove){best=im;bg=gap}});
      if(best){best.capAbove=l.text;return false}
      return true;
    });
    /* texto al lado de una imagen (tablas imagen | texto) */
    P.imgs.forEach(function(im){im.sideLines=[]});
    var main=[];
    P.lines.forEach(function(l){
      var best=null,ov=0;
      P.imgs.forEach(function(im){
        if(im.x1<=l.x0+3&&im.x0<l.x0&&l.top<im.bot+4&&l.bot>im.top-4&&l.x0-im.x1<W*.5){var o=Math.min(l.bot,im.bot)-Math.max(l.top,im.top);if(best===null||o>ov){best=im;ov=o}}
      });
      /* solo es texto lateral si la imagen no ocupa casi todo el ancho y el texto no vuelve al margen izquierdo */
      if(best&&best.x1-best.x0<W*.75)best.sideLines.push(l);else main.push(l);
    });
    var els=main.map(function(l){return {t:'L',l:l,top:l.top}}).concat(P.imgs.map(function(i){return {t:'I',i:i,top:i.top}}));
    els.sort(function(a,b){return a.top-b.top||(a.t==='I'?a.i.x0:a.l.x0)-(b.t==='I'?b.i.x0:b.l.x0)});
    var cur=null;
    function flush(){if(cur){stream.push(cur);cur=null}}
    function canJoin(p,l){
      if(!p||p.pg!==l.pg)return false;
      if(Math.abs(l.base-p.lastBase)<l.size*.5)return false;
      if(Math.abs(p.size-l.size)>.6||p.bold!==l.bold)return false;
      var gap=l.top-p.bot;if(gap>l.size*1.05||gap<-l.size)return false;
      if(BUL.test(l.text))return false;
      if(NUM.test(l.text)&&!/[a-záéíóúñ,]$/.test(p.lastLine))return false;
      if(p.lastX1<right-W*.18&&!/[,;:a-záéíóúñ]$/.test(p.lastLine))return false;
      if(Math.abs(l.x0-p.x0)>W*.25)return false;
      return true;
    }
    els.forEach(function(e){
      if(e.t==='I'){flush();var im=e.i;im.side=joinLines(im.sideLines,right);delete im.sideLines;if(im.capAbove)im.cap=im.capAbove;else if(im.capIn)im.cap=im.capIn;stream.push(im);return}
      var l=e.l;
      if(canJoin(cur,l)){cur.text+=' '+l.text;cur.segs=cur.segs.concat([{s:' '}],l.segs);cur.bot=l.bot;cur.nl++;cur.lastX1=l.x1;cur.lastBase=l.base;cur.lastLine=l.text;cur.x1=Math.max(cur.x1,l.x1);cur.cw.push([l.size,l.text.length])}
      else{flush();cur={k:'P',text:l.text,segs:l.segs.slice(),size:l.size,bold:l.bold,nl:1,pg:l.pg,top:l.top,bot:l.bot,x0:l.x0,x1:l.x1,lastX1:l.x1,lastBase:l.base,lastLine:l.text,cw:[[l.size,l.text.length]]}}
    });
    flush();
  });
  /* párrafos que siguen en la página siguiente */
  for(var i=1;i<stream.length;i++){
    var a=stream[i-1],b=stream[i];
    if(a.k==='P'&&b.k==='P'&&b.pg===a.pg+1&&!a.bold&&!b.bold&&Math.abs(a.size-b.size)<.6&&a.lastX1>=right-W*.18&&/^[a-záéíóúñ(]/.test(b.text)&&!/[.:!?]$/.test(a.text)){a.text+=' '+b.text;a.segs=a.segs.concat([{s:' '}],b.segs);a.nl+=b.nl;stream.splice(i,1);i--}
  }
  stream.forEach(function(e){if(e.k==='P')delete e.cw});
  return {stream:stream,textWmm:W*25.4/72,pages:pages.length};
}
function joinLines(ls,right){
  if(!ls||!ls.length)return '';
  ls.sort(function(a,b){return a.top-b.top});
  var out=[],cur='',prev=null;
  ls.forEach(function(l){
    if(prev&&(l.top-prev.bot>l.size*1.05||BUL.test(l.text))){out.push(cur);cur=''}
    cur+=(cur?' ':'')+l.text;prev=l;
  });
  if(cur)out.push(cur);
  return out.join('\n');
}

/* ---------- Clasificación común ---------- */
function analizar(R,opt){
  opt=opt||{};
  var warn=[],src=R.kind,textWmm=160,stream,npages=0;
  if(src==='pdf'){var x=pdfToStream(R,warn);stream=x.stream;textWmm=x.textWmm;npages=x.pages}
  else{stream=R.stream.map(function(e){return Object.assign({},e)});if(R.badImgs&&R.badImgs.length)warn.push('No se han podido leer '+R.badImgs.length+' imágenes (formato EMF/WMF u otro no admitido).')}
  stream.forEach(function(e){if(e.k==='P'){var r=normRuns(e.segs,false);delete e.segs;if(r&&r.length){e.text=runsText(r);e.runs=r}else e.text=e.text.replace(/\s+/g,' ').trim()}});
  stream=stream.filter(function(e){return e.k!=='P'||/[0-9A-Za-zÀ-ÿ]/.test(e.text)});
  var Ps=stream.filter(function(e){return e.k==='P'});
  var body=wmode(Ps.map(function(p){return [p.size,p.text.length]}))||11;
  /* tablas con imágenes → filas imagen | texto */
  var s2=[];
  stream.forEach(function(e){
    if(e.k!=='T'){s2.push(e);return}
    var hasImg=e.rows.some(function(r){return r.some(function(c){return c.imgs.length})});
    if(!hasImg){s2.push(e);return}
    e.rows.forEach(function(r){
      var imgs=[],txt=[];r.forEach(function(c){imgs=imgs.concat(c.imgs);if(c.text)txt.push(c.text)});
      imgs.forEach(function(im,j){im.pg=e.pg;if(j===0&&txt.length)im.side=txt.join('\n');s2.push(im)});
      if(!imgs.length&&txt.length)txt.forEach(function(t){s2.push({k:'P',text:t.replace(/\n/g,' '),size:body,bold:false,nl:1,pg:e.pg})});
    });
  });
  stream=s2;
  /* portada */
  var cover=null,firstPg=stream.filter(function(e){return e.pg===1}),hasMore=stream.some(function(e){return e.pg>1});
  var fp=firstPg.filter(function(e){return e.k==='P'}),maxS=Math.max.apply(0,fp.map(function(p){return p.size}).concat([0]));
  if(hasMore&&fp.length&&fp.length<=10&&maxS>=body*1.6){
    var big=fp.filter(function(p){return p.size>=maxS-.5});
    cover={title:big[0].text,sub:'',data:[],img:null};
    var rest=fp.filter(function(p){return p!==big[0]});
    var sub=rest.filter(function(p){return p.size>=body*1.3})[0];
    if(sub){cover.sub=sub.text;rest=rest.filter(function(p){return p!==sub})}
    cover.data=rest.map(function(p){return p.text});
    var ims=firstPg.filter(function(e){return e.k==='I'}).sort(function(a,b){return b.pw*b.ph-a.pw*a.ph});
    if(ims[0])cover.img=ims[0];
    stream=stream.filter(function(e){return e.pg!==1});
  }
  /* índice escrito a mano */
  var oldToc=false;
  if(opt.dropToc!==false){
    for(var i=0;i<stream.length;i++){
      var e=stream[i];
      if(e.k==='P'&&/^(índice|indice|índex|index|contenido|contenidos|sumario|tabla de contenidos?)\s*:?$/i.test(e.text.trim())){
        oldToc={pg:e.pg,lines:[]};var pgT=e.pg;
        /* se quita hasta el final de esa página (y la siguiente si sigue siendo una lista de títulos) */
        for(var j=i;j<stream.length&&stream[j].pg===pgT;j++){stream[j].oldToc=1;
          var tx=stream[j].text;if(j>i&&stream[j].k==='P'&&!/^[a-záéíóúñ]/.test(tx)&&(/^\s*\d/.test(tx)||(tx.length<=30&&!/:/.test(tx)&&!/ - /.test(tx))))oldToc.lines.push(tx)}
        break;
      }
    }
    stream=stream.filter(function(e){return !e.oldToc});
  }
  /* roles de los párrafos */
  var nHnum=0,nH1=0;
  stream.forEach(function(e){
    if(e.k!=='P')return;
    var t=e.text.trim(),len=t.length,r=e.size/body;
    var endsDot=/[^.]\.$/.test(t)&&!/^\d+\.?$/.test(t);
    var role='text';
    /* párrafo que es un enlace (casi todo su texto enlazado, o una dirección web) */
    var linked=e.runs?e.runs.reduce(function(n,x){return n+(x.href?x.s.length:0)},0):0;
    if(URLRX.test(t)&&!e.runs){e.runs=[{s:t,b:false,i:false,href:/^www\./i.test(t)?'http://'+t:t}];linked=t.length}
    if(e.hint!=='h1'&&e.hint!=='h2'&&linked>=len*.8)role='web';
    else if(e.hint==='h1'||e.hint==='h2')role=e.hint;
    else if(BUL.test(t)&&r<1.25)role='list';
    else if(!endsDot&&e.nl<=2&&len<=110&&r>=1.3)role='h1';
    else if(!endsDot&&e.nl<=2&&len<=80&&e.bold&&r>=.95&&!NUM.test(t))role='h2';
    else if(!endsDot&&e.nl<=1&&len<=80&&r>=1.12)role='h2';
    else if(e.hint==='list')role='list';
    else if(NUM.test(t)&&e.bold&&r>=1.15&&e.nl<=3)role='h1';
    else if(NUM.test(t)||e.hint==='olist')role='olist';
    e.role=role;
    if(role==='list'){var nt=t.replace(BUL,'');if(e.runs)e.runs=cutRuns(e.runs,e.text.length-nt.length);e.text=nt}
    /* en los títulos se guarda el texto y el formato originales por si se cambian a otro estilo */
    if((role==='h1'||role==='h2')&&hasFmt(e.runs)){e.orig={t:e.text,runs:e.runs};e.runs=null}
    if(e.runs&&e.bold)e.runs=e.runs.map(function(x){return Object.assign({},x,{b:false})});
    if(e.runs&&!hasFmt(e.runs))e.runs=null;
  });
  var anyH1=stream.some(function(e){return e.role==='h1'});
  if(!anyH1){stream.forEach(function(e){if(e.role==='h2'&&e.size>=body*1.12)e.role='h1'})}
  stream.forEach(function(e){if(e.role==='h1'){nH1++;if(HNUM.test(e.text))nHnum++}});
  var numbered=nH1>0&&nHnum>=nH1/2;
  stream.forEach(function(e){
    if(e.role!=='h1'&&e.role!=='h2')return;
    var t=e.text;
    if(numbered&&opt.stripNums!==false)t=t.replace(HNUM,'');
    if(opt.fixCaps!==false)t=fixCaps(t);
    e.text=cleanHead(t);
  });
  /* pies de imagen */
  var CAPRX=/^(fig(ura)?\.?|imagen|img\.?|foto(graf[ií]a)?|l[aá]mina|esquema|plano)\s*\d*/i;
  for(var i2=0;i2<stream.length;i2++){
    var im=stream[i2];if(im.k!=='I')continue;
    var nx=stream[i2+1],pv=stream[i2-1];
    function capOk(p,after){
      if(!p||p.k!=='P'||p.role==='h1'||p.role==='h2'||p.text.length>150||p.nl>3)return false;
      if(src==='pdf'&&p.pg!==im.pg)return false;
      if(p.size<=body*.88)return true;
      if(CAPRX.test(p.text))return true;
      if(src==='pdf'&&p.role!=='list'&&p.text.length<=(after?50:30)&&p.nl===1&&p.x0>=im.x0-20&&p.x1<=im.x1+60){var gap=after?p.top-im.bot:im.top-p.bot;return gap>=-4&&gap<14}
      return false;
    }
    if(im.cap)continue;
    if(capOk(nx,true)){im.cap=nx.text.replace(BUL,'');nx.used=1}
    else if(!im.side&&capOk(pv,false)&&!(stream[i2-2]&&stream[i2-2].k==='I'&&!stream[i2-2].cap&&stream[i2-2].pg===im.pg)){im.cap=pv.text.replace(BUL,'');pv.used=1}
  }
  stream=stream.filter(function(e){return !e.used});
  /* bloques y grupos de imágenes */
  var blocks=[],run=[];
  function flushRun(){
    if(!run.length)return;
    var seg=[];
    function out(){if(!seg.length)return;
      var big=seg[0].wmm>=textWmm*.6,side=!!seg[0].side;
      if(side)blocks.push({k:'fig',layout:'side',cols:2,items:seg});
      else if(big)seg.forEach(function(s){blocks.push({k:'fig',layout:'full',cols:1,items:[s]})});
      else if(seg.length===1)blocks.push({k:'fig',layout:'half',cols:1,items:seg});
      else blocks.push({k:'fig',layout:'grid',cols:(seg.length===2||seg.length===4)?2:3,items:seg});
      seg=[]}
    run.forEach(function(im){
      var kind=im.side?'s':im.wmm>=textWmm*.6?'b':'n';
      if(seg.length&&seg.kind!==kind)out();seg.kind=kind;seg.push(im);
    });
    out();run=[];
  }
  for(var k=0;k<stream.length;k++){
    var e2=stream[k];
    if(e2.k==='I'){run.push(img(e2));continue}
    if(e2.k==='P'&&(e2.role==='text'||e2.role==='list')&&e2.text.length<=150&&e2.nl<=2){
      /* texto corto que describe la imagen siguiente (materiales, herrajes…) */
      var n1=stream[k+1],n2=stream[k+2],n3=stream[k+3];
      if(n1&&n1.k==='I'&&!n1.side&&n1.cap&&sim(e2.text,n1.cap)>=.6){if(e2.text.length>n1.cap.length)n1.cap=e2.text;continue}
      if(n1&&n1.k==='I'&&!n1.side&&!n1.cap&&n1.wmm<textWmm*.6&&(run.length||(n2&&n2.k==='I')||(n2&&n2.k==='P'&&n2.text.length<=150&&n3&&n3.k==='I'))){
        n1.cap=e2.text;stream[k+1]=n1;continue}
    }
    flushRun();
    if(e2.k==='P'){var bl={k:'p',role:e2.role,t:e2.text,sz:Math.round(e2.size*2)/2,bold:!!e2.bold};if(hasFmt(e2.runs))bl.runs=e2.runs;if(e2.orig){bl.orig=e2.orig;bl.orig.th=bl.t}blocks.push(bl)}
    else if(e2.k==='T')blocks.push({k:'table',rows:e2.rows.map(function(r){return r.map(function(c){return c.text})})});
  }
  flushRun();
  /* si la imagen trae su rótulo dibujado y ya tiene pie, se usa la versión recortada para no repetirlo */
  function img(e){var t=e.trim&&(e.cap||'').trim()?e.trim:null;return {src:t?t.src:e.src,pw:t?t.pw:e.pw,ph:t?t.ph:e.ph,wmm:e.wmm,cap:(e.cap||'').trim(),side:(e.side||'').trim(),trimmed:!!t}}
  var stats={pages:npages||(stream.length?stream[stream.length-1].pg:0),h1:0,h2:0,p:0,img:0,figs:0,tables:0};
  blocks.forEach(function(b){if(b.k==='p'){if(b.role==='h1')stats.h1++;else if(b.role==='h2')stats.h2++;else if(b.role==='web')stats.web=(stats.web||0)+1;else stats.p++}else if(b.k==='fig'){stats.figs++;stats.img+=b.items.length}else stats.tables++});
  if(cover&&cover.img)stats.img++;
  if(!stats.h1&&!stats.h2)warn.push('No se han encontrado títulos claros. Márcalos a mano en la revisión.');
  var cov=cover?{title:cover.title,sub:cover.sub,data:cover.data,img:cover.img?img(cover.img):null}:null;
  if(oldToc)oldToc.lines=oldToc.lines.map(function(t){return cleanHead(fixCaps(t.replace(HNUM,'').split(/\s+[-–]\s+|\s*\(|\.\s/)[0].replace(/\.$/,'').trim()))}).filter(function(t){return t.length>1});
  return {source:src,cover:cov,blocks:blocks,oldToc:oldToc,numbered:numbered,stats:stats,warnings:warn,textWmm:textWmm,body:body};
}
return {analizar:analizar,fixCaps:fixCaps,words:words,sim:sim,runsText:runsText,hasFmt:hasFmt};
})();
