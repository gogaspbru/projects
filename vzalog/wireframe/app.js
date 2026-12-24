
const lots=[
[9011,'Загородный дом','Московская область','Дом, 186 м² и участок 10 соток',24,12,2500000,1625000,10000,6250000,8,'Строительство модульных домов','Застройщик закупает древесину и утеплитель для двух домов. Сборка пройдёт на производстве, затем бригада смонтирует дома на участках покупателей.','Проценты застройщик платит из текущей выручки. Основной долг планирует вернуть после продажи домов.','В залоге готовый двухэтажный дом с круглогодичным подъездом и подключёнными коммуникациями. Строящиеся дома в залог не входят.'],
[35328,'Квартира','Москва','Квартира, 115 м²',25,24,22000000,9240000,50000,66000000,7,'Закупка оборудования','Подрядчику нужны средства для закупки электротехнического оборудования и аренды техники на время монтажа инженерных сетей.','Проценты выплачиваются из выручки по действующим договорам. Заёмщик планирует погасить долг после приёмки работ заказчиком.','Трёхкомнатная квартира с отделкой в современном жилом комплексе. В залог передаётся вся квартира.'],
[11774,'Гостиница','Краснодарский край','Гостиница, 615 м² и участок 4 сотки',26,18,8500000,6970000,25000,18400000,9,'Обновление номерного фонда','Владелец гостиницы планирует заменить мебель в номерах и модернизировать систему отопления до начала зимнего сезона.','Проценты и основной долг планируется выплатить из доходов от размещения гостей и аренды помещений.','Трёхэтажная гостиница в горной местности. Оценка включает здание и земельный участок. Мебель и оборудование в неё не входят.']
].map(([id,name,region,type,rate,term,sum,raised,min,value,score,purpose,desc,repay,asset],i)=>({id,name,region,type,rate,term,sum,raised,min,value,score,purpose,desc,repay,asset,i}))

const photos=[['Фасад дома','Гостиная','Кухня'],['Жилой комплекс','Гостиная','Спальня'],['Фасад гостиницы','Номер','Холл']]
const selected=[0,0,0]
function gallery(i,big=false){
 const n=selected[i]
 return `<div class="gallery" data-lot="${i}" style="--y:${i*50}%">
 <div class="frame" onpointerdown="this.start=event.clientX" onpointerup="if(Math.abs(event.clientX-this.start)>40) slide(${i},selected[${i}]+Math.sign(this.start-event.clientX))">
 <div class="photo" role="img" aria-label="${photos[i][n]}" style="--x:${n*50}%"></div>
 ${[-1,1].map(d=>`<button class="arrow" aria-label="${d<0?'Предыдущее':'Следующее'} фото" onclick="slide(${i},selected[${i}]+${d})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>`).join('')}
 <span class="photo-score">Рейтинг <b>${lots[i].score}/10</b></span><span class="count" aria-live="polite">${n+1} / 3</span></div>
 ${big?`<div class="thumbs">${photos[i].map((label,j)=>`<button class="photo" style="--x:${j*50}%" aria-label="${label}" aria-pressed="${n===j}" onclick="slide(${i},${j})"></button>`).join('')}</div>`:''}</div>`
}
function slide(i,j){
 const n=selected[i]=(j+3)%3
 document.querySelectorAll('[data-lot="'+i+'"]').forEach(g=>{
 const pic=g.querySelector('.photo')
 pic.style.setProperty('--x',n*50+'%')
 pic.setAttribute('aria-label',photos[i][n])
 g.querySelector('.count').textContent=(n+1)+' / 3'
 g.querySelectorAll('.thumbs button').forEach((b,k)=>b.setAttribute('aria-pressed',k===n))
 })
}
document.addEventListener('keydown',e=>{
 const g=modal.open?modal.querySelector('.gallery'):e.target.closest('.gallery')
 if(!g||e.target.matches('input')||!['ArrowRight','ArrowLeft'].includes(e.key))return
 e.preventDefault()
 const i=+g.dataset.lot
 slide(i,selected[i]+(e.key==='ArrowRight'?1:-1))
})
const rub=n=>Math.round(n).toLocaleString('ru-RU')+' ₽'
const line=(k,v)=>`<div class="row line"><span class="muted">${k}</span><b>${v}</b></div>`
const ltv=l=>(100*l.sum/l.value).toLocaleString('ru-RU',{maximumFractionDigits:1})+'%'
// Демо-сроки отсчитываются от первого открытия витрины в этом браузере.
let start= Math.ceil(Date.now()/60000)*60000
try {
 const key='vzalog.demo.start.wire'
 start=Number(localStorage.getItem(key))||start
 localStorage.setItem(key,start)
} catch {}
lots.forEach((l,i)=>l.end=start+[148,251,51][i]*3600000)
const moscow=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',dateStyle:'long',timeStyle:'short'})
function remaining(end){
 const ms=end-Date.now()
 if(ms<=0)return 'Сбор завершён'
 const minutes=Math.floor(ms/60000), hours=Math.floor(minutes/60)
 if(hours>=24)return Math.floor(hours/24)+' дн. '+hours%24+' ч.'
 if(hours)return hours+' ч. '+minutes%60+' мин.'
 return minutes?minutes+' мин.':'Меньше минуты'
}
function tick(){
 document.querySelectorAll('[data-deadline]').forEach(t=>{
  const end=Number(t.dataset.deadline), value=remaining(end)
  if(t.textContent!==value)t.textContent=value
  if(end>Date.now())return
  t.previousElementSibling.hidden=true
  const card=t.closest('.content,.detail')
  card.querySelector('.status').textContent='Сбор завершён'
  card.querySelector('.primary').disabled=true
 })
}
setInterval(tick,1000)
window.addEventListener('pageshow',tick)
const mode=2
lots[1].metro='Смоленская'
const extra=[
'Часть средств пойдёт на доставку модулей и аренду крана. Бригада установит окна и двери, подключит коммуникации и подготовит дома к сдаче. Покупатели внесут оставшуюся часть оплаты после приёмки.',
'Сначала бригада проложит кабельные линии, затем установит распределительные щиты и проверит систему под нагрузкой. Средства нужны до первого платежа заказчика, который предусмотрен после завершения монтажа.',
'На первом этапе подрядчик заменит радиаторы и утеплит окна. Затем владелец закупит кровати, шкафы и текстиль. Работы пройдут поэтажно, чтобы часть номеров оставалась доступной для гостей.'
]
lots.forEach((l,i)=>l.desc+=' '+extra[i])
const arrow='<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8l5 5 5-5"/></svg>'
function expand(b){
 const open=b.getAttribute('aria-expanded')==='false'
 const inner=b.querySelector('.copy>span')
 b.style.setProperty('--height',inner.scrollHeight+'px')
 b.setAttribute('aria-expanded',open)
 if(open)setTimeout(()=>{if(b.getAttribute('aria-expanded')==='true')b.style.removeProperty('--height')},380)
 const copy=b.querySelector('.copy')
 copy.setAttribute('aria-hidden',!open)
 const more=b.querySelector('.more')
 if(more)more.textContent=open?'Свернуть':'Читать целиком'
 if(!open&&b.getBoundingClientRect().top<0)b.scrollIntoView({block:'start'})
}
function block(l,k){
 const name=k?'Предмет залога':'Цель займа'
 const heading=k?l.type:l.purpose
 const text=k?l.asset:l.desc
 const fold=mode===2||mode===1&&k
 return `<button class="read ${fold?'fold':'fade'}" aria-expanded="false" onclick="expand(this)">
 ${mode===3?'':`<span class="row cap">${name}${arrow}</span>`}
 ${mode===2?`<span class="heading">${heading}</span>`:''}
 <span class="copy" aria-hidden="true"><span>${k&&mode!==2?heading+'. ':''}${text}</span></span>
 ${mode===3?'<span class="more">Читать целиком</span>'+arrow:''}</button>`
}
function swap(btn,i,k){
 const panel=btn.closest('.story')
 panel.querySelectorAll('.switch button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 panel.querySelector('.read').outerHTML=block(lots[i],k)
}
function story(l){
 const controls=mode===3?`<div class="switch">${['Цель займа','Предмет залога'].map((t,k)=>`<button aria-pressed="${!k}" onclick="swap(this,${l.i},${k})">${t}</button>`).join('')}</div>`:''
 return `<div class="story">${controls}${block(l,0)}${mode===3?'':block(l,1)}</div>`
}
function funding(l,p){
 const left=rub(Math.max(0,l.sum-l.raised))
 const bar=`<div class="track"><div style="width:${p}%"></div></div>`
 const total=rub(l.sum), paid=rub(l.raised)
 if(mode===1)return `<div class="row"><small>Собрано</small><b class="green">${p}%</b></div>
 <div style="margin-top:5px"><b>${paid}</b> <small>из ${total}</small></div>${bar}
 <div class="row balance">Осталось собрать<b>${left}</b></div>`
 if(mode===2)return `<div class="row"><small>Осталось собрать</small><b class="green">Собрано ${p}%</b></div>
 <strong class="green">${left}</strong>${bar}${line('Собрано',paid)}${line('Сумма займа',total)}`
 return `<div class="row"><small>Сумма займа</small><b>${total}</b></div>${bar}
 <div class="row split"><div><small>Собрано · ${p}%</small><b>${paid}</b></div><div class="green"><small>Осталось собрать</small><b>${left}</b></div></div>`
}

function compact(l){
 const p=Math.round(l.raised/l.sum*100)
 return `<div class="row"><h2>${l.name}</h2></div>
 <small>${l.region} · ${l.type.split(', ')[1].split(' и ')[0]}${l.metro?' · <span class="metro"><b>М</b> '+l.metro+'</span>':''}</small>
 ${story(l)}
 <div class="terms"><div><small>Годовых</small><strong class="green">${l.rate}%</strong></div><div><small>Срок займа</small><strong>${l.term} мес.</strong></div><div><small>Мин. вклад</small><strong>${rub(l.min)}</strong></div></div>
 <div class="pair money"><span>Осталось собрать</span><b class="green">${rub(Math.max(0,l.sum-l.raised))}</b></div>
 <div class="track"><div style="width:${p}%"></div></div>
 <div class="pair"><span>Собрано <b>${rub(l.raised)}</b> из ${rub(l.sum)}</span><b class="green">${p}%</b></div>
 <div class="pair coverage"><span>Залог <b>${rub(l.value)}</b></span><span>LTV <b>${ltv(l)}</b></span></div>
 <div class="pair green"><span class="status">Идёт сбор</span><span><span>До конца сбора </span><b data-deadline="${l.end}">${remaining(l.end)}</b></span></div>`
}
function summary(l,full=false){
const p=+(100*l.raised/l.sum).toFixed(1)
return `<div class="row"><span class="status">Идёт сбор</span></div>
<h2>${l.name}</h2><small>${l.region} · ${l.type.split(', ')[1].split(' и ')[0]}</small>
${l.metro?`<small class="metro"> · <b>М</b> ${l.metro}</small>`:''}
${full?`<div style="margin-top:8px">${l.purpose}</div>`:story(l)}<div class="metrics"><div><small>Ставка годовых</small><strong>${l.rate}%</strong></div><div><small>Срок займа</small><strong>${l.term} мес.</strong></div></div>
${funding(l,p)}
<div class="row line green"><span><svg aria-hidden="true" style="vertical-align:middle;width:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> До окончания сбора</span><b data-deadline="${l.end}">${remaining(l.end)}</b></div>
${full?line('Окончание сбора',moscow.format(l.end)+' мск'):''}
${line('Минимальный вклад',rub(l.min))}${line('Стоимость залога',rub(l.value))}${line('LTV',ltv(l))}`}
function render(idx=kind){
 kind=idx

tabs.innerHTML=['Все займы','Дома','Квартиры','Гостиницы'].map((t,j)=>`<button aria-pressed="${idx===j}" class="${idx===j?'on':''}" onclick="render(${j})">${t}</button>`).join('')
if(stage){archive();return}
 grid.innerHTML=lots.filter(l=>!idx||l.i===idx-1).filter(l=>!limit||l.min<=limit).map(l=>`<article><div class="art">${gallery(l.i)}<div class="overlay row"><span class="tag">№ ${l.id}</span><button class="share" aria-label="Скопировать ссылку на заём № ${l.id}" title="Скопировать ссылку" onclick="shareLot(${l.id})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="12" r="3"/><path d="M9 10l6-4M9 14l6 4"/></svg></button></div></div>
<div class="content">${compact(l)}
<div class="actions"><button onclick="details(${l.i})">Подробнее</button><button class="primary" onclick="go('register')">Инвестировать</button></div></div></article>`).join('')
 if(!grid.children.length)emptyGrid()
 tick()
}
function show(title,html){
modal.innerHTML=`<div class="top row"><b id="heading">${title}</b><button class="close" aria-label="Закрыть" onclick="modal.close()">×</button></div><div class="detail">${html}</div>`
tick();modal.showModal();modal.scrollTop=0
}
const profiles=[
 ['Строительная компания','Компания производит модули для загородных домов и собирает их на участках заказчиков. Основную выручку она получает после приёмки готовых домов.'],
 ['Подрядчик по электромонтажу','Компания монтирует инженерные сети в коммерческих зданиях. Заказчики оплачивают работы по этапам после подписания актов приёмки.'],
 ['Владелец гостиницы','Предприниматель сдаёт номера и помещения в аренду. Выручка зависит от сезона и загрузки гостиницы. Ремонт запланирован поэтажно, чтобы продолжать принимать гостей.']
]
function details(i){
const l=lots[i]
show('Заём № '+l.id,`${gallery(i,true)}${summary(l,true)}
<details open><summary>О сделке и участниках${arrow}</summary>
${line('Заёмщик',profiles[i][0])}${line('Залогодатель','Заёмщик')}${line('Займодавцы','Инвесторы площадки')}
<p><b>Цель займа</b></p><p>${l.desc}</p><p><b>Источник погашения</b></p><p>${l.repay}</p></details>
<details><summary>О залоге${arrow}</summary>
<p><b>${l.type}</b> · ${l.region}${l.metro?' · м. '+l.metro:''}</p><p>${l.asset}</p>
${line('Рыночная оценка',rub(l.value))}${line('LTV',ltv(l))}
<p class="muted">Сумма займа составляет ${ltv(l)} от рыночной оценки залога. При продаже цена может оказаться ниже оценки.</p></details>
<details><summary>О бизнесе${arrow}</summary><p>${profiles[i][1]}</p></details>
<details open><summary>Доходность инвестора<small>${l.rate}% годовых</small>${arrow}</summary>
${line('Срок займа',l.term+' мес.')}${line('Выплата процентов','Ежемесячно')}${line('Возврат основного долга','В конце срока')}
<div class="box"><h3 style="margin-top:0">Калькулятор доходности</h3>
<p id="calc-note">Меняйте сумму, чтобы сравнить примерный доход. Расчёт обновляется автоматически, без подтверждения сделки и списания денег.</p>
<label for="amount"><b>Сумма для расчёта, ₽</b></label><input aria-describedby="calc-note" id="amount" type="number" step="1" min="${l.min}" max="${l.sum-l.raised}" value="${Math.min(l.sum-l.raised,Math.max(l.min,l.defaultAmount??100000))}" oninput="calculate(${i})"><div id="result" aria-live="polite"></div><small>Примерный доход до налогов и комиссий при своевременных выплатах. Доход не гарантирован.</small></div></details>
<div class="actions"><button class="primary" id="invest" onclick="go('register')">Зарегистрироваться в ЛК</button></div>`)
calculate(i)

}
function calculate(i){
const l=lots[i],n=amount.valueAsNumber,monthly=n*l.rate/1200
invest.disabled=l.end<=Date.now()||!amount.validity.valid||!n
invest.style.opacity=invest.disabled ? .45 : 1
result.innerHTML=invest.disabled?`<p>Введите целую сумму от ${rub(l.min)} до ${rub(l.sum-l.raised)}.</p>`:line('Проценты в месяц',rub(monthly))+line('Доход за весь срок',rub(monthly*l.term))+line('Возврат основного долга',rub(n))+line('Всего с процентами',rub(n+monthly*l.term))
}

async function shareLot(id){
const url=location.href.split('#')[0]+'#lot-'+id
if(location.protocol==='file:'){show('Ссылка на заём № '+id,'<p>Файл открыт на компьютере. Чтобы показать карточку другому человеку, передайте ему HTML-файл и номер займа. После публикации сайта кнопка скопирует прямую ссылку.</p>');return}
try{await navigator.clipboard.writeText(url);toast.textContent='Ссылка скопирована';setTimeout(()=>toast.textContent='',2400)}catch{prompt('Скопируйте ссылку',url)}
}
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}

let page
let kind=0,stage=0,limit=0
const titles={index:'Главная',projects:'Проекты',investors:'Инвесторам',risks:'Обеспечение и риски',borrowers:'Заёмщикам',partners:'Партнёрам',about:'О платформе',news:'Новости',blog:'Блог',docs:'Документы',contacts:'Контакты',login:'Личный кабинет'}
const href=k=>single?'#'+k:k==='register'?'login.html#register':k+'.html'
function go(k){location.href=href(k)}
const link=(k,t=titles[k],cls='')=>`<a href="${href(k)}" class="${cls}" ${page===k?'aria-current="page"':''}>${t}</a>`
const cta=(k,t,primary=true)=>link(k,t,'btn '+(primary?'solid':''))
const keys=Object.keys(titles)
const group=(...links)=>`<div class="group">${links.join('')}</div>`
const categories=[
 ['Правила и тарифы','Правила инвестиционной платформы','Тарифы и комиссии','Порядок рассмотрения обращений'],
 ['Инвесторам','Декларация о рисках','Договор с инвестором','Методика оценки проектов'],
 ['Заёмщикам','Договор с заёмщиком','Образец договора займа','Условия оформления залога'],
 ['Партнёрам','Условия партнёрской программы','Образец партнёрского договора'],
 ['Раскрытие информации','Реквизиты и реестр оператора','Годовые отчёты'],
 ['Персональные данные','Политика конфиденциальности','Согласие на обработку данных'],
 ['Архив','Предыдущие редакции документов']
]
function docs(){
 return intro('Документы','Проект перечня для согласования. После юридической проверки здесь появятся файлы и даты вступления в силу.')+
 '<div class="docLayout"><div class="docMenu">'+categories.map(([t],i)=>`<a href="${subUrl('docs','doc'+i)}">${t}</a>`).join('')+'</div><div>'+
 categories.map(([t,...items],i)=>`<div id="doc${i}" class="docBlock"><h2>${t}</h2>${items.map(x=>line(x,i===6?'Пока нет':'Готовится')).join('')}</div>`).join('')+link('contacts','Задать вопрос →')+'</div></div>'
}
const sections={
 projects:[['Идёт сбор'],['Профинансированы','funded'],['Погашены','paid']],
 investors:[['Как инвестировать'],['Калькулятор доходности','calc'],['Обеспечение и риски','','risks']],
 borrowers:[['Условия займа'],['Калькулятор займа','calc'],['Этапы финансирования','steps']],
 partners:[['Партнёрская программа'],['Агентам инвесторов','agents'],['Кредитным брокерам','brokers']],
 about:[['О компании'],['История проекта','history'],['Новости','','news'],['Блог','','blog'],['Контакты','','contacts']],
 docs:[['Все документы'],...categories.map(([t],i)=>[t,'doc'+i])]
}
const subUrl=(k,part)=>href(k)+(part?(single?'/':'#')+part:'')
function navigation(){
 return Object.entries(sections).map(([k,items])=>`<details class="navGroup" name="navSections"><summary class="${items.some(([, ,target])=>(target||k)===page)?'current':''}">${titles[k]}${arrow}</summary><div class="subnav">${items.map(([t,part,target])=>`<a href="${subUrl(target||k,part)}">${t}</a>`).join('')}</div></details>`).join('')
}
function closeNavigation(){
 document.querySelectorAll('.navGroup[open]').forEach(n=>n.open=false)
 document.getElementById('menu')?.classList.remove('open')
 document.getElementById('burger')?.setAttribute('aria-expanded','false')
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 const opened=document.querySelector('.navGroup[open]')
 if(opened){opened.open=false;opened.querySelector('summary').focus()}
 else closeNavigation()
 }
})
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!e.target.closest('nav')||a){
 closeNavigation()
 if(a&&a.href===location.href&&a.closest('nav')){e.preventDefault();route()}
 }
})
const header=()=>`<header><nav>${link('index','ВЗАЛОГ','logo')}
<div id="menu" class="links">${navigation()}</div>
<div class="navend"><button class="btn" id="burger" aria-controls="menu" aria-expanded="false" onclick="this.setAttribute('aria-expanded',document.getElementById('menu').classList.toggle('open'))">Меню</button>${cta('login','Войти')}</div></nav></header>`
function footer(){
 return `<footer><div class="foot"><div class="footlinks">${[['ВЗАЛОГ','index','about','contacts'],['Инвестиции','projects','investors','risks'],['Сотрудничество','borrowers','partners','login'],['Информация','news','blog','docs']].map(([title,...items])=>`<div><b>${title}</b>${items.map(k=>link(k)).join('')}</div>`).join('')}</div>Прототип для согласования. Данные и условия вымышлены. Регистрация и платежи отключены. Инвестиции связаны с риском потери средств.</div></footer>`
}
const intro=(title,text,buttons='')=>`<div class="intro"><div class="crumb">${page==='index'?'ВЗАЛОГ　 /　Прототип':link('index')+'　/　'+titles[page]}</div><h1>${title}</h1><p>${text}</p>${buttons}</div>`
const unit=(t,body)=>`<div class="section"><h2>${t}</h2>${body}</div>`
const cards=items=>`<div class="cols">${items.map(([t,d,k])=>k?`<a class="cardlink" href="${href(k)}"><h3>${t}</h3><p>${d}</p><span>Перейти →</span></a>`:`<div class="panel"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`
const faq=items=>items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')
const stages=['Идёт сбор','Профинансированы','Погашены']
const historyLots=[
 [1,0,8102,4000000,21,12,'Выплаты по графику'],
 [1,1,8091,6000000,24,18,'Просрочка 14 дней'],
 [2,2,7980,5000000,24,12,'Погашен в срок'],
 [2,0,7912,3000000,20,12,'Погашен в срок']
]
function archive(){
 const shown=historyLots.filter(([s,k])=>s===stage&&(!kind||k===kind-1))
 grid.innerHTML=shown.map(([s,k,id,sum,rate,term,status])=>`<article><div class="blank">Фото залога · № ${id}</div><div class="content"><small>${status}</small><h2>${lots[k].name}</h2>${line('Сумма займа',rub(sum))}${line('Ставка',rate+'% годовых')}${line('Срок',term+' мес.')}${line('Возвращено долга',rub(s===2?sum:0))}${s===2?line('Выплачено процентов',rub(sum*rate*term/1200)):line('Основной долг','В конце срока')}</div></article>`).join('')
 if(!shown.length)emptyGrid()
}
function emptyGrid(){grid.innerHTML='<div class="panel">По этим условиям проектов нет.<div class="actions"><button onclick="resetFilter()">Сбросить фильтры</button></div></div>'}
function resetFilter(){limit=0;document.getElementById('budget').value='0';render(0)}
function changeStage(i){
 stage=i
 document.querySelectorAll('.stages button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 document.getElementById('budget').hidden=i!==0
 resetFilter()
}
function listing(all=false){
 return `${all?`<div class="stages">${stages.map((s,i)=>`<button aria-pressed="${i===0}" onclick="changeStage(${i})">${s}</button>`).join('')}</div>`:'<div class="tools"><h2>Открыт сбор</h2>'+link('projects','Все проекты →')+'</div>'}
 <div class="filters"><div class="tabs" id="tabs"></div><select id="budget" aria-label="Минимальный вклад" onchange="limit=+this.value;render()" ${all?'':'hidden'}><option value="0">Любой минимальный вклад</option><option value="10000">До 10 000 ₽</option><option value="25000">До 25 000 ₽</option><option value="50000">До 50 000 ₽</option></select></div>
 <div class="notice">Демонстрационные сделки. Залог не гарантирует возврат денег. ${link('risks','Как оценить риск')}</div><div id="grid"></div>`
}
const questions=[['Что я получаю при инвестировании?','Право требовать возврат долга и проценты по условиям договора. Долю в недвижимости вы не приобретаете.'],['Как рассчитывается доход?','В примере проценты начисляются на вложенную сумму без капитализации. Налоги, комиссии и задержки платежей уменьшают фактический результат.'],['Что будет, если заёмщик не заплатит?','Возможны переговоры, изменение графика или взыскание. Срок и размер возврата зависят от договора, очередности требований и цены продажи залога. '+link('risks','Подробнее о рисках')]]
function audiences(){
 const offers=[
 ['investors','Инвесторам','Годовая ставка','до 25%','M3 8V6L18 2v5M5 7h15v14H5a2 2 0 0 1-2-2V6m18 6h-5a2 2 0 0 0 0 4h5z'],
 ['borrowers','Предпринимателям','Займы для бизнеса','до 40 млн ₽','M2 21h20M4 21V4h10v17m0-12h6v12M8 8h2m-2 4h2m-2 4h2'],
 ['partners','Партнёрам','Вознаграждение','до 50%','M5 19 19 5M10 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0']
 ]
 return '<section class="offers" aria-label="Условия для участников">'+offers.map(([key,title,label,value,path])=>
 link(key,`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="${path}"/></svg><b>${title}</b><span>${label}</span><strong>${value}</strong><em>Подробнее　→</em>`,'offer')).join('')+
 '<small>Условия приведены для примера. Доходность не гарантирована.</small></section>'
}
function home(){
 return intro('Инвестиции и займы под залог недвижимости','Выберите проект для инвестиций или привлеките финансирование для бизнеса.',group('<a class="btn solid" href="#gridtop">Выбрать проект ↓</a>',cta('register','Получить заём',false)))+
 '<div id="gridtop">'+listing()+'</div>'+audiences()+explain()+
 unit('Что обеспечивает заём',`<p>Если бизнес занимает 2,5 млн ₽ под залог дома стоимостью 6,25 млн ₽, сумма займа составляет 40% оценки. Этот показатель называется LTV. Цена продажи может быть ниже оценки.</p>${link('risks','Как проверить залог и оценить риски →')}`)+
 unit('О платформе',`<p>ВЗАЛОГ соединяет предпринимателей и инвесторов. Перед выбором проекта проверьте сведения об операторе и правила работы.</p>${group(link('about'),link('docs'),link('contacts'))}`)+unit('Частые вопросы',faq(questions))
}
function calculator(borrow=false){
 return `<div class="panel pale"><h2>${borrow?'Калькулятор займа':'Калькулятор доходности'}</h2>
 <p>Пример расчёта. Измените условия, чтобы сравнить суммы.</p>
 <label>Сумма, ₽<input id="principal" type="number" min="1" max="1000000000" value="${borrow?2500000:100000}" oninput="recalc()"></label>
 <div class="twos"><label>Ставка годовых, %<input id="percent" type="number" min="0" max="100" step="0.1" value="24" oninput="recalc()"></label>
 <label>Срок, мес.<input id="months" type="number" min="1" max="120" value="12" oninput="recalc()"></label></div>
 <div id="totals" aria-live="polite"></div><small>Проценты каждый месяц, возврат долга в конце срока. Расчёт без налогов и комиссий.</small></div>`
}
function recalc(){
 const fields=['principal','percent','months'].map(id=>document.getElementById(id))
 const [n,r,t]=fields.map(x=>x.valueAsNumber)
 const fee=n*r/1200
 totals.innerHTML=fields.some(f=>!f.value||!f.validity.valid)?'<p>Проверьте сумму, ставку (0–100%) и срок (1–120 месяцев).</p>':line('Проценты в месяц',rub(fee))+line(page==='borrowers'?'Переплата':'Доход за весь срок',rub(fee*t))+line(page==='borrowers'?'Всего к выплате':'Всего с возвратом долга',rub(n+fee*t))
}


function form(title,fields,action){
 return `<form class="panel" onsubmit="event.preventDefault();this.querySelector('output').textContent='Проверка пройдена. В прототипе данные не отправляются.'"><h2>${title}</h2><small>Демо-форма. Используйте вымышленные данные.</small>
 ${fields.map(([name,type])=>`<label>${name}${Array.isArray(type)?'<select>'+type.map(v=>'<option>'+v+'</option>').join('')+'</select>':type==='message'?'<textarea required rows="3"></textarea>':`<input required type="${type||'text'}" ${type==='number'?'min="1"':''}>`}</label>`).join('')}
 <label>Электронная почта<input type="email" placeholder="name@example.com" required></label>
 <button class="btn solid">${action}</button><output role="status"></output></form>`
}
const two=(left,right)=>`<div class="twos"><div>${left}</div><div>${right}</div></div>`
function investors(){
 return intro('Как инвестировать','Вы предоставляете бизнесу заём. Ставка и график выплат зависят от выбранного проекта.',group(cta('register','Зарегистрироваться в ЛК'),cta('projects','Выбрать проект',false),cta('risks','О рисках',false)))+
 two(`<h2>От выбора до выплат</h2><h3>01　Сравните проекты</h3><p>Смотрите на срок, доступный остаток и источник возврата. Сравните долг с оценкой залога.</p><h3>02　Изучите документы</h3><p>Проверьте договор, порядок оформления залога и комиссии. Вход в кабинет не подтверждает сделку.</p><h3>03　Подтвердите решение</h3><p>Для запуска предусмотрен отдельный шаг подтверждения в кабинете после проверки данных.</p><h3>04　Следите за платежами</h3><p>Сверяйте фактические поступления с графиком договора.</p>`,calculator())+
 unit('Выплаты, комиссии и налоги',faq([...questions,['Что проверить до подписания?','Уточните применимые тарифы, кто удерживает налог и какие документы потребуются для отчётности. '+link('docs')]]))
}
function risks(){
 return intro('Обеспечение и риски','Залог может уменьшить потери, но не исключает их. Заёмщик может задержать выплаты или не вернуть долг.')+
 two(`<h2>Что означает LTV</h2><p>Разделите сумму займа на рыночную оценку недвижимости. Чем выше доля, тем меньше запас на случай падения цены и расходов на взыскание.</p><p>Даже низкий LTV не показывает, достаточно ли у бизнеса денег для выплаты процентов.</p>`,
 `<div class="panel pale"><h3>Пример расчёта</h3>${line('Стоимость дома','6 250 000 ₽')}${line('Заём','2 500 000 ₽')}<div class="track"><div style="width:40%"></div></div>${line('LTV','40%')}<small>Оценка не фиксирует цену будущей продажи.</small></div>`)+
 unit('Что проверить',cards([['Заёмщик','Выручка, текущие обязательства и источник погашения долга.'],['Недвижимость','Собственник, дата оценки, обременения и очередь залога.'],['Договор','График выплат, досрочный возврат, полномочия по взысканию и расходы.']]))+
 unit('Если выплаты задерживаются',faq([questions[2],['Чем рискует инвестор при продаже залога?','Расходы на реализацию и требования с более высоким приоритетом могут сократить поступления. Часть вложений можно потерять.']]))+group(link('docs'),link('projects'))
}
function join(title,desc){
 return '<div class="panel pale"><h2>'+title+'</h2><p>'+desc+'</p>'+group(cta('register','Зарегистрироваться в ЛК'),link('login','Уже есть аккаунт? Войти'))+'</div>'
}
function borrowers(){
 return intro('Заём для бизнеса','Оцените нагрузку на бизнес и подготовьте сведения о недвижимости.',group(cta('register','Зарегистрироваться в ЛК')))+
 two(`<h2>Что понадобится</h2><h3>Бизнес</h3><p>Опишите деятельность, цель займа, текущую выручку и план возврата.</p><h3>Залог</h3><p>Укажите тип, регион и оценочную стоимость недвижимости. Подготовьте сведения о собственнике и обременениях.</p><h3>Документы</h3><p>Для проверки могут понадобиться отчётность, выписка из ЕГРН и отчёт оценщика. Документы передаются через личный кабинет.</p>`,calculator(true))+
 unit('Этапы финансирования',cards([['01　Регистрация','Зарегистрируйтесь в личном кабинете и укажите параметры займа.'],['02　Проверка','Обсудите оценку залога, ставку и документы.'],['03　Сбор','После согласования условий проект может быть размещён на витрине.']]))+
 two(join('Получить заём','Зарегистрируйтесь в личном кабинете, чтобы продолжить оформление.'),faq([['Какую сумму можно получить?','Решение зависит от финансового состояния бизнеса, оценки залога и условий сделки.'],['Можно ли вернуть заём раньше?','Условия досрочного погашения определяются договором.']]))
}

const journey=[
 ['Начало','Бизнес регистрируется в ЛК','Застройщику нужны материалы для двух домов. В личном кабинете он указывает сумму, срок, источник возврата и предлагает в залог готовый дом.','Заёмщик','Условия','ВЗАЛОГ','2 500 000 ₽','Сумма на 12 месяцев'],
 ['Проверка','Платформа проверяет сделку','Команда изучает выручку бизнеса, документы и оценку дома. Заём составляет 40% от оценки в 6,25 млн ₽. После одобрения условия появляются на витрине.','ВЗАЛОГ','Условия','Витрина','40% LTV','Отношение займа к оценке залога'],
 ['Сбор','Инвесторы выбирают сумму','Инвестор изучает документы и риски, затем подтверждает вложение в кабинете. В примере собрано 1 625 000 ₽ из 2 500 000 ₽.','Инвесторы','Вложения','Сбор средств','875 000 ₽','Осталось собрать'],
 ['Выдача','Бизнес получает деньги','Допустим, сбор завершился успешно. После оформления залога и выполнения условий договора застройщик получает деньги и закупает материалы.','Сбор средств','Выдача','Заёмщик','2 500 000 ₽','Сумма выдачи в примере'],
 ['Выплаты','Заёмщик возвращает долг','При вложении 100 000 ₽ под 24% годовых по графику полагается 2 000 ₽ в месяц. В конце срока возвращается основной долг. Возможны задержки и потери.','Заёмщик','Выплаты','Инвесторы','24 000 ₽','Проценты за год до налогов и комиссий']
]
function explain(){
 return unit('Как работает ВЗАЛОГ',`<div id="journey" class="panel">
 <div class="row"><small>Пример сделки № 9011 · Загородный дом</small><button class="btn" id="playback">Запустить</button></div>
 <div class="rail">${journey.map(([name],i)=>`<button onclick="manualStep(${i})" aria-label="Шаг ${i+1}. ${name}"><b>0${i+1}</b><span>${name}</span></button>`).join('')}</div>
 <div id="scene"></div>
 <div class="row flowFoot"><button class="btn" id="prevStep">← Назад</button><small id="counter"></small><button class="btn" id="nextStep">Далее →</button></div></div>
 <div class="group paths">${link('investors','Инвесторам →')}${link('borrowers','Заёмщикам →')}${link('partners','Партнёрская программа →')}</div>`)
}
let step=0,playing=false,flowTimer,observer
function playbackState(on){
 playing=on
 clearTimeout(flowTimer)
 playback.textContent=on?'Пауза':step===4?'Сначала':step?'Продолжить':'Запустить'
 document.getElementById('journey').classList.toggle('running',on)
 if(on)flowTimer=setTimeout(()=>{if(step===4)playbackState(false);else drawStep(step+1)},7500)
}
function drawStep(n){
 step=n
 const [,title,desc,from,transfer,to,value,caption]=journey[n]
 document.querySelectorAll('.rail button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 scene.innerHTML=`<div class="diagram"><div class="transfer"><b>${from}</b><span>${transfer}<i></i></span><b>${to}</b></div><strong>${value}</strong><small>${caption}</small></div><div><h3>${title}</h3><p>${desc}</p></div>`
 counter.textContent='Шаг '+(n+1)+' из 5'
 prevStep.disabled=!n
 nextStep.textContent=n===4?'Сначала ↺':'Далее →'
 playbackState(playing)
}
function manualStep(n){playing=false;drawStep(n)}
function initJourney(){
 manualStep(0)
 prevStep.onclick=()=>manualStep(step-1)
 nextStep.onclick=()=>manualStep((step+1)%5)
 let automatic=!matchMedia('(prefers-reduced-motion: reduce)').matches
 const box=document.getElementById('journey')
 box.addEventListener('click',()=>automatic=false,true)
 playback.onclick=()=>{if(step===4&&!playing)drawStep(0);playbackState(!playing)}
 observer=new IntersectionObserver(([entry])=>{
  if(!box.isConnected)return
  if(entry.intersectionRatio>=.45&&automatic){automatic=false;playbackState(true)}
  if(!entry.isIntersecting&&playing)playbackState(false)
 },{threshold:[0,.45]})
 observer.observe(box)
}
const programs=[
 ['Агентам инвесторов','Поделитесь персональной ссылкой на проект. Инвестор сам выбирает сумму и подтверждает решение.','Первое подтверждённое вложение нового инвестора','Сумма первого вложения','projects','Посмотреть проекты'],
 ['Кредитным брокерам','Помогите предпринимателю оценить условия и передайте ссылку на регистрацию. Данные и документы заёмщик предоставляет сам.','Фактическая выдача займа привлечённому бизнесу','Сумма выданного займа','borrowers','Условия для заёмщиков']
]
function programText(i){
 const [title,desc,event,base,key,label]=programs[i]
 return two(`<h3>${title}</h3><p>${desc}</p>${link(key,label+' →')}`,`<div class="panel pale"><b>Когда начисляется вознаграждение</b><p>${event}.</p><b>Как рассчитывается</b><p>${base} × ставка по договору.</p></div>`)
}
function selectProgram(i){
 document.querySelectorAll('#programs button').forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
 document.getElementById('programBody').innerHTML=programText(i)

}
function partners(){
 return intro('Партнёрская программа','Приводите инвесторов или помогайте бизнесу привлекать финансирование под залог недвижимости.',group(cta('register','Зарегистрироваться в ЛК')))+
 '<p class="notice">Проект условий для обсуждения. Основания начисления, ставки и сроки выплат требуют согласования.</p>'+
 `<div class="stages" id="programs">${programs.map(([name],i)=>`<button aria-pressed="${!i}" onclick="selectProgram(${i})">${name}</button>`).join('')}</div><div id="programBody" aria-live="polite">${programText(0)}</div>`+
 unit('Как стать партнёром',cards([['01　Зарегистрируйтесь','Выберите направление сотрудничества в личном кабинете.'],['02　Получите ссылку','Согласуйте условия договора и получите ссылку для приглашения клиентов.'],['03　Сверьте результат','После сделки проверьте реестр начислений и сумму выплаты по договору.']]))+
 two('<h2>Вопросы о программе</h2>'+faq([['Как закрепить клиента за собой?','В предлагаемой схеме клиент переходит по персональной ссылке и регистрируется. Срок закрепления и порядок учёта повторных обращений нужно указать в договоре.'],['Оплачивается ли регистрация клиента?','В этой модели комиссия начисляется после сделки. Если клиент только зарегистрировался, выплаты нет.'],['Когда поступит выплата?','Стороны сверяют сделки за расчётный период. Срок перечисления и порядок работы с отменёнными сделками определяет договор.']]),join('Стать партнёром','Перейдите в личный кабинет для регистрации и выбора направления.'))
}

function publications(type){
 const news=type==='news'
 const posts=news?[
 ['В карточках появился остаток сбора','Теперь рядом с суммой займа и собранными средствами видно, сколько ещё нужно собрать. Например, если из 2,5 млн ₽ собрано 1 625 000 ₽, остаток составит 875 000 ₽.', 'projects','Перейти к проектам'],
 ['Документы собраны в одном разделе','В меню можно сразу выбрать документы для инвестора, заёмщика или партнёра. В прототипе показан предварительный перечень.', 'docs','Посмотреть перечень']
 ]:[
 ['Как читать LTV в карточке займа','Разделите сумму займа на оценку залога. При займе 2,5 млн ₽ и оценке 6,25 млн ₽ получится 40%. При взыскании имущество могут продать дешевле оценки. Учитывайте также расходы на продажу.', 'risks','Разобраться в рисках'],
 ['Как рассчитать проценты за месяц','Для займа с равными ежемесячными выплатами процентов и возвратом долга в конце срока умножьте вложение на годовую ставку и разделите на 12. При 100 000 ₽ и 24% годовых получится 2 000 ₽ до налогов и комиссий. Выплаты не гарантированы.', 'investors','Перейти к условиям']
 ]
 return intro(titles[type],news?'Обновления платформы. Примеры новостей для прототипа.':'Разбираем условия займов на примерах.')+
 group(link('news'),link('blog'))+posts.map(([title,text,k,label])=>unit(title,'<p>'+text+'</p>'+link(k,label+' →'))).join('')
}
function about(){
 return intro('О платформе','ВЗАЛОГ — проект краудлендинговой платформы для финансирования бизнеса под залог недвижимости.')+
 two('<div class="blank">Фотография команды</div>','<h2>Команда и оператор</h2><p>Заёмщики привлекают средства для бизнеса, инвесторы выбирают проекты. В карточке можно изучить залог, источник возврата и условия выплат.</p><p>Перед запуском здесь появятся сведения о руководителях, юридическом лице и подтверждённая запись в реестре Банка России.</p>'+link('docs','Документы и раскрытие информации →'))+
 unit('История проекта',cards([['Концепция','Витрина займов с открытой информацией об обеспечении.'],['Сегодня','Согласование структуры и проверка пользовательских сценариев.'],['Следующий этап','Подготовка правил, кабинетов и первой публикации проектов.']]))+group(link('contacts'))
}
function contacts(){
 return intro('Контакты','Выберите тему обращения. В прототипе форма проверяет заполнение полей.')+
 two('<h2>Связаться с командой</h2><p>Телефон, почта, адрес и часы работы появятся после подтверждения контактов оператора.</p>'+faq([['Вопрос по проекту','Укажите номер займа. Не включайте в сообщение пароли или паспортные данные.'],['Обращение или жалоба','Укажите дату события и опишите ситуацию. Официальный порядок рассмотрения будет опубликован в документах.']])+link('docs'),form('Задать вопрос',[['Тема',['Инвестиции','Получение займа','Партнёрство','Обращение или жалоба']],['Имя'],['Сообщение','message']],'Проверить обращение'))
}
const pages={index:home,projects:()=>intro('Проекты','Сравните открытые сборы и посмотрите, как исполнялись предыдущие сделки.')+listing(true),investors,risks,borrowers,partners,about,news:()=>publications('news'),blog:()=>publications('blog'),docs,contacts,login:()=>location.hash==='#register'?
 `<div class="login"><small>ВЗАЛОГ · Личный кабинет</small><h1>Регистрация</h1><p>Здесь начнётся регистрация в личном кабинете. В прототипе создание аккаунта отключено.</p>${link('login','Уже есть аккаунт? Войти')}${link('index','← На главную')}</div>`:
 '<div class="login"><h1>Личный кабинет</h1><label>Логин<input type="text" autocomplete="off"></label><label>Пароль<input type="password" autocomplete="off"></label>'+link('register','Зарегистрироваться')+link('index','← На главную')+'</div>'}
function route(){
 const [key,sub]=location.hash.slice(1).split('/')
 const part=single?sub:key
 if(['gridtop'].includes(key)&&document.getElementById(key)){document.getElementById(key).scrollIntoView();return}
 clearTimeout(flowTimer);observer?.disconnect()
 if(modal.open)modal.close()
 page=key==='register'?'login':single&&keys.includes(key)?key:initial
 if(key.startsWith('lot-'))page='projects'
 kind=0;stage=0;limit=0
 document.title=titles[page]+' · ВЗАЛОГ'
 root.innerHTML=page==='login'?pages.login():header()+'<main>'+pages[page]()+'</main>'+footer()
 if(document.getElementById('grid'))render(0)
 if(page==='index')initJourney()
 if(document.getElementById('principal'))recalc()
 window.scrollTo(0,0)
 if(page==='projects'&&['paid','funded'].includes(part))changeStage(part==='paid'?2:1)
 if(page==='partners'&&['agents','brokers'].includes(part))selectProgram(part==='brokers'?1:0)
 const target=part==='calc'?document.getElementById('principal')?.closest('.panel'):
 part==='steps'||part==='history'?document.querySelector('main .section'):
 ['agents','brokers'].includes(part)?document.getElementById('programs'):
 /^doc[0-6]$/.test(part)?document.getElementById(part):null
 target?.scrollIntoView()
 const l=lots.find(l=>'lot-'+l.id===key)
 if(l)details(l.i)
}
modal.onclose=()=>{if(location.hash.startsWith('#lot-'))location.hash=single?'projects':''}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a&&['#gridtop'].includes(a.getAttribute('href'))){e.preventDefault();document.querySelector(a.getAttribute('href')).scrollIntoView()}
})
window.onhashchange=route
route()

