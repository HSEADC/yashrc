// ЯЩРЦ · движение для внутренних страниц: появление, буквы, кнопки,
// наклон карточек, курсор, закладка-прогресс, стикеры, которые можно утащить.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
const $$ = (s, r = document) => [...r.querySelectorAll(s)]

// ---------- появление при прокрутке ----------
const io = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('m-in'); io.unobserve(e.target) } }),
  { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
)
$$('.card, .panel, .cl, .pcard, .gf, .polaroid, .photo, .qcard, .group__head, .quote, .cover, .prose > *, .outline li, .soon, .life, .giant-word').forEach((el) => {
  if (el.closest('.header, .menu')) return
  el.style.setProperty('--mi', Math.max(0, [...el.parentElement.children].indexOf(el)) % 6)
  el.classList.add('m-reveal')
  reduce ? el.classList.add('m-in') : io.observe(el)
})
$$('.cover, .card__img, .photo').forEach((el) => { el.classList.add('m-wipe'); reduce ? el.classList.add('m-in') : io.observe(el) })

// ---------- буквы заголовков подпрыгивают волной ----------
function splitLetters(el) {
  const walk = (node) => {
    ;[...node.childNodes].forEach((n) => {
      if (n.nodeType === 3 && n.textContent.trim()) {
        const frag = document.createDocumentFragment()
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (/^\s+$/.test(part) || !part) { frag.appendChild(document.createTextNode(part)); return }
          const w = document.createElement('span')
          w.className = 'm-word'
          ;[...part].forEach((ch) => { const s = document.createElement('span'); s.className = 'm-letter'; s.textContent = ch; w.appendChild(s) })
          frag.appendChild(w)
        })
        n.replaceWith(frag)
      } else if (n.nodeType === 1 && !n.matches('img, .pill-img')) walk(n)
    })
  }
  walk(el)
  const letters = $$('.m-letter', el)
  el.addEventListener('pointerenter', () =>
    letters.forEach((l, i) => setTimeout(() => { l.classList.add('m-letter--jump'); setTimeout(() => l.classList.remove('m-letter--jump'), 260) }, i * 28))
  )
}
if (!reduce) $$('.title, .page-title, .qa__q, .group__head h2').forEach(splitLetters)

// ---------- кнопки: волна от клика и магнит ----------
$$('.btn').forEach((b) => {
  b.addEventListener('pointerdown', (e) => {
    if (reduce) return
    const r = b.getBoundingClientRect(); const size = Math.max(r.width, r.height)
    const w = document.createElement('span'); w.className = 'm-ripple'
    Object.assign(w.style, { width: size + 'px', height: size + 'px', left: e.clientX - r.left - size / 2 + 'px', top: e.clientY - r.top - size / 2 + 'px' })
    b.appendChild(w); w.addEventListener('animationend', () => w.remove())
  })
  if (fine && !reduce) {
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.22}px ${(e.clientY - r.top - r.height / 2) * 0.3}px` })
    b.addEventListener('pointerleave', () => (b.style.translate = ''))
  }
})

// ---------- наклон и блик ----------
if (fine && !reduce) {
  $$('.card, .qcard, .panel--glass, .pcard').forEach((el) => {
    el.classList.add('m-tilt')
    const strong = !el.matches('.pcard')
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width; const y = (e.clientY - r.top) / r.height
      if (strong) { el.style.setProperty('--ry', ((x - 0.5) * 8).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((0.5 - y) * 6).toFixed(2) + 'deg') }
      el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%')
    })
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry') })
  })
}

// ---------- курсор ----------
if (fine && !reduce) {
  const c = document.createElement('div'); c.className = 'm-cursor'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<span></span>'
  document.body.appendChild(c)
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y
  addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; c.classList.add('m-cursor--on') })
  ;(function loop() { x += (tx - x) * 0.2; y += (ty - y) * 0.2; c.style.transform = `translate(${x}px, ${y}px)`; c.style.setProperty('--tilt', Math.max(-35, Math.min(35, (tx - x) * -0.9)).toFixed(1) + 'deg'); requestAnimationFrame(loop) })()
  const label = c.querySelector('span')
  const hints = [['.card', 'читать'], ['.pcard__toggle', 'выдвинуть'], ['.gf', 'открыть'], ['.opt', 'выбрать'], ['.cl li', 'отметить'], ['.sticker', 'утащить']]
  hints.forEach(([sel, text]) => $$(sel).forEach((el) => {
    el.addEventListener('pointerenter', () => { label.textContent = text; c.classList.add('m-cursor--big') })
    el.addEventListener('pointerleave', () => c.classList.remove('m-cursor--big'))
  }))
}

// ---------- закладка-прогресс и прячущаяся шапка ----------
const bar = document.createElement('div'); bar.className = 'm-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar)
const header = document.querySelector('.header'); const menu = document.getElementById('menu')
let last = scrollY
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight
  bar.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(3) : 0)
  if (header) header.classList.toggle('header--hidden', !(menu && menu.checked) && scrollY > last && scrollY > 300)
  last = scrollY
}, { passive: true })

// ---------- стикеры: тащим мышью, отпускаем — пружинят назад; двойной клик — всплеск ----------
function burst(x, y, src) {
  if (reduce) return
  for (let i = 0; i < 8; i++) {
    const img = document.createElement('img'); img.className = 'm-confetti'; img.src = src; img.alt = ''
    const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.5; const d = 90 + Math.random() * 90
    Object.assign(img.style, { left: x - 23 + 'px', top: y - 23 + 'px' })
    img.style.setProperty('--dx', Math.cos(a) * d + 'px'); img.style.setProperty('--dy', Math.sin(a) * d - 40 + 'px'); img.style.setProperty('--dr', (Math.random() * 120 - 60).toFixed(0) + 'deg')
    document.body.appendChild(img); img.addEventListener('animationend', () => img.remove())
  }
}
$$('.sticker').forEach((s) => {
  if (s.closest('a, button')) return
  let sx = 0, sy = 0, on = false
  s.addEventListener('pointerdown', (e) => { on = true; sx = e.clientX; sy = e.clientY; s.setPointerCapture(e.pointerId); s.classList.add('m-dragging'); e.preventDefault() })
  s.addEventListener('pointermove', (e) => { if (on) s.style.translate = `${e.clientX - sx}px ${e.clientY - sy}px` })
  const up = () => { if (!on) return; on = false; s.classList.remove('m-dragging'); s.style.translate = '' }
  s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up)
  s.addEventListener('dblclick', (e) => burst(e.clientX, e.clientY, s.src))
})

// ---------- тест: результат вылетает со стикерами ----------
$$('.result').forEach((r) => {
  new MutationObserver(() => {
    if (r.hidden) return
    setTimeout(() => { const b = r.getBoundingClientRect(); if (b.width) burst(b.left + b.width * 0.2, b.top + 80, document.querySelector('.qcard .sticker, .sticker')?.src || '') }, 80)
  }).observe(r, { attributes: true, attributeFilter: ['hidden'] })
})

// ---------- статьи: фильтр по разделам картотеки ----------
const tabs = $$('.tabs [data-filter]')
if (tabs.length) {
  const cards = $$('.card[data-cat]')
  tabs.forEach((t) =>
    t.addEventListener('click', () => {
      const f = t.dataset.filter
      tabs.forEach((x) => x.setAttribute('aria-pressed', x === t))
      let i = 0
      cards.forEach((c) => {
        const show = f === 'all' || c.dataset.cat === f
        c.classList.toggle('is-hidden', !show)
        c.classList.remove('is-shown')
        if (show) { void c.offsetWidth; c.style.animationDelay = (i++ * 60) + 'ms'; c.classList.add('is-shown', 'm-in') }
      })
    })
  )
}

// ---------- форма подписки: сообщения по-русски вместо стандартных англоязычных ----------
const ruText = (el) => {
  const t = el.textContent.trim()
  if (!t) return
  if (/thank/i.test(t)) el.textContent = 'Готово! Абонемент выдан — первая карточка придёт на почту'
  else if (/email/i.test(t) && /valid|invalid|should/i.test(t)) el.textContent = 'Кажется, в почте опечатка — проверьте собачку'
  else if (/required|missing/i.test(t)) el.textContent = 'Нужна почта, чтобы выдать абонемент'
  else if (/[a-z]{4,}/i.test(t) && !/[а-я]/i.test(t)) el.textContent = 'Что-то пошло не так — попробуйте ещё раз чуть позже'
}
$$('[data-fs-success], [data-fs-error]').forEach((el) => {
  new MutationObserver(() => ruText(el)).observe(el, { childList: true, characterData: true, subtree: true })
})
