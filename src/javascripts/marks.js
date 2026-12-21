// На главной и в полной карточке используются одинаковые ключи.
let saved = {}
const key = 'yashrc-checklists'
try { saved = JSON.parse(localStorage.getItem(key)) || {} } catch { /* без хранилища */ }

export function bindList(items, doneClass, update) {
  function sync() {
    let count = 0
    for (const item of items) {
      const checked = !!saved[item.dataset.id]
      item.classList.toggle(doneClass, checked)
      item.setAttribute('aria-checked', String(checked))
      if (checked) count++
    }
    update(count)
  }
  function save() {
    sync()
    try { localStorage.setItem(key, JSON.stringify(saved)) } catch { /* отметки останутся до перезагрузки */ }
  }
  for (const item of items) {
    item.setAttribute('role', 'checkbox')
    item.tabIndex = 0
    item.addEventListener('click', () => {
      saved[item.dataset.id] = !saved[item.dataset.id]
      save()
    })
    item.addEventListener('keydown', e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); item.click() }
    })
  }
  sync()
  return () => {
    for (const item of items) delete saved[item.dataset.id]
    save()
  }
}
