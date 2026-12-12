/* Maquetador de documentos · Exportación
   Usa el motor del Generador (motor_plantillas.js): estilos, cabecera, pie, portada e índice.
   Aquí solo se escribe lo propio del documento importado: imágenes, galerías, tablas y listas numeradas. */
'use strict';
var Exportar=(function(){

function textW(cfg){var d=pageDim(cfg);return d[0]-cfg.page.left-cfg.page.right}
function hasFmt(r){return !!r&&r.some(function(x){return x.b||x.i||x.href})}
function cutRuns(r,n){r=r.map(function(x){return Object.assign({},x)});while(n>0&&r.length){var x=r[0];if(x.s.length<=n){n-=x.s.length;r.shift()}else{x.s=x.s.slice(n);n=0}}return r}
/* párrafo Web: conserva sus enlaces; si no tiene ninguno, todo el texto enlaza a su dirección */
function webRuns(b){
  if(b.runs&&b.runs.some(function(x){return x.href})){
    /* une los trozos del mismo enlace separados por un espacio o un salto de línea */
    var o=[];b.runs.forEach(function(x,k){var r={s:x.s,b:x.b,i:x.i,href:x.href},n=b.runs[k+1],p=o[o.length-1];
      if(!r.href&&!r.s.trim()&&p&&n&&p.href&&p.href===n.href)r.href=p.href;
      if(p&&p.href===r.href&&p.b===r.b&&p.i===r.i)p.s+=r.s;else o.push(r)});
    return o}
  var u=b.href||(/^(https?:\/\/|www\.)\S+$/i.test(b.t.trim())?b.t.trim():'');
  if(u&&/^www\./i.test(u))u='http://'+u;
  return [{s:b.t,b:false,i:false,href:u||null}];
}
function fit(it,maxW,maxH){var a=(it.pw||1)/(it.ph||1),w=maxW,h=w/a;if(h>maxH){h=maxH;w=h*a}return [w,h]}
/* plan para el motor */
function plan(model,cfg){
  var P=[],cv=model.cover&&cfg.cover.on;
  if(cv){
    P.push({s:'coverT',t:cfg.meta.title||model.cover.title});
    if(model.cover.sub)P.push({s:'coverS',t:model.cover.sub});
    if(model.cover.img&&!model.cover.img.del)P.push({s:'ext',e:{k:'coverimg',it:model.cover.img}});
    model.cover.data.forEach(function(d){if(d.trim())P.push({s:'coverD',t:d})});
  }
  if(cfg.toc.on)P.push({s:'toc',br:cv?1:0});
  var start=P.length,needBr=cv||cfg.toc.on,pend=false;
  /* tras un salto, lo siguiente empieza en página nueva */
  function add(x){if(pend){pend=false;if(x.s==='ext')P.push({s:'Texto',t:'',br:1});else x.br=1}P.push(x)}
  model.blocks.forEach(function(b){
    if(b.k==='brk'){if(b.blank){P.push({s:'Texto',t:'',br:1});pend=true}else if(P.length>start)pend=true;return}
    if(b.k==='p'){
      if(b.role==='del'||!b.t.trim())return;
      if(b.role==='web'){add({s:'ext',e:{k:'rich',role:'web',runs:webRuns(b),t:b.t}});return}
      if(hasFmt(b.runs)&&(b.role==='text'||b.role==='list'||b.role==='olist')){add({s:'ext',e:{k:'rich',role:b.role,runs:b.runs,t:b.t}});return}
      if(b.role==='h1')add({s:'Titular',t:b.t});
      else if(b.role==='h2')add({s:'Subtitulo',t:b.t});
      else if(b.role==='list')add({s:'lista',t:b.t});
      else if(b.role==='olist')add({s:'ext',e:{k:'olist',t:b.t}});
      else add({s:'Texto',t:b.t});
    }else if(b.k==='fig'){var items=b.items.filter(function(i){return !i.del});if(items.length)add({s:'ext',e:{k:'fig',layout:b.layout,cols:b.cols,items:items}})}
    else if(b.k==='table'&&!b.del)add({s:'ext',e:{k:'table',rows:b.rows}});
  });
  if(needBr&&P.length>start){if(P[start].s==='ext')P.splice(start,0,{s:'Texto',t:'',br:1});else P[start].br=1}
  P.push({s:'Texto',t:''});
  annotate(cfg,P);
  P.forEach(function(x){if(x.lv)x.pg=''});
  return P;
}

/* ---------- Word ---------- */
function wDraw(rid,id,w,h,alt){
  var cx=Math.round(w*36000),cy=Math.round(h*36000);alt=esc(alt||'Imagen');
  return '<w:r><w:rPr><w:noProof/></w:rPr><w:drawing><wp:inline xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" distT="0" distB="0" distL="0" distR="0"><wp:extent cx="'+cx+'" cy="'+cy+'"/><wp:docPr id="'+id+'" name="Imagen '+id+'" descr="'+alt+'"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="'+id+'" name="imagen'+id+'.jpg" descr="'+alt+'"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="'+rid+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+cx+'" cy="'+cy+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
}
var nImg=0,nCap=0;
function wImg(X,it,w,h){
  var n=++nImg,isPng=/^data:image\/png/.test(it.src),path='media/imagen'+n+(isPng?'.png':'.jpg'),rid=X.rel('image',path);
  X.media.push(['word/'+path,dataBytes(it.src)]);
  return wDraw(rid,X.pic(),w,h,it.cap||'Imagen');
}
function wRich(runs){return runs.map(function(r){
  var rp=(r.b?'<w:b/><w:bCs/>':'')+(r.i?'<w:i/><w:iCs/>':''),run=function(x){x=rp+(x||'');return '<w:r>'+(x?'<w:rPr>'+x+'</w:rPr>':'')+'<w:t xml:space="preserve">'+esc(r.s)+'</w:t></w:r>'};
  return r.href?'<w:fldSimple w:instr="'+esc(' HYPERLINK "'+r.href+'" ')+'">'+run('<w:color w:val="0563C1"/><w:u w:val="single"/>')+'</w:fldSimple>':run();
}).join('')}
function oRich(runs){return runs.map(function(r){
  var t=esc(r.s),st=r.b&&r.i?'MqBI':r.b?'MqB':r.i?'MqI':'';if(st)t='<text:span text:style-name="'+st+'">'+t+'</text:span>';
  return r.href?'<text:a xlink:type="simple" xlink:href="'+esc(r.href)+'">'+t+'</text:a>':t;
}).join('')}
function splitNum(e){var m=e.t.match(/^\s*(\(?\d{1,2}[.)º])\s*/);return m?{n:m[1],runs:cutRuns(e.runs,m[0].length)}:{n:null,runs:e.runs}}
function wCap(cfg,t){
  if(!t)return '';
  if(cfg.img.num){nCap++;return '<w:p><w:pPr><w:pStyle w:val="PieImagen"/></w:pPr>'+wText(capLabel(cfg)+' ')+'<w:fldSimple w:instr=" SEQ '+esc(seqName(cfg))+' \\* ARABIC "><w:r><w:rPr><w:noProof/></w:rPr><w:t>'+nCap+'</w:t></w:r></w:fldSimple>'+wText('. '+t)+'</w:p>'}
  return '<w:p><w:pPr><w:pStyle w:val="PieImagen"/></w:pPr>'+wText(t)+'</w:p>';
}
var NOB='<w:tblBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/><w:insideH w:val="nil"/><w:insideV w:val="nil"/></w:tblBorders>';
function wTbl(widths,rows,opt){
  opt=opt||{};
  var x='<w:tbl><w:tblPr>'+(opt.style?'<w:tblStyle w:val="'+opt.style+'"/>':'')+'<w:tblW w:w="'+tw(widths.reduce(function(a,b){return a+b},0))+'" w:type="dxa"/><w:jc w:val="center"/>'+(opt.style?'':NOB)+'<w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="'+(opt.pad||40)+'" w:type="dxa"/><w:left w:w="85" w:type="dxa"/><w:bottom w:w="'+(opt.pad||40)+'" w:type="dxa"/><w:right w:w="85" w:type="dxa"/></w:tblCellMar>'+(opt.look||'<w:tblLook w:val="0000" w:firstRow="0" w:lastRow="0" w:firstColumn="0" w:lastColumn="0" w:noHBand="1" w:noVBand="1"/>')+'</w:tblPr><w:tblGrid>'+widths.map(function(w){return '<w:gridCol w:w="'+tw(w)+'"/>'}).join('')+'</w:tblGrid>';
  rows.forEach(function(r,i){x+='<w:tr>'+(opt.head&&i===0?'<w:trPr><w:cantSplit/><w:tblHeader/></w:trPr>':'<w:trPr><w:cantSplit/></w:trPr>')+r.map(function(c,j){return '<w:tc><w:tcPr><w:tcW w:w="'+tw(widths[j])+'" w:type="dxa"/>'+(opt.vcenter?'<w:vAlign w:val="center"/>':'')+'</w:tcPr>'+(c||'<w:p/>')+'</w:tc>'}).join('')+'</w:tr>'});
  return x+'</w:tbl><w:p><w:pPr><w:pStyle w:val="Texto"/><w:spacing w:before="0" w:after="0" w:line="120" w:lineRule="auto"/></w:pPr></w:p>';
}
function wPara(st,inner,extra){return '<w:p><w:pPr><w:pStyle w:val="'+st+'"/>'+(extra||'')+'</w:pPr>'+inner+'</w:p>'}
function word(cfg,o){return function(b,X){
  var e=b.e,W=textW(cfg),maxH=cfg.__mq.maxH;
  if(e.k==='coverimg'){var z=fit(e.it,W,125);return wPara('PortadaImagen',wImg(X,e.it,z[0],z[1]))}
  if(e.k==='rich'){
    if(e.role==='list')return wPara('Lista',wRich(e.runs));
    if(e.role==='web')return wPara('Web',wRich(e.runs));
    if(e.role==='olist'){var q=splitNum(e);return wPara('Texto',(q.n?wText(q.n)+'<w:r><w:tab/></w:r>':'')+wRich(q.runs),'<w:ind w:left="'+tw(7)+'" w:hanging="'+tw(7)+'"/><w:jc w:val="left"/>')}
    return wPara('Texto',wRich(e.runs));
  }
  if(e.k==='olist'){var m=e.t.match(/^\s*(\(?\d{1,2}[.)º])\s*(.*)$/);return wPara('Texto',m?wText(m[1])+'<w:r><w:tab/></w:r>'+wText(m[2]):wText(e.t),'<w:ind w:left="'+tw(7)+'" w:hanging="'+tw(7)+'"/><w:jc w:val="left"/>')}
  if(e.k==='table'){
    var nc=Math.max.apply(0,e.rows.map(function(r){return r.length})),cw=W/nc,T=cfg.tbl;
    var rows=e.rows.map(function(r,i){var c=[];for(var j=0;j<nc;j++)c.push(String(r[j]||'').split('\n').map(function(t){return wPara('Tabla',wText(t))}).join(''));return c});
    return wTbl(Array(nc).fill(cw),rows,{style:'TablaPlantilla',head:true,pad:60,look:'<w:tblLook w:val="04A0" w:firstRow="'+(T.headOn?1:0)+'" w:lastRow="0" w:firstColumn="0" w:lastColumn="0" w:noHBand="'+(T.band?0:1)+'" w:noVBand="1"/>'});
  }
  if(e.k==='fig'){
    var it=e.items,x='';
    if(e.layout==='side'){
      var c1=W*.42,c2=W-c1;
      return wTbl([c1,c2],it.map(function(i){var z=fit(i,c1-4,maxH*1.15);return [wPara('Imagen',wImg(X,i,z[0],z[1]),'<w:spacing w:before="0" w:after="60"/>')+wCap(cfg,i.cap),(i.side||'').split('\n').filter(Boolean).map(function(t){return wPara('Texto',wText(t))}).join('')||'<w:p/>']}),{vcenter:true,pad:80});
    }
    if(e.layout==='full'||e.layout==='half'){
      it.forEach(function(i){var z=e.layout==='full'?fit(i,W,160):fit(i,W*.5,Math.max(maxH,80));x+=wPara('Imagen',wImg(X,i,z[0],z[1]))+wCap(cfg,i.cap)});return x;
    }
    var n=e.cols||3,cw=W/n,rows=[];
    for(var r=0;r<it.length;r+=n){
      var row=it.slice(r,r+n),h=Math.min(maxH,Math.min.apply(0,row.map(function(i){return (cw-4)/((i.pw||1)/(i.ph||1))})));
      var cells=row.map(function(i){var a=(i.pw||1)/(i.ph||1);return wPara('Imagen',wImg(X,i,h*a,h),'<w:spacing w:before="0" w:after="60"/>')+wCap(cfg,i.cap)});
      while(cells.length<n)cells.push('');rows.push(cells);
    }
    return wTbl(Array(n).fill(cw),rows,{pad:60});
  }
  return '';
}}

/* ---------- LibreOffice ---------- */
var nT=0,nO=0,oCap=0;
function oImg(X,it,w,h){
  var n=++nO,isPng=/^data:image\/png/.test(it.src),path='Pictures/imagen'+n+(isPng?'.png':'.jpg');
  X.file(path,dataBytes(it.src),isPng?'image/png':'image/jpeg');
  return '<draw:frame draw:name="Imagen'+n+'" text:anchor-type="as-char" svg:width="'+mm(w)+'" svg:height="'+mm(h)+'" draw:z-index="'+(20+n)+'"><draw:image xlink:href="'+path+'" xlink:type="simple" xlink:show="embed" xlink:actuate="onLoad"/><svg:desc>'+esc(it.cap||'Imagen')+'</svg:desc></draw:frame>';
}
function oCapP(cfg,t){
  if(!t)return '';
  if(cfg.img.num){oCap++;var sn=esc(seqName(cfg));return '<text:p text:style-name="PieImagen">'+esc(capLabel(cfg))+' <text:sequence text:ref-name="ref'+sn+'M'+oCap+'" text:name="'+sn+'" text:formula="ooow:'+sn+'+1" style:num-format="1">'+oCap+'</text:sequence>. '+esc(t)+'</text:p>'}
  return '<text:p text:style-name="PieImagen">'+esc(t)+'</text:p>';
}
function oTbl(X,widths,rows,opt){
  opt=opt||{};var id=++nT,tot=widths.reduce(function(a,b){return a+b},0);
  X.auto('<style:style style:name="MqT'+id+'" style:family="table"><style:table-properties style:width="'+mm(tot)+'" table:align="center" fo:margin-top="1mm" fo:margin-bottom="3mm" table:border-model="collapsing"/></style:style>');
  widths.forEach(function(w,j){X.auto('<style:style style:name="MqT'+id+'C'+j+'" style:family="table-column"><style:table-column-properties style:column-width="'+mm(w)+'"/></style:style>')});
  var cs=opt.cell||function(){return 'MqCell'};
  var x='<table:table table:name="Maquetado'+id+'" table:style-name="MqT'+id+'">'+widths.map(function(w,j){return '<table:table-column table:style-name="MqT'+id+'C'+j+'"/>'}).join('');
  rows.forEach(function(r,i){var row='<table:table-row table:style-name="MqRow">'+r.map(function(c,j){return '<table:table-cell table:style-name="'+cs(i,j)+'" office:value-type="string">'+(c||'<text:p text:style-name="Texto"/>')+'</table:table-cell>'}).join('')+'</table:table-row>';x+=(opt.head&&i===0)?'<table:table-header-rows>'+row+'</table:table-header-rows>':row});
  return x+'</table:table>';
}
function odt(cfg){var done=false;return function(b,X){
  if(!done){done=true;
    X.auto('<style:style style:name="MqCell" style:family="table-cell"><style:table-cell-properties fo:padding="1mm" fo:border="none"/></style:style>');
    X.auto('<style:style style:name="MqCellM" style:family="table-cell"><style:table-cell-properties fo:padding="1.5mm" fo:border="none" style:vertical-align="middle"/></style:style>');
    var T=cfg.tbl,bd='0.5pt solid '+T.borderColor;
    X.auto('<style:style style:name="MqDat" style:family="table-cell"><style:table-cell-properties fo:padding="1.2mm" fo:border="'+bd+'"/></style:style>');
    X.auto('<style:style style:name="MqDatH" style:family="table-cell"><style:table-cell-properties fo:padding="1.2mm" fo:border="'+bd+'"'+(T.headFill?' fo:background-color="'+T.headFill+'"':'')+'/></style:style>');
    X.auto('<style:style style:name="MqNum" style:family="paragraph" style:parent-style-name="Texto"><style:paragraph-properties fo:margin-left="7mm" fo:text-indent="-7mm" fo:text-align="start"/></style:style>');
    X.auto('<style:style style:name="MqB" style:family="text"><style:text-properties fo:font-weight="bold" style:font-weight-asian="bold" style:font-weight-complex="bold"/></style:style><style:style style:name="MqI" style:family="text"><style:text-properties fo:font-style="italic" style:font-style-asian="italic" style:font-style-complex="italic"/></style:style><style:style style:name="MqBI" style:family="text"><style:text-properties fo:font-weight="bold" fo:font-style="italic"/></style:style>');
    X.auto('<style:style style:name="MqRow" style:family="table-row"><style:table-row-properties fo:keep-together="always"/></style:style>');
    X.auto('<style:style style:name="MqImg" style:family="paragraph" style:parent-style-name="Imagen"><style:paragraph-properties fo:margin-top="0mm" fo:margin-bottom="1mm"/></style:style>');
  }
  var e=b.e,W=textW(cfg),maxH=cfg.__mq.maxH;
  if(e.k==='coverimg'){var z=fit(e.it,W,125);return '<text:p text:style-name="PortadaImagen">'+oImg(X,e.it,z[0],z[1])+'</text:p>'}
  if(e.k==='rich'){
    if(e.role==='list')return '<text:list text:style-name="ListaVinetas"><text:list-item><text:p text:style-name="Lista">'+oRich(e.runs)+'</text:p></text:list-item></text:list>';
    if(e.role==='web')return '<text:p text:style-name="Web">'+oRich(e.runs)+'</text:p>';
    if(e.role==='olist'){var q=splitNum(e);return '<text:p text:style-name="MqNum">'+(q.n?esc(q.n)+'<text:tab/>':'')+oRich(q.runs)+'</text:p>'}
    return '<text:p text:style-name="Texto">'+oRich(e.runs)+'</text:p>';
  }
  if(e.k==='olist'){var m=e.t.match(/^\s*(\(?\d{1,2}[.)º])\s*(.*)$/);return '<text:p text:style-name="MqNum">'+(m?esc(m[1])+'<text:tab/>'+esc(m[2]):esc(e.t))+'</text:p>'}
  if(e.k==='table'){
    var nc=Math.max.apply(0,e.rows.map(function(r){return r.length})),head=cfg.tbl.headOn;
    var rows=e.rows.map(function(r,i){var c=[];for(var j=0;j<nc;j++)c.push(String(r[j]||'').split('\n').map(function(t){return '<text:p text:style-name="'+(head&&i===0?'TablaCabecera':'Tabla')+'">'+esc(t)+'</text:p>'}).join(''));return c});
    return oTbl(X,Array(nc).fill(W/nc),rows,{head:head,cell:function(i){return head&&i===0?'MqDatH':'MqDat'}});
  }
  if(e.k==='fig'){
    var it=e.items,x='';
    if(e.layout==='side'){
      var c1=W*.42,c2=W-c1;
      return oTbl(X,[c1,c2],it.map(function(i){var z=fit(i,c1-4,maxH*1.15);return ['<text:p text:style-name="MqImg">'+oImg(X,i,z[0],z[1])+'</text:p>'+oCapP(cfg,i.cap),(i.side||'').split('\n').filter(Boolean).map(function(t){return '<text:p text:style-name="Texto">'+esc(t)+'</text:p>'}).join('')]}),{cell:function(){return 'MqCellM'}});
    }
    if(e.layout==='full'||e.layout==='half'){
      it.forEach(function(i){var z=e.layout==='full'?fit(i,W,160):fit(i,W*.5,Math.max(maxH,80));x+='<text:p text:style-name="Imagen">'+oImg(X,i,z[0],z[1])+'</text:p>'+oCapP(cfg,i.cap)});return x;
    }
    var n=e.cols||3,cw=W/n,rows2=[];
    for(var r=0;r<it.length;r+=n){
      var row=it.slice(r,r+n),h=Math.min(maxH,Math.min.apply(0,row.map(function(i){return (cw-4)/((i.pw||1)/(i.ph||1))})));
      var cells=row.map(function(i){var a=(i.pw||1)/(i.ph||1);return '<text:p text:style-name="MqImg">'+oImg(X,i,h*a,h)+'</text:p>'+oCapP(cfg,i.cap)});
      while(cells.length<n)cells.push('');rows2.push(cells);
    }
    return oTbl(X,Array(n).fill(cw),rows2);
  }
  return '';
}}

function prepare(model,cfgIn,maxH){
  var cfg=clone(cfgIn);
  cfg.__doc=true;cfg.sample='long';
  cfg.x.lista=true;cfg.x.piefoto=true;cfg.img.ph=false;cfg.tbl.on=true;
  cfg.cover.on=!!(cfgIn.cover.on&&model.cover);cfg.cover.ph=!!(model.cover&&model.cover.img&&!model.cover.img.del);
  cfg.__mq={maxH:maxH||60};
  nImg=0;nCap=0;nT=0;nO=0;oCap=0;
  var useWeb=model.blocks.some(function(b){return b.k==='p'&&b.role==='web'});
  cfg.__ext={plan:plan(model,cfg),word:word(cfg),odt:odt(cfg),
    wStyles:useWeb?'<w:style w:type="paragraph" w:customStyle="1" w:styleId="Web"><w:name w:val="Web"/><w:basedOn w:val="Texto"/><w:next w:val="Web"/><w:uiPriority w:val="10"/><w:qFormat/><w:pPr><w:spacing w:before="0" w:after="'+Math.round(Math.max(3,cfg.t.after*.6)*20)+'"/><w:ind w:firstLine="0"/><w:jc w:val="left"/></w:pPr></w:style>':'',
    oStyles:useWeb?'<style:style style:name="Web" style:family="paragraph" style:parent-style-name="Texto" style:next-style-name="Web" style:class="text"><style:paragraph-properties fo:margin-top="0mm" fo:margin-bottom="'+Math.max(3,cfg.t.after*.6)+'pt" fo:text-indent="0mm" fo:text-align="start"/><style:text-properties fo:hyphenate="false"/></style:style>':''};
  return cfg;
}
function docx(model,cfg,maxH,bg){return buildDotx(prepare(model,cfg,maxH),bg||null)}
function odtFile(model,cfg,maxH,bg){return buildOtt(prepare(model,cfg,maxH),bg||null)}
return {docx:docx,odt:odtFile,plan:plan,textW:textW,fit:fit,webRuns:webRuns};
})();
