/* Maquetador de documentos · Lectura de PDF, DOCX y ODT
   Devuelve un "flujo" de elementos en orden de lectura:
   P = párrafo {k:'P',text,size,bold,nl,pg,top,bot,x0,x1,hint}
   I = imagen  {k:'I',src,pw,ph,wmm,hmm,pg,top,bot,x0,x1,side}
   T = tabla   {k:'T',rows:[[{text,imgs:[I]}]]}
   Para PDF devuelve antes las líneas por página; la unión en párrafos está en maquetador_analizar.js */
'use strict';
var Importar=(function(){

/* ---------- ZIP (lectura) con DecompressionStream ---------- */
async function unzip(buf){
  var u8=new Uint8Array(buf),dv=new DataView(buf),eocd=-1;
  for(var i=u8.length-22;i>=Math.max(0,u8.length-70000);i--){if(dv.getUint32(i,true)===0x06054b50){eocd=i;break}}
  if(eocd<0)throw new Error('El archivo no es un documento válido (no es un ZIP).');
  var n=dv.getUint16(eocd+10,true),p=dv.getUint32(eocd+16,true),ent={};
  var dec=new TextDecoder();
  for(var k=0;k<n;k++){
    if(dv.getUint32(p,true)!==0x02014b50)break;
    var method=dv.getUint16(p+10,true),csize=dv.getUint32(p+20,true),nlen=dv.getUint16(p+28,true),xlen=dv.getUint16(p+30,true),clen=dv.getUint16(p+32,true),lho=dv.getUint32(p+42,true);
    var name=dec.decode(u8.subarray(p+46,p+46+nlen));
    var start=lho+30+dv.getUint16(lho+26,true)+dv.getUint16(lho+28,true);
    ent[name]={method:method,data:u8.subarray(start,start+csize)};
    p+=46+nlen+xlen+clen;
  }
  async function bytes(name){
    var e=ent[name];if(!e)return null;
    if(e.method===0)return e.data;
    if(e.method!==8)throw new Error('Compresión no admitida en '+name);
    var ds=new DecompressionStream('deflate-raw');
    var out=await new Response(new Blob([e.data]).stream().pipeThrough(ds)).arrayBuffer();
    return new Uint8Array(out);
  }
  return {names:Object.keys(ent),bytes:bytes,text:async function(n){var b=await bytes(n);return b?new TextDecoder().decode(b):null}};
}
function mimeOf(name){var e=(name.split('.').pop()||'').toLowerCase();return {png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',bmp:'image/bmp',webp:'image/webp',svg:'image/svg+xml'}[e]||null}
function b2url(b,mime){var s='',CH=0x8000;for(var i=0;i<b.length;i+=CH)s+=String.fromCharCode.apply(null,b.subarray(i,i+CH));return 'data:'+mime+';base64,'+btoa(s)}
/* Normaliza cualquier imagen a JPEG o PNG y obtiene su tamaño en píxeles */
function normImg(url){return new Promise(function(res){
  var im=new Image();im.onload=function(){
    var w=im.naturalWidth||1,h=im.naturalHeight||1,isPng=/^data:image\/png/.test(url),max=2400,k=Math.min(1,max/Math.max(w,h));
    if(k===1&&(isPng||/^data:image\/jpeg/.test(url)))return res({src:url,pw:w,ph:h});
    var c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
    res({src:c.toDataURL('image/jpeg',.9),pw:c.width,ph:c.height});
  };im.onerror=function(){res(null)};im.src=url;
})}

/* ---------- rótulo de texto dentro de la imagen, en la parte de abajo ----------
   Devuelve la imagen recortada por encima del rótulo, o null si no lo hay. */
function trimLabel(c){
  try{
    var W=c.width,H=c.height;if(W<120||H<120)return null;
    var k=Math.min(1,220/W),w=Math.round(W*k),h=Math.round(H*k),t=document.createElement('canvas');t.width=w;t.height=h;var x=t.getContext('2d');x.drawImage(c,0,0,w,h);
    var d=x.getImageData(0,0,w,h).data,L=function(i){return d[i]*.3+d[i+1]*.59+d[i+2]*.11};
    var bl=[];for(var i=0;i<w;i++)bl.push(L(((h-1)*w+i)*4));bl.sort(function(a,b){return a-b});var bg=bl[w>>1];
    if(bg<170)return null;
    var rows=[];for(var y=0;y<h;y++){var bgc=0,dk=0,mn=w,mx=0;for(var i2=0;i2<w;i2++){var l=L((y*w+i2)*4);if(Math.abs(l-bg)<16)bgc++;if(l<bg-70){dk++;if(i2<mn)mn=i2;if(i2>mx)mx=i2}}rows.push({f:bgc/w,dk:dk,mn:mn,mx:mx})}
    /* de abajo arriba: banda clara con texto, una fila en blanco y después la foto (filas casi sin fondo) */
    var pb=-1;for(var y=h-1;y>=h*.6;y--){if(rows[y].f<.25&&rows[y-1]&&rows[y-1].f<.25&&rows[y-2]&&rows[y-2].f<.25){pb=y;break}}
    if(pb<0)return null;
    var band=h-1-pb;if(band<h*.07||band>h*.38)return null;
    var blank=0;for(var y3=pb+1;y3<h&&rows[y3].f>=.95;y3++)blank++;
    var txt=[];for(var y4=pb+1;y4<h;y4++)if(rows[y4].dk>0&&rows[y4].f<.97)txt.push(y4);
    if(!blank||txt.length<3)return null;
    var mn2=Math.min.apply(0,txt.map(function(y){return rows[y].mn})),mx2=Math.max.apply(0,txt.map(function(y){return rows[y].mx}));
    if(mn2<w*.02||mx2>w*.98)return null;
    var cut=pb+1;
    var cy=Math.round(cut/k),o=document.createElement('canvas');o.width=W;o.height=cy;o.getContext('2d').drawImage(c,0,0,W,cy,0,0,W,cy);
    return {src:o.toDataURL('image/jpeg',.9),pw:W,ph:cy};
  }catch(e){return null}
}
function trimUrl(url){return new Promise(function(res){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);res(trimLabel(c))};im.onerror=function(){res(null)};im.src=url})}

/* ---------- PDF ---------- */
function objGet(page,id){
  var store=/^g_/.test(id)?page.commonObjs:page.objs;
  return new Promise(function(res){var done=false;try{store.get(id,function(o){done=true;res(o)})}catch(e){res(null)}setTimeout(function(){if(!done)res(null)},5000)});
}
/* imagen del PDF (datos en bruto de pdf.js) → lienzo */
function objCanvas(o){
  if(!o||!o.width||!o.height)return null;
  var w=o.width,h=o.height,src=document.createElement('canvas');src.width=w;src.height=h;var sx=src.getContext('2d');
  if(o.bitmap)sx.drawImage(o.bitmap,0,0);
  else if(o.data){
    var id=sx.createImageData(w,h),d=id.data,a=o.data,n=w*h,i,j;
    if(o.kind===3||a.length===n*4)d.set(a.length===n*4?a:a.subarray(0,n*4));
    else if(o.kind===2||a.length===n*3){for(i=0,j=0;i<n;i++){d[j++]=a[i*3];d[j++]=a[i*3+1];d[j++]=a[i*3+2];d[j++]=255}}
    else if(o.kind===1){var rb=(w+7)>>3;for(var y=0;y<h;y++)for(var x=0;x<w;x++){var v=(a[y*rb+(x>>3)]>>(7-(x&7)))&1?255:0,q=(y*w+x)*4;d[q]=d[q+1]=d[q+2]=v;d[q+3]=255}}
    else return null;
    sx.putImageData(id,0,0);
  }else return null;
  var k=Math.min(1,2400/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));
  var cx=c.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,c.width,c.height);cx.drawImage(src,0,0,c.width,c.height);
  return c;
}
/* diferencia media entre dos imágenes reducidas (0 = iguales) */
function diff(a,b){
  function th(c){var t=document.createElement('canvas');t.width=t.height=24;var x=t.getContext('2d');x.drawImage(c,0,0,24,24);var d=x.getImageData(0,0,24,24).data,o=[];for(var i=0;i<d.length;i+=4)o.push(d[i]*.3+d[i+1]*.59+d[i+2]*.11);return o}
  var p=th(a),q=th(b),s=0;for(var i=0;i<p.length;i++)s+=Math.abs(p[i]-q[i]);return s/p.length;
}
function mul(A,B){return [A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3],A[4]*B[0]+A[5]*B[2]+B[4],A[4]*B[1]+A[5]*B[3]+B[5]]}
async function pdf(buf,prog){
  if(typeof pdfjsLib==='undefined')throw new Error('No se ha cargado la librería PDF (carpeta assets).');
  var doc=await pdfjsLib.getDocument({data:new Uint8Array(buf),isOffscreenCanvasSupported:false,useSystemFonts:true,isEvalSupported:false}).promise;
  var OPS=pdfjsLib.OPS,pages=[];
  var IMGOPS={};[OPS.paintImageXObject,OPS.paintInlineImageXObject,OPS.paintJpegXObject,OPS.paintImageXObjectRepeat].forEach(function(o){if(o!=null)IMGOPS[o]=1});
  for(var pn=1;pn<=doc.numPages;pn++){
    prog&&prog('Leyendo la página '+pn+' de '+doc.numPages+'…');
    var page=await doc.getPage(pn),vp=page.getViewport({scale:1});
    var ops=await page.getOperatorList(),tc=await page.getTextContent(),links=[];
    try{(await page.getAnnotations()).forEach(function(a){if(a.subtype==='Link'&&a.url&&a.rect){var r=vp.convertToViewportRectangle(a.rect);links.push({x0:Math.min(r[0],r[2]),x1:Math.max(r[0],r[2]),y0:Math.min(r[1],r[3]),y1:Math.max(r[1],r[3]),url:a.url})}})}catch(e){}
    var fontName={};
    function fname(fn){if(fn in fontName)return fontName[fn];var n='';try{var f=page.commonObjs.get(fn);n=(f&&(f.name||f.loadedName))||''}catch(e){}if(!n&&tc.styles[fn])n=tc.styles[fn].fontFamily||'';return fontName[fn]=n}
    /* texto: piezas con posición */
    var items=[];
    tc.items.forEach(function(it){
      if(!it.str)return;
      var t=it.transform,size=Math.hypot(t[2],t[3])||it.height||10,p=vp.convertToViewportPoint(t[4],t[5]);
      var fn=fname(it.fontName),x1=p[0]+(it.width||0),cx=(p[0]+x1)/2,cy=p[1]-size*.3,href=null;
      links.forEach(function(l){if(cx>=l.x0-1&&cx<=l.x1+1&&cy>=l.y0-2&&cy<=l.y1+2)href=l.url});
      items.push({s:it.str,x0:p[0],x1:x1,base:p[1],size:size,bold:/bold|black|heavy|semibold|demi/i.test(fn),ital:/italic|oblique/i.test(fn),href:href});
    });
    /* imágenes: posición a partir de la matriz de transformación */
    var ctm=[1,0,0,1,0,0],stack=[],boxes=[];
    for(var i=0;i<ops.fnArray.length;i++){
      var f=ops.fnArray[i],a=ops.argsArray[i];
      if(f===OPS.save)stack.push(ctm.slice());
      else if(f===OPS.restore)ctm=stack.pop()||ctm;
      else if(f===OPS.transform)ctm=mul(a,ctm);
      else if(f===OPS.paintFormXObjectBegin){stack.push(ctm.slice());if(a&&a[0])ctm=mul(a[0],ctm)}
      else if(f===OPS.paintFormXObjectEnd)ctm=stack.pop()||ctm;
      else if(IMGOPS[f]){
        var pts=[[0,0],[1,0],[0,1],[1,1]].map(function(q){var x=q[0]*ctm[0]+q[1]*ctm[2]+ctm[4],y=q[0]*ctm[1]+q[1]*ctm[3]+ctm[5];return vp.convertToViewportPoint(x,y)});
        var xs=pts.map(function(q){return q[0]}),ys=pts.map(function(q){return q[1]});
        var b={x0:Math.max(0,Math.min.apply(0,xs)),x1:Math.min(vp.width,Math.max.apply(0,xs)),top:Math.max(0,Math.min.apply(0,ys)),bot:Math.min(vp.height,Math.max.apply(0,ys))};
        /* imagen derecha: la esquina superior izquierda de la imagen queda arriba a la izquierda */
        b.up=Math.abs(pts[2][0]-Math.min.apply(0,xs))<1.5&&Math.abs(pts[2][1]-Math.min.apply(0,ys))<1.5&&Math.abs(pts[1][0]-Math.max.apply(0,xs))<1.5;
        b.obj=(f===OPS.paintImageXObject&&typeof a[0]==='string')?a[0]:(f===OPS.paintInlineImageXObject?a[0]:null);
        if(b.x1-b.x0<16||b.bot-b.top<16)continue;
        if(boxes.some(function(o){return Math.abs(o.x0-b.x0)<2&&Math.abs(o.top-b.top)<2&&Math.abs(o.x1-b.x1)<2&&Math.abs(o.bot-b.bot)<2}))continue;
        boxes.push(b);
      }
    }
    /* si la parte de abajo de la imagen es un rótulo de texto, se recorta por encima: el texto pasa a ser el pie */
    boxes.forEach(function(b){
      var h=b.bot-b.top,inside=items.filter(function(i){var cx=(i.x0+i.x1)/2,top=i.base-i.size*.8;return !/^\s*$/.test(i.s)&&cx>b.x0&&cx<b.x1&&i.x0>=b.x0-3&&i.x1<=b.x1+3&&top>b.top&&i.base<b.bot+2});
      if(!inside.length)return;
      var t=Math.min.apply(0,inside.map(function(i){return i.base-i.size*.8}));
      if(t>b.top+h*.55){b.bot=t-1.5;b.cut=true}
    });
    /* recorte de las imágenes sobre la página dibujada */
    var imgs=[];
    if(boxes.length){
      var S=Math.min(3,3000/Math.max(vp.width,vp.height)),v2=page.getViewport({scale:S}),cv=document.createElement('canvas');
      cv.width=Math.ceil(v2.width);cv.height=Math.ceil(v2.height);var cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);
      await page.render({canvasContext:cx,viewport:v2}).promise;
      boxes.forEach(function(b){
        var c=document.createElement('canvas'),w=Math.max(1,Math.round((b.x1-b.x0)*S)),h=Math.max(1,Math.round((b.bot-b.top)*S));
        c.width=w;c.height=h;c.getContext('2d').drawImage(cv,Math.round(b.x0*S),Math.round(b.top*S),w,h,0,0,w,h);
        b.crop=c;
      });
      cv.width=cv.height=0;
      for(var bi=0;bi<boxes.length;bi++){
        var b=boxes[bi],c=b.crop,url=null,pw=c.width,ph=c.height,orig=false;
        /* se usa la imagen original si es más nítida y se ve igual que en la página (sin recortes ni giros) */
        if(b.obj&&b.up){
          try{var o=typeof b.obj==='string'?await objGet(page,b.obj):b.obj,oc=objCanvas(o);
            if(oc&&oc.width>c.width*1.05&&Math.abs(oc.width/oc.height-c.width/c.height)<.04*(c.width/c.height)&&diff(oc,c)<16){url=oc.toDataURL('image/jpeg',.9);pw=oc.width;ph=oc.height;orig=true}
          }catch(e){}
        }
        if(!url)url=c.toDataURL('image/jpeg',.9);
        var trim=trimLabel(orig?oc:c);
        imgs.push({k:'I',src:url,pw:pw,ph:ph,orig:orig,trim:trim,pg:pn,x0:b.x0,x1:b.x1,top:b.top,bot:b.bot,wmm:(b.x1-b.x0)*25.4/72,hmm:(b.bot-b.top)*25.4/72,full:(b.x1-b.x0)*(b.bot-b.top)>vp.width*vp.height*.85});
      }
    }
    pages.push({pg:pn,w:vp.width,h:vp.height,items:items,imgs:imgs});
    page.cleanup();
  }
  await doc.destroy();
  return {kind:'pdf',pages:pages};
}

/* ---------- DOCX ---------- */
var WNS='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
function kids(el,ln){var o=[];for(var c=el.firstElementChild;c;c=c.nextElementSibling)if(!ln||c.localName===ln)o.push(c);return o}
function first(el,ln){for(var c=el.firstElementChild;c;c=c.nextElementSibling)if(c.localName===ln)return c;return null}
function wv(el){return el?el.getAttributeNS(WNS,'val')||el.getAttribute('w:val'):null}
function onOff(el){if(!el)return null;var v=wv(el);return !(v==='0'||v==='false'||v==='off')}
async function docx(buf,prog){
  var z=await unzip(buf),P=new DOMParser();
  prog&&prog('Leyendo el documento de Word…');
  var docXml=await z.text('word/document.xml');if(!docXml)throw new Error('No es un documento de Word (.docx) válido.');
  var doc=P.parseFromString(docXml,'application/xml');
  var rels={},rx=await z.text('word/_rels/document.xml.rels');
  if(rx){var r=P.parseFromString(rx,'application/xml');Array.prototype.forEach.call(r.getElementsByTagName('Relationship'),function(e){rels[e.getAttribute('Id')]=e.getAttribute('Target')})}
  /* estilos: tamaño, negrita y nivel de esquema, con herencia */
  var st={},defSz=11,sx=await z.text('word/styles.xml');
  if(sx){var sd=P.parseFromString(sx,'application/xml');
    var dd=sd.getElementsByTagNameNS(WNS,'docDefaults')[0];if(dd){var sz=dd.getElementsByTagNameNS(WNS,'sz')[0];if(sz)defSz=+wv(sz)/2}
    Array.prototype.forEach.call(sd.getElementsByTagNameNS(WNS,'style'),function(s){
      var id=s.getAttributeNS(WNS,'styleId')||s.getAttribute('w:styleId'),o={};
      var nm=first(s,'name'),bo=first(s,'basedOn'),pp=first(s,'pPr'),rp=first(s,'rPr');
      o.name=nm?wv(nm):id;o.based=bo?wv(bo):null;
      if(rp){var z2=first(rp,'sz');if(z2)o.size=+wv(z2)/2;var b=first(rp,'b');if(b)o.bold=onOff(b)}
      if(pp){var ol=first(pp,'outlineLvl');if(ol)o.lvl=+wv(ol);var np=first(pp,'numPr');if(np)o.num=1}
      st[id]=o;
    });
  }
  function sget(id,k,d){var g=0;while(id&&st[id]&&g++<12){if(st[id][k]!=null)return st[id][k];id=st[id].based}return d}
  /* numeración: viñeta o número */
  var numFmt={},nx=await z.text('word/numbering.xml');
  if(nx){var nd=P.parseFromString(nx,'application/xml'),abs={};
    Array.prototype.forEach.call(nd.getElementsByTagNameNS(WNS,'abstractNum'),function(a){var l=a.getElementsByTagNameNS(WNS,'lvl')[0],f=l&&first(l,'numFmt');abs[a.getAttributeNS(WNS,'abstractNumId')||a.getAttribute('w:abstractNumId')]=f?wv(f):'bullet'});
    Array.prototype.forEach.call(nd.getElementsByTagNameNS(WNS,'num'),function(n){var a=first(n,'abstractNumId');numFmt[n.getAttributeNS(WNS,'numId')||n.getAttribute('w:numId')]=abs[wv(a)]})}
  var out=[],pg=1;
  async function image(rid,cx,cy){
    var t=rels[rid];if(!t)return null;var path=t.replace(/^\//,'');if(!/^word\//.test(path))path='word/'+path.replace(/^\.\//,'');
    var mime=mimeOf(path);if(!mime)return {bad:path.split('/').pop()};
    var b=await z.bytes(path);if(!b)return null;var n=await normImg(b2url(b,mime));if(!n)return {bad:path.split('/').pop()};
    var wmm=cx?cx/36000:n.pw*25.4/96,hmm=cy?cy/36000:n.ph*25.4/96;
    return {k:'I',src:n.src,pw:n.pw,ph:n.ph,wmm:wmm,hmm:hmm,pg:pg,trim:await trimUrl(n.src)};
  }
  async function para(p,into){
    var pp=first(p,'pPr'),sid=null,hint=null,imgs=[],text='',chars=0,szW=0,boldW=0,segs=[];
    if(pp){var ps=first(pp,'pStyle');if(ps)sid=wv(ps);if(first(pp,'pageBreakBefore')&&onOff(first(pp,'pageBreakBefore')))pg++}
    var lvl=pp&&first(pp,'outlineLvl')?+wv(first(pp,'outlineLvl')):sget(sid,'lvl',null);
    var sname=(sid&&st[sid]&&st[sid].name||'').toLowerCase();
    if(lvl===0||/^(heading 1|title|título 1|titulo 1|t[ií]tulo)$/.test(sname))hint='h1';else if(lvl===1||/^(heading 2|título 2|titulo 2|subtitle|subt[ií]tulo)$/.test(sname))hint='h2';else if(lvl===2||/^heading 3$/.test(sname))hint='h2';
    var np=pp&&first(pp,'numPr');if(np||sget(sid,'num',0)){var id=np&&first(np,'numId')?wv(first(np,'numId')):null;if(id!=='0'&&!hint)hint=(numFmt[id]&&numFmt[id]!=='bullet')?'olist':'list'}
    var pSz=sget(sid,'size',defSz),pB=sget(sid,'bold',false);
    var runs=p.getElementsByTagNameNS(WNS,'r');
    for(var i=0;i<runs.length;i++){
      var r=runs[i],rp=first(r,'rPr'),sz=pSz,b=pB,it=false,href=null;
      if(rp){var rs=first(rp,'rStyle');if(rs){sz=sget(wv(rs),'size',sz);b=sget(wv(rs),'bold',b)}var z3=first(rp,'sz');if(z3)sz=+wv(z3)/2;var bb=first(rp,'b');if(bb)b=onOff(bb);var ii=first(rp,'i');if(ii)it=onOff(ii)}
      for(var an=r.parentNode;an&&an!==p;an=an.parentNode){if(an.localName==='hyperlink'){var hid=an.getAttribute('r:id');if(hid&&rels[hid]&&/^(https?|mailto):/i.test(rels[hid]))href=rels[hid];break}}
      for(var c=r.firstElementChild;c;c=c.nextElementSibling){
        var ln=c.localName;
        if(ln==='t'){text+=c.textContent;chars+=c.textContent.length;szW+=sz*c.textContent.length;if(b)boldW+=c.textContent.length;segs.push({s:c.textContent,b:!!b,i:!!it,href:href})}
        else if(ln==='tab'){text+=' ';segs.push({s:' '})}
        else if(ln==='br'){if((c.getAttributeNS(WNS,'type')||c.getAttribute('w:type'))==='page'){pg++}else{text+=' ';segs.push({s:' '})}}
        else if(ln==='lastRenderedPageBreak'){}
        else if(ln==='drawing'||ln==='pict'){
          var bl=c.getElementsByTagName('a:blip')[0],rid=bl?bl.getAttribute('r:embed'):null;
          if(!rid){var vi=c.getElementsByTagName('v:imagedata')[0];rid=vi?vi.getAttribute('r:id'):null}
          var ex=c.getElementsByTagName('wp:extent')[0];
          if(rid){var im=await image(rid,ex?+ex.getAttribute('cx'):0,ex?+ex.getAttribute('cy'):0);if(im)imgs.push(im)}
        }
      }
    }
    imgs.forEach(function(im){into.push(im)});
    text=text.replace(/\s+/g,' ').trim();
    if(text)into.push({k:'P',text:text,size:chars?szW/chars:pSz,bold:chars?boldW>chars/2:pB,nl:Math.max(1,Math.ceil(text.length/95)),pg:pg,hint:hint,segs:segs});
  }
  async function table(t){
    var rows=[];
    for(var tr of kids(t,'tr')){var row=[];
      for(var tcl of kids(tr,'tc')){var cell=[];for(var cp of kids(tcl,'p'))await para(cp,cell);
        row.push({text:cell.filter(function(e){return e.k==='P'}).map(function(e){return e.text}).join('\n'),imgs:cell.filter(function(e){return e.k==='I'}),paras:cell.filter(function(e){return e.k==='P'})})}
      rows.push(row)}
    out.push({k:'T',rows:rows,pg:pg});
  }
  var body=doc.getElementsByTagNameNS(WNS,'body')[0],items=kids(body),bad=[];
  for(var i=0;i<items.length;i++){
    if(i%40===0)prog&&prog('Leyendo el documento de Word… '+Math.round(i/items.length*100)+' %');
    var el=items[i];
    if(el.localName==='p')await para(el,out);
    else if(el.localName==='tbl')await table(el);
    else if(el.localName==='sdt'){var sc=first(el,'sdtContent');if(sc)for(var q of kids(sc,'p'))await para(q,out)}
  }
  out=out.filter(function(e){if(e.bad){bad.push(e.bad);return false}return true});
  return {kind:'docx',stream:out,badImgs:bad};
}

/* ---------- ODT ---------- */
async function odt(buf,prog){
  var z=await unzip(buf),P=new DOMParser();
  prog&&prog('Leyendo el documento de LibreOffice…');
  var cx=await z.text('content.xml');if(!cx)throw new Error('No es un documento de LibreOffice (.odt) válido.');
  var doc=P.parseFromString(cx,'application/xml'),sx=await z.text('styles.xml'),sdoc=sx?P.parseFromString(sx,'application/xml'):null;
  var ST={};
  function readStyles(d){if(!d)return;Array.prototype.forEach.call(d.getElementsByTagName('style:style'),function(s){
    var o={parent:s.getAttribute('style:parent-style-name'),lvl:s.getAttribute('style:default-outline-level')},tp=s.getElementsByTagName('style:text-properties')[0],pp=s.getElementsByTagName('style:paragraph-properties')[0];
    if(tp){var fs=tp.getAttribute('fo:font-size');if(fs&&/pt$/.test(fs))o.size=parseFloat(fs);var fw=tp.getAttribute('fo:font-weight');if(fw)o.bold=fw==='bold'||+fw>=600;var fst=tp.getAttribute('fo:font-style');if(fst)o.ital=fst==='italic'||fst==='oblique'}
    if(pp&&pp.getAttribute('fo:break-before')==='page')o.brk=1;
    ST[s.getAttribute('style:name')]=o})}
  readStyles(sdoc);readStyles(doc);
  var defSz=12;if(sdoc){var dp=sdoc.querySelector?null:null;Array.prototype.forEach.call(sdoc.getElementsByTagName('style:default-style'),function(d){if(d.getAttribute('style:family')==='paragraph'){var tp=d.getElementsByTagName('style:text-properties')[0];if(tp&&tp.getAttribute('fo:font-size'))defSz=parseFloat(tp.getAttribute('fo:font-size'))}})}
  function sget(n,k,d){var g=0;while(n&&ST[n]&&g++<12){if(ST[n][k]!=null)return ST[n][k];n=ST[n].parent}return d}
  var out=[],pg=1;
  async function frame(f,into){
    var im=f.getElementsByTagName('draw:image')[0];if(!im)return;var href=im.getAttribute('xlink:href');if(!href||/^https?:/.test(href))return;
    var mime=mimeOf(href);if(!mime)return;var b=await z.bytes(href.replace(/^\.\//,''));if(!b)return;var n=await normImg(b2url(b,mime));if(!n)return;
    into.push({k:'I',src:n.src,pw:n.pw,ph:n.ph,trim:await trimUrl(n.src),wmm:parseFloat(f.getAttribute('svg:width'))*(/in$/.test(f.getAttribute('svg:width')||'')?25.4:/cm$/.test(f.getAttribute('svg:width')||'')?10:1)||n.pw*25.4/96,hmm:0,pg:pg});
  }
  async function para(p,into,hint){
    var sn=p.getAttribute('text:style-name');if(sget(sn,'brk',0))pg++;
    var text='',chars=0,szW=0,boldW=0,imgs=[],segs=[];
    async function walk(n,sz,b,it,href){
      for(var c=n.firstChild;c;c=c.nextSibling){
        if(c.nodeType===3){text+=c.nodeValue;chars+=c.nodeValue.length;szW+=sz*c.nodeValue.length;if(b)boldW+=c.nodeValue.length;segs.push({s:c.nodeValue,b:!!b,i:!!it,href:href})}
        else if(c.nodeType===1){var nm=c.nodeName;
          if(nm==='text:span'){var s2=c.getAttribute('text:style-name');await walk(c,sget(s2,'size',sz),sget(s2,'bold',b),sget(s2,'ital',it),href)}
          else if(nm==='text:a'){var h=c.getAttribute('xlink:href');await walk(c,sz,b,it,/^(https?|mailto):/i.test(h||'')?h:href)}
          else if(nm==='text:s'||nm==='text:tab'||nm==='text:line-break'){text+=' ';segs.push({s:' '})}
          else if(nm==='draw:frame')await frame(c,imgs);
          else if(nm==='text:note'||nm==='text:bookmark-ref'){}
          else await walk(c,sz,b,it,href);
        }
      }
    }
    var pSz=sget(sn,'size',defSz),pB=sget(sn,'bold',false);await walk(p,pSz,pB,sget(sn,'ital',false),null);
    imgs.forEach(function(i){into.push(i)});
    text=text.replace(/\s+/g,' ').trim();
    if(p.nodeName==='text:h'){var lv=+p.getAttribute('text:outline-level')||1;hint=lv===1?'h1':'h2'}
    else if(!hint){var dl=sget(sn,'lvl',null);if(dl)hint=+dl===1?'h1':'h2'}
    if(text)into.push({k:'P',text:text,size:chars?szW/chars:pSz,bold:chars?boldW>chars/2:pB,nl:Math.max(1,Math.ceil(text.length/95)),pg:pg,hint:hint,segs:segs});
  }
  async function block(el,into,hint){
    var nm=el.nodeName;
    if(nm==='text:p'||nm==='text:h')await para(el,into,hint);
    else if(nm==='text:list'){for(var it of kids(el,'list-item'))for(var c of kids(it))await block(c,into,c.nodeName==='text:list'?hint:'list')}
    else if(nm==='table:table'){var rows=[];
      for(var tr of el.getElementsByTagName('table:table-row')){var row=[];
        for(var tc of kids(tr,'table-cell')){var cell=[];for(var c2 of kids(tc))await block(c2,cell);row.push({text:cell.filter(function(e){return e.k==='P'}).map(function(e){return e.text}).join('\n'),imgs:cell.filter(function(e){return e.k==='I'}),paras:cell.filter(function(e){return e.k==='P'})})}
        rows.push(row)}
      into.push({k:'T',rows:rows,pg:pg})}
    else if(nm==='text:section'){for(var c3 of kids(el))await block(c3,into)}
  }
  var body=doc.getElementsByTagName('office:text')[0];
  for(var el of kids(body))await block(el,out);
  return {kind:'odt',stream:out,badImgs:[]};
}

async function leer(file,prog){
  var name=file.name||'',ext=(name.split('.').pop()||'').toLowerCase(),buf=await file.arrayBuffer();
  if(ext==='pdf')return pdf(buf,prog);
  if(ext==='docx')return docx(buf,prog);
  if(ext==='odt')return odt(buf,prog);
  if(ext==='json'){var o=JSON.parse(new TextDecoder().decode(buf));if(!o||o.app!=='maquetador')throw new Error('Ese .json no es una revisión guardada del Maquetador.');return {kind:'revision',data:o}}
  if(ext==='doc')throw new Error('Los .doc antiguos no se pueden leer. Ábrelo en Word o LibreOffice y guárdalo como .docx.');
  throw new Error('Formato no admitido: usa PDF, DOCX, ODT o una revisión guardada (.json).');
}
return {leer:leer,unzip:unzip};
})();
