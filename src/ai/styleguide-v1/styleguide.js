// Стайлгайд ЯЩРЦ: копирование имён классов и цветов, подсветка раздела в навигации,
// «рентген UDF», живые демо (переворот карточки и пункт чек-листа делает main.js).

const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
const toast = document.querySelector('.A_sg-toast')
let toastTimer

function say(text) {
  if (!toast) return
  toast.textContent = text
  toast.classList.add('A_sg-toast--on')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('A_sg-toast--on'), 1600)
}

// ---------- копирование: имена классов и hex цветов ----------
$$('[data-copy]').forEach((el) =>
  el.addEventListener('click', async () => {
    const value = el.dataset.copy
    try {
      await navigator.clipboard.writeText(value)
      say(`скопировано: ${value}`)
    } catch (e) {
      say(value)
    }
  })
)

// ---------- навигация: подсвечиваем раздел, который сейчас на экране ----------
const links = new Map($$('.A_sg-nav__link').map((a) => [a.getAttribute('href').slice(1), a]))
const spy = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return
      links.forEach((a) => a.classList.remove('A_sg-nav__link--active'))
      const a = links.get(e.target.id)
      if (a) {
        a.classList.add('A_sg-nav__link--active')
        a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
      }
    }),
  { rootMargin: '-40% 0px -55% 0px' }
)
$$('[data-spy]').forEach((s) => spy.observe(s))

// ---------- рентген UDF: обводит каждый уровень своим цветом ----------
const xray = document.querySelector('[data-xray]')
if (xray) {
  const label = xray.firstChild
  xray.addEventListener('click', () => {
    const on = document.body.classList.toggle('sg-xray')
    label.textContent = on ? 'выключить рентген ' : 'включить рентген UDF '
    say(on ? 'Q_ салатовый · A_ голубой · M_ лавандовый · O_ розовый · W_ пунктир' : 'рентген выключен')
  })
}

// ---------- пункт чек-листа в разделе «атомы» ----------
$$('[data-sg-check]').forEach((li) => li.addEventListener('click', () => li.classList.toggle('A_checklist__item--done')))

// ---------- формы-примеры не отправляются, а показывают, что всё работает ----------
$$('.O_sg-section form').forEach((f) =>
  f.addEventListener('submit', (e) => {
    e.preventDefault()
    f.closest('.O_ticket')?.classList.add('O_ticket--sent')
    say('это пример формы — настоящая подписка на главной')
  })
)
