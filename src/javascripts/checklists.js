import { care } from './care.js'
import { bindList } from './marks.js'

const picker = document.querySelector('#pet')
const lists = [...document.querySelectorAll('.care .cl')]
const url = new URL(location.href)
const initial = url.searchParams.get('pet')
if (Object.hasOwn(care, initial)) picker.value = initial
const shared = [
  ['Найти клинику, которая принимает этот вид', 'Посчитать расходы на корм, оборудование и осмотры за год'],
  ['Записать дату последнего кормления у заводчика', 'Дать питомцу освоиться без лишних контактов'],
  ['Сравнить аппетит и активность с прошлой неделей', 'Проверить запас привычного корма'],
  ['Согласовать с клиникой способ перевозки', 'Записать, что изменилось и когда вы это заметили']
]
function render() {
  const id = picker.value
  document.querySelector('#care-pdf').href = '../checklists/' + id + '.pdf'
  const option = picker.selectedOptions[0]
  document.querySelector('#passport').href = 'dictionary.html#' + id
  document.querySelectorAll('[data-portrait]').forEach(img => { img.hidden = img.dataset.portrait !== id })
  document.querySelector('.care').style.setProperty('--pet-color', 'var(--' + option.dataset.color + ')')
  document.querySelector('.care').style.setProperty('--pet-text', option.dataset.color === 'sage' ? 'white' : 'var(--graphite)')
  lists.forEach((card, index) => {
    const ul = card.querySelector('ul')
    const clear = card.querySelector('button')
    card.querySelector('.cl__tab').textContent = option.text
    const items = [...care[id].slice(index * 2, index * 2 + 2), ...shared[index]].map((text, n) => {
      const item = document.createElement('li')
      item.textContent = text
      item.dataset.id = [id, card.id, n].join(':')
      return item
    })
    ul.replaceChildren(...items)
    clear.onclick = bindList(items, 'done', (count) => {
      card.querySelector('.stamp').textContent = count === items.length ? 'готово!' : count + ' из ' + items.length
      clear.disabled = !count
    })
  })
}
picker.addEventListener('change', () => {
  render()
  const next = new URL(location.href)
  next.searchParams.set('pet', picker.value)
  try { history.replaceState(null, '', next) } catch { /* локальная копия */ }
})
render()
