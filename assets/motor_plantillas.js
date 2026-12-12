/* Motor de exportación copiado de Generador_Plantillas.html. No editar aquí: usar construir_motor.py */
/* ========== CONFIGURACIÓN POR DEFECTO ========== */
var DEF={
 meta:{title:'Título del documento',author:'',lang:'es-ES',file:'Plantilla'},
 page:{size:'A4',orient:'v',top:30,bottom:25,left:25,right:25,mirror:false,first:false,colorOn:false,color:'#FFF8E7',img:null,imgFade:0,force:true,cor:'none',corColor:'#8A8F96',corWidth:0.5},
 t:{font:'Calibri',size:11,color:'#222222',align:'justify',line:115,after:6,indent:0,hyph:false},
 h1:{font:'',size:24,color:'#1F3A5F',bold:true,italic:false,align:'left',before:18,after:8,rule:false,ruleColorOn:false,ruleColor:'#1F3A5F',ruleW:1,pb:false},
 h2:{size:15,colorOn:false,color:'#4A6078',bold:true,italic:false,before:10,after:6},
 x:{apartado:false,cita:false,lista:false,destacado:false,aviso:false,piefoto:false,codigo:false},
 boxes:{bar:false,fill:'',barColor:'#005A9C',avFill:'#FDF1E8',avBar:'#C4580C'},
 code:{font:'Courier New',size:0,fill:'#F2F2F0',bar:''},
 accent:'#1F3A5F',
 cover:{on:false,sub:'Subtítulo de la portada',curso:'Curso',centro:'Centro',fecha:'Fecha',align:'left',size:34,space:120,band:true,bandH:60,bandColor:'#1F3A5F',eyebrow:'',eyebrowColor:'#C4580C',subColor:'',dataColor:'',dataSize:0,ph:false,keepFoot:false},
 toc:{on:false,title:'Índice',levels:3,bold:true,gap:3,rule:true},
 hnum:{on:false,levels:3,colorOn:false,color:'#C4580C'},
 chars:{on:false,enfColor:'#1F3A5F',enfBold:true,terItalic:true,terLine:true,mono:false,monoFill:'#F4F6F8'},
 fn:{on:false,size:9},
 img:{num:true,label:'Figura',ph:true,width:70,capColor:'',capSize:0},
 tbl:{on:true,preset:'franjas',headOn:true,headFill:'#1F3A5F',headTxt:'#FFFFFF',headBold:true,band:true,bandColor:'#E9EBEF',borders:'h',borderColor:'#B8BEC8',borderW:0.5,firstBold:false,total:false,size:10,pad:1.5},
 head:{on:true,diff:false,odd:{l:'{titulo}',c:'',r:''},even:{l:'',c:'',r:'{titulo}'},deco:'rule',color:'#1F3A5F',txt:'#4A4F57',size:9,band:20,logo:null,logoH:10,logoR:1},
 foot:{on:true,diff:false,odd:{l:'',c:'',r:'Página {pag} de {total}'},even:{l:'Página {pag} de {total}',c:'',r:''},deco:'none',color:'#1F3A5F',txt:'#4A4F57',size:9,band:15},
 sample:'long'
};
var PRESETS={
 'Sobrio':{},
 'Apuntes de clase':{t:{font:'Arial',size:11,align:'left'},h1:{font:'',size:22,color:'#1F5F8B',rule:true},h2:{size:14},x:{apartado:true,lista:true,destacado:true,codigo:true},accent:'#1F5F8B',
   head:{odd:{l:'{titulo}',c:'',r:'{fecha}'},deco:'bg',color:'#E4EEF4',txt:'#174A6D'},foot:{odd:{l:'',c:'{pag}',r:''},deco:'rule',color:'#1F5F8B'}},
 'Banda de color':{t:{font:'Verdana',size:10,align:'left'},h1:{color:'#7A2E2E',size:24},x:{cita:true,lista:true},accent:'#7A2E2E',page:{top:32},
   head:{odd:{l:'{titulo}',c:'',r:'{fecha}'},deco:'band',color:'#7A2E2E',txt:'#FFFFFF',band:20},foot:{odd:{l:'',c:'',r:'{pag}'},deco:'band',color:'#7A2E2E',txt:'#FFFFFF',band:13}},
 'Examen':{t:{font:'Arial',size:11,align:'left'},h1:{font:'',size:18,color:'#222222'},h2:{size:13},accent:'#444444',page:{top:28},sample:'short',
   head:{odd:{l:'Nombre: ______________________',c:'',r:'Fecha: ___/___/______'},deco:'rule',color:'#444444',txt:'#222222',size:10},foot:{odd:{l:'{titulo}',c:'',r:'Página {pag} de {total}'},deco:'ruleT',color:'#444444'}},
 'Memoria o proyecto':{t:{font:'Calibri',size:11},h1:{size:22,rule:true},h2:{size:15},x:{apartado:true,lista:true,piefoto:true},cover:{on:true},toc:{on:true},hnum:{on:true},chars:{on:true},fn:{on:true},
   foot:{odd:{l:'{titulo}',c:'',r:'{pag}'},deco:'ruleT'}},
 'Apuntes ISO':{t:{font:'Inter',size:10.5,color:'#1C2733',align:'left',line:120,after:7},h1:{size:18,color:'#005A9C',rule:true,ruleColorOn:true,ruleColor:'#C4580C',ruleW:2,before:20,after:10},h2:{size:12,before:14,after:6},
   x:{lista:true,destacado:true,aviso:true,piefoto:true,codigo:true},accent:'#005A9C',boxes:{bar:true,fill:'#EEF4FA',barColor:'#005A9C',avFill:'#FDF1E8',avBar:'#C4580C'},code:{font:'DejaVu Sans Mono',size:9,fill:'#F4F6F8',bar:'#005A9C'},
   img:{num:false,ph:true,width:85,capColor:'#5D6D7E',capSize:9},chars:{on:true,enfColor:'#1C2733',terLine:false,mono:true},hnum:{on:true,levels:1,colorOn:true,color:'#C4580C'},toc:{on:true,title:'Contenido',levels:1,bold:false,gap:8,rule:false},
   cover:{on:true,eyebrow:'Apuntes para el alumnado',sub:'Lo que hay que saber, explicado paso a paso',subColor:'#3D4B59',curso:'',centro:'',fecha:'',dataColor:'#5D6D7E',dataSize:9.5,space:8,size:34,band:false,ph:true,keepFoot:true},
   page:{top:16,bottom:18,left:15,right:15},head:{on:false},foot:{odd:{l:'{titulo}',c:'',r:'{pag}'},deco:'none',txt:'#555555',size:7},tbl:{size:9.5,pad:2}},
 'Editorial a dos caras':{t:{font:'Georgia',size:10.5,indent:5,after:0,line:125,hyph:true},h1:{size:26,color:'#222222',bold:false},h2:{italic:true,bold:false,size:14},x:{cita:true,piefoto:true},accent:'#8A6D3B',
   page:{mirror:true,first:true,left:30,right:20,cor:'side',corColor:'#8A6D3B'},
   head:{diff:true,odd:{l:'',c:'',r:'{titulo}'},even:{l:'{autor}',c:'',r:''},deco:'none'},foot:{diff:true,odd:{l:'',c:'',r:'{pag}'},even:{l:'{pag}',c:'',r:''}}}
};
/* Formatos de tabla: {a} = color de acento, {t} = acento muy aclarado */
var TBL_PRESETS={
 franjas:['Franjas',{headOn:true,headFill:'{a}',headTxt:'#FFFFFF',headBold:true,band:true,bandColor:'{t}',borders:'h',borderColor:'#B8BEC8',borderW:.5,firstBold:false,total:false}],
 cuadricula:['Cuadrícula',{headOn:true,headFill:'{t}',headTxt:'{a}',headBold:true,band:false,bandColor:'{t}',borders:'all',borderColor:'{a}',borderW:.5,firstBold:false,total:false}],
 libro:['Líneas de libro',{headOn:true,headFill:'',headTxt:'#222222',headBold:true,band:false,bandColor:'{t}',borders:'book',borderColor:'#222222',borderW:1,firstBold:false,total:false}],
 oscura:['Cabecera y totales',{headOn:true,headFill:'{a}',headTxt:'#FFFFFF',headBold:true,band:false,bandColor:'{t}',borders:'outer',borderColor:'{a}',borderW:1,firstBold:true,total:true}],
 apuntes:['Apuntes',{headOn:true,headFill:'{a}',headTxt:'#FFFFFF',headBold:true,band:false,bandColor:'{t}',borders:'h',borderColor:'#E3E8EE',borderW:.5,firstBold:false,total:false}],
 limpia:['Sin bordes',{headOn:true,headFill:'',headTxt:'{a}',headBold:true,band:true,bandColor:'{t}',borders:'none',borderColor:'#B8BEC8',borderW:.5,firstBold:false,total:false}]
};
function applyTblPreset(cfg,k){var p=TBL_PRESETS[k][1],t=cfg.tbl;t.preset=k;for(var n in p){var v=p[n];if(v==='{a}')v=cfg.accent;else if(v==='{t}')v=tint(cfg.accent,.88);t[n]=v}}
var TBL_SAMPLE=[['Elemento','Descripción','Cantidad','Total'],['Primero','Texto de ejemplo','2','10,00'],['Segundo','Texto de ejemplo','1','7,50'],['Tercero','Texto de ejemplo','4','12,00'],['Suma','','7','29,50']];
function tblRows(cfg){return cfg.tbl.total?TBL_SAMPLE:TBL_SAMPLE.slice(0,4)}
function clone(o){return JSON.parse(JSON.stringify(o))}
function merge(a,b){for(var k in b){if(b[k]&&typeof b[k]==='object'&&a[k]&&typeof a[k]==='object')merge(a[k],b[k]);else a[k]=b[k]}return a}
var C=clone(DEF);
try{var saved=localStorage.getItem('plantilla_cfg');if(saved)C=merge(clone(DEF),JSON.parse(saved))}catch(e){}

/* ========== UTILIDADES ========== */
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function tw(mm){return Math.round(mm*56.6929)}
function pt(mm){return +(mm*2.83465).toFixed(2)}
function hx(c){return c.replace('#','').toUpperCase()}
function pageDim(cfg){var s={A4:[210,297],A5:[148,210],A3:[297,420],Carta:[215.9,279.4]}[cfg.page.size]||[210,297];return cfg.page.orient==='h'?[s[1],s[0]]:s}
function tint(c,f){var n=parseInt(hx(c),16),r=n>>16,g=n>>8&255,b=n&255;function m(v){return Math.round(v+(255-v)*f)}return '#'+((1<<24)+(m(r)<<16)+(m(g)<<8)+m(b)).toString(16).slice(1).toUpperCase()}
function lum(c){var n=parseInt(hx(c),16);var a=[n>>16,n>>8&255,n&255].map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
function contrast(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function zones(part,cfg,kind){ /* kind: odd | even | first */
  if(!part.on)return null;if(kind==='first')return part===cfg.foot&&cfg.cover.on&&cfg.cover.keepFoot?part.odd:null;
  return kind==='even'&&part.diff?part.even:part.odd;
}
function splitTokens(s){var out=[],re=/\{(pag|total|titulo|autor|fecha)\}/g,last=0,m;while((m=re.exec(s))){if(m.index>last)out.push({t:s.slice(last,m.index)});out.push({f:m[1]});last=m.index+m[0].length}if(last<s.length)out.push({t:s.slice(last)});return out}
function effFirst(cfg){return cfg.page.first||cfg.cover.on}
function needEvenOdd(cfg){return (cfg.head.on&&cfg.head.diff)||(cfg.foot.on&&cfg.foot.diff)||(cfg.page.mirror&&cfg.page.cor==='side')}
function hfGeom(part,margin){ /* distancia desde el borde hasta el texto */
  var line=part.size*1.25*0.3528;
  if(part.deco==='band')return Math.max(1,(part.band-line)/2);
  return Math.min(10,Math.max(4,margin/3));
}
function dataBytes(u){var b=atob(u.split(',')[1]),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
var SAMPLE_P='Este párrafo usa el estilo Texto. Si cambias su fuente, el cambio pasa también al Titular y al Subtítulo, porque están basados en él. Bórralo y escribe tu propio contenido; al pulsar Intro, los estilos enlazan solos: del Titular pasas al Subtítulo y del Subtítulo al Texto.';
var SAMPLE_LONG='Texto de prueba para comprobar las páginas. Fíjate en la cabecera y el pie de esta página, que pueden ser distintos en las páginas pares y en las impares. Cuando termines de revisar, borra estas líneas de muestra antes de guardar la plantilla o genera otra sin texto de muestra.';
var EXTRAS={apartado:'Apartado',cita:'Cita',lista:'Lista',destacado:'Destacado',aviso:'Aviso',piefoto:'Imagen y pie',codigo:'Código'};
var EX_TXT={apartado:'Apartado de ejemplo',cita:'Una cita o texto ajeno se distingue del resto con este estilo.',lista:'Elemento de una lista con viñeta',destacado:'Consejo: un recuadro para lo que no se debe pasar por alto.',aviso:'Atención: un recuadro para advertir de un error o un peligro.',piefoto:'Figura 1. Descripción de la imagen.',codigo:'N10 G90 G0 X0 Y0 ; ejemplo de código'};
function seqName(cfg){return (cfg.img.label||'Figura').replace(/[^\wÀ-ÿ]/g,'')||'Figura'}
function capLabel(cfg){return cfg.img.label||'Figura'}
function makePlaceholder(H){
  H=H||675;var dy=(H-675)/2;var c=document.createElement('canvas');c.width=1200;c.height=H;var x=c.getContext('2d');
  x.fillStyle='#E4E6EA';x.fillRect(0,0,1200,H);x.strokeStyle='#9AA0A9';x.lineWidth=6;x.setLineDash([24,16]);x.strokeRect(12,12,1176,H-24);x.setLineDash([]);x.translate(0,dy);
  x.fillStyle='#9AA0A9';x.beginPath();x.arc(500,235,40,0,7);x.fill();
  x.beginPath();x.moveTo(400,400);x.lineTo(530,270);x.lineTo(620,360);x.lineTo(680,300);x.lineTo(800,400);x.closePath();x.fill();
  x.fillStyle='#5D636C';x.font='600 44px Arial,sans-serif';x.textAlign='center';x.fillText('Sustituye esta imagen por la tuya',600,490);
  return c.toDataURL('image/png');
}
function hasPh(cfg){return cfg.x.piefoto&&cfg.img.ph&&cfg.sample!=='none'}
function hasCovPh(cfg){return cfg.cover.on&&cfg.cover.ph&&!cfg.__ext}
var COVER_H=984;
function coverSize(cfg){var w=pageDim(cfg)[0]-cfg.page.left-cfg.page.right;return [w,w*.82]}
function ruleC(cfg){return cfg.h1.ruleColorOn?cfg.h1.ruleColor:cfg.h1.color}
function numOn(cfg,l){return cfg.hnum.on&&l<cfg.hnum.levels&&(l<2||cfg.x.apartado)}
function imgSize(cfg){var d=pageDim(cfg),w=(d[0]-cfg.page.left-cfg.page.right)*cfg.img.width/100;return [w,w*9/16]}
function bodyPlan(cfg){ /* lista de {s:estilo,t:texto,br:salto} */
  var a=[];
  if(cfg.cover.on){var v=cfg.cover;if(v.eyebrow)a.push({s:'coverE',t:v.eyebrow});a.push({s:'coverT',t:cfg.meta.title});if(v.sub)a.push({s:'coverS',t:v.sub});if(v.ph)a.push({s:'coverI'});[cfg.meta.author,v.curso,v.centro,v.fecha].forEach(function(x){if(x)a.push({s:'coverD',t:x})})}
  if(cfg.toc.on)a.push({s:'toc',br:cfg.cover.on?1:0});
  var front=a.length>0;
  if(cfg.sample==='none'){a.push({s:'Texto',t:'',br:front?1:0});return annotate(cfg,a)}
  a.push({s:'Titular',t:cfg.meta.title,br:front?1:0},{s:'Subtitulo',t:'Subtítulo del documento'},{s:'Texto',t:SAMPLE_P});
  if(cfg.chars.on||cfg.fn.on){var r=[{t:'Puedes marcar palabras sueltas '}];
    if(cfg.chars.on)r.push({t:'con '},{c:'Enfasis',t:'Énfasis'},{t:' para resaltar una idea o con '},{c:'Termino',t:'Término'},{t:' para un vocabulario nuevo'});if(cfg.chars.on&&cfg.chars.mono)r.push({t:'. Para el código dentro de una frase: '},{c:'CodigoLinea',t:'G1 X100 Y60'});else r.push({t:'en el texto'});
    r.push({t:'.'});if(cfg.fn.on)r.push({note:'Texto de la nota al pie de ejemplo.'});
    if(cfg.fn.on)r.push({t:' Las notas al pie se insertan desde el menú del programa.'});
    a.push({s:'Texto',runs:r});}
  Object.keys(EXTRAS).forEach(function(k){if(cfg.x[k]&&k!=='piefoto')a.push({s:k,t:EX_TXT[k]})});
  function fig(n){if(!cfg.x.piefoto)return;if(cfg.img.ph)a.push({s:'imagen'});a.push({s:'piefoto',n:n,t:'Descripción de la imagen.'})}
  fig(1);
  if(cfg.tbl.on)a.push({s:'tabla'});
  if(cfg.sample==='long'){
    a.push({s:'Subtitulo',t:'Segunda página',br:1},{s:'Texto',t:SAMPLE_LONG});
    fig(2);
    a.push({s:'Subtitulo',t:'Tercera página',br:1},{s:'Texto',t:SAMPLE_LONG});
  }
  a.push({s:'Texto',t:''});
  return annotate(cfg,a);
}
function annotate(cfg,a){var pg=1,c=[0,0,0];a.forEach(function(it){if(it.br)pg++;it.pg=pg;
  var lv={Titular:1,Subtitulo:2,apartado:3}[it.s];if(lv){it.lv=lv;c[lv-1]++;for(var i=lv;i<3;i++)c[i]=0;if(cfg.hnum.on&&lv<=cfg.hnum.levels)it.num=c.slice(0,lv).map(function(v,i){return i<lv-1&&v===0?'1':String(v)}).join('.')}});return a}
function tocEntries(cfg,plan){var e=plan.filter(function(i){return i.lv&&i.lv<=cfg.toc.levels});return e.length?e:[{lv:1,t:'Escribe tus títulos y actualiza el índice',pg:1}]}

/* ========== ZIP SIN COMPRESIÓN (válido para Office y ODF) ========== */
var CRCT=(function(){var t=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u){var c=0xFFFFFFFF;for(var i=0;i<u.length;i++)c=CRCT[(c^u[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function zip(files){
  var enc=new TextEncoder(),parts=[],central=[],off=0;
  function u16(v){return [v&255,v>>8&255]}function u32(v){return [v&255,v>>>8&255,v>>>16&255,v>>>24&255]}
  var d=new Date(),time=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),date=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
  files.forEach(function(f){
    var name=enc.encode(f[0]),data=typeof f[1]==='string'?enc.encode(f[1]):f[1],crc=crc32(data);
    var common=[].concat(u16(20),u16(0x0800),u16(0),u16(time),u16(date),u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0));
    var head=new Uint8Array([0x50,0x4B,3,4].concat(common));
    parts.push(head,name,data);
    central.push(new Uint8Array([0x50,0x4B,1,2].concat(u16(20),common,u16(0),u16(0),u16(0),u32(0),u32(off))),name);
    off+=head.length+name.length+data.length;
  });
  var csize=central.reduce(function(a,b){return a+b.length},0);
  var end=new Uint8Array([0x50,0x4B,5,6].concat(u16(0),u16(0),u16(files.length),u16(files.length),u32(csize),u32(off),u16(0)));
  return new Blob(parts.concat(central,[end]),{type:'application/octet-stream'});
}

/* ========== IMAGEN DE FONDO: se funde con el color de página ========== */
function bakeBg(cfg){return new Promise(function(res){
  if(!cfg.page.img)return res(null);
  var im=new Image();im.onload=function(){
    var dim=pageDim(cfg),W=Math.min(2480,Math.max(im.width,1240)),H=Math.round(W*dim[1]/dim[0]);
    var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
    x.fillStyle=cfg.page.colorOn?cfg.page.color:'#FFFFFF';x.fillRect(0,0,W,H);
    x.globalAlpha=1-cfg.page.imgFade/100;x.drawImage(im,0,0,W,H);
    res(c.toDataURL('image/jpeg',.9));
  };im.onerror=function(){res(null)};im.src=cfg.page.img;
})}

/* ========== WORD (.dotx) ========== */
var WNS='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w10="urn:schemas-microsoft-com:office:word"';
var XH='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
function wAlign(a){return {left:'left',center:'center',right:'right',justify:'both'}[a]}
function wStyle(id,name,o){
  /* orden del esquema: name,basedOn,next,uiPriority,qFormat,pPr,rPr */
  return '<w:style w:type="paragraph"'+(o.custom===false?'':' w:customStyle="1"')+' w:styleId="'+id+'"><w:name w:val="'+name+'"/>'+(o.alias?'<w:aliases w:val="'+o.alias+'"/>':'')+
   (o.based?'<w:basedOn w:val="'+o.based+'"/>':'')+(o.next?'<w:next w:val="'+o.next+'"/>':'')+
   '<w:uiPriority w:val="'+(o.pri||9)+'"/>'+(o.q===false?'':'<w:qFormat/>')+(o.p?'<w:pPr>'+o.p+'</w:pPr>':'')+(o.r?'<w:rPr>'+o.r+'</w:rPr>':'')+'</w:style>';
}
function wFont(f){return '<w:rFonts w:ascii="'+esc(f)+'" w:hAnsi="'+esc(f)+'" w:cs="'+esc(f)+'" w:eastAsia="'+esc(f)+'"/>'}
function wSz(s){var v=Math.round(s*2);return '<w:sz w:val="'+v+'"/><w:szCs w:val="'+v+'"/>'}
function wSp(b,a,line){return '<w:spacing w:before="'+Math.round(b*20)+'" w:after="'+Math.round(a*20)+'"'+(line?' w:line="'+Math.round(line*2.4)+'" w:lineRule="auto"':'')+'/>'}
function wTabs(cfg){var d=pageDim(cfg),w=d[0]-cfg.page.left-cfg.page.right;return '<w:tabs><w:tab w:val="center" w:pos="'+tw(w/2)+'"/><w:tab w:val="right" w:pos="'+tw(w)+'"/></w:tabs>'}
function wDeco(part){
  var c=hx(part.color),bd=function(s,sz,sp,col){return '<w:'+s+' w:val="single" w:sz="'+sz+'" w:space="'+sp+'" w:color="'+(col||c)+'"/>'};
  switch(part.deco){
   case 'bg':return {b:'<w:pBdr>'+bd('top',4,4)+bd('left',4,4)+bd('bottom',4,4)+bd('right',4,4)+'</w:pBdr>',s:'<w:shd w:val="clear" w:color="auto" w:fill="'+c+'"/>'};
   case 'rule':return {b:'<w:pBdr>'+bd('bottom',8,4)+'</w:pBdr>',s:''};
   case 'ruleT':return {b:'<w:pBdr>'+bd('top',8,4)+'</w:pBdr>',s:''};
   case 'rule2':return {b:'<w:pBdr>'+bd('top',8,4)+bd('bottom',8,4)+'</w:pBdr>',s:''};
   case 'cor':return {b:'<w:pBdr>'+bd('left',24,8)+'</w:pBdr>',s:''};
  }
  return {b:'',s:''};
}
var NUMI=[10,12,15];
function wNum(cfg,l){if(!cfg.hnum.on)return '';return numOn(cfg,l)?'<w:numPr>'+(l?'<w:ilvl w:val="'+l+'"/>':'')+'<w:numId w:val="2"/></w:numPr>':'<w:numPr><w:numId w:val="0"/></w:numPr>'}
function wNumInd(cfg,l){if(!cfg.hnum.on)return '';return numOn(cfg,l)?'<w:ind w:left="'+tw(NUMI[l])+'" w:hanging="'+tw(NUMI[l])+'"/>':'<w:ind w:left="0" w:hanging="0"/>'}
function wRuns(b,fnState){
  if(!b.runs)return wText(b.t);
  return b.runs.map(function(r){
    if(r.note){fnState.notes.push(r.note);return '<w:r><w:rPr><w:rStyle w:val="RefNota"/></w:rPr><w:footnoteReference w:id="'+fnState.notes.length+'"/></w:r>'}
    if(r.c)return '<w:r><w:rPr><w:rStyle w:val="'+r.c+'"/></w:rPr><w:t xml:space="preserve">'+esc(r.t)+'</w:t></w:r>';
    return wText(r.t);
  }).join('');
}
function wToc(cfg,plan){
  var es=tocEntries(cfg,plan),instr=' TOC \\o "1-'+cfg.toc.levels+'" \\h \\z \\u ',o='<w:p><w:pPr><w:pStyle w:val="TituloIndice"/></w:pPr>'+wText(cfg.toc.title)+'</w:p>';
  es.forEach(function(e,i){o+='<w:p><w:pPr><w:pStyle w:val="TDC'+e.lv+'"/></w:pPr>'+(i===0?'<w:r><w:fldChar w:fldCharType="begin" w:dirty="true"/></w:r><w:r><w:instrText xml:space="preserve">'+esc(instr)+'</w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r>':'')+wText((e.num?e.num+'  ':'')+e.t)+'<w:r><w:tab/></w:r>'+wText(String(e.pg))+'</w:p>'});
  return o+'<w:p><w:pPr><w:pStyle w:val="Texto"/></w:pPr><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>';
}
function destFill(cfg){return cfg.boxes.fill||tint(cfg.accent,.88)}
function capSz(cfg){return cfg.img.capSize||Math.max(cfg.t.size-1.5,7)}
function codeSz(cfg){return cfg.code.size||Math.max(cfg.t.size-1,7)}
function wStyles(cfg){
  var t=cfg.t,h=cfg.h1,s=cfg.h2,a=hx(cfg.accent),out=XH+'<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">';
  out+='<w:docDefaults><w:rPrDefault><w:rPr>'+wFont(t.font)+'<w:color w:val="'+hx(t.color)+'"/>'+wSz(t.size)+'<w:lang w:val="'+cfg.meta.lang+'"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr>'+wSp(0,0)+'</w:pPr></w:pPrDefault></w:docDefaults>';
  out+='<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:semiHidden/></w:style>';
  out+='<w:style w:type="character" w:default="1" w:styleId="DefaultParagraphFont"><w:name w:val="Default Paragraph Font"/><w:uiPriority w:val="1"/><w:semiHidden/></w:style>';
  out+='<w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>';
  out+='<w:style w:type="numbering" w:default="1" w:styleId="NoList"><w:name w:val="No List"/><w:uiPriority w:val="99"/><w:semiHidden/></w:style>';
  out+=wStyle('Texto','Texto',{based:'Normal',next:'Texto',pri:1,
    p:(t.hyph?'':'<w:suppressAutoHyphens/>')+wSp(0,t.after,t.line)+(t.indent?'<w:ind w:firstLine="'+tw(t.indent)+'"/>':'')+'<w:jc w:val="'+wAlign(t.align)+'"/>'});
  out+=wStyle('Titular','Titular',{based:'Texto',next:'Subtitulo',pri:2,
    p:'<w:keepNext/><w:keepLines/>'+(h.pb?'<w:pageBreakBefore/>':'')+wNum(cfg,0)+(h.rule?'<w:pBdr><w:bottom w:val="single" w:sz="'+Math.round(h.ruleW*8)+'" w:space="4" w:color="'+hx(ruleC(cfg))+'"/></w:pBdr>':'')+wSp(h.before,h.after,100)+(cfg.hnum.on?wNumInd(cfg,0):'<w:ind w:firstLine="0"/>')+'<w:jc w:val="'+wAlign(h.align)+'"/><w:outlineLvl w:val="0"/>',
    r:(h.font?wFont(h.font):'')+(h.bold?'<w:b/><w:bCs/>':'')+(h.italic?'<w:i/><w:iCs/>':'')+'<w:color w:val="'+hx(h.color)+'"/>'+wSz(h.size)});
  out+=wStyle('Subtitulo','Subtitle',{custom:false,based:'Titular',next:'Texto',pri:3,
    p:(h.pb?'<w:pageBreakBefore w:val="0"/>':'')+wNum(cfg,1)+(h.rule?'<w:pBdr><w:bottom w:val="nil"/></w:pBdr>':'')+wSp(s.before,s.after)+wNumInd(cfg,1)+'<w:outlineLvl w:val="1"/>',
    r:(s.bold!==h.bold?(s.bold?'<w:b/><w:bCs/>':'<w:b w:val="0"/><w:bCs w:val="0"/>'):'')+(s.italic!==h.italic?(s.italic?'<w:i/><w:iCs/>':'<w:i w:val="0"/><w:iCs w:val="0"/>'):'')+(s.colorOn?'<w:color w:val="'+hx(s.color)+'"/>':'')+wSz(s.size)});
  [['Encabezado','header',cfg.head],['Pie','footer',cfg.foot]].forEach(function(e){
    var p=e[2],d=wDeco(p);
    out+=wStyle(e[0],e[1],{custom:false,based:'Texto',pri:99,q:false,
      p:d.b+d.s+wTabs(cfg)+wSp(0,0,100)+'<w:ind w:firstLine="0"/><w:jc w:val="left"/>',
      r:'<w:color w:val="'+hx(p.txt)+'"/>'+wSz(p.size)});
  });
  if(cfg.x.apartado)out+=wStyle('Apartado','Apartado',{based:'Subtitulo',next:'Texto',pri:4,p:wNum(cfg,2)+wSp(8,4)+wNumInd(cfg,2)+'<w:outlineLvl w:val="2"/>',r:wSz(Math.max(s.size-2,t.size+1))});
  if(cfg.x.cita)out+=wStyle('Cita','Quote',{custom:false,based:'Texto',next:'Texto',pri:5,p:'<w:pBdr><w:left w:val="single" w:sz="18" w:space="8" w:color="'+a+'"/></w:pBdr>'+wSp(6,t.after+4)+'<w:ind w:left="'+tw(8)+'" w:right="'+tw(8)+'" w:firstLine="0"/>',r:'<w:i/><w:iCs/>'});
  if(cfg.x.lista)out+=wStyle('Lista','List',{custom:false,based:'Texto',next:'Lista',pri:6,p:'<w:numPr><w:numId w:val="1"/></w:numPr>'+wSp(0,3)+'<w:ind w:left="'+tw(7)+'" w:hanging="'+tw(5)+'" w:firstLine="0"/><w:jc w:val="left"/>'});
  function wBox(fill,bar){var c=hx(bar);return (cfg.boxes.bar?'<w:pBdr><w:top w:val="single" w:sz="4" w:space="5" w:color="'+hx(fill)+'"/><w:left w:val="single" w:sz="24" w:space="8" w:color="'+c+'"/><w:bottom w:val="single" w:sz="4" w:space="5" w:color="'+hx(fill)+'"/></w:pBdr>':'<w:pBdr><w:top w:val="single" w:sz="4" w:space="5" w:color="'+c+'"/><w:left w:val="single" w:sz="4" w:space="6" w:color="'+c+'"/><w:bottom w:val="single" w:sz="4" w:space="5" w:color="'+c+'"/><w:right w:val="single" w:sz="4" w:space="6" w:color="'+c+'"/></w:pBdr>')+'<w:shd w:val="clear" w:color="auto" w:fill="'+hx(fill)+'"/>'+wSp(8,10)+'<w:ind w:left="'+tw(2.5)+'" w:right="'+tw(cfg.boxes.bar?0:2.5)+'" w:firstLine="0"/><w:jc w:val="left"/>'}
  if(cfg.x.destacado)out+=wStyle('Destacado','Destacado',{based:'Texto',next:'Texto',pri:7,p:wBox(destFill(cfg),cfg.boxes.bar?cfg.boxes.barColor:cfg.accent)});
  if(cfg.x.aviso)out+=wStyle('Aviso','Aviso',{based:'Texto',next:'Texto',pri:7,p:wBox(cfg.boxes.avFill,cfg.boxes.avBar)});
  if(cfg.x.piefoto)out+=wStyle('Imagen','Imagen',{based:'Texto',next:'PieImagen',pri:8,p:'<w:keepNext/>'+wSp(8,3,100)+'<w:ind w:firstLine="0"/><w:jc w:val="center"/>'});
  /* «caption» es el estilo que usa Word en Referencias > Insertar título */
  if(cfg.x.piefoto)out+=wStyle('PieImagen','caption',{custom:false,alias:'Pie de imagen',based:'Texto',next:'Texto',pri:8,p:wSp(3,10)+'<w:ind w:firstLine="0"/><w:jc w:val="center"/>',r:'<w:i/><w:iCs/>'+(cfg.img.capColor?'<w:color w:val="'+hx(cfg.img.capColor)+'"/>':'')+wSz(capSz(cfg))});
  if(cfg.x.codigo)out+=wStyle('Codigo','Código',{based:'Texto',next:'Codigo',pri:9,p:(cfg.code.bar?'<w:pBdr><w:left w:val="single" w:sz="18" w:space="8" w:color="'+hx(cfg.code.bar)+'"/></w:pBdr>':'')+'<w:shd w:val="clear" w:color="auto" w:fill="'+hx(cfg.code.fill)+'"/>'+wSp(0,0,100)+'<w:ind w:left="'+(cfg.code.bar?tw(2.5):0)+'" w:firstLine="0"/><w:jc w:val="left"/>',r:wFont(cfg.code.font)+wSz(codeSz(cfg))});
  var W=pageDim(cfg)[0]-cfg.page.left-cfg.page.right,noNum=cfg.hnum.on?'<w:numPr><w:numId w:val="0"/></w:numPr>':'',noInd=cfg.hnum.on?'<w:ind w:left="0" w:hanging="0"/>':'',noPb=h.pb?'<w:pageBreakBefore w:val="0"/>':'',noRule=h.rule?'<w:pBdr><w:bottom w:val="nil"/></w:pBdr>':'';
  if(cfg.cover.on){var V=cfg.cover;
    out+=wStyle('PortadaTitulo','Portada título',{based:'Titular',next:'PortadaSubtitulo',pri:11,p:noPb+noNum+noRule+wSp(V.space,10)+noInd+'<w:jc w:val="'+wAlign(V.align)+'"/><w:outlineLvl w:val="9"/>',r:wSz(V.size)});
    if(V.eyebrow)out+=wStyle('PortadaAntetitulo','Portada antetítulo',{based:'Texto',next:'PortadaTitulo',pri:11,p:wSp(0,4,100)+'<w:ind w:firstLine="0"/><w:jc w:val="'+wAlign(V.align)+'"/>',r:'<w:b/><w:bCs/><w:caps/><w:color w:val="'+hx(V.eyebrowColor)+'"/><w:spacing w:val="24"/>'+wSz(10)});
    if(V.ph)out+=wStyle('PortadaImagen','Portada imagen',{based:'Texto',next:'PortadaDato',pri:11,p:wSp(14,40,100)+'<w:ind w:firstLine="0"/><w:jc w:val="center"/>'});
    out+=wStyle('PortadaSubtitulo','Portada subtítulo',{based:'PortadaTitulo',next:'PortadaDato',pri:11,p:wSp(0,V.ph?10:40),r:'<w:b w:val="0"/><w:bCs w:val="0"/>'+(V.subColor?'<w:color w:val="'+hx(V.subColor)+'"/>':'')+wSz(Math.max(14,Math.round(V.size*.5)))});
    out+=wStyle('PortadaDato','Portada dato',{based:'Texto',next:'PortadaDato',pri:11,p:wSp(0,4)+'<w:ind w:firstLine="0"/><w:jc w:val="'+wAlign(V.align)+'"/>',r:(V.dataColor?'<w:color w:val="'+hx(V.dataColor)+'"/>':'')+wSz(V.dataSize||t.size+1)});
  }
  if(cfg.toc.on){
    out+=wStyle('TituloIndice','Título del índice',{based:'Titular',next:'Texto',pri:12,p:(cfg.cover.on?'<w:pageBreakBefore/>':noPb)+noNum+(cfg.toc.rule?'':noRule)+wSp(0,12)+noInd+'<w:outlineLvl w:val="9"/>'});
    [0,6,12].forEach(function(l,i){out+=wStyle('TDC'+(i+1),'toc '+(i+1),{custom:false,based:'Texto',next:'Texto',pri:39,q:false,p:'<w:tabs><w:tab w:val="right" w:leader="dot" w:pos="'+tw(W)+'"/></w:tabs>'+wSp(i?0:4,cfg.toc.gap,100)+'<w:ind w:left="'+tw(l)+'" w:firstLine="0"/><w:jc w:val="left"/>',r:i||!cfg.toc.bold?'':'<w:b/><w:bCs/>'})});
  }
  if(cfg.chars.on){var cs=function(id,n,custom,r){return '<w:style w:type="character"'+(custom?' w:customStyle="1"':'')+' w:styleId="'+id+'"><w:name w:val="'+n+'"/><w:basedOn w:val="DefaultParagraphFont"/><w:uiPriority w:val="20"/><w:qFormat/><w:rPr>'+r+'</w:rPr></w:style>'};
    out+=cs('Enfasis','Emphasis',false,(cfg.chars.enfBold?'<w:b/><w:bCs/>':'')+'<w:color w:val="'+hx(cfg.chars.enfColor)+'"/>');
    out+=cs('Termino','Término',true,(cfg.chars.terItalic?'<w:i/><w:iCs/>':'')+(cfg.chars.terLine?'<w:u w:val="dotted"/>':''));
    if(cfg.chars.mono)out+=cs('CodigoLinea','Código en línea',true,wFont(cfg.code.font)+wSz(codeSz(cfg))+'<w:shd w:val="clear" w:color="auto" w:fill="'+hx(cfg.chars.monoFill)+'"/>');
  }
  if(cfg.fn.on){out+=wStyle('Nota','footnote text',{custom:false,based:'Texto',next:'Nota',pri:99,q:false,p:wSp(0,2,100)+'<w:ind w:firstLine="0"/><w:jc w:val="left"/>',r:wSz(cfg.fn.size)});
    out+='<w:style w:type="character" w:styleId="RefNota"><w:name w:val="footnote reference"/><w:basedOn w:val="DefaultParagraphFont"/><w:uiPriority w:val="99"/><w:rPr><w:vertAlign w:val="superscript"/></w:rPr></w:style>';}
  if(cfg.tbl.on)out+=wStyle('Tabla','Tabla',{based:'Texto',next:'Tabla',pri:10,p:wSp(0,0,100)+'<w:ind w:firstLine="0"/><w:jc w:val="left"/>',r:wSz(cfg.tbl.size)})+wTableStyle(cfg);
  return out+(cfg.__ext&&cfg.__ext.wStyles||'')+'</w:styles>';
}
function wInlineImg(cfg,rid,id,size){
  var z=size||imgSize(cfg),cx=Math.round(z[0]*36000),cy=Math.round(z[1]*36000),alt='Imagen de ejemplo: sustitúyela por la tuya';
  return '<w:r><w:rPr><w:noProof/></w:rPr><w:drawing><wp:inline xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" distT="0" distB="0" distL="0" distR="0"><wp:extent cx="'+cx+'" cy="'+cy+'"/><wp:docPr id="'+id+'" name="Imagen '+id+'" descr="'+alt+'"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="'+id+'" name="marcador.png" descr="'+alt+'"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="'+rid+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+cx+'" cy="'+cy+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
}
function wTableStyle(cfg){
  var T=cfg.tbl,c=hx(T.borderColor),sz=Math.max(2,Math.round(T.borderW*8)),bd=function(n,z){return '<w:'+n+' w:val="single" w:sz="'+(z||sz)+'" w:space="0" w:color="'+c+'"/>'},b='';
  var m={all:['top','left','bottom','right','insideH','insideV'],h:['top','bottom','insideH'],outer:['top','left','bottom','right'],book:['top','bottom'],none:[]}[T.borders];
  /* el esquema pide este orden: top,left,bottom,right,insideH,insideV */
  m.forEach(function(n){b+=bd(n)});
  var pad=tw(T.pad),o='<w:style w:type="table" w:customStyle="1" w:styleId="TablaPlantilla"><w:name w:val="Tabla de la plantilla"/><w:basedOn w:val="TableNormal"/><w:uiPriority w:val="40"/><w:qFormat/><w:tblPr><w:tblStyleRowBandSize w:val="1"/><w:tblStyleColBandSize w:val="1"/>'+(b?'<w:tblBorders>'+b+'</w:tblBorders>':'')+'<w:tblCellMar><w:top w:w="'+pad+'" w:type="dxa"/><w:left w:w="'+Math.max(pad,85)+'" w:type="dxa"/><w:bottom w:w="'+pad+'" w:type="dxa"/><w:right w:w="'+Math.max(pad,85)+'" w:type="dxa"/></w:tblCellMar></w:tblPr>';
  if(T.headOn){var under=T.borders==='book'?'<w:tcBorders>'+bd('bottom',Math.max(2,Math.round(sz/2)))+'</w:tcBorders>':'';
    o+='<w:tblStylePr w:type="firstRow"><w:rPr>'+(T.headBold?'<w:b/><w:bCs/>':'')+'<w:color w:val="'+hx(T.headTxt)+'"/></w:rPr><w:tblPr/><w:tcPr>'+under+(T.headFill?'<w:shd w:val="clear" w:color="auto" w:fill="'+hx(T.headFill)+'"/>':'')+'</w:tcPr></w:tblStylePr>'}
  if(T.total)o+='<w:tblStylePr w:type="lastRow"><w:rPr><w:b/><w:bCs/></w:rPr><w:tblPr/><w:tcPr><w:tcBorders>'+bd('top')+'</w:tcBorders></w:tcPr></w:tblStylePr>';
  if(T.firstBold)o+='<w:tblStylePr w:type="firstCol"><w:rPr><w:b/><w:bCs/></w:rPr></w:tblStylePr>';
  if(T.band)o+='<w:tblStylePr w:type="band2Horz"><w:tblPr/><w:tcPr><w:shd w:val="clear" w:color="auto" w:fill="'+hx(T.bandColor)+'"/></w:tcPr></w:tblStylePr>';
  return o+'</w:style>';
}
function wTable(cfg){
  var T=cfg.tbl,d=pageDim(cfg),W=tw(d[0]-cfg.page.left-cfg.page.right),cols=[.25,.4,.17,.18].map(function(f){return Math.round(W*f)});
  var lookVal=((T.headOn?0x20:0)|(T.total?0x40:0)|(T.firstBold?0x80:0)|(T.band?0:0x200)|0x400).toString(16).toUpperCase();while(lookVal.length<4)lookVal='0'+lookVal;
  var look='<w:tblLook w:val="'+lookVal+'" w:firstRow="'+(T.headOn?1:0)+'" w:lastRow="'+(T.total?1:0)+'" w:firstColumn="'+(T.firstBold?1:0)+'" w:lastColumn="0" w:noHBand="'+(T.band?0:1)+'" w:noVBand="1"/>';
  var x='<w:tbl><w:tblPr><w:tblStyle w:val="TablaPlantilla"/><w:tblW w:w="5000" w:type="pct"/>'+look+'</w:tblPr><w:tblGrid>'+cols.map(function(c){return '<w:gridCol w:w="'+c+'"/>'}).join('')+'</w:tblGrid>';
  tblRows(cfg).forEach(function(r,i){
    x+='<w:tr>'+(i===0&&T.headOn?'<w:trPr><w:tblHeader/></w:trPr>':'')+r.map(function(v,j){return '<w:tc><w:tcPr><w:tcW w:w="'+cols[j]+'" w:type="dxa"/></w:tcPr><w:p><w:pPr><w:pStyle w:val="Tabla"/>'+(j>=2?'<w:jc w:val="right"/>':'')+'</w:pPr>'+wText(v)+'</w:p></w:tc>'}).join('')+'</w:tr>';
  });
  return x+'</w:tbl>';
}
var shapeId=1;
function vRect(x,y,w,h,c,z){return '<w:r><w:rPr><w:noProof/></w:rPr><w:pict><v:rect id="Forma'+(shapeId++)+'" o:spid="_x0000_s'+(1024+shapeId)+'" style="position:absolute;margin-left:'+pt(x)+'pt;margin-top:'+pt(y)+'pt;width:'+pt(w)+'pt;height:'+pt(h)+'pt;z-index:'+z+';mso-position-horizontal-relative:page;mso-position-vertical-relative:page" o:allowincell="f" fillcolor="'+c+'" stroked="f"><w10:wrap anchorx="page" anchory="page"/></v:rect></w:pict></w:r>'}
var VTYPE='<v:shapetype id="_x0000_t75" coordsize="21600,21600" o:spt="75" o:preferrelative="t" path="m@4@5l@4@11@9@11@9@5xe" filled="f" stroked="f"><v:stroke joinstyle="miter"/><v:formulas><v:f eqn="if lineDrawn pixelLineWidth 0"/><v:f eqn="sum @0 1 0"/><v:f eqn="sum 0 0 @1"/><v:f eqn="prod @2 1 2"/><v:f eqn="prod @3 21600 pixelWidth"/><v:f eqn="prod @3 21600 pixelHeight"/><v:f eqn="sum @0 0 1"/><v:f eqn="prod @6 1 2"/><v:f eqn="prod @7 21600 pixelWidth"/><v:f eqn="sum @8 21600 0"/><v:f eqn="prod @6 1 2"/><v:f eqn="prod @7 21600 pixelHeight"/><v:f eqn="sum @0 21600 0"/></v:formulas><v:path o:extrusionok="f" gradientshapeok="t" o:connecttype="rect"/><o:lock v:ext="edit" aspectratio="t"/></v:shapetype>';
function vImgPage(rid,w,h,z){return '<w:r><w:rPr><w:noProof/></w:rPr><w:pict>'+VTYPE+'<v:shape id="FondoPagina'+(shapeId++)+'" type="#_x0000_t75" style="position:absolute;margin-left:0;margin-top:0;width:'+pt(w)+'pt;height:'+pt(h)+'pt;z-index:'+z+';mso-position-horizontal-relative:page;mso-position-vertical-relative:page" o:allowincell="f"><v:imagedata r:id="'+rid+'" o:title=""/></v:shape></w:pict></w:r>'}
function vImgInline(rid,hmm,ratio){return '<w:r><w:rPr><w:noProof/></w:rPr><w:pict>'+VTYPE+'<v:shape id="Logo'+(shapeId++)+'" type="#_x0000_t75" style="width:'+pt(hmm*ratio)+'pt;height:'+pt(hmm)+'pt"><v:imagedata r:id="'+rid+'" o:title=""/></v:shape></w:pict></w:r>'}
function wText(s){return s?'<w:r><w:t xml:space="preserve">'+esc(s)+'</w:t></w:r>':''}
function fieldVal(f){var c=curCfg||C;return {pag:'1',total:'1',titulo:c.meta.title,autor:c.meta.author,fecha:new Date().toLocaleDateString('es-ES',{day:'2-digit',month:'2-digit',year:'numeric'})}[f]}
var curCfg=null;
function wField(f){var i={pag:' PAGE ',total:' NUMPAGES ',titulo:' TITLE ',autor:' AUTHOR ',fecha:' DATE \\@ "dd/MM/yyyy" '}[f];return '<w:fldSimple w:instr="'+esc(i)+'"><w:r><w:rPr><w:noProof/></w:rPr><w:t>'+esc(fieldVal(f))+'</w:t></w:r></w:fldSimple>'}
function wZone(s){return splitTokens(s||'').map(function(x){return x.f?wField(x.f):wText(x.t)}).join('')}
function wPageShapes(cfg,kind,rels){ /* lo que se repite detrás del texto */
  var d=pageDim(cfg),P=cfg.page,o='';
  if(P.colorOn&&P.force&&!P.img)o+=vRect(0,0,d[0],d[1],P.color,-251660000);
  if(kind==='first'&&cfg.cover.on&&cfg.cover.band)o+=vRect(0,0,d[0],cfg.cover.bandH,cfg.cover.bandColor,-251657500);
  if(P.img&&rels.bg)o+=vImgPage(rels.bg,d[0],d[1],-251659000);
  if(P.cor==='side'){var x=P.left-6;if(P.mirror&&kind==='even')x=d[0]-x-P.corWidth;o+=vRect(x,0,P.corWidth,d[1],P.corColor,-251658000)}
  return o;
}
function wHdrPart(cfg,part,kind,isHead,rels){
  var d=pageDim(cfg),z=zones(part,cfg,kind),inner='',ns=XH+'<w:'+(isHead?'hdr':'ftr')+' '+WNS+'>';
  if(isHead)inner+=wPageShapes(cfg,kind,rels);
  if(z&&part.deco==='band')inner+=isHead?vRect(0,0,d[0],part.band,part.color,-251657000):vRect(0,d[1]-part.band,d[0],part.band,part.color,-251657000);
  if(z){
    if(isHead&&part.logo&&rels.logo)inner+=vImgInline(rels.logo,part.logoH,part.logoR)+'<w:r><w:t xml:space="preserve"> </w:t></w:r>';
    inner+=wZone(z.l)+'<w:r><w:tab/></w:r>'+wZone(z.c)+'<w:r><w:tab/></w:r>'+wZone(z.r);
  }
  var pS=(isHead?'Encabezado':'Pie');
  /* en primera página sin cabecera el párrafo no debe llevar fondo ni filete del estilo */
  var ppr=z?'<w:pPr><w:pStyle w:val="'+pS+'"/></w:pPr>':'<w:pPr><w:pStyle w:val="'+pS+'"/><w:pBdr><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/></w:pBdr><w:shd w:val="clear" w:color="auto" w:fill="auto"/></w:pPr>';
  return ns+'<w:p>'+ppr+inner+'</w:p></w:'+(isHead?'hdr':'ftr')+'>';
}
function buildDotx(cfg,bg){
  shapeId=1;curCfg=cfg;
  var P=cfg.page,d=pageDim(cfg),files=[],ct=[],docRels=[],relId=1,refs='';
  var eo=needEvenOdd(cfg),hasShapes=(P.colorOn&&P.force&&!P.img)||P.img||P.cor==='side'||(cfg.cover.on&&cfg.cover.band),FF=effFirst(cfg),plan=cfg.__ext?cfg.__ext.plan:bodyPlan(cfg),fnS={notes:[]};
  function rel(type,target){var id='rId'+(relId++);docRels.push('<Relationship Id="'+id+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/'+type+'" Target="'+target+'"/>');return id}
  rel('styles','styles.xml');rel('settings','settings.xml');
  if(cfg.x.lista||cfg.hnum.on)rel('numbering','numbering.xml');
  var media=[];
  var logoD=cfg.head.logo?dataBytes(cfg.head.logo):null;
  function addPart(isHead,kind,typeAttr,n){
    var part=isHead?cfg.head:cfg.foot,name=(isHead?'header':'footer')+n+'.xml',rels={},rx='',ri=1;
    if(isHead&&bg){rels.bg='rId'+ri++;rx+='<Relationship Id="'+rels.bg+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/fondo.jpg"/>'}
    if(isHead&&logoD){rels.logo='rId'+ri++;rx+='<Relationship Id="'+rels.logo+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/>'}
    files.push(['word/'+name,wHdrPart(cfg,part,kind,isHead,rels)]);
    if(rx)files.push(['word/_rels/'+name+'.rels',XH+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+rx+'</Relationships>']);
    ct.push('<Override PartName="/word/'+name+'" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.'+(isHead?'header':'footer')+'+xml"/>');
    refs+='<w:'+(isHead?'header':'footer')+'Reference w:type="'+typeAttr+'" r:id="'+rel(isHead?'header':'footer',name)+'"/>';
  }
  if(cfg.head.on||hasShapes){addPart(true,'odd','default',1);if(eo)addPart(true,'even','even',2);if(FF)addPart(true,'first','first',3)}
  if(cfg.foot.on){addPart(false,'odd','default',1);if(eo)addPart(false,'even','even',2);if(FF)addPart(false,'first','first',3)}
  if(bg)media.push(['word/media/fondo.jpg',dataBytes(bg)]);
  if(logoD)media.push(['word/media/logo.png',logoD]);
  var hDist=cfg.head.on?hfGeom(cfg.head,P.top):10,fDist=cfg.foot.on?hfGeom(cfg.foot,P.bottom):10;
  var phRid=null,picId=100;
  if(hasPh(cfg)){phRid=rel('image','media/marcador.png');media.push(['word/media/marcador.png',dataBytes(makePlaceholder())])}
  var covRid=null;if(hasCovPh(cfg)){covRid=rel('image','media/portada.png');media.push(['word/media/portada.png',dataBytes(makePlaceholder(COVER_H))])}
  var wx={rel:rel,media:media,pic:function(){return picId++},sections:0,
    part:function(name,xml,ctype,relType){files.push(['word/'+name,xml]);ct.push('<Override PartName="/word/'+name+'" ContentType="'+ctype+'"/>');if(relType)rel(relType,name)},
    sect:function(land,first){var w=land?d[1]:d[0],h=land?d[0]:d[1];return '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/><w:sectPr>'+refs+'<w:pgSz w:w="'+tw(w)+'" w:h="'+tw(h)+'"'+(land?' w:orient="landscape"':'')+'/><w:pgMar w:top="'+tw(P.top)+'" w:right="'+tw(P.right)+'" w:bottom="'+tw(P.bottom)+'" w:left="'+tw(P.left)+'" w:header="'+tw(hDist)+'" w:footer="'+tw(fDist)+'" w:gutter="0"/>'+(first&&FF?'<w:titlePg/>':'')+'</w:sectPr></w:pPr></w:p>'}};
  var body=plan.map(function(b){
    if(b.s==='ext')return cfg.__ext.word(b,wx);
    if(b.s==='toc')return wToc(cfg,plan);
    if(b.s==='coverI')return '<w:p><w:pPr><w:pStyle w:val="PortadaImagen"/></w:pPr>'+wInlineImg(cfg,covRid,picId++,coverSize(cfg))+'</w:p>';
    var cov={coverE:'PortadaAntetitulo',coverT:'PortadaTitulo',coverS:'PortadaSubtitulo',coverD:'PortadaDato'}[b.s];
    if(cov)return '<w:p><w:pPr><w:pStyle w:val="'+cov+'"/></w:pPr>'+wText(b.t)+'</w:p>';
    if(b.s==='imagen')return '<w:p><w:pPr><w:pStyle w:val="Imagen"/></w:pPr>'+wInlineImg(cfg,phRid,picId++)+'</w:p>';
    if(b.s==='piefoto'&&cfg.img.num)return '<w:p><w:pPr><w:pStyle w:val="PieImagen"/></w:pPr>'+wText(capLabel(cfg)+' ')+'<w:fldSimple w:instr=" SEQ '+esc(seqName(cfg))+' \\* ARABIC "><w:r><w:rPr><w:noProof/></w:rPr><w:t>'+b.n+'</w:t></w:r></w:fldSimple>'+wText('. '+b.t)+'</w:p>';
    if(b.s==='tabla')return wTable(cfg)+'<w:p><w:pPr><w:pStyle w:val="Texto"/></w:pPr></w:p>';
    var sid={apartado:'Apartado',cita:'Cita',lista:'Lista',destacado:'Destacado',aviso:'Aviso',piefoto:'PieImagen',codigo:'Codigo'}[b.s]||b.s;
    return '<w:p><w:pPr><w:pStyle w:val="'+sid+'"/>'+(b.br?'<w:pageBreakBefore/>':'')+'</w:pPr>'+wRuns(b,fnS)+'</w:p>';
  }).join('');
  if(cfg.__ext&&cfg.__ext.wEnd)cfg.__ext.wEnd(wx);
  var doc=XH+'<w:document '+WNS+'>'+(P.colorOn?'<w:background w:color="'+hx(P.color)+'"/>':'')+'<w:body>'+body+'<w:sectPr>'+refs+
    '<w:pgSz w:w="'+tw(d[0])+'" w:h="'+tw(d[1])+'"'+(P.orient==='h'?' w:orient="landscape"':'')+'/>'+
    '<w:pgMar w:top="'+tw(P.top)+'" w:right="'+tw(P.right)+'" w:bottom="'+tw(P.bottom)+'" w:left="'+tw(P.left)+'" w:header="'+tw(hDist)+'" w:footer="'+tw(fDist)+'" w:gutter="0"/>'+
    (FF&&!wx.sections?'<w:titlePg/>':'')+'</w:sectPr></w:body></w:document>';
  var settings=XH+'<w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'+(P.colorOn?'<w:displayBackgroundShape/>':'')+(P.mirror?'<w:mirrorMargins/>':'')+'<w:defaultTabStop w:val="709"/>'+(cfg.t.hyph?'<w:autoHyphenation/>':'')+(cfg.tbl.on?'<w:defaultTableStyle w:val="TablaPlantilla"/>':'')+(eo?'<w:evenAndOddHeaders/>':'')+(fnS.notes.length?'<w:footnotePr><w:footnote w:id="-1"/><w:footnote w:id="0"/></w:footnotePr>':'')+'<w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>';
  files.push(['word/document.xml',doc],['word/styles.xml',wStyles(cfg)],['word/settings.xml',settings]);
  if(cfg.x.lista||cfg.hnum.on){
    var nx=XH+'<w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/>'+(cfg.x.lista?'<w:pStyle w:val="Lista"/>':'')+'<w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="'+tw(7)+'" w:hanging="'+tw(5)+'"/></w:pPr></w:lvl></w:abstractNum>';
    nx+='<w:abstractNum w:abstractNumId="1"><w:multiLevelType w:val="multilevel"/>';
    ['Titular','Subtitulo',cfg.x.apartado?'Apartado':''].forEach(function(st,l){var tx=['%1','%1.%2','%1.%2.%3'][l];nx+='<w:lvl w:ilvl="'+l+'"><w:start w:val="1"/><w:numFmt w:val="decimal"/>'+(st&&l<cfg.hnum.levels?'<w:pStyle w:val="'+st+'"/>':'')+'<w:lvlText w:val="'+tx+'"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="'+tw(NUMI[l])+'" w:hanging="'+tw(NUMI[l])+'"/></w:pPr>'+(cfg.hnum.colorOn?'<w:rPr><w:color w:val="'+hx(cfg.hnum.color)+'"/></w:rPr>':'')+'</w:lvl>'});
    nx+='</w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num><w:num w:numId="2"><w:abstractNumId w:val="1"/></w:num></w:numbering>';
    files.push(['word/numbering.xml',nx]);
    ct.push('<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>');
  }
  if(fnS.notes.length){
    var ft=XH+'<w:footnotes xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:footnote w:type="separator" w:id="-1"><w:p><w:r><w:separator/></w:r></w:p></w:footnote><w:footnote w:type="continuationSeparator" w:id="0"><w:p><w:r><w:continuationSeparator/></w:r></w:p></w:footnote>';
    fnS.notes.forEach(function(n,i){ft+='<w:footnote w:id="'+(i+1)+'"><w:p><w:pPr><w:pStyle w:val="Nota"/></w:pPr><w:r><w:rPr><w:rStyle w:val="RefNota"/></w:rPr><w:footnoteRef/></w:r>'+wText(' '+n)+'</w:p></w:footnote>'});
    files.push(['word/footnotes.xml',ft+'</w:footnotes>']);
    rel('footnotes','footnotes.xml');
    ct.push('<Override PartName="/word/footnotes.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml"/>');
  }
  files.push(['word/_rels/document.xml.rels',XH+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+docRels.join('')+'</Relationships>']);
  var now=new Date().toISOString().replace(/\.\d+Z/,'Z');
  files.push(['docProps/core.xml',XH+'<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>'+esc(cfg.meta.title)+'</dc:title><dc:creator>'+esc(cfg.meta.author)+'</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">'+now+'</dcterms:created></cp:coreProperties>']);
  var ctx=XH+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.'+(cfg.__doc?'document':'template')+'.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'+ct.join('')+'</Types>';
  var rootRels=XH+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>';
  return zip([['[Content_Types].xml',ctx],['_rels/.rels',rootRels]].concat(files,media));
}

/* ========== LIBREOFFICE (.ott) ========== */
var ONS='xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" xmlns:table="urn:oasis:names:tc:opendocument:xmlns:table:1.0" xmlns:draw="urn:oasis:names:tc:opendocument:xmlns:drawing:1.0" xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" xmlns:svg="urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0" xmlns:loext="urn:org:documentfoundation:names:experimental:office:xmlns:loext:1.0"';
function mm(v){return (+v).toFixed(2)+'mm'}
function oAlign(a){return {left:'start',center:'center',right:'end',justify:'justify'}[a]}
function oFont(f){return f?' style:font-name="'+esc(f)+'" fo:font-family="\''+esc(f)+'\'" style:font-name-asian="'+esc(f)+'" style:font-name-complex="'+esc(f)+'"':''}
function oSz(s){return ' fo:font-size="'+s+'pt" style:font-size-asian="'+s+'pt" style:font-size-complex="'+s+'pt"'}
function oB(b){var v=b?'bold':'normal';return ' fo:font-weight="'+v+'" style:font-weight-asian="'+v+'" style:font-weight-complex="'+v+'"'}
function oI(b){var v=b?'italic':'normal';return ' fo:font-style="'+v+'" style:font-style-asian="'+v+'" style:font-style-complex="'+v+'"'}
function oStyle(name,disp,parent,next,pa,pc,ta,outline){
  return '<style:style style:name="'+name+'"'+(disp?' style:display-name="'+disp+'"':'')+' style:family="paragraph"'+(parent?' style:parent-style-name="'+parent+'"':'')+(next?' style:next-style-name="'+next+'"':'')+(outline?' style:default-outline-level="'+outline+'"':'')+' style:class="text">'+
   '<style:paragraph-properties'+(pa||'')+(pc?'>'+pc+'</style:paragraph-properties>':'/>')+(ta?'<style:text-properties'+ta+'/>':'')+'</style:style>';
}
function oDeco(p){
  var c=p.color,bd='0.75pt solid '+c;
  switch(p.deco){
   case 'bg':return ' fo:background-color="'+c+'" fo:padding="1.2mm"';
   case 'rule':return ' fo:border-bottom="'+bd+'" fo:padding-bottom="1.5mm"';
   case 'ruleT':return ' fo:border-top="'+bd+'" fo:padding-top="1.5mm"';
   case 'rule2':return ' fo:border-top="'+bd+'" fo:border-bottom="'+bd+'" fo:padding-top="1.5mm" fo:padding-bottom="1.5mm"';
   case 'cor':return ' fo:border-left="2.25pt solid '+c+'" fo:padding-left="3mm"';
  }
  return '';
}
function oTabs(cfg,p){var d=pageDim(cfg),w=d[0]-cfg.page.left-cfg.page.right,pad=p.deco==='cor'?3:p.deco==='bg'?1.2:0;return '<style:tab-stops><style:tab-stop style:position="'+mm(w/2-pad)+'" style:type="center"/><style:tab-stop style:position="'+mm(w-2*pad*(p.deco==='bg'?1:0)-(p.deco==='cor'?pad:0))+'" style:type="right"/></style:tab-stops>'}
function oZone(s){return splitTokens(s||'').map(function(x){
  if(!x.f)return esc(x.t);
  return {pag:'<text:page-number text:select-page="current">1</text:page-number>',total:'<text:page-count>1</text:page-count>',titulo:'<text:title>'+esc(fieldVal('titulo'))+'</text:title>',autor:'<text:initial-creator>'+esc(fieldVal('autor'))+'</text:initial-creator>',fecha:'<text:date>'+esc(fieldVal('fecha'))+'</text:date>'}[x.f];
}).join('')}
function oShapes(cfg,kind,isHead,part){
  var d=pageDim(cfg),o='',P=cfg.page,z=zones(part,cfg,kind);
  function rect(st,x,y,w,h,zi){return '<draw:rect text:anchor-type="paragraph" draw:z-index="'+zi+'" draw:style-name="'+st+'" svg:x="'+mm(x)+'" svg:y="'+mm(y)+'" svg:width="'+mm(w)+'" svg:height="'+mm(h)+'"/>'}
  if(isHead&&kind==='first'&&cfg.cover.on&&cfg.cover.band)o+=rect('grCov',0,0,d[0],cfg.cover.bandH,0);
  if(isHead&&P.cor==='side'){var x=P.left-6;if(P.mirror&&kind==='even')x=d[0]-x-P.corWidth;o+=rect('grCor',x,0,P.corWidth,d[1],0)}
  if(z&&part.deco==='band')o+=isHead?rect('grHead',0,0,d[0],part.band,1):rect('grFoot',0,d[1]-part.band,d[0],part.band,1);
  return o;
}
function oPara(cfg,part,kind,isHead){
  var z=zones(part,cfg,kind),st=isHead?'Header':'Footer',inner=oShapes(cfg,kind,isHead,part);
  if(z){
    if(isHead&&part.logo)inner+='<draw:frame draw:style-name="grLogo" text:anchor-type="as-char" svg:width="'+mm(part.logoH*part.logoR)+'" svg:height="'+mm(part.logoH)+'" draw:z-index="2"><draw:image xlink:href="Pictures/logo.png" xlink:type="simple" xlink:show="embed" xlink:actuate="onLoad"/></draw:frame> ';
    inner+=oZone(z.l)+'<text:tab/>'+oZone(z.c)+'<text:tab/>'+oZone(z.r);
  }
  return '<text:p text:style-name="'+(z?st:(isHead?'HdrVacio':'FtrVacio'))+'">'+inner+'</text:p>';
}
function oGr(name,c,zpos){return '<style:style style:name="'+name+'" style:family="graphic"><style:graphic-properties draw:stroke="none" draw:fill="solid" draw:fill-color="'+c+'" fo:background-color="'+c+'" style:wrap="run-through" style:run-through="background" style:vertical-pos="from-top" style:vertical-rel="page" style:horizontal-pos="from-left" style:horizontal-rel="page" draw:wrap-influence-on-position="once-concurrent"/></style:style>'}
function oNumI(cfg,l){if(!cfg.hnum.on)return ' fo:text-indent="0mm"';return numOn(cfg,l)?' fo:margin-left="'+NUMI[l]+'mm" fo:text-indent="-'+NUMI[l]+'mm" style:auto-text-indent="false"':' fo:margin-left="0mm" fo:text-indent="0mm"'}
function oRuns(b){if(!b.runs)return esc(b.t);var n=0;return b.runs.map(function(r){
  if(r.note){n++;return '<text:note text:id="ftn'+n+'" text:note-class="footnote"><text:note-citation>'+n+'</text:note-citation><text:note-body><text:p text:style-name="Footnote"> '+esc(r.note)+'</text:p></text:note-body></text:note>'}
  if(r.c)return '<text:span text:style-name="'+r.c+'">'+esc(r.t)+'</text:span>';
  return esc(r.t);
}).join('')}
function oToc(cfg,plan){var L=cfg.toc.levels,tpl='';
  for(var i=1;i<=L;i++)tpl+='<text:table-of-content-entry-template text:outline-level="'+i+'" text:style-name="Contents_20_'+i+'"><text:index-entry-chapter/><text:index-entry-text/><text:index-entry-tab-stop style:type="right" style:leader-char="."/><text:index-entry-page-number/></text:table-of-content-entry-template>';
  var body=tocEntries(cfg,plan).map(function(e){return '<text:p text:style-name="Contents_20_'+e.lv+'">'+(e.num?esc(e.num)+'  ':'')+esc(e.t)+'<text:tab/>'+e.pg+'</text:p>'}).join('');
  return '<text:table-of-content text:protected="false" text:name="Indice1"><text:table-of-content-source text:outline-level="'+L+'" text:use-outline-level="true" text:use-index-marks="false" text:use-index-source-styles="false"><text:index-title-template text:style-name="TituloIndice">'+esc(cfg.toc.title)+'</text:index-title-template>'+tpl+'</text:table-of-content-source><text:index-body><text:index-title text:name="IndiceTitulo"><text:p text:style-name="TituloIndice">'+esc(cfg.toc.title)+'</text:p></text:index-title>'+body+'</text:index-body></text:table-of-content>';
}
function buildOtt(cfg,bg){
  curCfg=cfg;
  var P=cfg.page,t=cfg.t,h=cfg.h1,s=cfg.h2,d=pageDim(cfg),eo=needEvenOdd(cfg),L=cfg.meta.lang.split('-'),a=cfg.accent;
  var fonts={},add=function(f){if(f)fonts[f]=1};add(t.font);add(h.font);if(cfg.x.codigo||(cfg.chars.on&&cfg.chars.mono))add(cfg.code.font);
  var ff=Object.keys(fonts).map(function(f){return '<style:font-face style:name="'+esc(f)+'" svg:font-family="\''+esc(f)+'\'"/>'}).join('');
  var st='<style:default-style style:family="paragraph"><style:paragraph-properties fo:hyphenation-ladder-count="no-limit" style:tab-stop-distance="12.5mm" style:writing-mode="lr-tb"/><style:text-properties'+oFont(t.font)+oSz(t.size)+' fo:language="'+L[0]+'" fo:country="'+L[1]+'" fo:hyphenate="'+(t.hyph?'true':'false')+'" fo:hyphenation-remain-char-count="2" fo:hyphenation-push-char-count="2"/></style:default-style>';
  st+=oStyle('Standard','','','','','','');
  st+=oStyle('Texto','','Standard','Texto',' fo:margin-top="0mm" fo:margin-bottom="'+t.after+'pt" fo:line-height="'+t.line+'%" fo:text-align="'+oAlign(t.align)+'" style:justify-single-word="false" fo:text-indent="'+mm(t.indent)+'" style:auto-text-indent="false"','',oFont(t.font)+oSz(t.size)+' fo:color="'+t.color+'"');
  st+=oStyle('Titular','','Texto','Subtitulo',' fo:margin-top="'+h.before+'pt" fo:margin-bottom="'+h.after+'pt" fo:line-height="100%" fo:text-align="'+oAlign(h.align)+'"'+oNumI(cfg,0)+' fo:keep-with-next="always" fo:keep-together="always"'+(h.pb?' fo:break-before="page"':'')+(h.rule?' fo:border-bottom="'+h.ruleW+'pt solid '+ruleC(cfg)+'" fo:padding-bottom="1.5mm"':''),'',oFont(h.font)+oSz(h.size)+' fo:color="'+h.color+'"'+oB(h.bold)+oI(h.italic),1);
  st+=oStyle('Subtitulo','Subtítulo','Titular','Texto',' fo:margin-top="'+s.before+'pt" fo:margin-bottom="'+s.after+'pt"'+(cfg.hnum.on?oNumI(cfg,1):'')+(h.pb?' fo:break-before="auto"':'')+(h.rule?' fo:border-bottom="none" fo:padding-bottom="0mm"':''),'',oSz(s.size)+(s.colorOn?' fo:color="'+s.color+'"':'')+(s.bold!==h.bold?oB(s.bold):'')+(s.italic!==h.italic?oI(s.italic):''),2);
  [['Header',cfg.head],['Footer',cfg.foot]].forEach(function(e){var p=e[1];
    st+=oStyle(e[0],'',  'Texto','',' fo:margin-top="0mm" fo:margin-bottom="0mm" fo:line-height="100%" fo:text-align="start" fo:text-indent="0mm"'+oDeco(p),oTabs(cfg,p),oSz(p.size)+' fo:color="'+p.txt+'"');
  });
  st+=oStyle('HdrVacio','Cabecera vacía','Texto','',' fo:margin-top="0mm" fo:margin-bottom="0mm"','','');
  st+=oStyle('FtrVacio','Pie vacío','Texto','',' fo:margin-top="0mm" fo:margin-bottom="0mm"','','');
  if(cfg.x.apartado)st+=oStyle('Apartado','','Subtitulo','Texto',' fo:margin-top="8pt" fo:margin-bottom="4pt"'+(cfg.hnum.on?oNumI(cfg,2):''),'',oSz(Math.max(s.size-2,t.size+1)),3);
  if(cfg.x.cita)st+=oStyle('Cita','','Texto','Texto',' fo:margin-top="6pt" fo:margin-bottom="'+(t.after+4)+'pt" fo:margin-left="8mm" fo:margin-right="8mm" fo:text-indent="0mm" fo:border-left="1.5pt solid '+a+'" fo:padding-left="3mm"','',oI(true));
  if(cfg.x.lista)st+='<style:style style:name="Lista" style:family="paragraph" style:parent-style-name="Texto" style:next-style-name="Lista" style:list-style-name="ListaVinetas" style:class="list"><style:paragraph-properties fo:margin-bottom="3pt" fo:text-align="start" fo:text-indent="0mm"/></style:style>';
  function oBox(fill,bar){return ' fo:margin-top="8pt" fo:margin-bottom="10pt" fo:margin-left="2.5mm" fo:margin-right="'+(cfg.boxes.bar?0:2.5)+'mm" fo:text-indent="0mm" fo:text-align="start" fo:background-color="'+fill+'"'+(cfg.boxes.bar?' fo:border-left="3pt solid '+bar+'" fo:padding="2mm" fo:padding-left="3mm"':' fo:border="0.5pt solid '+bar+'" fo:padding="2mm"')}
  if(cfg.x.destacado)st+=oStyle('Destacado','','Texto','Texto',oBox(destFill(cfg),cfg.boxes.bar?cfg.boxes.barColor:a),'','');
  if(cfg.x.aviso)st+=oStyle('Aviso','','Texto','Texto',oBox(cfg.boxes.avFill,cfg.boxes.avBar),'','');
  if(cfg.x.piefoto)st+=oStyle('Imagen','','Texto','PieImagen',' fo:margin-top="8pt" fo:margin-bottom="3pt" fo:line-height="100%" fo:text-indent="0mm" fo:text-align="center" fo:keep-with-next="always"','','');
  if(cfg.x.piefoto)st+=oStyle('PieImagen','Pie de imagen','Texto','Texto',' fo:margin-top="3pt" fo:margin-bottom="10pt" fo:text-indent="0mm" fo:text-align="center"','',oI(true)+oSz(capSz(cfg))+(cfg.img.capColor?' fo:color="'+cfg.img.capColor+'"':''));
  if(cfg.x.codigo)st+=oStyle('Codigo','Código','Texto','Codigo',' fo:margin-top="0mm" fo:margin-bottom="0mm" fo:line-height="100%" fo:text-indent="0mm" fo:text-align="start" fo:background-color="'+cfg.code.fill+'"'+(cfg.code.bar?' fo:margin-left="2.5mm" fo:border-left="2.25pt solid '+cfg.code.bar+'" fo:padding-left="3mm"':''),'',oFont(cfg.code.font)+oSz(codeSz(cfg)));
  var TW=d[0]-P.left-P.right;
  if(cfg.cover.on){var V=cfg.cover,noN=cfg.hnum.on?' fo:margin-left="0mm" fo:text-indent="0mm"':'',nb=h.pb?' fo:break-before="auto"':'',nr=h.rule?' fo:border-bottom="none" fo:padding-bottom="0mm"':'';
    st+=oStyle('PortadaTitulo','Portada título','Titular','PortadaSubtitulo',' fo:margin-top="'+V.space+'pt" fo:margin-bottom="10pt" fo:text-align="'+oAlign(V.align)+'"'+noN+nb+nr,'',oSz(V.size)).replace('style:class="text"','style:default-outline-level="" style:class="text"');
    if(V.eyebrow)st+=oStyle('PortadaAntetitulo','Portada antetítulo','Texto','PortadaTitulo',' fo:margin-top="0pt" fo:margin-bottom="4pt" fo:line-height="100%" fo:text-indent="0mm" fo:text-align="'+oAlign(V.align)+'"','',oSz(10)+oB(true)+' fo:text-transform="uppercase" fo:letter-spacing="0.4mm" fo:color="'+V.eyebrowColor+'"');
    if(V.ph)st+=oStyle('PortadaImagen','Portada imagen','Texto','PortadaDato',' fo:margin-top="14pt" fo:margin-bottom="40pt" fo:line-height="100%" fo:text-indent="0mm" fo:text-align="center"','','');
    st+=oStyle('PortadaSubtitulo','Portada subtítulo','PortadaTitulo','PortadaDato',' fo:margin-top="0pt" fo:margin-bottom="'+(V.ph?10:40)+'pt"','',oSz(Math.max(14,Math.round(V.size*.5)))+oB(false)+(V.subColor?' fo:color="'+V.subColor+'"':'')).replace('style:class="text"','style:default-outline-level="" style:class="text"');
    st+=oStyle('PortadaDato','Portada dato','Texto','PortadaDato',' fo:margin-top="0pt" fo:margin-bottom="4pt" fo:text-indent="0mm" fo:text-align="'+oAlign(V.align)+'"','',oSz(V.dataSize||t.size+1)+(V.dataColor?' fo:color="'+V.dataColor+'"':''));
  }
  if(cfg.toc.on){
    st+=oStyle('TituloIndice','Título del índice','Titular','Texto',' fo:margin-top="0pt" fo:margin-bottom="12pt"'+(cfg.hnum.on?' fo:margin-left="0mm" fo:text-indent="0mm"':'')+(cfg.cover.on?' fo:break-before="page"':(h.pb?' fo:break-before="auto"':''))+(h.rule&&!cfg.toc.rule?' fo:border-bottom="none" fo:padding-bottom="0mm"':''),'','').replace('style:class="text"','style:default-outline-level="" style:class="text"');
    [0,6,12].forEach(function(l,i){st+=oStyle('Contents_20_'+(i+1),'Contents '+(i+1),'Texto','',' fo:margin-top="'+(i?0:4)+'pt" fo:margin-bottom="'+cfg.toc.gap+'pt" fo:margin-left="'+l+'mm" fo:text-indent="0mm" fo:text-align="start" fo:line-height="100%"','<style:tab-stops><style:tab-stop style:position="'+mm(TW-l)+'" style:type="right" style:leader-style="dotted" style:leader-text="."/></style:tab-stops>',i||!cfg.toc.bold?'':oB(true))});
  }
  if(cfg.chars.on){
    st+='<style:style style:name="Enfasis" style:display-name="Énfasis" style:family="text"><style:text-properties fo:color="'+cfg.chars.enfColor+'"'+oB(cfg.chars.enfBold)+'/></style:style>';
    st+='<style:style style:name="Termino" style:display-name="Término" style:family="text"><style:text-properties'+oI(cfg.chars.terItalic)+(cfg.chars.terLine?' style:text-underline-style="dotted" style:text-underline-width="auto" style:text-underline-color="font-color"':'')+'/></style:style>';
    if(cfg.chars.mono)st+='<style:style style:name="CodigoLinea" style:display-name="Código en línea" style:family="text"><style:text-properties'+oFont(cfg.code.font)+oSz(codeSz(cfg))+' fo:background-color="'+cfg.chars.monoFill+'"/></style:style>';
  }
  if(cfg.fn.on){
    st+=oStyle('Footnote','','Texto','',' fo:margin-top="0pt" fo:margin-bottom="2pt" fo:text-indent="0mm" fo:text-align="start" fo:line-height="100%"','',oSz(cfg.fn.size));
    st+='<style:style style:name="Footnote_20_anchor" style:display-name="Footnote anchor" style:family="text"><style:text-properties style:text-position="super 58%"/></style:style><style:style style:name="Footnote_20_Symbol" style:display-name="Footnote Symbol" style:family="text"/>';
    st+='<text:notes-configuration text:note-class="footnote" text:citation-style-name="Footnote_20_Symbol" text:citation-body-style-name="Footnote_20_anchor" style:num-format="1" text:start-value="0" text:footnotes-position="page" text:start-numbering-at="document"/>';
  }
  if(cfg.hnum.on){if(cfg.hnum.colorOn)st+='<style:style style:name="NumTitulo" style:display-name="Número de título" style:family="text"><style:text-properties fo:color="'+cfg.hnum.color+'"/></style:style>';st+='<text:outline-style style:name="Outline">';for(var ol=1;ol<=3;ol++)st+='<text:outline-level-style text:level="'+ol+'"'+(cfg.hnum.colorOn?' text:style-name="NumTitulo"':'')+' style:num-format="'+(ol<=cfg.hnum.levels?'1':'')+'" text:display-levels="'+ol+'"><style:list-level-properties text:list-level-position-and-space-mode="label-alignment"><style:list-level-label-alignment text:label-followed-by="listtab" text:list-tab-stop-position="'+NUMI[ol-1]+'mm" fo:text-indent="-'+NUMI[ol-1]+'mm" fo:margin-left="'+NUMI[ol-1]+'mm"/></style:list-level-properties></text:outline-level-style>';st+='</text:outline-style>'}
  if(cfg.tbl.on){var T=cfg.tbl;
    st+=oStyle('Tabla','','Texto','Tabla',' fo:margin-top="0mm" fo:margin-bottom="0mm" fo:line-height="100%" fo:text-align="start" fo:text-indent="0mm"','',oSz(T.size));
    st+=oStyle('TablaCabecera','Tabla cabecera','Tabla','Tabla','','',' fo:color="'+T.headTxt+'"'+oB(T.headBold));
    st+=oStyle('TablaNegrita','Tabla negrita','Tabla','Tabla','','',oB(true));
  }
  if(cfg.x.lista)st+='<text:list-style style:name="ListaVinetas"><text:list-level-style-bullet text:level="1" text:bullet-char="•"><style:list-level-properties text:list-level-position-and-space-mode="label-alignment"><style:list-level-label-alignment text:label-followed-by="listtab" text:list-tab-stop-position="7mm" fo:text-indent="-5mm" fo:margin-left="7mm"/></style:list-level-properties></text:list-level-style-bullet></text:list-style>';
  var FF=effFirst(cfg),needHeadShapes=cfg.head.on||P.cor==='side'||(cfg.cover.on&&cfg.cover.band),hD=cfg.head.on?hfGeom(cfg.head,P.top):8,fD=cfg.foot.on?hfGeom(cfg.foot,P.bottom):8;
  var pa=' fo:page-width="'+mm(d[0])+'" fo:page-height="'+mm(d[1])+'" style:print-orientation="'+(P.orient==='h'?'landscape':'portrait')+'"'+
    ' fo:margin-top="'+mm(needHeadShapes?hD:P.top)+'" fo:margin-bottom="'+mm(cfg.foot.on?fD:P.bottom)+'" fo:margin-left="'+mm(P.left)+'" fo:margin-right="'+mm(P.right)+'" style:writing-mode="lr-tb"';
  var pc='',col=P.colorOn?P.color:null;
  if(bg){pa+=' draw:fill="bitmap" draw:fill-image-name="FondoPagina" style:repeat="stretch" draw:background-size="full"'}
  else if(col){pa+=' fo:background-color="'+col+'" draw:fill="solid" draw:fill-color="'+col+'" draw:background-size="full"'}
  function hfs(tag,dist,margin,on,part){ /* zona = línea de texto + espacio libre hacia el cuerpo; así el pie queda pegado abajo */
    if(!on)return '<style:'+tag+'-style></style:'+tag+'-style>';
    var line=part.on?part.size*1.25*0.3528+({bg:2.4,rule:1.5,ruleT:1.5,rule2:3}[part.deco]||0):1;
    var isH=tag==='header';if(isH&&part.on&&part.logo)line=Math.max(line,part.logoH);
    var gap=Math.max(margin-dist-line,0);
    return '<style:'+tag+'-style><style:header-footer-properties fo:min-height="'+mm(line)+'" fo:margin-left="0mm" fo:margin-right="0mm" fo:margin-'+(isH?'bottom':'top')+'="'+mm(gap)+'" style:dynamic-spacing="false"/></style:'+tag+'-style>';
  }
  var auto='<style:page-layout style:name="pm1"'+(P.mirror?' style:page-usage="mirrored"':'')+'><style:page-layout-properties'+pa+'>'+pc+'</style:page-layout-properties>'+hfs('header',hD,P.top,needHeadShapes,cfg.head)+hfs('footer',fD,P.bottom,cfg.foot.on,cfg.foot)+'</style:page-layout>';
  auto+=oGr('grCov',cfg.cover.bandColor)+oGr('grHead',cfg.head.color)+oGr('grFoot',cfg.foot.color)+oGr('grCor',P.corColor);
  auto+='<style:style style:name="grLogo" style:family="graphic"><style:graphic-properties style:vertical-pos="middle" style:vertical-rel="text" style:wrap="none"/></style:style>';
  var mp='<style:master-page style:name="Standard" style:page-layout-name="pm1">';
  if(needHeadShapes){mp+='<style:header>'+oPara(cfg,cfg.head,'odd',true)+'</style:header>';if(eo)mp+='<style:header-left>'+oPara(cfg,cfg.head,'even',true)+'</style:header-left>';if(FF)mp+='<style:header-first>'+oPara(cfg,cfg.head,'first',true)+'</style:header-first>'}
  if(cfg.foot.on){mp+='<style:footer>'+oPara(cfg,cfg.foot,'odd',false)+'</style:footer>';if(eo)mp+='<style:footer-left>'+oPara(cfg,cfg.foot,'even',false)+'</style:footer-left>';if(FF)mp+='<style:footer-first>'+oPara(cfg,cfg.foot,'first',false)+'</style:footer-first>'}
  mp+='</style:master-page>';
  if(cfg.__ext&&cfg.__ext.oLand){ /* página apaisada para planos (mismo pie y cabecera, sin primera página distinta) */
    var pl=auto.slice(0,auto.indexOf('</style:page-layout>')+20).replace('style:name="pm1"','style:name="pmL"').replace(/fo:page-width="([^"]+)"([^>]*?)fo:page-height="([^"]+)"/,'fo:page-width="$3"$2fo:page-height="$1"').replace('style:print-orientation="portrait"','style:print-orientation="landscape"');
    auto+=pl;
    var noFirst=mp.replace(/<style:(header|footer)-first>[\s\S]*?<\/style:\1-first>/g,'');
    mp+=noFirst.replace('style:name="Standard" style:page-layout-name="pm1"','style:name="Apaisada" style:page-layout-name="pmL"')+noFirst.replace('style:name="Standard"','style:name="Vertical"');
  }
  var drawDef=bg?'<draw:fill-image draw:name="FondoPagina" xlink:href="Pictures/fondo.jpg" xlink:type="simple" xlink:show="embed" xlink:actuate="onLoad"/>':'';
  var styles=XH+'<office:document-styles '+ONS+' office:version="1.3"><office:font-face-decls>'+ff+'</office:font-face-decls><office:styles>'+drawDef+st+(cfg.__ext&&cfg.__ext.oStyles||'')+'</office:styles><office:automatic-styles>'+auto+'</office:automatic-styles><office:master-styles>'+mp+'</office:master-styles></office:document-styles>';
  var plan=cfg.__ext?cfg.__ext.plan:bodyPlan(cfg),autoBr={},autoC='',oFiles=[],ox={auto:function(x){autoC+=x},file:function(p,bytes,mt){oFiles.push([p,bytes,mt])}};
  function oTable(){
    var T=cfg.tbl,W=d[0]-P.left-P.right,fr=[.25,.4,.17,.18],rows=tblRows(cfg),bd=T.borderW+'pt solid '+T.borderColor,x='',seen={};
    autoC+='<style:style style:name="TbT" style:family="table"><style:table-properties style:width="'+mm(W)+'" fo:margin-top="2mm" fo:margin-bottom="4mm" table:align="margins" table:border-model="collapsing"/></style:style>';
    fr.forEach(function(f,i){autoC+='<style:style style:name="TbC'+i+'" style:family="table-column"><style:table-column-properties style:column-width="'+mm(W*f)+'"/></style:style>'});
    autoC+='<style:style style:name="TbR" style:family="paragraph" style:parent-style-name="Tabla"><style:paragraph-properties fo:text-align="end"/></style:style><style:style style:name="TbRN" style:family="paragraph" style:parent-style-name="TablaNegrita"><style:paragraph-properties fo:text-align="end"/></style:style><style:style style:name="TbRH" style:family="paragraph" style:parent-style-name="TablaCabecera"><style:paragraph-properties fo:text-align="end"/></style:style>';
    function cell(i,j){
      var n=rows.length,h=T.headOn&&i===0,tot=T.total&&i===n-1,top=i===0,bot=i===n-1,L=j===0,Ri=j===3,a='';
      var B={all:[1,1,1,1,1,1],h:[1,0,1,0,1,0],outer:[1,1,1,1,0,0],book:[1,0,1,0,0,0],none:[0,0,0,0,0,0]}[T.borders];
      var bT=top?B[0]:B[4],bB=bot?B[2]:B[4],bL=L?B[1]:B[5],bR=Ri?B[3]:B[5];
      if(T.borders==='book'&&h)bB=1;
      if(tot)bT=1;
      if(T.borders==='book'&&T.headOn&&i===1)bT=0;
      /* para no duplicar líneas, cada celda dibuja su borde superior e izquierdo; la última, también el otro */
      a+=' fo:border-top="'+(bT?bd:'none')+'" fo:border-left="'+(bL?bd:'none')+'" fo:border-bottom="'+(bot&&bB||(T.borders==='book'&&h)?bd:'none')+'" fo:border-right="'+(Ri&&bR?bd:'none')+'"';
      var fill=h?T.headFill:(T.band&&!tot&&(i-(T.headOn?1:0))%2===1?T.bandColor:'');
      if(fill)a+=' fo:background-color="'+fill+'"';
      a+=' fo:padding-top="'+mm(T.pad)+'" fo:padding-bottom="'+mm(T.pad)+'" fo:padding-left="'+mm(Math.max(T.pad,1.5))+'" fo:padding-right="'+mm(Math.max(T.pad,1.5))+'"';
      var k=a;if(!seen[k]){seen[k]='Tc'+Object.keys(seen).length;autoC+='<style:style style:name="'+seen[k]+'" style:family="table-cell"><style:table-cell-properties'+a+'/></style:style>'}
      return seen[k];
    }
    x='<table:table table:name="TablaEjemplo" table:style-name="TbT">'+fr.map(function(f,i){return '<table:table-column table:style-name="TbC'+i+'"/>'}).join('');
    rows.forEach(function(r,i){
      var h=T.headOn&&i===0,tot=T.total&&i===rows.length-1;
      var row='<table:table-row>'+r.map(function(v,j){
        var strong=tot||(T.firstBold&&j===0&&!h),ps=h?'TablaCabecera':strong?'TablaNegrita':'Tabla';
        if(j>=2)ps=h?'TbRH':strong?'TbRN':'TbR';
        return '<table:table-cell table:style-name="'+cell(i,j)+'" office:value-type="string"><text:p text:style-name="'+ps+'">'+esc(v)+'</text:p></table:table-cell>';
      }).join('')+'</table:table-row>';
      x+=h?'<table:table-header-rows>'+row+'</table:table-header-rows>':row;
    });
    return x+'</table:table>';
  }
  var seqN=esc(seqName(cfg)),picN=1;
  var bodyX=plan.map(function(b){
    if(b.s==='ext')return cfg.__ext.odt(b,ox);
    if(b.s==='toc')return oToc(cfg,plan);
    if(b.s==='coverI'){var zc=coverSize(cfg);return '<text:p text:style-name="PortadaImagen"><draw:frame draw:name="ImagenPortada" text:anchor-type="as-char" svg:width="'+mm(zc[0])+'" svg:height="'+mm(zc[1])+'" draw:z-index="9"><draw:image xlink:href="Pictures/portada.png" xlink:type="simple" xlink:show="embed" xlink:actuate="onLoad"/><svg:desc>Imagen de ejemplo: sustitúyela por la tuya</svg:desc></draw:frame></text:p>'}
    var cov={coverE:'PortadaAntetitulo',coverT:'PortadaTitulo',coverS:'PortadaSubtitulo',coverD:'PortadaDato'}[b.s];
    if(cov)return '<text:p text:style-name="'+cov+'">'+esc(b.t)+'</text:p>';
    if(b.s==='tabla')return oTable();
    if(b.s==='imagen'){var z=imgSize(cfg),n=picN++;return '<text:p text:style-name="Imagen"><draw:frame draw:name="Imagen'+n+'" text:anchor-type="as-char" svg:width="'+mm(z[0])+'" svg:height="'+mm(z[1])+'" draw:z-index="'+(10+n)+'"><draw:image xlink:href="Pictures/marcador.png" xlink:type="simple" xlink:show="embed" xlink:actuate="onLoad"/><svg:desc>Imagen de ejemplo: sustitúyela por la tuya</svg:desc></draw:frame></text:p>'}
    if(b.s==='piefoto'&&cfg.img.num)return '<text:p text:style-name="PieImagen">'+esc(capLabel(cfg))+' <text:sequence text:ref-name="ref'+seqN+b.n+'" text:name="'+seqN+'" text:formula="ooow:'+seqN+'+1" style:num-format="1">'+b.n+'</text:sequence>. '+esc(b.t)+'</text:p>';
    var sid={apartado:'Apartado',cita:'Cita',lista:'Lista',destacado:'Destacado',aviso:'Aviso',piefoto:'PieImagen',codigo:'Codigo'}[b.s]||b.s;
    var use=sid;
    if(b.br){use='Br'+sid;if(!autoBr[use]){autoBr[use]=1;autoC+='<style:style style:name="'+use+'" style:family="paragraph" style:parent-style-name="'+sid+'"><style:paragraph-properties fo:break-before="page"/></style:style>'}}
    if(b.s==='Titular'||b.s==='Subtitulo'||b.s==='apartado'){var lv={Titular:1,Subtitulo:2,apartado:3}[b.s];return '<text:h text:style-name="'+use+'" text:outline-level="'+lv+'">'+esc(b.t)+'</text:h>'}
    if(b.s==='lista')return '<text:list text:style-name="ListaVinetas"><text:list-item><text:p text:style-name="'+use+'">'+esc(b.t)+'</text:p></text:list-item></text:list>';
    return '<text:p text:style-name="'+use+'">'+oRuns(b)+'</text:p>';
  }).join('');
  var content=XH+'<office:document-content '+ONS+' office:version="1.3"><office:font-face-decls>'+ff+'</office:font-face-decls><office:automatic-styles>'+autoC+'</office:automatic-styles><office:body><office:text>'+(function(){var q=[];if(cfg.x.piefoto&&cfg.img.num)q.push(seqName(cfg));((cfg.__ext&&cfg.__ext.seqs)||[]).forEach(function(n){if(q.indexOf(n)<0)q.push(n)});return q.length?'<text:sequence-decls>'+q.map(function(n){return '<text:sequence-decl text:display-outline-level="0" text:name="'+esc(n)+'"/>'}).join('')+'</text:sequence-decls>':''})()+bodyX+'</office:text></office:body></office:document-content>';
  var meta=XH+'<office:document-meta '+ONS+' office:version="1.3"><office:meta><dc:title>'+esc(cfg.meta.title)+'</dc:title><meta:initial-creator>'+esc(cfg.meta.author)+'</meta:initial-creator><dc:creator>'+esc(cfg.meta.author)+'</dc:creator></office:meta></office:document-meta>';
  var MT='application/vnd.oasis.opendocument.text'+(cfg.__doc?'':'-template');
  var man=XH+'<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.3"><manifest:file-entry manifest:full-path="/" manifest:version="1.3" manifest:media-type="'+MT+'"/><manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/><manifest:file-entry manifest:full-path="styles.xml" manifest:media-type="text/xml"/><manifest:file-entry manifest:full-path="meta.xml" manifest:media-type="text/xml"/>'+(bg?'<manifest:file-entry manifest:full-path="Pictures/fondo.jpg" manifest:media-type="image/jpeg"/>':'')+(cfg.head.logo?'<manifest:file-entry manifest:full-path="Pictures/logo.png" manifest:media-type="image/png"/>':'')+(hasPh(cfg)?'<manifest:file-entry manifest:full-path="Pictures/marcador.png" manifest:media-type="image/png"/>':'')+(hasCovPh(cfg)?'<manifest:file-entry manifest:full-path="Pictures/portada.png" manifest:media-type="image/png"/>':'')+oFiles.map(function(x){return '<manifest:file-entry manifest:full-path="'+x[0]+'" manifest:media-type="'+x[2]+'"/>'}).join('')+'</manifest:manifest>';
  var files=[['mimetype',MT],['content.xml',content],['styles.xml',styles],['meta.xml',meta],['META-INF/manifest.xml',man]];
  if(bg)files.push(['Pictures/fondo.jpg',dataBytes(bg)]);
  if(cfg.head.logo)files.push(['Pictures/logo.png',dataBytes(cfg.head.logo)]);
  if(hasPh(cfg))files.push(['Pictures/marcador.png',dataBytes(makePlaceholder())]);
  if(hasCovPh(cfg))files.push(['Pictures/portada.png',dataBytes(makePlaceholder(COVER_H))]);
  oFiles.forEach(function(x){files.push([x[0],x[1]])});
  return zip(files);
}
/* acceso para pruebas */
window.PlantillaGen={applyTblPreset:applyTblPreset,TBL_PRESETS:TBL_PRESETS,buildDotx:buildDotx,buildOtt:buildOtt,bakeBg:bakeBg,DEF:DEF,PRESETS:PRESETS,merge:merge,clone:clone};

