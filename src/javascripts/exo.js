// Интерактив картотеки: карточки видов переворачиваются, паспорта выдвигаются,
// пункты чек-листов отмечаются, тест подбирает вид.

// мобильное меню закрывается по клику на пункт
const toggle = document.getElementById('menu')
document.querySelectorAll('.menu a').forEach((a) =>
  a.addEventListener('click', () => {
    if (toggle) toggle.checked = false
  })
)

// карточки видов на главной: клик — перевернуть
document.querySelectorAll('.flip').forEach((card) => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return
    card.classList.toggle('open')
  })
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      card.classList.toggle('open')
    }
  })
})

// паспорта в справочнике: клик — выдвинуть карточку из ящика
document.querySelectorAll('.pcard__toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.pcard')
    const open = card.classList.toggle('open')
    btn.setAttribute('aria-expanded', open)
  })
})
// если пришли по ссылке на вид — открыть его карточку
if (location.hash) {
  const target = document.querySelector(location.hash)
  const first = target && target.querySelector('.pcard')
  if (first) {
    first.classList.add('open')
    first.querySelector('.pcard__toggle')?.setAttribute('aria-expanded', true)
  }
}

// чек-листы: отметки запоминаются в этом браузере
const KEY = 'yashrc-checklists'
let saved = {}
try {
  saved = JSON.parse(localStorage.getItem(KEY) || '{}')
} catch (e) {
  saved = {}
}
document.querySelectorAll('.cl li[data-id]').forEach((li) => {
  if (saved[li.dataset.id]) li.classList.add('done')
  li.addEventListener('click', () => {
    li.classList.toggle('done')
    saved[li.dataset.id] = li.classList.contains('done')
    try {
      localStorage.setItem(KEY, JSON.stringify(saved))
    } catch (e) {
      /* без хранилища просто не запоминаем */
    }
  })
})

// тест «какой экзот вам подходит»
const quiz = document.querySelector('[data-quiz]')
if (quiz) {
  const steps = [...quiz.querySelectorAll('.quiz-step')]
  const bars = [...quiz.querySelectorAll('.qcard__progress i')]
  const score = {}
  let i = 0
  const show = (n) => {
    steps.forEach((s, k) => s.classList.toggle('on', k === n))
    bars.forEach((b, k) => b.classList.toggle('on', k <= n))
  }
  quiz.querySelectorAll('.opt').forEach((opt) =>
    opt.addEventListener('click', () => {
      ;(opt.dataset.score || '').split(' ').forEach((k) => {
        if (k) score[k] = (score[k] || 0) + 1
      })
      i += 1
      if (i < steps.length - 1) {
        show(i)
      } else {
        const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0]
        const id = best ? best[0] : 'gecko'
        quiz.querySelectorAll('.result').forEach((r) => (r.hidden = r.dataset.id !== id))
        show(steps.length - 1)
      }
    })
  )
  quiz.querySelector('[data-restart]')?.addEventListener('click', () => {
    Object.keys(score).forEach((k) => delete score[k])
    i = 0
    show(0)
  })
  show(0)
}
