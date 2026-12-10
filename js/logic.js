// IT Roles — Premium Engine v2.0
// Compatible with the existing 30-slide HTML and CSS.
import Reveal from 'reveal.js';
import 'reveal.js/reveal.css';
import '../css/style.css';

const $ = id => document.getElementById(id);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const on = (id, event, fn) => $(id)?.addEventListener(event, fn);
const text = (id, value) => { if ($(id)) $(id).textContent = value; };
const normalize = value => String(value).normalize('NFKC').toLowerCase().replace(/ё/g,'е');
function shuffle(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 700px) and (orientation: portrait)');
const storage = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem('it-roles:'+key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem('it-roles:'+key, JSON.stringify(value)); } catch {} }
};
function element(tag, value, cls) {
  const el = document.createElement(tag);
  if (value != null) el.textContent = value;
  if (cls) el.className = cls;
  if (tag === 'button') el.type = 'button';
  return el;
}
function chips(id, values) { $(id)?.replaceChildren(...values.map(v => element('span',v,'chip'))); }
function toast(message) {
  const el = element('div',message,'toast');
  el.setAttribute('role','status');
  $('toast-container')?.append(el);
  setTimeout(() => el.remove(), 2400);
}
let sound = storage.get('sound',false) === true;
let audio;
function beep(freq=440) {
  if (!sound) return;
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audio ??= new Audio();
    if (audio.state === 'suspended') audio.resume().catch(()=>{});
    const oscillator = audio.createOscillator(), gain = audio.createGain();
    const t = audio.currentTime;
    oscillator.frequency.value = freq;
    gain.gain.setValueAtTime(.025,t);
    gain.gain.exponentialRampToValueAtTime(.001,t+.09);
    oscillator.connect(gain); gain.connect(audio.destination);
    oscillator.start(t); oscillator.stop(t+.1);
  } catch {}
}
const themes = ['dark','light','aurora'];
const themeLabels = {dark:'Тёмная',light:'Светлая',aurora:'Северное сияние'};
let theme = storage.get('theme','dark');
if (!themes.includes(theme)) theme = 'dark';
function applyTheme() { document.documentElement.dataset.theme = theme; storage.set('theme',theme); $('btn-theme')?.setAttribute('title',`Тема: ${themeLabels[theme]}`); }
function applySound() { $('btn-sound')?.setAttribute('aria-pressed',String(sound)); storage.set('sound',sound); }
applyTheme(); applySound();
on('btn-theme','click',()=>{ theme=themes[(themes.indexOf(theme)+1)%themes.length]; applyTheme(); toast(`Тема: ${themeLabels[theme]}`); });
on('btn-sound','click',()=>{sound=!sound;applySound();beep();toast(sound?'Звук включён':'Звук выключен');});
on('btn-fullscreen','click',async()=>{try {if(document.fullscreenElement) await document.exitFullscreen(); else if(document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen(); else toast('Полноэкранный режим недоступен');} catch {toast('Полноэкранный режим недоступен');}});
const slides = $$('.reveal .slides > section');
const chapters = {intro:'Введение',foundation:'Основы',product:'Продукт',design:'Аналитика и дизайн',engineering:'Разработка',quality:'Качество',operations:'Инфраструктура','data-ai':'Данные и ИИ',interactive:'Практикум',solo:'Solo Development',practice:'Практика',final:'Итоги'};
const deck = new Reveal(document.querySelector('.reveal'), {width:1280,height:800,margin:.035,hash:true,controls:false,progress:false,center:true,transition:reduced.matches?'none':'slide',keyboardCondition: e => !document.querySelector('dialog[open]') && !e.target.closest?.('input,textarea,select,button,[contenteditable]')});
function goto(id) { const index=slides.findIndex(s=>s.id===id); if(index>=0) deck.slide(index); }
function dialog(id) { const el=$(id); if(el && !el.open) el.showModal(); }
on('btn-menu','click',()=>dialog('navigation-dialog'));
on('btn-glossary','click',()=>dialog('glossary-dialog'));
$$('[data-close-dialog]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.closeDialog)?.close()));
$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>goto(b.dataset.goto)));
on('btn-prev','click',()=>deck.prev()); on('btn-next','click',()=>deck.next());
slides.forEach((s,i)=>{const b=element('button',`${String(i+1).padStart(2,'0')} · ${s.querySelector('h1,h2')?.textContent.trim()||s.id}`); b.dataset.target=s.id;b.addEventListener('click',()=>{$('navigation-dialog')?.close();goto(s.id);});$('navigation-list')?.append(b);});
function updateSlide() {
 const s=deck.getCurrentSlide(); if(!s)return;
 const i=slides.indexOf(s);
 if(s.id !== 'lifecycle') stopLifecycle();
 if(s.id !== 'fullstack') requestGeneration++;
 text('slide-counter',`${String(i+1).padStart(2,'0')} / ${slides.length}`);
 text('current-chapter',chapters[s.dataset.chapter]||s.dataset.chapter||'');
 document.documentElement.dataset.accent=s.dataset.accent||'blue';
 const percent=100*(i+1)/slides.length;
 if($('presentation-progress-fill')) $('presentation-progress-fill').style.width=`${percent}%`;
 $('presentation-progress')?.setAttribute('aria-valuenow',String(Math.round(percent)));
 $$('[data-target]',$('navigation-list')||document).forEach(b=>{const active=b.dataset.target===s.id;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 if($('role-detail')) $('role-detail').hidden=true;
 s.scrollTop=0;
}
function layout() { document.body.classList.toggle('mobile-mode',mobile.matches); deck.configure({disableLayout:mobile.matches,center:!mobile.matches,touch:!mobile.matches}); deck.layout(); }
mobile.addEventListener('change',layout);
deck.on('slidechanged',()=>{updateSlide();beep(330);});
deck.on('fragmentshown',()=>beep(500));

// Lifecycle
const stages=[['Идея продукта','Определяем проблему, аудиторию и ожидаемую ценность.',['Founder','Product Manager']],['Требования','Описываем сценарии и критерии приёмки.',['Business Analyst','System Analyst']],['Проектирование','Создаём прототип и выбираем архитектуру.',['UX/UI Designer','Architect']],['Разработка','Реализуем интерфейс, API и хранение данных.',['Frontend','Backend']],['Тестирование','Проверяем сценарии, ошибки и безопасность.',['QA','AppSec']],['Релиз','Собираем и публикуем проверенную версию.',['DevOps','Release Manager']],['Поддержка','Наблюдаем за системой и собираем обратную связь.',['SRE','Support','Product Manager']]];
let lifecycleTimer;
function stopLifecycle(){clearInterval(lifecycleTimer);lifecycleTimer=null;$('lifecycle-play')?.setAttribute('aria-pressed','false');}
function stage(i){const s=stages[i];if(!s)return;text('lifecycle-title',s[0]);text('lifecycle-description',s[1]);chips('lifecycle-roles',s[2]);$$('[data-stage]').forEach(b=>{const active=+b.dataset.stage===i;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});}
$$('[data-stage]').forEach(b=>b.addEventListener('click',()=>{stopLifecycle();stage(+b.dataset.stage);}));
on('lifecycle-reset','click',()=>{stopLifecycle();stage(0);});
on('lifecycle-play','click',()=>{if(lifecycleTimer){stopLifecycle();return;}let i=0;stage(i);$('lifecycle-play')?.setAttribute('aria-pressed','true');lifecycleTimer=setInterval(()=>{if(++i>=stages.length){stopLifecycle();return;}stage(i);},1600);});stage(0);

// Simulated request (no network calls)
let requestGeneration=0;
on('simulate-request','click',async()=>{const button=$('simulate-request'),flow=$('request-flow');if(button.disabled)return;const generation=++requestGeneration;button.disabled=true;flow?.classList.add('running');text('request-log','');try{for(const [node,message] of [['client','[CLIENT] GET /api/habits · HTTP'],['server','[SERVER] Маршрутизация и проверка доступа'],['database','[DB] Чтение записей (условный SQL)'],['server','[SERVER] 200 OK · application/json'],['client','[CLIENT] Получение JSON и обновление интерфейса']]){if(generation!==requestGeneration||document.hidden)break;$$('[data-request-node]').forEach(n=>n.classList.toggle('active',n.dataset.requestNode===node));const log=$('request-log');if(log){log.textContent+=message+'\n';log.scrollTop=log.scrollHeight;}beep(420);await sleep(reduced.matches?100:650);}}finally{button.disabled=false;flow?.classList.remove('running');$$('[data-request-node]').forEach(n=>n.classList.remove('active'));}});

// Role catalogue: title | category | responsibility | skills | output
const roles=`Founder / CEO|product|Определяет направление и устойчивость бизнеса|Стратегия,финансы|Видение компании
Product Manager|product|Определяет ценность продукта и приоритеты|Discovery,метрики|Roadmap
Product Owner|product|Управляет приоритетами backlog|Scrum,приоритизация|Backlog
Project Manager|product|Управляет сроками, рисками и зависимостями|Планирование,коммуникация|План проекта
Scrum Master|product|Помогает команде улучшать процесс|Scrum,фасилитация|Улучшения процесса
CTO|product|Отвечает за техническую стратегию|Архитектура,лидерство|Техническая стратегия
CPO|product|Отвечает за продуктовую стратегию|Продукт,аналитика|Портфель продуктов
CIO|product|Управляет внутренними IT-системами|IT governance,операции|IT-стратегия
Business Analyst|design|Выявляет бизнес-требования|Интервью,BPMN|Требования
System Analyst|design|Описывает взаимодействие систем|API,UML,SQL|Спецификации
UX Researcher|design|Изучает поведение пользователей|Интервью,исследования|Инсайты
UX/UI Designer|design|Проектирует пользовательский интерфейс|Figma,прототипирование|Макеты
Product Designer|design|Проектирует продуктовые сценарии|UX,UI|Прототип
Design System Lead|design|Поддерживает единообразие компонентов|Токены,компоненты|Дизайн-система
Technical Writer|design|Создаёт техническую документацию|Markdown,API|Документация
Content Designer|design|Проектирует тексты интерфейса|UX writing,редактура|Микрокопия
Frontend Developer|engineering|Реализует интерфейс|HTML,CSS,JavaScript|Клиентское приложение
Backend Developer|engineering|Реализует серверную логику|Python,API,SQL|Сервер
Fullstack Developer|engineering|Работает с клиентом и сервером|Web,API,SQL|Полный сценарий
Mobile Developer|engineering|Создаёт мобильные приложения|Kotlin,Swift|Мобильное приложение
Desktop Developer|engineering|Создаёт настольные приложения|C++,GUI|Desktop app
Embedded Developer|engineering|Разрабатывает встроенное ПО|C,микроконтроллеры|Firmware
Game Developer|engineering|Реализует игровые механики|C#,движки|Игра
Software Architect|engineering|Проектирует структуру ПО|Паттерны,системный дизайн|Архитектура
Solution Architect|engineering|Проектирует интеграцию решений|API,cloud|Схема решения
Enterprise Architect|engineering|Согласует архитектуру организации|Стратегия,системы|Архитектурная карта
Tech Lead|engineering|Координирует технические решения|Code review,архитектура|Стандарты кода
Engineering Manager|engineering|Развивает команду и процессы|Лидерство,планирование|Работа команды
Manual QA|quality|Проверяет сценарии вручную|Тест-дизайн,баг-репорты|Отчёт о тестировании
SDET|quality|Автоматизирует проверки|Python,Playwright|Автотесты
Performance Engineer|quality|Оценивает производительность|Метрики,нагрузочные тесты|Отчёт
AppSec Engineer|quality|Помогает обеспечить безопасность приложения|Threat modeling,review|Рекомендации
Security Engineer|quality|Защищает системы и данные|Контроль доступа,мониторинг|Защитные меры
Penetration Tester|quality|Проводит согласованные проверки безопасности|Аудит,отчётность|Отчёт о рисках
SOC Analyst|quality|Анализирует события безопасности|Логи,SIEM|Разбор инцидентов
DevSecOps|quality|Встраивает проверки безопасности в поставку|CI/CD,сканирование|Проверки сборки
Privacy / Compliance|quality|Контролирует требования к данным|Privacy,политики|Документация соответствия
DevOps Engineer|operations|Автоматизирует сборку и развёртывание|CI/CD,Docker|Pipeline
SRE|operations|Поддерживает надёжность сервисов|SLO,мониторинг|Надёжность
Platform Engineer|operations|Создаёт внутреннюю платформу разработки|IaC,автоматизация|Платформа
Cloud Engineer|operations|Управляет облачной инфраструктурой|Cloud,IaC|Инфраструктура
System Administrator|operations|Поддерживает серверы|Linux,сети|Рабочие серверы
Network Engineer|operations|Поддерживает сетевую инфраструктуру|TCP/IP,маршрутизация|Сеть
DBA|operations|Поддерживает базы данных|SQL,backup|Надёжная БД
Release Manager|operations|Координирует выпуск версий|CI/CD,планирование|Релиз
Support Engineer|operations|Помогает пользователям решать проблемы|Диагностика,коммуникация|Решённые обращения
Customer Success|operations|Помогает клиентам получать ценность|Коммуникация,продукт|Успешное использование
Integration Engineer|operations|Соединяет внешние системы|API,интеграции|Интеграция
DevRel|operations|Помогает сообществу разработчиков|Документация,демо|Обучающие материалы
Data Analyst|data|Анализирует данные|SQL,статистика|Отчёт
Product Analyst|data|Анализирует продуктовые метрики|SQL,эксперименты|Инсайты
BI Developer|data|Создаёт аналитические панели|SQL,BI|Dashboard
Data Engineer|data|Строит потоки данных|ETL,SQL|Data pipeline
Data Scientist|data|Исследует данные и модели|Python,статистика|Модель
ML Engineer|data|Интегрирует модели в продукт|Python,ML|ML-сервис
MLOps Engineer|data|Автоматизирует жизненный цикл моделей|CI/CD,мониторинг|ML pipeline
AI / LLM Engineer|data|Создаёт приложения на языковых моделях|RAG,оценка моделей|AI-приложение`.split('\n').map(line=>{const [name,category,description,skills,output]=line.split('|');return {name,category,description,skills:skills.split(','),output};});
const categories={product:'Product & Business',design:'Analysis & Design',engineering:'Engineering',quality:'Quality & Security',operations:'Infrastructure & Support',data:'Data & AI'};
let filter='all',lastRoleButton;
function showRole(r,b){lastRoleButton=b;text('role-detail-category',categories[r.category]);text('role-detail-title',r.name);text('role-detail-description',r.description);chips('role-detail-skills',r.skills);text('role-detail-output','Результат: '+r.output);$('role-detail').hidden=false;$('role-detail-close')?.focus();}
function closeRole(){if($('role-detail'))$('role-detail').hidden=true;lastRoleButton?.focus();}
on('role-detail-close','click',closeRole);
function renderRoles(){const tokens=normalize($('role-search')?.value||'').trim().split(/\s+/).filter(Boolean);const result=roles.filter(r=>{const haystack=normalize([r.name,r.description,r.output,categories[r.category],...r.skills].join(' '));return (filter==='all'||r.category===filter)&&tokens.every(token=>haystack.includes(token));});text('role-count',`Найдено: ${result.length} / ${roles.length}`);const list=$('role-results');if(!list)return;const fragment=document.createDocumentFragment();for(const r of result){const b=element('button',null,'role-result-card');b.append(element('h3',r.name),element('p',r.description));b.addEventListener('click',()=>showRole(r,b));fragment.append(b);}if(!result.length)fragment.append(element('p','Ничего не найдено. Измените запрос или категорию.'));list.replaceChildren(fragment);list.scrollTop=0;}
let searchTimer;
on('role-search','input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(renderRoles,100);});$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;$$('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});renderRoles();}));renderRoles();

// Team builder
const teamPlans={1:['Product + Design + Fullstack + QA + Ops'],2:['Product + Design + Frontend + QA','Backend + DevOps'],3:['Frontend','Backend + DevOps','Product + Design + QA'],4:['Product + Analysis','Design + QA','Frontend','Backend + DevOps'],5:['Product + Analysis','Designer','Frontend','Backend','QA + DevOps']};
const expanded=['Product Manager','Designer / Analyst','Frontend','Backend','QA','DevOps','Tech Lead','Data Analyst','SRE','Support'];
function team(n){n=Math.max(1,Math.min(10,Math.round(Number(n)||3)));const plan=teamPlans[n]||expanded.slice(0,n);if($('team-size'))$('team-size').value=n;text('team-size-value',n);const members=$('team-members');members?.replaceChildren(...plan.map((r,i)=>{const card=element('article',null,'team-member');card.append(element('div',String(i+1).padStart(2,'0'),'member-avatar'),element('h3',r),element('p',`Участник ${i+1}`));return card;}));text('team-summary-title',n===1?'Solo Developer':n<=3?'MVP-команда':'Команда разработки');const focus=n===1?'Одна основная функция и простая архитектура.':n<=3?'Распределите разработку и проверку между участниками.':n<=5?'Назначьте владельцев продукта, качества и релиза.':'Выделите владельцев интеграций, надёжности и технических решений.';text('team-summary-text',`${n} чел. — пример распределения ответственности. ${focus}`);text('team-risk',n<=2?'Риск: перегрузка и недостаток независимой проверки.':'Риск: пробелы ответственности и зависимости между участниками.');$$('[data-team-size]').forEach(b=>{const active=+b.dataset.teamSize===n;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});}
on('team-size','input',e=>team(e.target.value));$$('[data-team-size]').forEach(b=>b.addEventListener('click',()=>team(b.dataset.teamSize)));team($('team-size')?.value||3);
const levels=[['Учебный проект','Эксперимент для обучения.',['Рабочий пример','README'],'Самостоятельно'],['Личная утилита','Решает конкретную личную задачу.',['Обработка ошибок','Хранение данных'],'Полезна проверка коллегой'],['Публичный продукт','Доступен внешним пользователям.',['Тесты','Безопасность','Обратная связь'],'Желательна независимая проверка'],['Платный MVP','Проверяет готовность платить.',['Платежи через провайдера','Поддержка','Резервные копии'],'Нужны консультации специалистов'],['Коммерческий SaaS','Сервис с постоянными обязательствами.',['Мониторинг','Контроль доступа','Восстановление'],'Нужна профильная экспертиза'],['Критическая система','Высокая цена ошибки.',['Формальные требования','Независимые проверки','Управление рисками'],'Не подходит для разработки без квалифицированной команды']];
function level(i){const l=levels[i];if(!l)return;text('complexity-badge',`LEVEL ${String(i).padStart(2,'0')}`);text('complexity-title',l[0]);text('complexity-description',l[1]);$('complexity-requirements')?.replaceChildren(...l[2].map(v=>element('li',v)));text('complexity-help',l[3]);$$('[data-level]').forEach(b=>{const active=+b.dataset.level===i;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});}
$$('[data-level]').forEach(b=>b.addEventListener('click',()=>level(+b.dataset.level)));level(0);

// Habit and release checklists
const habits=$$('#case-study input[type=checkbox]');
function habit(){const n=habits.filter(b=>b.checked).length;const p=habits.length?100*n/habits.length:0;if($('habit-progress'))$('habit-progress').style.width=p+'%';text('habit-progress-label',`${n} / ${habits.length} · ${Math.round(p)}%`);}
habits.forEach(b=>b.addEventListener('change',habit));habit();
const checks=$$('#release-checklist-items [data-check]');const saved=storage.get('release',{});checks.forEach(b=>{b.checked=saved?.[b.dataset.check]===true;});
function release(){const n=checks.filter(b=>b.checked).length,p=checks.length?100*n/checks.length:0;const ring=$('release-ring-value');if(ring){const circumference=2*Math.PI*(Number(ring.getAttribute('r'))||50);ring.style.strokeDasharray=String(circumference);ring.style.strokeDashoffset=String(circumference*(1-p/100));}text('release-percent',Math.round(p)+'%');text('release-count',`${n} из ${checks.length} пунктов`);text('release-status',p===100?'Все пункты отмечены':p===0?'Подготовка к релизу':'Проверка продолжается');storage.set('release',Object.fromEntries(checks.map(b=>[b.dataset.check,b.checked])));}
checks.forEach(b=>b.addEventListener('change',release));on('release-reset','click',()=>{checks.forEach(b=>b.checked=false);release();});release();

// Quiz: original educational questions
const questions=[['Что означает «шляпа» в IT-проекте?',['Зона ответственности','Должность в трудовой книжке','Язык программирования','Тип сервера'],0,'Роль описывает ответственность, а не обязательно должность.'],['Кто отвечает за ценность продукта?',['DBA','Product Manager','SRE','Manual QA'],1,'Product Manager определяет ценность и приоритеты.'],['Кто описывает API и интеграции?',['UX Researcher','CEO','System Analyst','Support'],2,'System Analyst формализует взаимодействие систем.'],['Кто реализует интерфейс?',['DevOps','DBA','Project Manager','Frontend Developer'],3,'Frontend отвечает за клиентскую часть.'],['Что проверяет QA?',['Качество и сценарии','Только бюджет','Только дизайн','Только продажи'],0,'QA помогает обнаруживать дефекты.'],['Что автоматизирует DevOps?',['Интервью','Сборку и развёртывание','Продажи','Макеты'],1,'DevOps автоматизирует поставку ПО.'],['За что отвечает SRE?',['Брендинг','Приоритеты backlog','Надёжность сервиса','Микрокопию'],2,'SRE работает с надёжностью и наблюдаемостью.'],['Кто строит потоки данных?',['Product Owner','UX Designer','Manual QA','Data Engineer'],3,'Data Engineer строит инфраструктуру данных.'],['Кто отвечает за проверку результата ИИ?',['Человек, принимающий результат','Только модель','Никто','Только браузер'],0,'ИИ помогает, но результат необходимо проверять.'],['Что важно перед релизом?',['Только красивый интерфейс','Проверить сценарии, ошибки и риски','Удалить README','Игнорировать обратную связь'],1,'Релиз требует проверки качества и готовности.']];
let qi=0,score=0,answered=false;
let sessionQuestions=questions;
function prepareQuiz(){return shuffle(questions).map(([q,opts,correct,explanation])=>{const shuffled=shuffle(opts.map((label,index)=>({label,index})));return [q,shuffled.map(o=>o.label),shuffled.findIndex(o=>o.index===correct),explanation];});}
function quizView(view){['intro','game','result'].forEach(v=>{if($('quiz-'+v))$('quiz-'+v).hidden=v!==view;});}
function renderQuestion(){answered=false;const [q,opts,correct,explanation]=sessionQuestions[qi];text('quiz-question-number',`Вопрос ${qi+1} / ${sessionQuestions.length}`);text('quiz-score',`Баллы: ${score}`);text('quiz-question',q);$('quiz-progress').style.width=100*qi/sessionQuestions.length+'%';$('quiz-feedback').hidden=true;$('quiz-next').hidden=true;$('quiz-next').disabled=true;const buttons=opts.map((v,i)=>{const b=element('button',v,'quiz-option');b.addEventListener('click',()=>{if(answered)return;answered=true;if(i===correct)score++;buttons.forEach((x,j)=>{x.disabled=true;if(j===correct)x.classList.add('correct');else if(j===i)x.classList.add('incorrect');});text('quiz-score',`Баллы: ${score}`);text('quiz-feedback',(i===correct?'Верно! ':'Не совсем. ')+explanation);$('quiz-feedback').hidden=false;$('quiz-next').hidden=false;$('quiz-next').disabled=false;$('quiz-progress').style.width=100*(qi+1)/sessionQuestions.length+'%';beep(i===correct?660:220);});return b;});$('quiz-options').replaceChildren(...buttons);}
function startQuiz(){qi=0;score=0;sessionQuestions=prepareQuiz();quizView('game');renderQuestion();}
on('quiz-start','click',startQuiz);on('quiz-restart','click',startQuiz);on('quiz-next','click',()=>{if(!answered)return;if(++qi<sessionQuestions.length)renderQuestion();else{quizView('result');text('quiz-result-score',`${score} / ${sessionQuestions.length}`);text('quiz-result-title','Результат');const best=Math.max(score,Number(storage.get('quiz-best',0))||0);storage.set('quiz-best',best);text('quiz-result-message',(score>=8?'Отличное понимание ролей!':'Повтори разделы и попробуй снова.')+` Лучший результат: ${best} / ${sessionQuestions.length}.`);}});

// Lightweight background: capped DPR, paused when hidden or reduced motion
const canvas=$('particle-canvas'),ctx=canvas?.getContext('2d');let frame=0,points=[],w=0,h=0,last=0;
const low=matchMedia('(max-width: 700px)');
const constrained=()=>low.matches||reduced.matches||(navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=2)||(navigator.deviceMemory>0&&navigator.deviceMemory<=2);
let resizeTimer;
function resizeParticles(){if(!ctx)return;const dpr=Math.min(devicePixelRatio||1,1.5);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);points=Array.from({length:Math.min(42,Math.max(12,Math.round(w*h/35000)))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));}
function draw(t){frame=0;if(document.hidden||constrained()||!ctx)return;if(t-last>=32){last=t;ctx.clearRect(0,0,w,h);ctx.fillStyle=theme==='light'?'#64748b':'#93c5fd';for(const p of points){p.x=(p.x+p.vx+w)%Math.max(w,1);p.y=(p.y+p.vy+h)%Math.max(h,1);ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,Math.PI*2);ctx.fill();}}frame=requestAnimationFrame(draw);}
function performanceMode(){document.body.classList.toggle('low-performance',constrained());cancelAnimationFrame(frame);frame=0;if(!document.hidden&&!constrained()&&ctx){resizeParticles();frame=requestAnimationFrame(draw);}}
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(frame)resizeParticles();},150);});document.addEventListener('visibilitychange',()=>{if(document.hidden){stopLifecycle();requestGeneration++;}performanceMode();});low.addEventListener('change',performanceMode);reduced.addEventListener('change',()=>{performanceMode();deck.configure({transition:reduced.matches?'none':'slide'});});
function counters(){if(reduced.matches)return;$$('[data-counter]').forEach(el=>{const target=Number(el.dataset.counter);if(!Number.isFinite(target))return;const start=performance.now();function tick(t){const p=Math.min(1,(t-start)/650);el.textContent=Math.round(target*p);if(p<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);});}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('role-detail')&&!$('role-detail').hidden){e.stopPropagation();closeRole();}},true);
// Accessible state for existing controls; no markup changes required.
document.addEventListener('fullscreenchange',()=> $('btn-fullscreen')?.setAttribute('aria-pressed',String(Boolean(document.fullscreenElement))));
for(const id of ['navigation-dialog','glossary-dialog']) {
  const el=$(id);
  el?.addEventListener('click',event=>{if(event.target===el){const r=el.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)el.close();}});
}
for(const id of ['role-count','quiz-feedback','release-status']) $(id)?.setAttribute('aria-live','polite');
try {await deck.initialize();layout();updateSlide();performanceMode();counters();} catch(error){console.error('IT Roles initialization failed:',error);toast('Ошибка запуска презентации. Проверьте консоль.');} finally {if($('loading-screen'))$('loading-screen').hidden=true;}
