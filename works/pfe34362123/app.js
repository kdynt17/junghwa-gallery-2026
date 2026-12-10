(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const today = new Date();
  const keyDate = (date = today) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  const prettyDate = date => new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'long'}).format(date);
  const storage = { tasks:'haruon_tasks_v1', records:'haruon_records_v1', schedule:'haruon_schedule_v1', plans:'haruon_plans_v1', deadlines:'haruon_deadlines_v1' };
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  let tasks = read(storage.tasks, []);
  let plans = read(storage.plans, []);
  let deadlines = read(storage.deadlines, []);
  let records = read(storage.records, {});
  let schedule = read(storage.schedule, null);
  let calendarCursor = new Date(today.getFullYear(),today.getMonth(),1), selectedDate=keyDate();
  let filter = 'all', timerInterval = null, timerElapsed = 0, timerRecordedElapsed = 0, timerRunning = false, timerStartedAt = 0, toastTimeout;
  const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
  const safe = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const save = () => localStorage.setItem(storage.tasks, JSON.stringify(tasks));
  const ensureRecord = () => { records[keyDate()] ??= {study:0,done:0}; localStorage.setItem(storage.records,JSON.stringify(records)); };
  const showToast = message => { const el=$('#toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toastTimeout); toastTimeout=setTimeout(()=>el.classList.remove('show'),2300); };
  $('#today-date').textContent = new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'short'}).format(today);
  ['#plan-date','#records-date'].forEach(s=>$(s).textContent=prettyDate(today));

  function taskHTML(task, card=false){
    const due=task.due?` · ${task.due.slice(5).replace('-','/')}`:'';
    const priority=task.priority==='높음'?'<span class="priority high">● 우선</span>':'';
    return `<div class="${card?'task-card':'task-row'} ${task.done?'is-done':''}" data-id="${safe(task.id)}"><button class="check-btn ${task.done?'checked':''}" data-check="${safe(task.id)}" aria-label="${task.done?'완료 취소':'완료 체크'}">${task.done?'✓':''}</button><div class="task-main"><div class="task-title">${safe(task.title)}</div><div class="task-meta"><span class="subject-tag">${safe(task.subject)}</span><span>${task.duration}분${due}</span>${priority}</div></div><span class="task-time">${task.duration}분</span>${card?`<button class="task-delete" data-delete="${safe(task.id)}" aria-label="할 일 삭제">×</button>`:''}</div>`;
  }
  function renderTasks(){
    const active=tasks.filter(t=>!t.done), done=tasks.filter(t=>t.done), all=$('#all-task-list');
    $('#home-task-list').innerHTML=tasks.length?tasks.slice(0,4).map(t=>taskHTML(t)).join(''):'<div class="empty-copy">아직 할 일이 없어요. 오늘 할 일을 추가해볼까요?</div>';
    all.innerHTML=tasks.filter(t=>filter==='all'||(filter==='active'?!t.done:t.done)).map(t=>taskHTML(t,true)).join('');
    $('#tasks-empty').classList.toggle('show',tasks.length===0);
    $('#task-count-badge').textContent=active.length;
    $('#remaining-count').textContent=active.length;
    $('#next-task-copy').textContent=active[0]?`${active[0].subject} · ${active[0].title}`:'할 일을 추가해 보세요';
    $('#filter-all').textContent=tasks.length; $('#filter-active').textContent=active.length; $('#filter-done').textContent=done.length;
    const rate=tasks.length?Math.round(done.length/tasks.length*100):0;
    $('#completion-rate').textContent=rate; $('#completion-bar').style.width=`${rate}%`;
    $('#record-rate').innerHTML=`${rate}<small>%</small>`;
    $$('.filter-chip').forEach(b=>b.classList.toggle('selected',b.dataset.filter===filter));
    renderPlan();
    renderCalendar();
  }
  function renderPlan(){
    const list=$('#plan-list'), ordered=[...plans].sort((a,b)=>(a.time||'23:59').localeCompare(b.time||'23:59'));
    $('#recommend-btn').textContent=ordered.some(p=>p.sourceTaskId)?'↻ 계획 다시 추천':'✦ 계획 추천받기';
    $('#plan-empty').classList.toggle('show',ordered.length===0); list.style.display=ordered.length?'block':'none';
    list.innerHTML=ordered.map((p,i)=>{const task=tasks.find(t=>t.id===p.sourceTaskId);const due=p.due||task?.due;const detail=due?`마감 ${due.replaceAll('-','/')}`:(p.sourceTaskId?'할 일에서 추천':'공부 계획');return `<div class="plan-item"><span class="plan-time">${safe(p.time||'--:--')}</span><span class="plan-num">${i+1}</span><div class="plan-copy"><b>${safe(p.title)}</b><small>${safe(p.subject)} · ${safe(detail)}</small></div><span class="plan-duration">${Number(p.duration)}분</span><button class="plan-delete" data-plan-delete="${safe(p.id)}" aria-label="계획 삭제">×</button></div>`}).join('');
  }
  function deletePlan(id){plans=plans.filter(p=>p.id!==id);localStorage.setItem(storage.plans,JSON.stringify(plans));renderPlan();showToast('공부 계획을 삭제했어요.');}
  function recommendPlans(){const remaining=tasks.filter(t=>!t.done).sort((a,b)=>(a.priority==='높음'?-1:0)-(b.priority==='높음'?-1:0)||(a.due||'9999').localeCompare(b.due||'9999'));if(!remaining.length){showToast('계획에 넣을 미완료 할 일을 먼저 추가해 주세요.');return;}const otherPlans=plans.filter(p=>!p.sourceTaskId);let start=16*60+30;for(const p of otherPlans){const [h,m]=(p.time||'16:30').split(':').map(Number);start=Math.max(start,h*60+m+Number(p.duration||0)+10);}plans=[...otherPlans,...remaining.map(task=>{const plan={id:uid(),title:task.title,subject:task.subject,duration:Number(task.duration),time:`${String(Math.floor(start/60)%24).padStart(2,'0')}:${String(start%60).padStart(2,'0')}`,due:task.due,sourceTaskId:task.id};start+=Number(task.duration)+10;return plan;})];localStorage.setItem(storage.plans,JSON.stringify(plans));renderPlan();showToast('미완료 할 일과 마감일을 기준으로 계획을 다시 만들었어요!');}
  function renderRecords(){
    ensureRecord(); const week=[]; const mondayOffset=(today.getDay()+6)%7;
    for(let i=0;i<7;i++){const d=new Date(today);d.setDate(today.getDate()-mondayOffset+i);const k=keyDate(d);week.push({label:['월','화','수','목','금','토','일'][i],study:records[k]?.study||0,today:k===keyDate()});}
    const total=week.reduce((n,d)=>n+d.study,0); $('#weekly-total').textContent=`${total}분`; $('#record-week').innerHTML=`${total}<small>분</small>`;
    $('#record-done').innerHTML=`${week.reduce((n,d)=>n+(records[keyDate(new Date(today.getFullYear(),today.getMonth(),today.getDate()-mondayOffset+week.indexOf(d)))]?.done||0),0)}<small>개</small>`;
    $('#study-total').textContent=records[keyDate()]?.study||0;
    const max=Math.max(60,...week.map(d=>d.study));
    $('#study-chart').innerHTML=`<div class="chart-y"><span>${Math.ceil(max/30)*30}</span><span>${Math.ceil(max/30)*20}</span><span>${Math.ceil(max/30)*10}</span><span>0</span></div><div class="chart-plot"><div class="chart-bars">${week.map(d=>`<div class="chart-col ${d.today?'today':''}"><div class="chart-bar" style="height:${Math.max(2,d.study/max*100)}%" title="${d.study}분"></div><span>${d.label}</span></div>`).join('')}</div></div>`;
  }
  const defaultSchedule=[['국어','영어','수학','과학','사회'],['수학','체육','국어','영어','미술'],['영어','사회','과학','수학','음악'],['과학','국어','영어','체육','수학'],['사회','수학','미술','국어','창체']];
  function renderSchedule(){
    const data=schedule||defaultSchedule, days=['월','화','수','목','금'], times=['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00'];
    let html='<div class="tt-head"></div>'+days.map(d=>`<div class="tt-head">${d}요일</div>`).join('');
    times.forEach((time,row)=>{html+=`<div class="tt-time">${time}</div>`;days.forEach((_,col)=>{let subject=data[col]?.[row]||'';if(row===3)subject='점심시간';if(row===7)subject='하교';const cl=subject==='점심시간'||subject==='하교'?'accent':(['미술','음악','체육','창체'].includes(subject)?'purple':'');html+=`<div class="${subject?'tt-class '+cl:'tt-cell'}">${safe(subject)}</div>`})});$('#timetable-grid').innerHTML=html;
  }
  function renderCalendar(){
    const year=calendarCursor.getFullYear(),month=calendarCursor.getMonth(),monthStart=new Date(year,month,1),offset=monthStart.getDay(),monthDays=new Date(year,month+1,0).getDate();
    $('#calendar-month').textContent=new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'long'}).format(monthStart);
    const weekdays=['일','월','화','수','목','금','토'];let html=weekdays.map((d,i)=>`<div class="calendar-weekday ${i===0?'sunday':''} ${i===6?'saturday':''}">${d}</div>`).join('');
    for(let i=0;i<42;i++){const day=i-offset+1;const d=new Date(year,month,day);const key=keyDate(d);const isCurrentMonth=day>0&&day<=monthDays;const hasTask=tasks.some(t=>t.due===key);const hasEvent=deadlines.some(e=>e.date===key);html+=`<button class="calendar-day ${isCurrentMonth?'':'outside'} ${key===keyDate()?'is-today':''} ${key===selectedDate?'selected':''}" data-calendar-day="${key}" ${isCurrentMonth?'':'disabled'}><span>${d.getDate()}</span><i class="day-dots">${hasTask?'<b class="task-dot"></b>':''}${hasEvent?'<b class="event-dot"></b>':''}</i></button>`;}
    $('#calendar-grid').innerHTML=html;
    const picked=new Date(`${selectedDate}T00:00:00`);$('#selected-date-title').textContent=new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'long'}).format(picked);
    const dueTasks=tasks.filter(t=>t.due===selectedDate);const dayEvents=deadlines.filter(e=>e.date===selectedDate);
    const entries=[...dueTasks.map(t=>`<div class="calendar-entry"><span class="entry-mark task-mark">할 일</span><div><b>${safe(t.title)}</b><small>${safe(t.subject)} · 할 일 마감</small></div></div>`),...dayEvents.map(e=>`<div class="calendar-entry"><span class="entry-mark event-mark">일정</span><div><b>${safe(e.title)}</b><small>직접 기록한 마감일</small></div><button class="deadline-delete" data-deadline-delete="${safe(e.id)}" aria-label="마감일 삭제">×</button></div>`)];
    $('#calendar-day-list').innerHTML=entries.length?entries.join(''):'<div class="calendar-no-entry">이 날짜에 등록된 마감일이 없어요.</div>';
    $('#deadline-date').value=selectedDate;
  }
  function openDeadlineModal(){const modal=$('#deadline-modal');$('#deadline-date').value=selectedDate;modal.classList.add('open');modal.setAttribute('aria-hidden','false');setTimeout(()=>$('#deadline-title').focus(),60);}
  function closeDeadlineModal(){const modal=$('#deadline-modal');modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}
  function saveDeadline(form){const event={id:uid(),title:$('#deadline-title').value.trim(),date:$('#deadline-date').value};if(!event.title||!event.date)return;deadlines.push(event);localStorage.setItem(storage.deadlines,JSON.stringify(deadlines));selectedDate=event.date;calendarCursor=new Date(`${event.date}T00:00:00`);renderCalendar();form.reset();closeDeadlineModal();showToast('마감일을 캘린더에 기록했어요.');}
  function deleteDeadline(id){deadlines=deadlines.filter(e=>e.id!==id);localStorage.setItem(storage.deadlines,JSON.stringify(deadlines));renderCalendar();showToast('캘린더 기록을 삭제했어요.');}
  function addTask(form){const task={id:uid(),title:$('#task-title').value.trim(),subject:$('#task-subject').value,duration:Number($('#task-duration').value),due:$('#task-due').value,priority:$('#task-priority').value,done:false,created:keyDate()};if(!task.title)return;tasks.unshift(task);save();renderTasks();form.reset();$('#task-modal').classList.remove('open');$('#task-modal').setAttribute('aria-hidden','true');showToast('할 일을 추가했어요. 하나씩 해봐요!');}
  function toggleTask(id){const t=tasks.find(x=>x.id===id);if(!t)return;t.done=!t.done;if(t.done){ensureRecord();records[keyDate()].done=(records[keyDate()].done||0)+1;localStorage.setItem(storage.records,JSON.stringify(records));}save();renderTasks();renderRecords();showToast(t.done?'잘했어요! 할 일을 완료했어요.':'완료를 취소했어요.');}
  function deleteTask(id){tasks=tasks.filter(t=>t.id!==id);save();renderTasks();showToast('할 일을 삭제했어요.');}
  function go(view){const titles={home:'오늘의 대시보드',plan:'공부 계획',tasks:'할 일 목록',calendar:'마감일 캘린더',timetable:'시간표',records:'나의 기록'};$$('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${view}`));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));$('#crumb-title').textContent=titles[view];if(view==='records')renderRecords();if(view==='calendar')renderCalendar();window.scrollTo({top:0,behavior:'smooth'});}
  function currentElapsed(){return timerElapsed+(timerRunning?Math.floor((Date.now()-timerStartedAt)/1000):0);}
  function commitTimer(){const seconds=currentElapsed(),delta=seconds-timerRecordedElapsed;if(delta>0){ensureRecord();const record=records[keyDate()];record.studySeconds=(record.studySeconds??(record.study||0)*60)+delta;record.study=Math.floor(record.studySeconds/60);localStorage.setItem(storage.records,JSON.stringify(records));timerRecordedElapsed=seconds;renderRecords();}}
  function setTimer(){const elapsed=currentElapsed(),h=Math.floor(elapsed/3600),m=Math.floor(elapsed%3600/60),s=elapsed%60;$('#timer-display').textContent=`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;$('#timer-mode').textContent='공부 경과 시간';$('#timer-ring').style.strokeDashoffset=490*(1-(elapsed%3600)/3600);$('#timer-toggle').innerHTML=timerRunning?'일시정지 <span>Ⅱ</span>':'시작하기 <span>▶</span>';$('.focus-status').classList.toggle('running',timerRunning);$('.focus-status').innerHTML=timerRunning?'<i></i> 기록 중':'<i></i> 준비';}
  function tick(){setTimer();}
  $$('.nav-item').forEach(b=>b.addEventListener('click',()=>go(b.dataset.view)));
  $$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
  $$('[data-open-add]').forEach(b=>b.addEventListener('click',()=>{$('#task-modal').classList.add('open');$('#task-modal').setAttribute('aria-hidden','false');setTimeout(()=>$('#task-title').focus(),60)}));
  $('#modal-close').addEventListener('click',()=>{$('#task-modal').classList.remove('open');$('#task-modal').setAttribute('aria-hidden','true')});
  $('#task-modal').addEventListener('click',e=>{if(e.target.id==='task-modal'){$('#task-modal').classList.remove('open');$('#task-modal').setAttribute('aria-hidden','true')}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#task-modal').classList.remove('open');$('#task-modal').setAttribute('aria-hidden','true');closeDeadlineModal()}});
  $('#task-form').addEventListener('submit',e=>{e.preventDefault();addTask(e.currentTarget)});
  document.addEventListener('click',e=>{const check=e.target.closest('[data-check]');if(check)toggleTask(check.dataset.check);const del=e.target.closest('[data-delete]');if(del)deleteTask(del.dataset.delete);const planDel=e.target.closest('[data-plan-delete]');if(planDel)deletePlan(planDel.dataset.planDelete);const day=e.target.closest('[data-calendar-day]');if(day){selectedDate=day.dataset.calendarDay;renderCalendar()}const deadlineDel=e.target.closest('[data-deadline-delete]');if(deadlineDel)deleteDeadline(deadlineDel.dataset.deadlineDelete)});
  $$('.filter-chip').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;renderTasks()}));
  $('#recommend-btn').addEventListener('click',recommendPlans);
  $('#calendar-prev').addEventListener('click',()=>{calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()-1,1);renderCalendar()});
  $('#calendar-next').addEventListener('click',()=>{calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()+1,1);renderCalendar()});
  $('#calendar-today').addEventListener('click',()=>{calendarCursor=new Date(today.getFullYear(),today.getMonth(),1);selectedDate=keyDate();renderCalendar()});
  $('#calendar-add').addEventListener('click',openDeadlineModal);$('#calendar-add-day').addEventListener('click',openDeadlineModal);
  $('#deadline-close').addEventListener('click',closeDeadlineModal);
  $('#deadline-modal').addEventListener('click',e=>{if(e.target.id==='deadline-modal')closeDeadlineModal()});
  $('#deadline-form').addEventListener('submit',e=>{e.preventDefault();saveDeadline(e.currentTarget)});
  $('#timer-toggle').addEventListener('click',()=>{if(timerRunning){timerElapsed=currentElapsed();timerRunning=false;timerStartedAt=0;clearInterval(timerInterval);commitTimer();showToast('공부 시간을 기록했어요.');}else{timerRunning=true;timerStartedAt=Date.now();timerInterval=setInterval(tick,250);setTimer();}});
  $('#timer-reset').addEventListener('click',()=>{if(timerRunning){timerElapsed=currentElapsed();timerRunning=false;timerStartedAt=0;clearInterval(timerInterval);}commitTimer();timerElapsed=0;timerRecordedElapsed=0;setTimer();showToast('스톱워치를 초기화했어요. 공부 기록은 보관했어요.');});
  $('#notify-btn').addEventListener('click',()=>showToast('현재 등록된 알림이 없어요. 마감일을 설정해 두면 놓치지 않아요!'));
  $('#edit-schedule').addEventListener('click',()=>{const current=schedule||defaultSchedule;const value=prompt('월요일 시간표를 쉼표로 구분해 입력해 주세요.\n예: 국어,영어,수학,과학,사회',current[0].join(','));if(value===null)return;const row=value.split(',').map(v=>v.trim()).filter(Boolean);if(row.length<3){showToast('과목을 3개 이상 입력해 주세요.');return}schedule=[...current];schedule[0]=row;localStorage.setItem(storage.schedule,JSON.stringify(schedule));renderSchedule();showToast('월요일 시간표를 수정했어요.')});
  ensureRecord();renderTasks();renderRecords();renderSchedule();renderCalendar();setTimer();
})();
