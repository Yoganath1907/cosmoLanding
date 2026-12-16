const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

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

const showcase = document.getElementById('siteShowcase');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox img');
const lightboxCaption = document.querySelector('.lightbox-caption');
const closeLightbox = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let activeSiteIndex = 0;
let activePhotoIndex = 0;

function renderShowcase(rebuildStrip = false) {
  if (!showcase) return;
  const site = siteAlbums[activeSiteIndex];
  const photo = site.photos[activePhotoIndex];

  const stageImg = showcase.querySelector('.site-stage-img');
  const stageCaption = showcase.querySelector('.site-stage-caption');
  const filmstrip = showcase.querySelector('.site-filmstrip');

  if (stageImg) {
    stageImg.classList.add('is-switching');
    requestAnimationFrame(() => {
      stageImg.src = photo.src;
      stageImg.alt = photo.caption;
      stageImg.classList.remove('is-switching');
    });
  }
  if (stageCaption) stageCaption.textContent = photo.caption;

  showcase.querySelectorAll('.site-tab').forEach((tab, idx) => {
    const isActive = idx === activeSiteIndex;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  if (filmstrip) {
    if (rebuildStrip) {
      filmstrip.innerHTML = '';
      site.photos.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filmstrip-thumb' + (idx === activePhotoIndex ? ' is-active' : '');
        btn.setAttribute('aria-label', `${item.caption} ${idx + 1}`);
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.caption;
        img.loading = 'lazy';
        btn.appendChild(img);
        btn.addEventListener('click', () => {
          activePhotoIndex = idx;
          renderShowcase(false);
        });
        filmstrip.appendChild(btn);
      });
    } else {
      filmstrip.querySelectorAll('.filmstrip-thumb').forEach((thumb, idx) => {
        const isCurrent = idx === activePhotoIndex;
        thumb.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        }
      });
    }
  }

  if (lightbox?.classList.contains('is-open')) {
    syncLightbox();
  }
}

function syncLightbox() {
  if (!lightbox || !lightboxImg) return;
  const site = siteAlbums[activeSiteIndex];
  const photo = site.photos[activePhotoIndex];
  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.caption;
  if (lightboxCaption) lightboxCaption.textContent = photo.caption;
}

function openLightbox() {
  if (!lightbox) return;
  syncLightbox();
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function stepPhoto(delta) {
  const total = siteAlbums[activeSiteIndex].photos.length;
  activePhotoIndex = (activePhotoIndex + delta + total) % total;
  renderShowcase(false);
}

if (showcase) {
  showcase.querySelectorAll('.site-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextSite = Number(tab.dataset.siteIndex);
      if (nextSite === activeSiteIndex) return;
      activeSiteIndex = nextSite;
      activePhotoIndex = 0;
      renderShowcase(true);
    });
  });

  showcase.querySelector('.stage-prev')?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepPhoto(-1);
  });
  showcase.querySelector('.stage-next')?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepPhoto(1);
  });
  showcase.querySelector('.stage-expand')?.addEventListener('click', (e) => {
    e.stopPropagation();
    openLightbox();
  });
  showcase.querySelector('.site-stage-img')?.addEventListener('click', openLightbox);

  renderShowcase(true);
}

function hideLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  if (lightboxImg) lightboxImg.src = '';
}

if (closeLightbox) closeLightbox.addEventListener('click', hideLightbox);
if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); stepPhoto(-1); });
if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); stepPhoto(1); });
if (lightbox) {
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) hideLightbox();
  });
}

document.addEventListener('keydown', (event) => {
  if (!lightbox?.classList.contains('is-open')) return;
  if (event.key === 'Escape') hideLightbox();
  if (event.key === 'ArrowLeft') stepPhoto(-1);
  if (event.key === 'ArrowRight') stepPhoto(1);
});


// Hide the sticky navigation while scrolling down, reveal it when scrolling up.
const siteHeader=document.querySelector('.site-header');
let previousScrollY=window.scrollY,scrollScheduled=false;
function updateHeaderVisibility() {
  const y=window.scrollY,delta=y-previousScrollY;
  if(y<70 || navLinks?.classList.contains('is-open')) siteHeader?.classList.remove('is-hidden');
  else if(delta>5 && y>140) siteHeader?.classList.add('is-hidden');
  else if(delta< -5) siteHeader?.classList.remove('is-hidden');
  previousScrollY=y; scrollScheduled=false;
}
window.addEventListener('scroll',()=>{
  if(!scrollScheduled){window.requestAnimationFrame(updateHeaderVisibility);scrollScheduled=true;}
},{passive:true});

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

// Clean section links use real GitHub Pages directories, so they also work on reload.
(() => {
  const sections = ['services', 'projects', 'gallery', 'about', 'contact'];
  if (!document.querySelector('.hero')) return;
  const sectionFromLocation = () => {
    const path = location.pathname.split('/').filter(Boolean)[0];
    const hash = location.hash.slice(1);
    return sections.includes(hash) ? hash : sections.includes(path) ? path : null;
  };
  const showSection = (id, behavior = 'auto') => {
    if (id) document.getElementById(id)?.scrollIntoView({behavior});
    else window.scrollTo({top: 0, behavior});
  };
  const initial = sectionFromLocation();
  const cleanPath = initial ? '/' + initial + '/' : '/';
  if (location.pathname !== cleanPath || location.hash) history.replaceState(null, '', cleanPath + location.search);
  if (initial) requestAnimationFrame(() => showSection(initial));
  document.querySelectorAll('a[href]').forEach(link => {
    const url = new URL(link.href, location.href);
    const id = url.pathname.split('/').filter(Boolean)[0];
    if (url.origin !== location.origin || (!sections.includes(id) && url.pathname !== '/')) return;
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const target = sections.includes(id) ? id : null;
      const path = target ? '/' + target + '/' : '/';
      if (location.pathname !== path || location.hash) history.pushState(null, '', path);
      showSection(target, 'smooth');
    });
  });
  window.addEventListener('popstate', () => showSection(sectionFromLocation()));
})();
