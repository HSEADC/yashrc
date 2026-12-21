// Один список видов и для компактного меню, и для системного выбора без JS.
const select = document.querySelector('#pet')
const trigger = document.querySelector('#pet-trigger')
const menu = document.querySelector('#pet-menu')
const search = menu.querySelector('input')
const results = menu.querySelector('.pet-results')
const empty = menu.querySelector('p')
const choices = Array.from(select.options, option => {
  const button = document.createElement('button')
  button.type = 'button'
  button.textContent = option.text
  button.value = option.value
  button.dataset.key = (option.text + ' ' + option.parentElement.label).toLowerCase()
  button.addEventListener('click', () => {
    select.value = option.value
    select.dispatchEvent(new Event('change', { bubbles: true }))
    closeMenu()
    trigger.focus({ preventScroll: true })
  })
  return button
})
results.append(...choices)

function syncChoice() {
  trigger.textContent = select.selectedOptions[0].text
  for (const button of choices) button.setAttribute('aria-pressed', button.value === select.value)
}
function filter() {
  const value = search.value.toLowerCase().trim()
  for (const button of choices) button.hidden = !button.dataset.key.includes(value)
  empty.hidden = choices.some(button => !button.hidden)
  results.scrollTop = 0
}
function closeMenu() {
  menu.hidden = true
  trigger.setAttribute('aria-expanded', 'false')
}
trigger.addEventListener('click', () => {
  if (!menu.hidden) return closeMenu()
  menu.hidden = false
  trigger.setAttribute('aria-expanded', 'true')
  search.value = ''
  filter()
  search.focus({ preventScroll: true })
  menu.scrollIntoView({ block: 'nearest' })
})
search.addEventListener('input', filter)
menu.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeMenu()
    trigger.focus()
    return
  }
  const visible = choices.filter(button => !button.hidden)
  if (event.key === 'Enter' && event.target === search) {
    visible[0]?.click()
  } else if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
    event.preventDefault()
    const index = visible.indexOf(event.target)
    const next = event.key === 'ArrowDown' ? index + 1 : index - 1
    ;(visible[next] || search).focus()
  }
})
function closeOutside(event) {
  if (!menu.hidden && event.target !== trigger && !menu.contains(event.target)) closeMenu()
}
document.addEventListener('pointerdown', closeOutside)
document.addEventListener('focusin', closeOutside)
select.addEventListener('change', syncChoice)
syncChoice()
select.hidden = true
trigger.hidden = false
select.labels[0].htmlFor = trigger.id
