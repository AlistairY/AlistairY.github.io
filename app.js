(() => {
  'use strict';
  const {ui, projects, groups} = window.SITE_CONTENT;
  const dialog = document.getElementById('detail-dialog');
  const content = document.getElementById('detail-content');
  const list = document.getElementById('project-list');
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.querySelectorAll('[data-copy]').forEach(el => {
    const value=ui[el.dataset.copy];
    if(typeof value==='string')el.textContent=value;
  });
  document.querySelectorAll('[data-copy-html]').forEach(el => {el.innerHTML=ui[el.dataset.copyHtml];});
  const linksHTML = p => (p.links||[]).map(link=>`<a class="paper-link" href="${escape(link.url)}" target="_blank" rel="noopener">${escape(link.label)}</a>`).join('');
  const statusHTML = value => escape(value).replace(/\baccepted\b/g, '<strong>accepted</strong>');
  let workView = 'topic';
  function projectHTML(p,compact=false,featured=false){
    return `<article class="project-row" data-project-id="${p.id}"><button class="project-image-button${p.paperFigure?' paper-figure':''}" type="button" data-figure="${p.id}" aria-label="${escape('Enlarge figure: '+p.title)}"><img src="assets/${p.image}" alt="${escape(p.caption||p.title)}" width="300" height="200" loading="lazy"></button><div class="work-entry-copy"><h4><button type="button" class="title-button" data-project="${p.id}">${escape(p.title)}</button></h4><p class="project-description">${escape(p.summary||p.description)}</p><div class="project-actions">${/^(ICLR|arXiv)/.test(p.status||'')?`<span class="project-status">${statusHTML(p.status)}</span>`:''}<button type="button" class="text-button" data-project="${p.id}">Overview</button>${linksHTML(p)}<button type="button" class="text-button" data-figure="${p.id}">Figure</button></div></div></article>`;
  }
  function renderProjects(){
    document.querySelectorAll('[data-work-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.workView===workView)));
    document.querySelector('.work-topics').hidden=workView!=='topic';
    if(workView==='all'){
      const ordered=groups.flatMap(g=>g.projects).map(id=>projects.find(p=>p.id===id)).filter(Boolean);
      list.innerHTML=ordered.map(p=>projectHTML(p)).join('');
      return;
    }
    list.innerHTML=groups.map(g=>{
      const members=g.projects.map(id=>projects.find(p=>p.id===id)).filter(Boolean);
      return `<section class="work-group" id="work-${g.id}" aria-labelledby="group-${g.id}"><header class="work-group-heading"><h3 id="group-${g.id}">${escape(g.title)}</h3></header><div class="group-projects">${members.map((p,i)=>`${g.featured&&i===1?`<p class="related-label">${escape(g.relatedLabel)}</p>`:''}${projectHTML(p)}`).join('')}</div></section>`;
    }).join('');
  }
  document.querySelectorAll('[data-work-view]').forEach(button=>button.addEventListener('click',()=>{
    workView=button.dataset.workView;
    renderProjects();
  }));

  function showProject(id){
    const p=projects.find(p=>p.id===id);
    if(!p)return;
    dialog.classList.remove('figure-dialog');
    document.getElementById('dialog-label').textContent=ui.detailLabel;
    const sections=p.sections||[
      {heading:ui.questionHeading,text:p.question},
      {heading:ui.approachHeading,text:p.approach},
      {heading:ui.evidenceHeading,text:p.evidence},
      {heading:ui.boundaryHeading,text:p.boundary}
    ];
    content.innerHTML=`<div class="detail-tag">${escape(p.meta)}</div><h2 id="detail-title">${escape(p.title)}</h2><div class="project-actions">${linksHTML(p)}<span class="project-status">${statusHTML(p.status||ui.status)}</span></div>${sections.map(section=>`<h3>${escape(section.heading)}</h3><p>${escape(section.text)}</p>`).join('')}<figure class="detail-figure"><a href="assets/${p.figure||p.image}" target="_blank" rel="noopener" aria-label="Open full image"><img src="assets/${p.figure||p.image}" alt="${escape(p.caption)}"></a><figcaption>${escape(p.caption)}</figcaption></figure>`;
    dialog.showModal();
    dialog.scrollTop=0;
    document.body.style.overflow='hidden';
  }
  function showFigure(id){
    const p=projects.find(p=>p.id===id);
    if(!p)return;
    dialog.classList.add('figure-dialog');
    document.getElementById('dialog-label').textContent='Project figure';
    content.innerHTML=`<h2 id="detail-title">${escape(p.title)}</h2><figure class="detail-figure"><a href="assets/${p.figure||p.image}" target="_blank" rel="noopener" aria-label="Open original figure in a new tab"><img src="assets/${p.figure||p.image}" alt="${escape(p.caption)}"></a><figcaption>${escape(p.caption)}</figcaption></figure><a class="original-figure-link" href="assets/${p.figure||p.image}" target="_blank" rel="noopener">Open original figure</a>`;
    dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden';
  }
  document.addEventListener('click',e=>{
    const figure=e.target.closest('[data-figure]');
    const project=e.target.closest('[data-project]');
    if(figure)showFigure(figure.dataset.figure);
    if(project)showProject(project.dataset.project);
  });
  document.getElementById('copy-email').addEventListener('click',async()=>{
    const local=['yang','leqian'].join('');
    const domain=['mail','ustc','edu','cn'].join('.');
    try{
      await navigator.clipboard.writeText(local+String.fromCharCode(64)+domain);
      document.getElementById('copy-status').textContent=ui.copiedEmail;
    }catch{
      document.getElementById('copy-status').textContent=ui.copyFallback;
    }
  });
  document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{document.body.style.overflow='';});
  const sections=[...document.querySelectorAll('main section[id]')];
  const links=[...document.querySelectorAll('nav a[href^="#"]')];
  function updateNav(){let current='about';for(const s of sections)if(s.getBoundingClientRect().top<=155)current=s.id;links.forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
  window.addEventListener('scroll',updateNav,{passive:true});
  renderProjects();updateNav();
})();
