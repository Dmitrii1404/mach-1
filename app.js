const $=q=>document.querySelector(q)
const areas=[
 ['Аэродинамика','Сравни две формы крыла в симуляторе. Отметь, как меняется дальность планирования при одинаковой начальной высоте.'],
 ['Программирование','Подключи джойстик к симулятору «Горизонт». Напиши функцию, которая переводит отклонение ручки в поворот модели.'],
 ['Конструирование','Собери виртуальный каркас планера «Стриж-01» по чертежу. Вместе с наставником проверь, стыкуются ли детали.'],
 ['Искусственный интеллект','Разметь горизонт на кадрах учебного полёта. Сравни свои отметки с линией, которую нашла нейросеть.']
]
const models=[
 ['Стриж-01','Учебный планер','Сравниваем сменные крылья на одном планере. Команда делает эскизы, собирает модели и ведёт журнал испытаний.',2],
 ['Горизонт','Симулятор полёта','На виртуальном аэродроме учимся держать высоту и заходить на посадку. Программисты связывают движения джойстика с поведением модели.',1],
 ['Вектор','Система телеметрии','Собираем показания датчиков в одном окне. По графикам скорости и высоты разбираем каждый полёт и проверяем расчёты.',0]
]
const events=[['Вт · 18:00','Знакомство с бюро',0],['Чт · 17:30','Мастерская планеров',2],['Сб · 13:00','Полёт в симуляторе',1]]
const crew=[['Дмитрий Сидоров','Руководитель бюро'],['Эдуард Магомедов','Программист'],['Кирилл Таланкин','Конструктор'],['Федор Скрипачев','Специалист по моделированию']]
const modal=$('dialog')
function show(tag,title,body){
 $('#content').innerHTML='<small>'+tag+'</small><h2 id="title">'+title+'</h2>'+body
 if(!modal.open)modal.showModal()
 $('#close').focus()
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal){
 const r=modal.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
}}
function join(i=0,meeting=''){
 show('Учебная заявка',meeting||'Вступить в команду','<p>Пример записи в бюро. Данные не сохраняются и никуда не отправляются.</p><form><label>Направление<select>'+areas.map(([name],j)=>'<option '+(i===j?'selected':'')+'>'+name+'</option>').join('')+'</select></label><label>Опыт<select><option>Начинаю с нуля</option><option>Уже делал проекты</option></select></label><button class="orange">Подтвердить выбор ↗</button></form>')
 $('form').onsubmit=e=>{
  e.preventDefault()
  const [area,experience]=$('form').querySelectorAll('select')
  show('Демонстрация завершена','Выбор готов!','<p>'+area.value+' · '+experience.value+'</p><p>'+(meeting||'Знакомство с бюро · Вт · 18:00')+'</p><p>Это пример подтверждения. Реальной записи нет.</p><button class="orange">Готово</button>')
  $('#content button').onclick=()=>modal.close()
 }
}
document.querySelectorAll('.join').forEach(b=>b.onclick=()=>join())
const parts=[['Крыло','Под прозрачной обшивкой видны поперечные рёбра — нервюры. Они задают форму профиля крыла.'],['Двигатель','Через вырез в корпусе видно рабочее колесо компрессора. Его лопатки сжимают воздух перед камерой сгорания.'],['Кабина','Тёмный прозрачный купол над креслом пилота называется фонарём. В симуляторе мы проверяем, какие участки полосы видны из кабины.']]
document.querySelectorAll('.pin').forEach((b,i)=>b.onclick=()=>show('Модель 01 / Деталь 0'+(i+1),parts[i][0],'<p>'+parts[i][1]+'</p>'))
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 $('.hero').onpointermove=e=>$('.air img').style.transform='translate('+(e.clientX/innerWidth-.5)*16+'px,'+(e.clientY/innerHeight-.5)*14+'px)'
 $('.hero').onpointerleave=()=>$('.air img').style.transform=''
}
function choose(i){
 document.querySelectorAll('#options button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('#task').innerHTML='<small>Первая задача / 0'+(i+1)+'</small><p>'+areas[i][1]+'</p><button class="dark">Выбрать направление ↗</button>'
 $('#task button').onclick=()=>join(i)
}
areas.forEach(([name],i)=>{
 const b=document.createElement('button')
 b.innerHTML=name+' <b>→</b>';b.onclick=()=>choose(i);$('#options').append(b)
})
choose(0)
models.forEach(([name,type,desc,i],j)=>{
 const b=document.createElement('button')
 b.className='card'
 b.innerHTML='<div class="model" style="background-position:'+j*50+'% center"></div><h3>'+name+' <b>↗</b></h3><p>'+type+'</p>'
 b.onclick=()=>{
  show(type,name,'<p>'+desc+'</p><button class="orange">Вступить в команду ↗</button>')
  $('#content button').onclick=()=>join(i)
 }
 $('#models').append(b)
})
events.forEach(([time,name,i])=>{
 const row=document.createElement('div')
 row.className='event'
 row.innerHTML='<span>'+time+'</span><strong>'+name+'</strong><button class="dark">Записаться ↗</button>'
 row.querySelector('button').onclick=()=>join(i,name+' · '+time)
 $('#agenda').append(row)
})
$('.people').innerHTML=crew.map(([name,job],i)=>'<div><div class="avatar" style="background-position-x:'+i*100/3+'%"></div><strong>'+name+'</strong><p>'+job+'</p></div>').join('')
function toggle(open){
 $('nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').textContent=open?'×':'☰'
}
$('#menu').onclick=()=>toggle(!$('nav').classList.contains('open'))
$('nav').onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
