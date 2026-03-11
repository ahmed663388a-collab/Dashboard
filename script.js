/* =============================================
   CTRL DASHBOARD — ULTIMATE script.js
   ============================================= */

/* ========== DATA ========== */
const ORDERS = [
  {id:'ORD-2025-1042',customer:'محمد علي',avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',product:'iPhone 16 Pro Max',amount:38500,status:'completed',date:'2025-12-20'},
  {id:'ORD-2025-1041',customer:'سارة أحمد',avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face',product:'MacBook Pro M4',amount:62000,status:'pending',date:'2025-12-20'},
  {id:'ORD-2025-1040',customer:'أحمد محمود',avatar:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',product:'AirPods Pro 3',amount:4200,status:'completed',date:'2025-12-19'},
  {id:'ORD-2025-1039',customer:'نور حسن',avatar:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face',product:'Samsung Galaxy S25',amount:29500,status:'cancelled',date:'2025-12-19'},
  {id:'ORD-2025-1038',customer:'خالد عمر',avatar:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face',product:'iPad Pro M4',amount:28000,status:'completed',date:'2025-12-18'},
  {id:'ORD-2025-1037',customer:'هند كمال',avatar:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',product:'Apple Watch Ultra 2',amount:8900,status:'pending',date:'2025-12-18'},
  {id:'ORD-2025-1036',customer:'ياسر منصور',avatar:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',product:'Sony Alpha A7R V',amount:32000,status:'processing',date:'2025-12-17'},
  {id:'ORD-2025-1035',customer:'رنا إبراهيم',avatar:'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=40&h=40&fit=crop&crop=face',product:'PS5 Bundle',amount:19500,status:'pending',date:'2025-12-17'},
  {id:'ORD-2025-1034',customer:'عمر جمال',avatar:'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=40&h=40&fit=crop&crop=face',product:'Dyson V15',amount:8500,status:'completed',date:'2025-12-16'},
  {id:'ORD-2025-1033',customer:'ليلى سمير',avatar:'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face',product:'Samsung QLED TV',amount:22000,status:'cancelled',date:'2025-12-16'},
];

const PRODUCTS_DATA = [
  {id:1,name:'iPhone 16 Pro Max',img:'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=200&h=200&fit=crop',price:38500,stock:142,sales:2341,revenue:284750},
  {id:2,name:'MacBook Pro M4',img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop',price:62000,stock:45,sales:892,revenue:180500},
  {id:3,name:'AirPods Pro 3',img:'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=200&h=200&fit=crop',price:4200,stock:380,sales:3210,revenue:94500},
  {id:4,name:'Samsung Galaxy S25',img:'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200&h=200&fit=crop',price:29500,stock:98,sales:1654,revenue:120300},
  {id:5,name:'Nike Air Max 2026',img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',price:2400,stock:8,sales:4521,revenue:68200},
  {id:6,name:'iPad Pro M4',img:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&h=200&fit=crop',price:28000,stock:67,sales:1234,revenue:95400},
  {id:7,name:'Dyson V15',img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',price:8500,stock:3,sales:765,revenue:42300},
  {id:8,name:'Sony Alpha A7R V',img:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200&h=200&fit=crop',price:32000,stock:22,sales:987,revenue:75600},
];

const CUSTOMERS = [
  {name:'محمد علي',email:'m.ali@email.com',avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',orders:48,total:284500},
  {name:'سارة أحمد',email:'s.ahmed@email.com',avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&crop=face',orders:36,total:195000},
  {name:'خالد عمر',email:'k.omar@email.com',avatar:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&fit=crop&crop=face',orders:29,total:142000},
  {name:'هند كمال',email:'h.kamal@email.com',avatar:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face',orders:22,total:98500},
  {name:'ياسر منصور',email:'y.mansour@email.com',avatar:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face',orders:18,total:76200},
];

const NOTIFICATIONS = [
  {text:'طلب جديد #1042 من عميل VIP',time:'منذ 5 دقائق',unread:true},
  {text:'تسجيل 12 مستخدم جديد اليوم',time:'منذ 30 دقيقة',unread:true},
  {text:'التقرير الشهري جاهز',time:'منذ ساعة',unread:true},
  {text:'تم تحديث النظام بنجاح',time:'البارحة',unread:false},
];

const LIVE_MSGS = [
  {icon:'🛒',text:'طلب جديد بقيمة 38,500 ج'},
  {icon:'👤',text:'مستخدم جديد سجّل الآن'},
  {icon:'✅',text:'تم إتمام طلب بنجاح'},
  {icon:'💳',text:'دفع ناجح عبر Fawry'},
  {icon:'📦',text:'طلب تم شحنه للقاهرة'},
  {icon:'⭐',text:'تقييم 5 نجوم جديد'},
];

Chart.defaults.color='#6060a0';
Chart.defaults.font.family='Tajawal';

/* ========== PAGE NAV ========== */
const PAGE_META = {
  overview:  {title:'نظرة عامة',  crumb:'الرئيسية'},
  analytics: {title:'التحليلات',  crumb:'التحليلات'},
  orders:    {title:'الطلبات',    crumb:'إدارة الطلبات'},
  products:  {title:'المنتجات',   crumb:'إدارة المنتجات'},
  customers: {title:'العملاء',    crumb:'إدارة العملاء'},
  inventory: {title:'المخزون',    crumb:'إدارة المخزون'},
  revenue:   {title:'الإيرادات',  crumb:'التقارير المالية'},
  reports:   {title:'التقارير',   crumb:'التقارير'},
  settings:  {title:'الإعدادات', crumb:'إعدادات النظام'},
  help:      {title:'المساعدة',   crumb:'مركز الدعم'},
};

let activePage = 'overview';

document.querySelectorAll('.sb-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const pg = item.dataset.page;
    document.querySelectorAll('.sb-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + pg)?.classList.add('active');
    const meta = PAGE_META[pg]||{title:pg,crumb:pg};
    document.getElementById('bcPage').textContent = meta.crumb;
    activePage = pg;
    initPage(pg);
  });
});

function initPage(pg) {
  if (pg==='analytics') buildAnalyticsPage();
  if (pg==='orders')    buildOrdersPage();
  if (pg==='products')  buildProductsPage();
  if (pg==='customers') buildCustomersPage();
  if (pg==='inventory') buildInventoryPage();
  if (pg==='revenue')   buildRevenuePage();
  if (pg==='reports')   buildReportsPage();
  if (pg==='settings')  buildSettingsPage();
  if (pg==='help')      buildHelpPage();
}

/* ========== SIDEBAR COLLAPSE ========== */
document.getElementById('sbCollapse').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('collapsed');
  document.getElementById('main').classList.toggle('expanded');
});
document.getElementById('tbMenu').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('collapsed');
  document.getElementById('main').classList.toggle('expanded');
});

/* ========== THEME ========== */
document.getElementById('themeToggle').addEventListener('click', () => {
  const l = document.documentElement.dataset.theme==='light';
  document.documentElement.dataset.theme = l?'':'light';
  document.getElementById('themeToggle').textContent = l?'🌙':'☀️';
});

/* ========== NOTIFICATIONS ========== */
const ndEl = document.getElementById('notifDropdown');
document.getElementById('notifTrigger').addEventListener('click', e => {
  e.stopPropagation(); ndEl.classList.toggle('open');
});
document.addEventListener('click', () => ndEl.classList.remove('open'));

document.getElementById('ndList').innerHTML = NOTIFICATIONS.map(n => `
  <div class="nd-item${n.unread?' unread':''}">
    ${n.unread?'<div class="nd-dot"></div>':'<div style="width:8px"></div>'}
    <div><p>${n.text}</p><span>${n.time}</span></div>
  </div>
`).join('');

document.getElementById('markAllRead').addEventListener('click', () => {
  document.querySelectorAll('.nd-item.unread').forEach(i => i.classList.remove('unread'));
  document.getElementById('notifPip').style.display = 'none';
});

/* ========== TODAY DATE ========== */
document.getElementById('todayDate').textContent = new Date().toLocaleDateString('ar-EG', {weekday:'long',year:'numeric',month:'long',day:'numeric'});

/* ========== KPI CARDS ========== */
function renderKpi(containerId, items) {
  document.getElementById(containerId).innerHTML = items.map(k => `
    <div class="kpi-card" style="--kc:${k.color}">
      <div class="kpi-top">
        <span class="kpi-icon">${k.icon}</span>
        <span class="kpi-delta ${k.dir}">${k.delta}</span>
      </div>
      <span class="kpi-val" data-target="${k.raw}">${k.val}</span>
      <span class="kpi-lbl">${k.label}</span>
      <svg class="kpi-spark" viewBox="0 0 120 40">
        <polyline points="${k.spark}" fill="none" stroke="${k.color}" stroke-width="2" opacity=".6"/>
      </svg>
    </div>
  `).join('');
  animateKpiCounters(containerId);
}

function animateKpiCounters(containerId) {
  document.querySelectorAll(`#${containerId} .kpi-val[data-target]`).forEach(el => {
    const t = parseInt(el.dataset.target.replace(/,/g,''));
    if (isNaN(t)) return;
    let s=0, step=t/(1600/16);
    const timer = setInterval(()=>{
      s+=step; if(s>=t){el.textContent=t.toLocaleString();clearInterval(timer);return;}
      el.textContent=Math.floor(s).toLocaleString();
    },16);
  });
}

const MAIN_KPI = [
  {icon:'💰',label:'إجمالي الإيرادات',val:'284,750',raw:284750,delta:'↑ 12.5%',dir:'up',color:'#06b6d4',spark:'0,35 15,28 30,30 45,18 60,22 75,10 90,14 105,5 120,8'},
  {icon:'🛒',label:'الطلبات الجديدة',val:'1,284',raw:1284,delta:'↑ 8.2%',dir:'up',color:'#7c3aed',spark:'0,38 15,30 30,33 45,22 60,26 75,14 90,18 105,8 120,11'},
  {icon:'👥',label:'المستخدمون النشطون',val:'8,432',raw:8432,delta:'↑ 5.1%',dir:'up',color:'#f59e0b',spark:'0,30 15,26 30,22 45,24 60,18 75,14 90,16 105,9 120,6'},
  {icon:'📉',label:'معدل الارتداد',val:'24%',raw:'',delta:'↓ 3.4%',dir:'down',color:'#a855f7',spark:'0,8 15,10 30,9 45,14 60,12 75,17 90,15 105,20 120,22'},
];

renderKpi('kpiRow', MAIN_KPI);

/* ========== MAIN CHART ========== */
const CHART_RANGES = {
  '7d':  {labels:['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'],rev:[28000,34000,31000,42000,38000,51000,48000],ord:[95,120,108,145,132,175,162]},
  '30d': {labels:['الأسبوع 1','الأسبوع 2','الأسبوع 3','الأسبوع 4'],rev:[62000,71000,68000,83750],ord:[215,248,235,282]},
  '90d': {labels:['أكتوبر','نوفمبر','ديسمبر'],rev:[210000,232000,284750],ord:[715,795,980]},
  '1y':  {labels:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],rev:[120000,148000,132000,175000,162000,198000,185000,220000,210000,245000,232000,284750],ord:[420,510,465,590,545,680,620,750,715,840,795,980]},
};
let mainChart;

function buildMainChart(range='1y') {
  const d = CHART_RANGES[range];
  const ctx = document.getElementById('mainChart').getContext('2d');
  const g1 = ctx.createLinearGradient(0,0,0,250);
  g1.addColorStop(0,'rgba(124,58,237,.35)'); g1.addColorStop(1,'rgba(124,58,237,0)');
  const g2 = ctx.createLinearGradient(0,0,0,250);
  g2.addColorStop(0,'rgba(6,182,212,.25)'); g2.addColorStop(1,'rgba(6,182,212,0)');
  if(mainChart) mainChart.destroy();
  mainChart = new Chart(ctx, {
    type:'line',
    data:{labels:d.labels,datasets:[
      {label:'الإيرادات',data:d.rev,borderColor:'#7c3aed',backgroundColor:g1,borderWidth:2.5,fill:true,tension:.42,pointBackgroundColor:'#7c3aed',pointRadius:4,pointHoverRadius:7},
      {label:'الطلبات',data:d.ord,borderColor:'#06b6d4',backgroundColor:g2,borderWidth:2,fill:true,tension:.42,pointBackgroundColor:'#06b6d4',pointRadius:3,pointHoverRadius:6,yAxisID:'y1'},
    ]},
    options:{
      responsive:true,interaction:{mode:'index',intersect:false},
      plugins:{
        legend:{labels:{color:'#8080aa',font:{size:13},boxWidth:12,borderRadius:4}},
        tooltip:{backgroundColor:'#101022',borderColor:'rgba(124,58,237,.3)',borderWidth:1,padding:14,
          callbacks:{label:c=>c.datasetIndex===0?' إيرادات: '+c.parsed.y.toLocaleString()+' ج':' طلبات: '+c.parsed.y.toLocaleString()}}
      },
      scales:{
        x:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'#6060a0'}},
        y:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'#6060a0',callback:v=>(v/1000).toFixed(0)+'K'}},
        y1:{position:'left',display:false}
      }
    }
  });
}

document.getElementById('chartTabs').addEventListener('click', e => {
  if(!e.target.classList.contains('ct')) return;
  document.querySelectorAll('.ct').forEach(b=>b.classList.remove('active'));
  e.target.classList.add('active');
  buildMainChart(e.target.dataset.range);
});

/* ========== DONUT CHART ========== */
const DONUT = {
  labels:['إلكترونيات','أزياء','رياضة','المنزل','تجميل'],
  data:[42,22,15,12,9],
  colors:['#7c3aed','#06b6d4','#f59e0b','#ef4444','#10b981'],
};
let donutChart;
function buildDonut() {
  const ctx = document.getElementById('donutChart').getContext('2d');
  if(donutChart) donutChart.destroy();
  donutChart = new Chart(ctx,{type:'doughnut',data:{labels:DONUT.labels,datasets:[{data:DONUT.data,backgroundColor:DONUT.colors,borderWidth:0,hoverOffset:8}]},
    options:{responsive:true,cutout:'70%',plugins:{legend:{display:false},tooltip:{backgroundColor:'#101022',borderColor:'rgba(255,255,255,.1)',borderWidth:1}}}
  });
  document.getElementById('donutLegend').innerHTML=DONUT.labels.map((l,i)=>`
    <div class="dl-item">
      <div class="dl-left"><div class="dl-dot" style="background:${DONUT.colors[i]}"></div><span>${l}</span></div>
      <span class="dl-pct">${DONUT.data[i]}%</span>
    </div>
  `).join('');
}

/* ========== VISITORS CHART ========== */
let visitorsChart;
function buildVisitors() {
  const ctx=document.getElementById('visitorsChart').getContext('2d');
  if(visitorsChart) visitorsChart.destroy();
  const data=[1240,1580,1390,1820,1650,2100,1950];
  visitorsChart = new Chart(ctx,{type:'bar',data:{labels:['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'],datasets:[{label:'الزوار',data,backgroundColor:data.map((_,i)=>i===5?'#f59e0b':'rgba(245,158,11,.22)'),borderRadius:8,borderSkipped:false}]},
    options:{responsive:true,plugins:{legend:{display:false},tooltip:{backgroundColor:'#101022',borderColor:'rgba(245,158,11,.3)',borderWidth:1}},scales:{x:{grid:{display:false},ticks:{color:'#6060a0'}},y:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'#6060a0'}}}}
  });
}

/* ========== CATEGORY RADAR ========== */
let catChart;
function buildCategoryChart() {
  const ctx=document.getElementById('categoryChart').getContext('2d');
  if(catChart) catChart.destroy();
  catChart = new Chart(ctx,{type:'radar',data:{labels:['إلكترونيات','أزياء','رياضة','المنزل','تجميل'],datasets:[
    {label:'هذا الشهر',data:[85,60,70,45,55],borderColor:'#7c3aed',backgroundColor:'rgba(124,58,237,.15)',borderWidth:2,pointBackgroundColor:'#7c3aed',pointRadius:4},
    {label:'الشهر الماضي',data:[70,50,60,55,45],borderColor:'#06b6d4',backgroundColor:'rgba(6,182,212,.08)',borderWidth:2,pointBackgroundColor:'#06b6d4',pointRadius:3,borderDash:[4,3]}
  ]},options:{responsive:true,plugins:{legend:{labels:{color:'#8080aa',font:{size:12},boxWidth:10}}},scales:{r:{grid:{color:'rgba(255,255,255,.06)'},pointLabels:{color:'#8080aa',font:{size:12}},ticks:{display:false},angleLines:{color:'rgba(255,255,255,.05)'}}}}
  });
}

/* ========== CONVERSION CHART ========== */
let convChart;
function buildConvChart() {
  const ctx=document.getElementById('conversionChart').getContext('2d');
  if(convChart) convChart.destroy();
  const g=ctx.createLinearGradient(0,0,0,140); g.addColorStop(0,'rgba(16,185,129,.3)'); g.addColorStop(1,'rgba(16,185,129,0)');
  convChart = new Chart(ctx,{type:'line',data:{labels:['الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'],datasets:[{label:'التحويل %',data:[3.2,3.8,3.5,4.1,3.9,4.8,4.5],borderColor:'#10b981',backgroundColor:g,borderWidth:2.5,fill:true,tension:.42,pointBackgroundColor:'#10b981',pointRadius:4}]},
    options:{responsive:true,plugins:{legend:{display:false},tooltip:{backgroundColor:'#101022',borderColor:'rgba(16,185,129,.3)',borderWidth:1,callbacks:{label:c=>' تحويل: '+c.parsed.y+'%'}}},scales:{x:{grid:{display:false},ticks:{color:'#6060a0'}},y:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'#6060a0',callback:v=>v+'%'}}}}
  });
}

/* ========== ORDERS TABLE ========== */
let orderFilter='all', orderPage=1;
const PER=5;

function renderOrdersTable(tbodyId='ordersBody', data=ORDERS) {
  const filtered = orderFilter==='all' ? data : data.filter(o=>o.status===orderFilter);
  const total = Math.ceil(filtered.length/PER);
  const slice = filtered.slice((orderPage-1)*PER, orderPage*PER);
  const stMap={completed:['مكتمل','completed'],pending:['قيد التنفيذ','pending'],cancelled:['ملغي','cancelled'],processing:['قيد المعالجة','processing']};
  document.getElementById(tbodyId).innerHTML = slice.map(o=>{
    const [lbl,cls]=stMap[o.status]||['',''];
    return `<tr>
      <td><span class="order-num">${o.id}</span></td>
      <td><div style="display:flex;align-items:center;gap:8px"><img src="${o.avatar}" style="width:30px;height:30px;border-radius:8px;object-fit:cover;flex-shrink:0" onerror="this.style.display='none'"/>${o.customer}</div></td>
      <td>${o.product}</td>
      <td style="font-weight:700;color:var(--accent2)">${o.amount.toLocaleString()} ج</td>
      <td><span class="st st-${cls}">${lbl}</span></td>
      <td style="color:var(--muted)">${o.date}</td>
      <td><button class="act-btn">تفاصيل</button></td>
    </tr>`;
  }).join('');
  if(document.getElementById('pgInfo')) document.getElementById('pgInfo').textContent=`عرض ${(orderPage-1)*PER+1}–${Math.min(orderPage*PER,filtered.length)} من ${filtered.length}`;
}

document.getElementById('tFilters').addEventListener('click', e=>{
  if(!e.target.classList.contains('tf')) return;
  document.querySelectorAll('.tf').forEach(b=>b.classList.remove('active'));
  e.target.classList.add('active');
  orderFilter=e.target.dataset.s; orderPage=1; renderOrdersTable();
});
document.getElementById('pgNext').addEventListener('click',()=>{
  const max=Math.ceil(ORDERS.length/PER); if(orderPage>1){orderPage--;renderOrdersTable();}
});
document.getElementById('pgPrev').addEventListener('click',()=>{
  const max=Math.ceil(ORDERS.length/PER); if(orderPage<max){orderPage++;renderOrdersTable();}
});

/* ========== ACTIVITY FEED ========== */
function buildActivity() {
  const el=document.getElementById('actList');
  const msgs=[...LIVE_MSGS].slice(0,5);
  el.innerHTML=msgs.map(m=>`<div class="act-item"><span class="ai-ico">${m.icon}</span><div class="ai-txt">${m.text}<span class="ai-time">الآن</span></div></div>`).join('');
}

setInterval(()=>{
  const el=document.getElementById('actList'); if(!el) return;
  const m=LIVE_MSGS[Math.floor(Math.random()*LIVE_MSGS.length)];
  const d=document.createElement('div'); d.className='act-item';
  d.innerHTML=`<span class="ai-ico">${m.icon}</span><div class="ai-txt">${m.text}<span class="ai-time">الآن</span></div>`;
  el.prepend(d); if(el.children.length>8) el.lastChild.remove();
  document.getElementById('lvVisit').textContent=(parseInt(document.getElementById('lvVisit').textContent.replace(',',''))+(Math.random()>0.5?1:-1)*Math.floor(Math.random()*4+1)).toLocaleString();
  document.getElementById('lvRev').textContent=(1200+Math.floor(Math.random()*300)).toLocaleString();
},4500);

/* ========== TOP PRODUCTS ========== */
function renderTopProducts() {
  const maxRev=Math.max(...PRODUCTS_DATA.map(p=>p.revenue));
  document.getElementById('topProds').innerHTML=PRODUCTS_DATA.slice(0,4).map(p=>`
    <div class="tp-card">
      <img class="tp-img" src="${p.img}" alt="${p.name}" onerror="this.outerHTML='<div class=tp-img-emoji>📦</div>'"/>
      <div class="tp-name">${p.name}</div>
      <div class="tp-sales">${p.sales.toLocaleString()} مبيعة</div>
      <div class="tp-rev">${p.revenue.toLocaleString()} ج</div>
      <div class="tp-bar"><div class="tp-bar-fill" style="width:${Math.round(p.revenue/maxRev*100)}%"></div></div>
    </div>
  `).join('');
}

/* ========== ANALYTICS PAGE ========== */
function buildAnalyticsPage() {
  if(document.getElementById('growthChart').dataset.built) return;
  document.getElementById('growthChart').dataset.built='1';

  new Chart(document.getElementById('growthChart').getContext('2d'),{type:'line',data:{labels:['2020','2021','2022','2023','2024','2025'],datasets:[{label:'الإيرادات',data:[380000,620000,820000,1050000,1380000,2154000],borderColor:'#7c3aed',backgroundColor:'rgba(124,58,237,.15)',borderWidth:2.5,fill:true,tension:.42,pointBackgroundColor:'#7c3aed',pointRadius:5}]},options:{responsive:true,plugins:{legend:{display:false},tooltip:{backgroundColor:'#101022',borderWidth:1,callbacks:{label:c=>' إيرادات: '+c.parsed.y.toLocaleString()+' ج'}}},scales:{x:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'#6060a0'}},y:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'#6060a0',callback:v=>(v/1000).toFixed(0)+'K'}}}}});

  new Chart(document.getElementById('compareChart').getContext('2d'),{type:'bar',data:{labels:['يناير','فبراير','مارس','أبريل','مايو','يونيو'],datasets:[{label:'2025',data:[120000,148000,132000,175000,162000,198000],backgroundColor:'rgba(124,58,237,.7)',borderRadius:8,borderSkipped:false},{label:'2024',data:[98000,112000,105000,138000,125000,155000],backgroundColor:'rgba(6,182,212,.4)',borderRadius:8,borderSkipped:false}]},options:{responsive:true,plugins:{legend:{labels:{color:'#8080aa',font:{size:13},boxWidth:12}}},scales:{x:{grid:{display:false},ticks:{color:'#6060a0'}},y:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'#6060a0',callback:v=>(v/1000).toFixed(0)+'K'}}}}});

  const geoData=[{flag:'🇪🇬',name:'مصر',pct:68},{flag:'🇸🇦',name:'السعودية',pct:15},{flag:'🇦🇪',name:'الإمارات',pct:10},{flag:'🇰🇼',name:'الكويت',pct:4},{flag:'🇶🇦',name:'قطر',pct:3}];
  document.getElementById('geoList').innerHTML=geoData.map(g=>`<div class="geo-item"><span class="geo-flag">${g.flag}</span><div class="geo-info"><div class="geo-name">${g.name}</div><div class="geo-bar2"><div class="geo-fill" style="width:${g.pct}%"></div></div></div><span class="geo-pct">${g.pct}%</span></div>`).join('');

  new Chart(document.getElementById('trafficChart').getContext('2d'),{type:'doughnut',data:{labels:['Google','Instagram','Facebook','Direct','Other'],datasets:[{data:[42,24,18,10,6],backgroundColor:['#7c3aed','#06b6d4','#f59e0b','#10b981','#ef4444'],borderWidth:0,hoverOffset:6}]},options:{responsive:true,cutout:'65%',plugins:{legend:{labels:{color:'#8080aa',font:{size:12},boxWidth:10}}}}});

  new Chart(document.getElementById('peakChart').getContext('2d'),{type:'bar',data:{labels:['12صباحاً','3صباحاً','6صباحاً','9صباحاً','12ظهراً','3مساءً','6مساءً','9مساءً'],datasets:[{label:'الطلبات',data:[12,5,18,85,142,168,210,175],backgroundColor:data=>data.dataIndex===6?'#f59e0b':'rgba(245,158,11,.25)',borderRadius:6,borderSkipped:false}]},options:{responsive:true,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{color:'#6060a0'}},y:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'#6060a0'}}}}});
}

/* ========== ORDERS PAGE ========== */
function buildOrdersPage() {
  if(document.getElementById('ordersKpi').innerHTML) return;
  renderKpi('ordersKpi',[
    {icon:'🛒',label:'إجمالي الطلبات',val:'1,284',raw:1284,delta:'↑ 8.2%',dir:'up',color:'#7c3aed',spark:'0,35 20,25 40,28 60,15 80,18 100,8 120,10'},
    {icon:'✅',label:'مكتملة',val:'948',raw:948,delta:'↑ 5%',dir:'up',color:'#10b981',spark:'0,32 20,22 40,25 60,14 80,16 100,6 120,8'},
    {icon:'⏳',label:'قيد التنفيذ',val:'248',raw:248,delta:'↑ 12%',dir:'up',color:'#f59e0b',spark:'0,25 20,30 40,22 60,28 80,18 100,22 120,15'},
    {icon:'❌',label:'ملغية',val:'88',raw:88,delta:'↓ 4%',dir:'down',color:'#ef4444',spark:'0,10 20,14 40,12 60,18 80,14 100,20 120,22'},
  ]);
  renderOrdersTable('allOrdersBody', ORDERS);
}

/* ========== PRODUCTS PAGE ========== */
function buildProductsPage() {
  if(document.getElementById('prodManageGrid').innerHTML) return;
  document.getElementById('prodManageGrid').innerHTML = PRODUCTS_DATA.map(p=>`
    <div class="pm-card">
      <img class="pm-img" src="${p.img}" alt="${p.name}" onerror="this.outerHTML='<div class=pm-img-emoji>📦</div>'"/>
      <div class="pm-body">
        <div class="pm-name">${p.name}</div>
        <div class="pm-price">${p.price.toLocaleString()} ج</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">مخزون: ${p.stock} | مباع: ${p.sales.toLocaleString()}</div>
        <div class="pm-actions">
          <button class="pm-btn">✏️ تعديل</button>
          <button class="pm-btn danger">🗑️ حذف</button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ========== CUSTOMERS PAGE ========== */
function buildCustomersPage() {
  if(document.getElementById('custKpi').innerHTML) return;
  renderKpi('custKpi',[
    {icon:'👥',label:'إجمالي العملاء',val:'8,432',raw:8432,delta:'↑ 5.1%',dir:'up',color:'#7c3aed',spark:'0,30 20,24 40,20 60,22 80,14 100,10 120,6'},
    {icon:'🆕',label:'عملاء جدد',val:'248',raw:248,delta:'↑ 12%',dir:'up',color:'#10b981',spark:'0,28 20,20 40,22 60,14 80,15 100,8 120,10'},
    {icon:'⭐',label:'عملاء VIP',val:'142',raw:142,delta:'↑ 3%',dir:'up',color:'#f59e0b',spark:'0,25 20,20 40,22 60,15 80,17 100,10 120,12'},
    {icon:'💎',label:'متوسط الإنفاق',val:'33,780',raw:33780,delta:'↑ 7.8%',dir:'up',color:'#06b6d4',spark:'0,30 20,22 40,26 60,14 80,18 100,8 120,10'},
  ]);
  document.getElementById('custList').innerHTML = CUSTOMERS.map((c,i)=>`
    <div class="cust-row">
      <span class="cust-rank">#${i+1}</span>
      <img class="cust-avatar" src="${c.avatar}" alt="${c.name}" onerror="this.style.display='none'"/>
      <div class="cust-info"><div class="cust-name">${c.name}</div><div class="cust-email">${c.email}</div></div>
      <div class="cust-orders">${c.orders} طلب</div>
      <div class="cust-total">${c.total.toLocaleString()} ج</div>
    </div>
  `).join('');
}

/* ========== INVENTORY PAGE ========== */
function buildInventoryPage() {
  if(document.getElementById('inventoryGrid').innerHTML) return;
  document.getElementById('inventoryGrid').innerHTML = PRODUCTS_DATA.map(p=>{
    const pct=Math.round(p.stock/400*100);
    const lvl=pct>50?'high':pct>20?'med':'low';
    const badge=pct>50?['ok','متوفر']:pct>20?['warn','منخفض']:['crit','حرج!'];
    return `<div class="inv-card">
      <div class="inv-name">${p.name}</div>
      <div class="inv-stock-row"><span>المخزون</span><span>${p.stock} قطعة</span></div>
      <div class="inv-bar"><div class="inv-fill ${lvl}" style="width:${pct}%"></div></div>
      <span class="inv-badge ${badge[0]}">${badge[1]}</span>
    </div>`;
  }).join('');
}

/* ========== REVENUE PAGE ========== */
function buildRevenuePage() {
  if(document.getElementById('revKpi').innerHTML) return;
  renderKpi('revKpi',[
    {icon:'💰',label:'الإيرادات الكلية',val:'2,154,000',raw:2154000,delta:'↑ 24%',dir:'up',color:'#06b6d4',spark:'0,35 20,26 40,30 60,16 80,20 100,10 120,12'},
    {icon:'📈',label:'إيرادات اليوم',val:'9,850',raw:9850,delta:'↑ 15%',dir:'up',color:'#10b981',spark:'0,30 20,22 40,25 60,14 80,17 100,8 120,10'},
    {icon:'💳',label:'متوسط قيمة الطلب',val:'1,678',raw:1678,delta:'↑ 4.2%',dir:'up',color:'#7c3aed',spark:'0,28 20,22 40,24 60,14 80,16 100,8 120,10'},
    {icon:'🎯',label:'هامش الربح',val:'34%',raw:'',delta:'↑ 2.1%',dir:'up',color:'#f59e0b',spark:'0,25 20,20 40,22 60,14 80,16 100,9 120,11'},
  ]);
  const g=document.getElementById('dailyRevChart').getContext('2d');
  const gr=g.createLinearGradient(0,0,0,200); gr.addColorStop(0,'rgba(6,182,212,.3)'); gr.addColorStop(1,'rgba(6,182,212,0)');
  new Chart(g,{type:'line',data:{labels:['1','5','10','15','20','25','30'],datasets:[{label:'الإيرادات',data:[28000,35000,31000,44000,38000,52000,48000],borderColor:'#06b6d4',backgroundColor:gr,borderWidth:2.5,fill:true,tension:.42,pointBackgroundColor:'#06b6d4',pointRadius:4}]},options:{responsive:true,plugins:{legend:{display:false},tooltip:{backgroundColor:'#101022',borderWidth:1,callbacks:{label:c=>' '+c.parsed.y.toLocaleString()+' ج'}}},scales:{x:{grid:{display:false},ticks:{color:'#6060a0'}},y:{grid:{color:'rgba(255,255,255,.04)'},ticks:{color:'#6060a0',callback:v=>(v/1000).toFixed(0)+'K'}}}}});
  new Chart(document.getElementById('paymentChart').getContext('2d'),{type:'pie',data:{labels:['بطاقة ائتمانية','Fawry','دفع عند الاستلام','محفظة إلكترونية'],datasets:[{data:[45,30,18,7],backgroundColor:['#7c3aed','#06b6d4','#f59e0b','#10b981'],borderWidth:0,hoverOffset:8}]},options:{responsive:true,plugins:{legend:{labels:{color:'#8080aa',font:{size:13},boxWidth:12}}}}});
}

/* ========== REPORTS PAGE ========== */
function buildReportsPage() {
  if(document.getElementById('reportsGrid').innerHTML) return;
  const reports=[
    {icon:'💰',name:'تقرير الإيرادات',desc:'تفصيل شامل للإيرادات الشهرية والسنوية مع مقارنات'},
    {icon:'🛒',name:'تقرير الطلبات',desc:'تحليل الطلبات حسب الحالة والتاريخ والمنطقة الجغرافية'},
    {icon:'👥',name:'تقرير العملاء',desc:'تحليل سلوك العملاء ومعدلات الاحتفاظ والنمو'},
    {icon:'📦',name:'تقرير المخزون',desc:'حالة المخزون والمنتجات الأكثر مبيعاً'},
    {icon:'📊',name:'تقرير الأداء',desc:'مؤشرات KPI الشاملة ومقارنة الأهداف بالنتائج'},
    {icon:'🎯',name:'تقرير التسويق',desc:'أداء الحملات الإعلانية ومصادر الزيارات'},
  ];
  document.getElementById('reportsGrid').innerHTML=reports.map(r=>`
    <div class="rep-card">
      <div class="rep-icon">${r.icon}</div>
      <div class="rep-name">${r.name}</div>
      <p class="rep-desc">${r.desc}</p>
      <button class="rep-btn">📥 تحميل التقرير</button>
    </div>
  `).join('');
}

/* ========== SETTINGS PAGE ========== */
function buildSettingsPage() {
  if(document.getElementById('settingsGrid').innerHTML) return;
  document.getElementById('settingsGrid').innerHTML=`
    <div class="set-card">
      <h3>الإشعارات</h3>
      ${[['إشعارات الطلبات الجديدة','تلقي إشعار عند كل طلب جديد',true],['إشعارات البريد الإلكتروني','إرسال ملخص يومي',true],['إشعارات المخزون','تنبيه عند انخفاض المخزون',false],['إشعارات العملاء','إشعار عند تسجيل عميل جديد',true]].map(([l,s,on])=>`
        <div class="set-item">
          <div><div class="set-label">${l}</div><div class="set-sub">${s}</div></div>
          <button class="toggle ${on?'on':''}" onclick="this.classList.toggle('on')"></button>
        </div>
      `).join('')}
    </div>
    <div class="set-card">
      <h3>الأمان</h3>
      ${[['المصادقة الثنائية','تفعيل OTP عند تسجيل الدخول',true],['تسجيل الدخول التلقائي','حفظ جلسة المستخدم',false],['تشفير البيانات','تشفير SSL للبيانات الحساسة',true],['سجل النشاط','تتبع جميع العمليات',true]].map(([l,s,on])=>`
        <div class="set-item">
          <div><div class="set-label">${l}</div><div class="set-sub">${s}</div></div>
          <button class="toggle ${on?'on':''}" onclick="this.classList.toggle('on')"></button>
        </div>
      `).join('')}
    </div>
    <div class="set-card">
      <h3>المظهر</h3>
      ${[['الوضع الليلي','خلفية داكنة مريحة للعيون',true],['الرسوم المتحركة','تفعيل الانتقالات',true],['الألوان النابضة','ألوان زاهية ومميزة',true],['الخط الكبير','زيادة حجم الخط',false]].map(([l,s,on])=>`
        <div class="set-item">
          <div><div class="set-label">${l}</div><div class="set-sub">${s}</div></div>
          <button class="toggle ${on?'on':''}" onclick="this.classList.toggle('on')"></button>
        </div>
      `).join('')}
    </div>
    <div class="set-card">
      <h3>عام</h3>
      ${[['تصدير البيانات تلقائياً','كل أسبوع',false],['النسخ الاحتياطي','كل 24 ساعة',true],['وضع الصيانة','إيقاف الموقع مؤقتاً',false],['التحديثات التلقائية','تحديث النظام آلياً',true]].map(([l,s,on])=>`
        <div class="set-item">
          <div><div class="set-label">${l}</div><div class="set-sub">${s}</div></div>
          <button class="toggle ${on?'on':''}" onclick="this.classList.toggle('on')"></button>
        </div>
      `).join('')}
    </div>
  `;
}

/* ========== HELP PAGE ========== */
function buildHelpPage() {
  if(document.getElementById('helpGrid').innerHTML) return;
  const items=[
    {icon:'📚',title:'التوثيق',desc:'دليل شامل لجميع ميزات النظام مع أمثلة عملية',link:'اقرأ التوثيق →'},
    {icon:'🎥',title:'الفيديوهات التعليمية',desc:'دروس فيديو خطوة بخطوة لاستخدام لوحة التحكم',link:'شاهد الآن →'},
    {icon:'💬',title:'الدعم الفني',desc:'تواصل مع فريق الدعم على مدار الساعة 7 أيام',link:'تواصل معنا →'},
    {icon:'❓',title:'الأسئلة الشائعة',desc:'إجابات لأكثر الأسئلة شيوعاً من مستخدمينا',link:'اقرأ الإجابات →'},
    {icon:'🐛',title:'الإبلاغ عن مشكلة',desc:'وجدت خطأ؟ أخبرنا وسنصلحه في أسرع وقت',link:'أبلغ الآن →'},
    {icon:'🚀',title:'الميزات الجديدة',desc:'آخر التحديثات والميزات المضافة للنظام',link:'اكتشف الجديد →'},
  ];
  document.getElementById('helpGrid').innerHTML=items.map(i=>`
    <div class="help-card">
      <div class="help-icon">${i.icon}</div>
      <div class="help-title">${i.title}</div>
      <p class="help-desc">${i.desc}</p>
      <a href="#" class="help-link">${i.link}</a>
    </div>
  `).join('');
}

/* ========== INIT ========== */
buildMainChart();
buildDonut();
buildVisitors();
buildCategoryChart();
buildConvChart();
renderOrdersTable();
buildActivity();
renderTopProducts();