const siteAlbums = [
  {
    title: 'GE, Vallam Scrap yard puff panel shed work',
    photos: [
      { src: 'assets/work/ge-vallam-scrap-yard-puff-panel-shed/01.jpg', caption: 'GE, Vallam Scrap yard puff panel shed work' },
      { src: 'assets/work/ge-vallam-scrap-yard-puff-panel-shed/02.jpg', caption: 'GE, Vallam Scrap yard puff panel shed work' },
      { src: 'assets/work/ge-vallam-scrap-yard-puff-panel-shed/03.jpg', caption: 'GE, Vallam Scrap yard puff panel shed work' },
      { src: 'assets/work/ge-vallam-scrap-yard-puff-panel-shed/04.jpg', caption: 'GE, Vallam Scrap yard puff panel shed work' },
      { src: 'assets/work/ge-vallam-scrap-yard-puff-panel-shed/05.jpg', caption: 'GE, Vallam Scrap yard puff panel shed work' },
      { src: 'assets/work/ge-vallam-scrap-yard-puff-panel-shed/06.jpg', caption: 'GE, Vallam Scrap yard puff panel shed work' }
    ]
  },
  {
    title: 'Handrail and MS Staircase work at Kochar industrial park, Mannur, Near Thiruvallur',
    photos: [
      { src: 'assets/work/kochar-industrial-park-mannur-handrail-ms-staircase/01.jpeg', caption: 'Handrail and MS Staircase work at Kochar industrial park, Mannur, Near Thiruvallur' },
      { src: 'assets/work/kochar-industrial-park-mannur-handrail-ms-staircase/02.jpeg', caption: 'Handrail and MS Staircase work at Kochar industrial park, Mannur, Near Thiruvallur' },
      { src: 'assets/work/kochar-industrial-park-mannur-handrail-ms-staircase/03.jpeg', caption: 'Handrail and MS Staircase work at Kochar industrial park, Mannur, Near Thiruvallur' },
      { src: 'assets/work/kochar-industrial-park-mannur-handrail-ms-staircase/04.jpeg', caption: 'Handrail and MS Staircase work at Kochar industrial park, Mannur, Near Thiruvallur' },
      { src: 'assets/work/kochar-industrial-park-mannur-handrail-ms-staircase/05.jpeg', caption: 'Handrail and MS Staircase work at Kochar industrial park, Mannur, Near Thiruvallur' }
    ]
  },
  {
    title: 'GE, Vallam site plant inside platform extension work',
    photos: [
      { src: 'assets/work/ge-vallam-platform-extension/01.jpeg', caption: 'GE, Vallam site plant inside platform extension work' },
      { src: 'assets/work/ge-vallam-platform-extension/02.jpeg', caption: 'GE, Vallam site plant inside platform extension work' },
      { src: 'assets/work/ge-vallam-platform-extension/03.jpeg', caption: 'GE, Vallam site plant inside platform extension work' },
      { src: 'assets/work/ge-vallam-platform-extension/04.jpeg', caption: 'GE, Vallam site plant inside platform extension work' },
      { src: 'assets/work/ge-vallam-platform-extension/05.jpeg', caption: 'GE, Vallam site plant inside platform extension work' }
    ]
  },
  {
    title: 'More projects',
    photos: [
      { src: 'assets/work/work-07.jpg', caption: 'Cooling Towers' },
      { src: 'assets/work/work-08.jpg', caption: 'Kitchen Hood with Fire Separation' },
      { src: 'assets/work/work-10.jpg', caption: 'Generator' },
      { src: 'assets/work/work-01.jpg', caption: 'Cold and Freezer Units' },
      { src: 'assets/work/work-02.jpg', caption: 'Chiller Header Lines' },
      { src: 'assets/work/work-03.jpg', caption: 'Banquet Hall A/C Supply Duct' },
      { src: 'assets/work/work-04.jpg', caption: 'Chilled Water Primary Pumps' },
      { src: 'assets/work/work-05.jpg', caption: 'Cold and Freezer Units' },
      { src: 'assets/work/work-06.jpg', caption: 'A/C Chiller' },
      { src: 'assets/work/work-11.jpg', caption: 'Hydropneumatic System' }
    ]
  }
];

// Read-only details for closed internship applications.
const jobs={
  backend:{title:'Backend Developer Intern',department:'Engineering',
    about:'Assist in developing and maintaining internal applications and backend services.',
    skills:['Basic Java and Spring Boot','REST API development','SQL and database fundamentals','Git and basic debugging'],
    duties:['Develop APIs for internal applications','Integrate databases and handle data operations','Test backend functionality and resolve issues']},
  marketing:{title:'Marketing Intern',department:'Marketing',
    about:'Assist with digital marketing, brand visibility, content creation, and market research.',
    skills:['Social media fundamentals','Content writing and communication','Canva and basic design','MS Excel and market research'],
    duties:['Support brand visibility and digital campaigns','Help prepare social content and marketing materials','Conduct market and competitor research']}
};
const jobDialog=document.getElementById('jobDialog'),jobDetails=document.getElementById('jobDetails');
if(jobDialog && jobDetails) {
  document.querySelectorAll('.career-card[data-job]').forEach(card=>card.addEventListener('click',()=>{
    const job=jobs[card.dataset.job]; if(!job)return;
    const ul=items=>'<ul>'+items.map(item=>'<li>'+item+'</li>').join('')+'</ul>';
    jobDetails.innerHTML=
      '<p class="job-modal-kicker">'+job.department+' / Internship · Applications Closed</p>'+
      '<h2 id="jobDialogTitle">'+job.title+'</h2>'+
      '<p class="job-modal-meta">Chennai · 2 Months · Unpaid Internship</p>'+
      '<h3>About the Role</h3><p>'+job.about+'</p>'+
      '<h3>Required Skills</h3>'+ul(job.skills)+
      '<h3>Responsibilities</h3>'+ul(job.duties)+
      '<div class="job-modal-footer"><p class="job-modal-deadline">Application Deadline: 20 October 2026</p>'+
      '<button class="job-modal-apply" type="button" disabled>Applications Closed</button></div>';
    jobDialog.showModal();
  }));
  document.querySelector('.job-modal-close')?.addEventListener('click',()=>jobDialog.close());
  jobDialog.addEventListener('click',event=>{if(event.target===jobDialog)jobDialog.close();});
}


const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 800px), (max-aspect-ratio: 1/1)');
const header = $('header'), menu = $('.menu');
function toggleMenu(open) {
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
menu.onclick = () => toggleMenu(!header.classList.contains('open'));
document.addEventListener('click',e => {if (!menu.contains(e.target)) toggleMenu(false)});
document.addEventListener('keydown',e => {
  if(e.key==='Escape' && header.classList.contains('open')) {toggleMenu(false);menu.focus()}
});
let lastY = scrollY;
addEventListener('scroll',() => {
  header.classList.toggle('solid',scrollY>20);
  if (Math.abs(scrollY-lastY)<4 && scrollY>100) return;
  header.classList.toggle('away',scrollY>100 && scrollY>lastY);
  lastY = scrollY;
},{passive:true});

if ($('.hero')) initSite();
function initSite() {
  const services = [
    ['lift','Lifts & escalators','We install, maintain, repair and modernise lifts and escalators.','Ask about new equipment, repairs, spare parts or a maintenance contract for an existing installation.'],
    ['air','Air conditioning','We install, commission and maintain air conditioning for hotels and homes.','Tell us about the space, the type of cooling system and any problems with your existing equipment.'],
    ['power','Power systems','We install, commission and maintain diesel generators for backup power.','Include the generator capacity if known and whether you need a new installation or service.'],
    ['fire','Fire safety','We install sprinkler and fire alarm systems for buildings and facilities.','Let us know which floors or areas need coverage and whether you have existing equipment.'],
    ['mep','MEP works','We coordinate mechanical, electrical and plumbing work for commercial buildings.','Tell us which systems need work, where they connect and when the site is available.'],
    ['fabrication','Fabrication & site works','We build steel platforms, stairs, handrails and panel sheds for industrial sites.','Share your site dimensions, access requirements and any drawings you have.'],
    ['cold','Cold & freezer rooms','We install, commission and service refrigeration equipment and cold storage rooms.','Include the room dimensions and target temperature if available.'],
    ['vent','Ventilation & pressurisation','We provide ventilation for kitchens, basements and corridors.','Describe the area, its use and any existing ductwork or fans.'],
    ['interior','Interior works','We carry out interior work and coordinate it with building services.','Include the space, finishes and any changes to equipment or service routes.'],
    ['clean','Janitorial services','We provide housekeeping support and supplies for facilities.','Tell us about the site, cleaning schedule and supplies you need.'],
    ['audit','Equipment surveys & audits','We assess equipment condition, review maintenance and recommend upgrades.','Tell us which equipment to inspect and the issues you want the survey to address.']
  ];
  const quote = $('#quote'), catalog = $('#catalog'), picker = $('select',quote);
  function openQuote(id) {
    catalog.close();
    picker.value = id || 'General enquiry';
    quote.showModal();
  }
  services.forEach(([id,title,description,info])=>{
    picker.add(new Option(title,id));
    const group = document.createElement('details');
    group.name = 'services';
    group.id = 'detail-'+id;
    group.innerHTML = `<summary>${title}</summary><p>${description} ${info}</p><button class="line">Request a quote <i>↗</i></button>`;
    $('button',group).onclick = ()=>openQuote(id);
    $('.service-list').append(group);
    if (!$(".pin[data-point=" + id + "]")) return;
    const row = document.createElement('article');
    row.innerHTML = `<button class="choice" data-id="${id}" aria-controls="summary-${id}" aria-expanded="false">${title}</button>
      <div id="summary-${id}" class="summary" inert><div><p>${description}</p>
      <button class="line">View service <i>↗</i></button></div></div>`;
    $('.choice',row).onclick = ()=>selectService(id,true);
    if(id==='fabrication') $('.line',row).insertAdjacentHTML('afterend','<a href="/projects/" class="line project-link">See projects ↓</a>');
    $('.line',row).onclick = ()=>showCatalog(id);
    $('.choices').append(row);
  });
  function showCatalog(id) {
    $$('details',catalog).forEach(d=>d.open=d.id==='detail-'+id);
    catalog.showModal();
    catalog.scrollTop=0;
    if(id) $('#detail-'+id).scrollIntoView({block:'nearest'});
  }
  $('.all').onclick = ()=>showCatalog();
  $('.enquiry').onclick = ()=>openQuote();
  $('form',quote).onsubmit = event=>{
    event.preventDefault();
    const data = new FormData(event.target);
    const service = picker.selectedOptions[0].label;
    const subject = encodeURIComponent('Service enquiry – '+service);
    const body = encodeURIComponent(['Hello Cosmo,','','Service: '+service,'Site: '+data.get('place'),'',data.get('details'),'','Regards,',data.get('person')].join('\n'));
    if(event.submitter?.value==='gmail') window.open('https://mail.google.com/mail/?view=cm&fs=1&to=infocosmoeng%40gmail.com&su='+subject+'&body='+body,'_blank','noopener');
    else location.href = 'mailto:infocosmoeng@gmail.com?subject='+subject+'&body='+body;
  };
  $$('dialog').forEach(dialog=>{
    $('.close',dialog).onclick = ()=>dialog.close();
    dialog.onclick = e=>{if(e.target===dialog && (dialog.id==='photo'|| !dialog.matches(':hover'))) dialog.close()};
  });

  const hero = $('.hero'), night = $('.night'), tour = $('.tour');
  const closeup = $('.model').cloneNode(true);
  $('img', closeup).alt = 'Lift car travelling between floors';
  $('[data-scene=lift]').append(closeup);

  // Labels stay anchored to the building, including when the cabin moves.
  $$('.pin').forEach((pin,index)=>{
    pin.style.setProperty('--delay', (index * 260)+'ms');
    pin.onclick=()=>{
      selectService(pin.dataset.point);
      navigate('services',true,pin.dataset.point);
    };
  });

  function selectService(id,allowCollapse=false) {
    const current = $('.choice[aria-expanded=true]')?.dataset.id;
    const collapse = allowCollapse && current===id;
    $$('.choice').forEach(btn=>{
      const active = !collapse && btn.dataset.id===id;
      btn.setAttribute('aria-expanded',active);
      btn.nextElementSibling.inert=!active;
    });
    $$('.scene').forEach(scene=>{
      const active = scene.dataset.scene===id;
      scene.classList.toggle('active',active);
      scene.setAttribute('aria-hidden',!active);
    });
    if (allowCollapse && mobile.matches && !collapse) {
      const row = $('.choice[aria-expanded=true]');
      setTimeout(()=>{
        if(row.matches('[aria-expanded=true]') && night.getBoundingClientRect().bottom>innerHeight)
          row.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
      },reduced.matches ? 0 : 360);
    }
  }
  selectService('air');

  // Only these small discs rotate. The protective grilles stay fixed.
  function rotor(scene, x, y, radius, ratio, period, angle) {
    const frame=document.createElement('div');
    frame.className='rotor';
    frame.setAttribute('aria-hidden','true');
    Object.assign(frame.style,{
      left:x/16.72+'%',top:y/9.41+'%',width:radius/8.36+'%',
      transform:'translate(-50%, -50%) rotate('+angle+'deg) scaleY('+ratio+')'
    });
    frame.style.setProperty('--period',period+'s');
    if(scene==='air'){
      frame.style.setProperty('--phase',(-period*3.8)+'s');
      frame.append(document.createElement('i'));
    }
    $('.scene[data-scene='+scene+']').append(frame);
  }
  [[925,248,105],[1045,308,102],[1118,194,92],[1233,247,93],[1303,153,88],[1414,203,90]]
    .forEach(([x,y,r],i)=>rotor('air',x,y,r,.305,1.85+i*.065,0));
  rotor('power',789,550,89,.6,1.1,90);

  const pauseButtons=[hero,night].map(parent=>{
    const button=document.createElement('button');
    button.className='motion';
    button.setAttribute('aria-pressed','false');
    button.setAttribute('aria-label','Pause equipment animations');
    button.title='Pause equipment animations';
    parent.append(button);
    button.onclick=()=>{
      const paused=tour.classList.toggle('paused');
      pauseButtons.forEach(control=>{
        control.setAttribute('aria-pressed',paused);
        control.title=paused?'Resume equipment animations':'Pause equipment animations';
      });
    };
    return button;
  });

  // No work per scroll frame. The browser scrolls the next section over
  // the building. Park equipment when its section is out of view.
  const visible = new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.target===night){
        night.classList.toggle('running',entry.intersectionRatio>=.65);
      }else{
        $('.camera').classList.toggle('running',entry.isIntersecting);
      }
    }
  },{threshold:[0,.65]});
  visible.observe(night);
  visible.observe($('.camera'));
  document.addEventListener('visibilitychange',()=>tour.classList.toggle('backgrounded',document.hidden));

  const reveal = new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      reveal.unobserve(entry.target);
    }
  },{rootMargin:'0px 0px -4% 0px'});
  $$('.reveal').forEach(el=>reveal.observe(el));
  // Original site photographs. Keep album order, keyboard and touch navigation.
  const photo = $('#photo'), track = $('.track');
  const titles = ['Panel shed · GE, Vallam','Handrails and steel staircase · Kochar Industrial Park, Mannur','Platform extension · GE, Vallam'];
  let album=0,position=0;
  function display(step=0) {
    const items=siteAlbums[album].photos;
    position=(position+step+items.length)%items.length;
    const item=items[position],caption=titles[album]||item.caption;
    const image=$('img',photo);
    image.src='/'+item.src;
    image.alt=caption;
    $('figcaption',photo).textContent=caption+'   ·   '+(position+1)+' / '+items.length;
    if(!reduced.matches) image.animate([{opacity:.25},{opacity:1}],{duration:320});
  }
  function openPhoto(group,index=0) {
    album=group;position=index;display();photo.showModal();
  }
  $$('[data-album]').forEach(button=>button.onclick=()=>openPhoto(+button.dataset.album));
  siteAlbums[3].photos.forEach((item,index)=>{
    const button=document.createElement('button');
    button.innerHTML=`<span><img loading="lazy" src="/${item.src}" alt=""></span>${item.caption}`;
    button.onclick=()=>openPhoto(3,index);
    track.append(button);
  });
  function stepTrack(direction) {
    const end=track.scrollWidth-track.clientWidth;
    const step=track.children[1].offsetLeft-track.children[0].offsetLeft;
    const left= direction>0 && track.scrollLeft>=end-3 ? 0 : direction<0 && track.scrollLeft<3 ? end : track.scrollLeft+direction*step;
    track.scrollTo({left,behavior:reduced.matches?'instant':'smooth'});
  }
  for(const [selector,delta] of [['.previous',-1],['.next',1]]) {
    $(selector,photo).onclick=()=>display(delta);
    $(selector,$('.gallery')).onclick=()=>stepTrack(delta);
  }
  photo.onkeydown=e=>{if(e.key==='ArrowLeft')display(-1);if(e.key==='ArrowRight')display(1)};
  let x;
  photo.ontouchstart=e=>x=e.touches[0].clientX;
  photo.ontouchend=e=>{const dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>60)display(Math.sign(dx))};

  const routes=['services','about','projects','gallery','contact'];
  function navigate(id,push=true,point=null) {
    const section = document.getElementById(id);
    const url = section?'/'+id+'/':'/';
    if(push && location.pathname!==url) history.pushState({},'',url);
    let top = section ? section.getBoundingClientRect().top+scrollY : 0;
    if(point && mobile.matches){
      const row=$('.choice[data-id="'+point+'"]');
      const offset=$$('.choice').slice(0,$$('.choice').indexOf(row))
        .reduce((sum,choice)=>sum+choice.offsetHeight+1,0);
      top+=Math.max(0,$('.choices').getBoundingClientRect().top-section.getBoundingClientRect().top+offset-78);
    }
    scrollTo({top,behavior:reduced.matches||!push?'instant':'smooth'});
    if(section) {
      section.tabIndex=-1;
      section.focus({preventScroll:true});
    }
  }
  $$('a[href]').forEach(link=>{
    const url=new URL(link.href);
    const id=url.pathname.split('/')[1];
    if(url.origin!==location.origin||url.hash||(id&&!routes.includes(id)))return;
    link.addEventListener('click',e=>{
      if(e.button||e.shiftKey||e.altKey||e.ctrlKey||e.metaKey)return;
      e.preventDefault();
      if(id==='services')selectService('air');
      navigate(id);
    });
  });
  function restore(){
    const id=location.hash.slice(1)||location.pathname.split('/')[1];
    if(routes.includes(id)||!id)navigate(id,false);
  }
  history.scrollRestoration='manual';
  addEventListener('popstate',restore);
  requestAnimationFrame(restore);
}
