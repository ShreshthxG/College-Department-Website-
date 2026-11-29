// Sample data: edit these arrays to update the site.
const faculty = [
  { name: 'Dr. Faculty One', role: 'Professor and Head of Department', area: 'Machine Learning, Data Mining', email: 'faculty.one@example.edu' },
  { name: 'Dr. Faculty Two', role: 'Professor', area: 'Computer Networks, Cloud Computing', email: 'faculty.two@example.edu' },
  { name: 'Dr. Faculty Three', role: 'Associate Professor', area: 'Databases, Big Data', email: 'faculty.three@example.edu' },
  { name: 'Ms. Faculty Four', role: 'Assistant Professor', area: 'Web Technologies, Software Engineering', email: 'faculty.four@example.edu' },
];

const notices = [
  { date: '2026-11-25', title: 'Mid-semester examination schedule released', isNew: true },
  { date: '2026-11-20', title: 'Registration open for the department hackathon', isNew: true },
  { date: '2026-11-10', title: 'Guest lecture on cloud computing: venue and timings', isNew: false },
];

document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }
});

// Active nav link
const links = [...nav.querySelectorAll('a')];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach((s) => observer.observe(s));

// Faculty list with search
const list = document.getElementById('faculty-list');
const empty = document.getElementById('faculty-empty');

function initials(name) {
  return name.replace(/^(Dr|Ms|Mr|Prof)\.?\s+/i, '').split(' ').map((w) => w[0]).slice(0, 2).join('');
}

function renderFaculty(query = '') {
  const q = query.trim().toLowerCase();
  const matches = faculty.filter((f) => (f.name + ' ' + f.area + ' ' + f.role).toLowerCase().includes(q));
  list.innerHTML = '';
  matches.forEach((f) => {
    const li = document.createElement('li');
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.textContent = initials(f.name);
    avatar.setAttribute('aria-hidden', 'true');
    const info = document.createElement('div');
    const h3 = document.createElement('h3');
    h3.textContent = f.name;
    const role = document.createElement('p');
    role.textContent = f.role;
    const area = document.createElement('p');
    area.textContent = f.area;
    const mail = document.createElement('a');
    mail.href = 'mailto:' + f.email;
    mail.textContent = f.email;
    info.append(h3, role, area, mail);
    li.append(avatar, info);
    list.append(li);
  });
  empty.hidden = matches.length > 0;
}
document.getElementById('faculty-search').addEventListener('input', (e) => renderFaculty(e.target.value));
renderFaculty();

// Notices, newest first
const noticeList = document.getElementById('notice-list');
notices.sort((a, b) => b.date.localeCompare(a.date)).forEach((n) => {
  const li = document.createElement('li');
  const time = document.createElement('time');
  time.dateTime = n.date;
  time.textContent = new Date(n.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const text = document.createElement('span');
  text.textContent = n.title;
  if (n.isNew) {
    const tag = document.createElement('span');
    tag.className = 'tag-new';
    tag.textContent = 'New';
    text.append(tag);
  }
  li.append(time, text);
  noticeList.append(li);
});
