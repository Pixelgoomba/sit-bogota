'use strict';
const $=id=>document.getElementById(id);
const fmt=(n,d=0)=>typeof n==='number'&&Number.isFinite(n)?n.toLocaleString('es-CO',{minimumFractionDigits:d,maximumFractionDigits:d}):'S/D';
const name=p=>p.LocCodigo==='19'?'Ciudad Bolívar':p.demo_localidad;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct=(n,d)=>Number.isFinite(n)&&Number.isFinite(d)&&d>0?100*n/d:null;
const fPct=(n,d=1)=>Number.isFinite(n)?fmt(n,d)+'%':'S/D';
const star=c=>Number.isFinite(c)&&c>15?' *':'';
const metric=(label,value)=>'<div class="metric"><span class="metric-label">'+esc(label)+'</span><strong>'+esc(value)+'</strong></div>';
const metrics=(...items)=>'<div class="metrics">'+items.map(x=>metric(...x)).join('')+'</div>';
const row=(label,value)=>'<div class="statrow"><span>'+esc(label)+'</span><b>'+esc(value)+'</b></div>';
const bar=(n,color='#007c87')=>Number.isFinite(n)?'<div class="bar" aria-hidden="true"><i style="width:'+Math.min(100,Math.max(0,n))+'%;background:'+color+'"></i></div>':'';
const stack=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)?'<div class="bar" aria-hidden="true"><i style="width:'+Math.min(100,Math.max(0,a))+'%;background:#087fa2"></i><i style="width:'+Math.min(100,Math.max(0,b))+'%;background:#50a69b"></i></div>':'';
const section=(title,html)=>'<section class="section"><h3>'+esc(title)+'</h3>'+html+'</section>';
const period=s=>'<div class="period">'+esc(s)+'</div>';
const source=s=>'<div class="source">'+esc(s)+'</div>';
const note=s=>'<p class="subnote">'+esc(s)+'</p>';
const pbar=(label,n,c,color)=>row(label,fPct(n)+star(c))+bar(n,color);
const fields={
demografia(p){let t=p.demo_pob_total,h=pct(p.demo_hombres_total,t),m=pct(p.demo_mujeres_total,t),a=pct(p.demo_adultos_18mas_total,t);
return period('2026 · Proyecciones de población')+
metrics(['Población total',fmt(t)],['Personas de 18 años o más',fmt(p.demo_adultos_18mas_total)],['Jóvenes (14–28 años)',fmt(p.demo_jovenes_14_28_total)],['Personas mayores (60+)',fmt(p.demo_mayores_60mas_total)])+
section('Distribución por sexo',stack(h,m)+row('Hombres',fmt(p.demo_hombres_total)+' · '+fPct(h))+row('Mujeres',fmt(p.demo_mujeres_total)+' · '+fPct(m)))+
section('Población por edad',pbar('Personas de 18 años o más',a)+row('Niñas, niños y adolescentes (0–17)',fmt(p.demo_nna_0_17_total))+note('Jóvenes y mayores se superponen con otros grupos de edad.'))+
section('Distribución territorial',row('Cabecera municipal',fmt(p.demo_pob_cab))+row('Centros poblados y rural disperso',fmt(p.demo_pob_rural))+pbar('Proporción rural',pct(p.demo_pob_rural,t)))+
source('DANE / SDP · Proyecciones de población 2026. La población adulta no equivale al censo electoral.');},
habitacional(p){return period('2025 · '+p.hab_cobertura)+
metrics(['Viviendas',fmt(p.hab_viviendas)+star(p.hab_viviendas_cve)],['Hogares',fmt(p.hab_hogares)+star(p.hab_hogares_cve)],['Personas por hogar',fmt(p.hab_personas_por_hogar,2)+star(p.hab_personas_por_hogar_cve)],['Déficit habitacional',fPct(p.hab_pct_deficit_total,2)+star(p.hab_pct_deficit_total_cve)])+
section('Tipo de vivienda',pbar('Casa',p.hab_pct_casa,p.hab_pct_casa_cve)+pbar('Apartamento',p.hab_pct_apartamento,p.hab_pct_apartamento_cve,'#50a69b'))+
section('Tenencia',pbar('Propia pagada',p.hab_pct_propia_pagada,p.hab_pct_propia_pagada_cve)+pbar('Propia pagando',p.hab_pct_propia_pagando,p.hab_pct_propia_pagando_cve,'#50a69b')+pbar('Arriendo',p.hab_pct_arriendo,p.hab_pct_arriendo_cve,'#d9a74b'))+
section('Servicios públicos y conectividad',[['Internet','internet'],['Acueducto','acueducto'],['Alcantarillado','alcantarillado'],['Aseo','aseo'],['Energía','energia'],['Gas','gas']].map(([l,k])=>pbar(l,p['hab_pct_'+k],p['hab_pct_'+k+'_cve'])).join(''))+
section('Déficit habitacional',row('Hogares en déficit',fmt(p.hab_hogares_deficit)+star(p.hab_hogares_deficit_cve))+pbar('Cuantitativo',p.hab_pct_deficit_cuant,p.hab_pct_deficit_cuant_cve)+pbar('Cualitativo',p.hab_pct_deficit_cual,p.hab_pct_deficit_cual_cve))+
source('DANE / SDP · Encuesta Multipropósito 2025. * CVE superior al 15%: interpretar con cautela. Las categorías de tipo y tenencia mostradas no son exhaustivas.');},
socioeconomia(p){return period('2025 · '+p.socio_cobertura)+
metrics(['Pobreza monetaria',fPct(p.socio_pct_pobreza_monetaria,2)+star(p.socio_pct_pobreza_monetaria_cve)],['Pobreza extrema',fPct(p.socio_pct_pobreza_extrema,2)+star(p.socio_pct_pobreza_extrema_cve)],['Pobreza multidimensional',fPct(p.socio_pct_pobreza_multidim,2)+star(p.socio_pct_pobreza_multidim_cve)],['Coeficiente de Gini',fmt(p.socio_gini,3)+star(p.socio_gini_cve)])+
section('Percepción de suficiencia de ingresos',pbar('No alcanzan',p.socio_pct_ingreso_insuf,p.socio_pct_ingreso_insuf_cve,'#ca7a43')+pbar('Solo cubren gastos mínimos',p.socio_pct_ingreso_justo,p.socio_pct_ingreso_justo_cve,'#d9a74b')+pbar('Cubren más que gastos mínimos',p.socio_pct_ingreso_suf,p.socio_pct_ingreso_suf_cve))+
source('DANE / SDP · Encuesta Multipropósito 2025. * CVE superior al 15%: interpretar con cautela. S/D: dato no disponible.');},
institucional(p){const a=p.Inst_colegios_oficiales,b=p.Inst_colegios_no_oficiales;
return period('Inventario de equipamientos · cortes variables')+
section('Educación y primera infancia',metrics(['Sedes educativas oficiales',fmt(a)],['Sedes educativas no oficiales',fmt(b)])+stack(pct(a,a+b),pct(b,a+b))+row('Jardines SDIS operando',fmt(p.Inst_jardines_operando))+row('Jardines SDIS suspendidos',fmt(p.Inst_jardines_suspendidos)))+
section('Salud',note('REPS · corte julio de 2020 (inventario histórico)')+metrics(['IPS públicas',fmt(p.Inst_ips_publicas)],['IPS privadas',fmt(p.Inst_ips_privadas)])+row('IPS mixtas',fmt(p.Inst_ips_mixtas)))+
section('Cultura, recreación y deporte',row('Escenarios culturales IDARTES',fmt(p.Inst_escenarios_idartes))+row('Parques registrados',fmt(p.Inst_parques))+row('Escenarios deportivos IDRD',fmt(p.Inst_escenarios_deportivos)))+
section('Gobierno local',row('Sedes de alcaldía local',fmt(p.Inst_alcaldias_locales)))+
source('SED (dic. 2025); SDIS, IDRD y SDG (archivos 2026); IDARTES (2022); SDS/REPS (jul. 2020). Cero = sin registros en la fuente. Inventarios no acreditan cobertura ni operación actual, salvo el estado reportado por SDIS. Parques excluye propuestos y sin tipo.');},
electoral(p){return period('Presidencia 2026 · Puestos ordinarios de la localidad')+
metrics(['Censo electoral asociado',fmt(p.elec_censo_total)],['Población de 18 años o más (proyección)',fmt(p.demo_adultos_18mas_total)],['Puestos de votación',fmt(p.elec_puestos)],['Mesas de votación',fmt(p.elec_mesas)])+
section('Participación electoral presidencial',pbar('Primera vuelta · 31 de mayo',p.elec_pct_participacion_1v)+row('Total sufragios',fmt(p.elec_votos_1v))+pbar('Segunda vuelta · 21 de junio',p.elec_pct_participacion_2v,null,'#50a69b')+row('Total sufragios',fmt(p.elec_votos_2v)))+
source('Registraduría · DIVIPOL y escrutinio presidencial 2026. Participación = sufragios / censo de puestos ordinarios. No incluye puestos especiales sin localidad asignada; no equivale a residentes. Proyección adulta: DANE / SDP 2026.');}
};
const tabs=[['demografia','Demografía'],['habitacional','Habitacional'],['socioeconomia','Socioeconomía'],['institucional','Institucional'],['electoral','Electoral']];
let active='demografia', current=null;
const byCode=new Map();
const map=L.map('map',{zoomControl:false,minZoom:5,maxZoom:17,preferCanvas:false});
L.control.zoom({position:'topright'}).addTo(map);
L.control.scale({position:'bottomright',imperial:false}).addTo(map);
map.attributionControl.setPrefix('Leaflet');
map.attributionControl.addAttribution('Límites: capa QGIS del proyecto');
const basic={color:'#488b94',weight:1.6,fillColor:'#a8cfce',fillOpacity:.66};
const highlight={color:'#005563',weight:3,fillColor:'#007c87',fillOpacity:.72};
const boundary=L.geoJSON(GEO,{style:basic,onEachFeature(f,l){const p=f.properties;byCode.set(p.LocCodigo,l);l.bindTooltip(name(p),{permanent:true,direction:'center',className:'loc-label',opacity:1});l.on('click',()=>choose(p.LocCodigo,false));l.on('mouseover',()=>{if(current!==p.LocCodigo)l.setStyle({fillColor:'#6bb5b8',fillOpacity:.75});});l.on('mouseout',()=>{if(current!==p.LocCodigo)l.setStyle(basic);});}}).addTo(map);
function labels(){const seen=[];const layers=Array.from(byCode.values()).sort((a,b)=>(b.feature.properties.LocCodigo===current?1:0)-(a.feature.properties.LocCodigo===current?1:0));for(const l of layers){const el=l.getTooltip()?.getElement();if(!el)continue;el.style.visibility='visible';const r=el.getBoundingClientRect();if(seen.some(a=>r.left<a.right+5&&r.right>a.left-5&&r.top<a.bottom+4&&r.bottom>a.top-4)){el.style.visibility='hidden';}else seen.push(r);}}
map.on('zoomend moveend resize',()=>requestAnimationFrame(labels));
function choose(code,zoom){if(!byCode.has(code))return;const old=byCode.get(current);if(old)old.setStyle(basic);current=code;const layer=byCode.get(code);layer.setStyle(highlight);layer.bringToFront();$('locality').value=code;const p=layer.feature.properties;$('local-code').textContent='LOCALIDAD '+code;$('local-name').textContent=name(p);render();if(zoom)map.fitBounds(layer.getBounds(),{padding:[45,45],maxZoom:13});requestAnimationFrame(labels);}
function render(){const p=byCode.get(current)?.feature.properties;if(!p)return;$('content').innerHTML=fields[active](p);$('content').scrollTop=0;for(const b of $('tabs').children){b.setAttribute('aria-selected',b.dataset.tab===active);b.tabIndex=b.dataset.tab===active?0:-1;}$('content').setAttribute('aria-labelledby','tab-'+active);}
for(const [k,lab] of tabs){const b=document.createElement('button');b.id='tab-'+k;b.dataset.tab=k;b.textContent=lab;b.setAttribute('role','tab');b.setAttribute('aria-controls','content');b.addEventListener('click',()=>{active=k;render();});b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let i=tabs.findIndex(x=>x[0]===active);i=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;active=tabs[i][0];render();$('tab-'+active).focus();});$('tabs').append(b);}
Array.from(byCode.keys()).sort().forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c+' · '+name(byCode.get(c).feature.properties);$('locality').append(o);});
$('locality').addEventListener('change',e=>choose(e.target.value,true));
$('all').onclick=()=>map.fitBounds(boundary.getBounds(),{padding:[28,28]});
$('urban').onclick=()=>map.fitBounds([[4.43,-74.24],[4.85,-73.99]],{padding:[24,24]});
$('about').onclick=()=>$('sources').showModal();$('close-about').onclick=()=>$('sources').close();
let base=null;let tileErrors=0;
function offBase(msg){if(base){const previous=base;base=null;previous.off('tileerror');map.removeLayer(previous);}$('base').textContent='Activar mapa base';$('basestatus').textContent=msg||'Límites administrativos';}
function activateBase(){if(base)return;if(!/^https?:$/.test(location.protocol)){$('basestatus').textContent='Disponible al abrir mediante un servidor web (ver guía).';return;}tileErrors=0;base=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',referrerPolicy:'strict-origin-when-cross-origin'});const layer=base;layer.on('tileerror',()=>{if(base===layer&&++tileErrors>=3)offBase('Mapa base no disponible; se mantienen los límites.');});base.addTo(map);base.bringToBack();$('base').textContent='Quitar mapa base';$('basestatus').textContent='OpenStreetMap · requiere conexión';}
$('base').onclick=()=>{if(base)offBase();else activateBase();};
$('urban').onclick();choose('01',false);if(/^https?:$/.test(location.protocol))activateBase();
window.addEventListener('resize',()=>map.invalidateSize());
