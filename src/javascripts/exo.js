import './menu.js'
import { bindList } from './marks.js'
// Интерактив картотеки: карточки видов переворачиваются, паспорта выдвигаются,
// пункты чек-листов отмечаются, тест подбирает вид.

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
// Ссылка может вести и на группу, и на конкретный паспорт.
function openPassport() {
  const target = document.getElementById(location.hash.slice(1))
  const card = target?.matches('.pcard') ? target : target?.querySelector('.pcard')
  if (!card) return
  card.classList.add('open')
  card.querySelector('.pcard__toggle')?.setAttribute('aria-expanded', true)
}
openPassport()
window.addEventListener('hashchange', openPassport)

// Встроенные списки в статьях.
document.querySelectorAll('.cl').forEach(card => {
  const items = [...card.querySelectorAll('li[data-id]')]
  if (items.length) bindList(items, 'done', count => {
    card.querySelector('.stamp').textContent = count === items.length ? 'готово!' : count + ' из ' + items.length
  })
})
