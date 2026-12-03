// Project entries are shared by the gallery and its accessible detail dialog.
const projects = [
  ['hira','HIRA','Machine learning','Python · CNN · JavaScript','Health Index & Result Analyzer is a student prototype that explores how to organize and interpret text reports and medical images together. It is an experimental project and has no clinical role.','HIRA','#cce9e9'],
  ['plant','Plant Disease Identifier','Machine learning','Python · Flask · Random forest','A web app for gardeners. Upload a leaf photo and a random forest model suggests a possible plant disease.','Plant-disease-detection-using-leaf','#cde9d3'],
  ['movie','Movie Recommender','Web application','React · Tailwind CSS · Flask · Python','A film and series finder that takes your mood and preferences into account. The React interface sends your choices to a recommendation model through Flask.','Movie_reccommender','#dcd7f7'],
  ['holo','HOLOMOVER','Computer vision','Python · OpenCV · MediaPipe','I worked with senior students on this gesture-controlled system for our 2023 college tech fest. It lets people control presentations and games with hand movements.','HOLOMOVER','#ffdfc6'],
  ['meet','Google Meet Clone','Real-time web','JavaScript · WebRTC · Socket.IO','A video conferencing project that lets people create or join meetings in a browser. It uses WebRTC for media and Socket.IO to coordinate connections.','Google-Meet-Clone-','#c9e6f6'],
  ['kpa','Kerala Political Analysis','Data analysis','Python · Sentiment analysis · Data visualization','A tool for exploring Kerala politics through regional news. It organizes coverage, visualizes sentiment over time and supports questions in natural language.','KPA','#f1e4c2'],
  ['mood','Depression Detection','Machine learning','Python · Flask · CNN · VGG16','An experimental study of emotion classification using decision trees and neural networks. Facial expressions alone cannot establish a depression diagnosis.','Deppression-Detection-Model','#e2dff4']
];
const $ = selector => document.querySelector(selector);
const nav = $('#nav'), menu = $('.menu');
function setMenu(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open ? 'Close navigation' : 'Open navigation');
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click',event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin',event => {
  if (!event.target.closest('header')) setMenu(false);
});
const dialog = $('dialog'), cards = $('#cards'), more = $('.more');
function openProject([id,name,category,stack,description,repo]) {
  const img = $('dialog img');
  img.src = 'assets/'+id+'.webp';
  img.alt = name+' project screenshot';
  $('.detail .eyebrow').textContent = category;
  $('#detail-title').textContent = name;
  $('.description').textContent = description;
  $('.stack').textContent = stack;
  $('.detail a').href = 'https://github.com/Sha-330/'+repo;
  dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.addEventListener('click',event => {
  const r = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) dialog.close();
});
projects.forEach((project,index) => {
  const [id,name,category,stack,,,tint] = project;
  const button = document.createElement('button');
  button.className = 'card';
  button.hidden = index >= 4;
  button.setAttribute('aria-haspopup','dialog');
  button.style.setProperty('--tint',tint);
  button.innerHTML = '<span class="thumb"><img loading="lazy" alt=""></span><span class="card-name"><span></span><svg aria-hidden="true"><use href="#plus"/></svg></span><span class="meta"></span>';
  button.querySelector('img').src = 'assets/'+id+'.webp';
  button.querySelector('.card-name span').textContent = name;
  button.querySelector('.meta').textContent = category+' · '+stack.split(' · ').slice(0,2).join(' · ');
  button.onclick = () => openProject(project);
  cards.append(button);
});
more.hidden = projects.length <= 4;
more.onclick = () => {
  const open = more.getAttribute('aria-expanded') !== 'true';
  Array.from(cards.children).slice(4).forEach(card => { card.hidden = !open; });
  more.setAttribute('aria-expanded',String(open));
  more.textContent = open ? 'Show fewer projects' : 'Show more projects';
  if (open) cards.children[4].focus();
  else more.scrollIntoView({block:'center'});
};
