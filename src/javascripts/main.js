// ЯЩРЦ · главная. Интерактив и анимации по классам UDF.
// Всё, что двигается, выключается при prefers-reduced-motion.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

// ---------- O_menu: закрываем мобильное меню по клику на пункт ----------
const toggle = document.getElementById('menu')
$$('.O_menu a').forEach((a) =>
  a.addEventListener('click', () => {
    if (toggle) toggle.checked = false
  })
)

// ---------- появление при прокрутке: [data-reveal] → .is-visible ----------
const revealer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible')
        revealer.unobserve(e.target)
      }
    }),
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
)
$$('[data-reveal]').forEach((el) => (reduce ? el.classList.add('is-visible') : revealer.observe(el)))

// ---------- O_header прячется при прокрутке вниз, Q_scroll-progress растёт ----------
const header = document.querySelector('[data-header]')
const progress = document.querySelector('.Q_scroll-progress')
let lastY = window.scrollY
let ticking = false
function onScroll() {
  const y = window.scrollY
  const max = document.documentElement.scrollHeight - innerHeight
  if (progress) progress.style.setProperty('--p', max > 0 ? (y / max).toFixed(3) : 0)
  if (header) {
    header.classList.toggle('O_header--scrolled', y > 40)
    const menuOpen = toggle && toggle.checked
    header.classList.toggle('O_header--hidden', !menuOpen && y > lastY && y > 300)
  }
  // скорость бегущей строки зависит от скорости прокрутки
  if (marqueeAnim) marqueeAnim.playbackRate = Math.min(6, 1 + Math.abs(y - lastY) / 12)
  lastY = y
  ticking = false
}
window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      requestAnimationFrame(onScroll)
      ticking = true
    }
  },
  { passive: true }
)

// ---------- M_marquee__track: ускоряется при прокрутке и плавно тормозит ----------
const track = document.querySelector('[data-marquee]')
const marqueeAnim = track && !reduce ? track.getAnimations()[0] : null
if (marqueeAnim) {
  setInterval(() => {
    if (marqueeAnim.playbackRate > 1) marqueeAnim.playbackRate = Math.max(1, marqueeAnim.playbackRate * 0.9)
  }, 80)
}

// ---------- A_button: волна от клика ----------
$$('.A_button').forEach((btn) =>
  btn.addEventListener('pointerdown', (e) => {
    if (reduce) return
    const r = btn.getBoundingClientRect()
    const size = Math.max(r.width, r.height)
    const wave = document.createElement('span')
    wave.className = 'Q_ripple'
    wave.style.width = wave.style.height = size + 'px'
    wave.style.left = e.clientX - r.left - size / 2 + 'px'
    wave.style.top = e.clientY - r.top - size / 2 + 'px'
    btn.appendChild(wave)
    wave.addEventListener('animationend', () => wave.remove())
  })
)

// ---------- [data-magnet]: кнопки и ссылки тянутся за курсором ----------
if (finePointer && !reduce) {
  $$('[data-magnet]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left - r.width / 2) * 0.25
      const y = (e.clientY - r.top - r.height / 2) * 0.35
      el.style.translate = `${x}px ${y}px`
    })
    el.addEventListener('pointerleave', () => (el.style.translate = ''))
  })
}

// ---------- [data-tilt]: карточки наклоняются за курсором, по стеклу бежит блик ----------
if (finePointer && !reduce) {
  $$('[data-tilt], [data-tilt-light]').forEach((el) => {
    const glare = el.querySelector('.W_folder__front, .M_flip-card__front') || el
    const tilt = el.hasAttribute('data-tilt')
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      if (tilt) {
        el.style.setProperty('--ry', ((px - 0.5) * 10).toFixed(2) + 'deg')
        el.style.setProperty('--rx', ((0.5 - py) * 8).toFixed(2) + 'deg')
      }
      const g = glare.getBoundingClientRect()
      glare.style.setProperty('--mx', ((e.clientX - g.left) / g.width) * 100 + '%')
      glare.style.setProperty('--my', ((e.clientY - g.top) / g.height) * 100 + '%')
    })
    el.addEventListener('pointerleave', () => {
      el.style.removeProperty('--rx')
      el.style.removeProperty('--ry')
    })
  })
}

// ---------- A_cursor: закладка, которая качается за мышью; над карточками превращается в бирку-подсказку ----------
const cursor = document.querySelector('.A_cursor')
if (cursor && finePointer && !reduce) {
  const label = cursor.querySelector('.Q_cursor__label')
  let cx = innerWidth / 2
  let cy = innerHeight / 2
  let tx = cx
  let ty = cy
  window.addEventListener('pointermove', (e) => {
    tx = e.clientX
    ty = e.clientY
    cursor.classList.add('A_cursor--on')
  })
  document.addEventListener('pointerleave', () => cursor.classList.remove('A_cursor--on'))
  const loop = () => {
    cx += (tx - cx) * 0.18
    cy += (ty - cy) * 0.18
    cursor.style.transform = `translate(${cx}px, ${cy}px)`
    cursor.style.setProperty('--tilt', Math.max(-35, Math.min(35, (tx - cx) * -0.9)).toFixed(1) + 'deg')
    requestAnimationFrame(loop)
  }
  loop()
  $$('[data-cursor]').forEach((el) => {
    el.addEventListener('pointerenter', () => {
      label.textContent = el.dataset.cursor
      cursor.classList.add('A_cursor--big')
    })
    el.addEventListener('pointerleave', () => cursor.classList.remove('A_cursor--big'))
  })
}

// ---------- O_hero: папки и фото-таблетки чуть плывут за мышью ----------
const hero = document.querySelector('[data-parallax]')
if (hero && finePointer && !reduce) {
  const pills = $$('.Q_pill, .Q_title-sticker', hero)
  hero.addEventListener('pointermove', (e) => {
    const x = e.clientX / innerWidth - 0.5
    const y = e.clientY / innerHeight - 0.5
    pills.forEach((p, i) => (p.style.translate = `${x * (i ? -18 : 18)}px ${y * 12}px`))
  })
}

// ---------- O_flip-card: клик или Enter — перевернуть карточку вида ----------
$$('.O_flip-card').forEach((card) => {
  const flip = () => {
    const open = card.classList.toggle('O_flip-card--open')
    card.setAttribute('aria-pressed', open)
  }
  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return
    flip()
  })
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      flip()
    }
  })
})

// ---------- O_quiz-card: варианты ответа выбираются, полоска прогресса растёт ----------
const teaser = document.querySelector('[data-quiz-teaser]')
if (teaser) {
  const bars = $$('.Q_progress__bar', teaser)
  $$('.A_option', teaser).forEach((opt) =>
    opt.addEventListener('click', () => {
      $$('.A_option', teaser).forEach((o) => o.classList.remove('A_option--picked'))
      opt.classList.add('A_option--picked')
      bars[1]?.classList.add('Q_progress__bar--on')
      setTimeout(() => (location.href = 'pages/test.html'), 650)
    })
  )
}

// ---------- M_checklist: отметки запоминаются, полный список — всплеск стикеров ----------
const KEY = 'yashrc-checklists'
let saved = {}
try {
  saved = JSON.parse(localStorage.getItem(KEY) || '{}')
} catch (e) {
  saved = {}
}
function burst(x, y, src) {
  if (reduce) return
  for (let i = 0; i < 8; i++) {
    const img = document.createElement('img')
    img.className = 'Q_confetti'
    img.src = src
    img.alt = ''
    const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.5
    const d = 90 + Math.random() * 90
    img.style.left = x - 23 + 'px'
    img.style.top = y - 23 + 'px'
    img.style.setProperty('--dx', Math.cos(a) * d + 'px')
    img.style.setProperty('--dy', Math.sin(a) * d - 40 + 'px')
    img.style.setProperty('--dr', (Math.random() * 120 - 60).toFixed(0) + 'deg')
    document.body.appendChild(img)
    img.addEventListener('animationend', () => img.remove())
  }
}
$$('[data-checklist]').forEach((list) => {
  const items = $$('.A_checklist__item', list)
  const sticker = list.querySelector('.Q_sticker')
  const check = () => {
    const all = items.every((li) => li.classList.contains('A_checklist__item--done'))
    list.classList.toggle('M_checklist--done', all)
    return all
  }
  items.forEach((li) => {
    if (saved[li.dataset.id]) li.classList.add('A_checklist__item--done')
    li.addEventListener('click', (e) => {
      li.classList.toggle('A_checklist__item--done')
      saved[li.dataset.id] = li.classList.contains('A_checklist__item--done')
      try {
        localStorage.setItem(KEY, JSON.stringify(saved))
      } catch (err) {
        /* без хранилища просто не запоминаем */
      }
      if (check() && sticker) burst(e.clientX, e.clientY, sticker.src)
    })
  })
  check()
})

// ---------- O_ticket: после отправки формы закладка вытягивается ----------
const form = document.getElementById('my-form')
if (form) {
  form.addEventListener('submit', () => form.closest('.O_ticket')?.classList.add('O_ticket--sent'))
}

// ---------- A_title: буквы подпрыгивают волной при наведении ----------
function splitLetters(el) {
  const walk = (node) =>
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3 && n.textContent.trim()) {
        const frag = document.createDocumentFragment()
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part || /^\s+$/.test(part)) return frag.appendChild(document.createTextNode(part))
          const w = document.createElement('span')
          w.className = 'Q_word-box'
          ;[...part].forEach((ch) => {
            const s = document.createElement('span')
            s.className = 'Q_letter'
            s.textContent = ch
            w.appendChild(s)
          })
          frag.appendChild(w)
        })
        n.replaceWith(frag)
      } else if (n.nodeType === 1 && !n.matches('img, .Q_pill, .Q_title-sticker')) walk(n)
    })
  walk(el)
  const letters = $$('.Q_letter', el)
  el.addEventListener('pointerenter', () =>
    letters.forEach((l, i) =>
      setTimeout(() => {
        l.classList.add('Q_letter--jump')
        setTimeout(() => l.classList.remove('Q_letter--jump'), 260)
      }, i * 28)
    )
  )
}
if (!reduce) $$('.A_title, .A_picker__title, .A_sg-motion__title').forEach(splitLetters)

// ---------- Q_sticker: стикер можно утащить, он пружинит назад; двойной клик — всплеск ----------
$$('.Q_sticker').forEach((s) => {
  if (s.closest('a, button, .O_flip-card') || reduce) return
  s.classList.add('Q_sticker--drag')
  let sx = 0
  let sy = 0
  let on = false
  s.addEventListener('pointerdown', (e) => {
    on = true
    sx = e.clientX
    sy = e.clientY
    s.setPointerCapture(e.pointerId)
    s.classList.add('Q_sticker--dragging')
    e.preventDefault()
    e.stopPropagation()
  })
  s.addEventListener('pointermove', (e) => {
    if (on) s.style.translate = `${e.clientX - sx}px ${e.clientY - sy}px`
  })
  const up = () => {
    if (!on) return
    on = false
    s.classList.remove('Q_sticker--dragging')
    s.style.translate = ''
  }
  s.addEventListener('pointerup', up)
  s.addEventListener('pointercancel', up)
  s.addEventListener('click', (e) => e.stopPropagation())
  s.addEventListener('dblclick', (e) => burst(e.clientX, e.clientY, s.src))
})

// ---------- фото в карточках статей проявляются шторкой ----------
$$('.W_article-card__media').forEach((m) => (reduce ? m.classList.add('is-visible') : revealer.observe(m)))
