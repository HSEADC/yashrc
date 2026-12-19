// ЯЩРЦ · стайлгайд: оглавление следит за прокруткой, копирование цветов и промпта,
// построение логотипа, сетка поверх страницы, живой образец шрифта.

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]

// ---------- тост ----------
const toast = $('.A_sg-toast')
let tt
function say(text) {
  if (!toast) return
  toast.textContent = text
  toast.classList.add('A_sg-toast--on')
  clearTimeout(tt)
  tt = setTimeout(() => toast.classList.remove('A_sg-toast--on'), 1800)
}

// ---------- копирование: цвета, префиксы UDF, промпт ----------
$$('[data-copy]').forEach((el) =>
  el.addEventListener('click', async () => {
    const v = el.dataset.copy
    try { await navigator.clipboard.writeText(v) } catch (e) { /* без доступа к буферу просто покажем тост */ }
    say(v.length > 30 ? 'промпт скопирован' : `скопировано: ${v}`)
  })
)

// ---------- оглавление: подсвечиваем текущую главу ----------
const links = new Map($$('.A_sg-nav__link').map((a) => [a.getAttribute('href').slice(1), a]))
const spy = new IntersectionObserver(
  (es) => es.forEach((e) => {
    if (!e.isIntersecting) return
    links.forEach((a) => a.classList.remove('A_sg-nav__link--active'))
    const a = links.get(e.target.id)
    if (a) {
      a.classList.add('A_sg-nav__link--active')
      const nav = a.parentElement
      if (nav.scrollWidth > nav.clientWidth) {
        nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2
      }
    }
  }),
  { rootMargin: '-35% 0px -60% 0px' }
)
$$('[data-spy]').forEach((s) => spy.observe(s))

// ---------- построение логотипа ----------
const stage = $('[data-logo-stage]')
$('[data-guides]')?.addEventListener('click', (e) => {
  const on = stage.classList.toggle('O_sg-logo-stage--guides')
  e.currentTarget.setAttribute('aria-pressed', on)
  e.currentTarget.firstChild.textContent = on ? 'спрятать построение ' : 'показать построение '
})

// ---------- сетка поверх страницы ----------
const overlay = $('.Q_sg-overlay')
$('[data-grid-toggle]')?.addEventListener('click', (e) => {
  const on = overlay.classList.toggle('Q_sg-overlay--on')
  e.currentTarget.firstChild.textContent = on ? 'убрать сетку ' : 'наложить сетку на страницу '
  e.currentTarget.setAttribute('aria-pressed', String(on))
  const grid = getComputedStyle(overlay.querySelector('.grid-lines'))
  const n = grid.gridTemplateColumns.split(' ').length
  say(on ? n + (n === 4 ? ' колонки' : ' колонок') + ' (интервал ' + grid.columnGap + ')' : 'сетка убрана')
})
addEventListener('keydown', (e) => { if (e.key === 'g' && !e.target.matches('input, textarea')) $('[data-grid-toggle]')?.click() })

// ---------- живой образец шрифта ----------
const input = $('[data-type-input]')
const samples = $$('.A_sg-scale__sample')
const originals = samples.map((s) => s.innerHTML)
const big = $('[data-type-preview]')
input?.addEventListener('input', () => {
  const v = input.value.trim()
  samples.forEach((s, i) => { if (v) s.textContent = v; else s.innerHTML = originals[i] })
  big.textContent = v ? v.slice(0, 2) : 'Аа'
})

// ---------- пост в сетке: клик — сердечко-закладка ----------
$$('.M_sg-post').forEach((p) =>
  p.addEventListener('dblclick', () => {
    const h = document.createElement('span')
    h.className = 'Q_bookmark'
    h.style.cssText = 'right:auto;left:50%;top:30%;translate:-50% 0;width:14%;height:34%;animation:sg-drop .5s cubic-bezier(.34,1.56,.64,1)'
    p.appendChild(h)
    setTimeout(() => h.remove(), 900)
  })
)
