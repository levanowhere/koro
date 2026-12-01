/* ─── Hamburger menu ─── */
document.getElementById('navToggle').addEventListener('click', function () {
    const links = document.getElementById('navLinks');
    links.classList.toggle('open');
    this.textContent = links.classList.contains('open') ? '✕' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('open');
        document.getElementById('navToggle').textContent = '☰';
    });
});

/* ─── Lyrics toggle ─── */
function toggleLyrics(btn) {
    const box = btn.nextElementSibling;
    const isOpen = box.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen);
    btn.querySelector('span').textContent = isOpen ? '▲' : '▼';
    btn.lastChild.textContent = isOpen ? ' Click to hide lyrics' : ' Click to show lyrics';
}

/* ─── Chords toggle ─── */
function toggleChords(btn) {
    const box = btn.nextElementSibling;
    const isOpen = box.classList.toggle('open');
    const resource = btn.textContent.toLowerCase().includes('guide') ? 'guide' : 'chords';
    btn.setAttribute('aria-expanded', isOpen);
    btn.querySelector('span').textContent = isOpen ? '▲' : '▼';
    btn.lastChild.textContent = isOpen ? ` Click to hide ${resource}` : ` Click to show ${resource}`;
}

/* ─── Choir guide toggle ─── */
function toggleChoirGuide(btn) {
    const content = document.getElementById('choir-guide-content');
    const isOpen = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', isOpen);
    content.hidden = !isOpen;
    btn.querySelector('.choir-guide-toggle-icon').textContent = isOpen ? '▲' : '▼';
    btn.querySelector('.choir-guide-toggle-prompt').lastChild.textContent =
        isOpen ? ' Click to hide guide' : ' Click to show guide';
}

/* ─── Back to top button ─── */
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
    backTop.classList.toggle('visible', window.scrollY > 400);
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));