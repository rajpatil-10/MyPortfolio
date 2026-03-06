
window.addEventListener('scroll', function () {
  var total = document.documentElement.scrollHeight - window.innerHeight;
  var progress = (window.scrollY / total) * 100;
  document.getElementById('progress-bar').style.width = progress + '%';
});


// 2. SHOW SECTIONS ON SCROLL
var items = document.querySelectorAll('.reveal');

window.addEventListener('scroll', function () {
  for (var i = 0; i < items.length; i++) {
    var top = items[i].getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      items[i].classList.add('visible');
    }
  }
});


// 3. SMOOTH SCROLL FOR NAV LINKS
var links = document.querySelectorAll('a[href^="#"]');

for (var i = 0; i < links.length; i++) {
  links[i].addEventListener('click', function (e) {
    e.preventDefault();
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
}


// 4. FLOATING CODE SNIPPETS
var snippets = [
  'const dev = new Rajvardhan();',
  'npm run build',
  'git commit -m "init"',
  'import React from "react"',
  'SELECT * FROM skills;',
  'console.log("Hello World")',
  'useState([])',
  'git push origin main',
];

var codeBg = document.getElementById('code-bg');

for (var j = 0; j < snippets.length; j++) {
  var el = document.createElement('div');
  el.className = 'code-float';
  el.textContent = snippets[j];
  el.style.left = (j * 12) + '%';
  el.style.animationDuration = (15 + j * 2) + 's';
  el.style.animationDelay = (j * 1.5) + 's';
  codeBg.appendChild(el);
}
