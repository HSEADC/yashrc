// Один переключатель для обеих версий шапки.
const toggle = document.getElementById('menu')
const burger = document.querySelector('label[for="menu"]')
const menu = document.querySelector('.menu, .O_menu')
if (toggle && burger && menu) {
  function sync() {
    burger.setAttribute('aria-expanded', String(toggle.checked))
    burger.setAttribute('aria-label', toggle.checked ? 'Закрыть меню' : 'Открыть меню')
    menu.inert = !toggle.checked
  }
  burger.tabIndex = 0
  burger.setAttribute('role', 'button')
  burger.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle.click() }
  })
  toggle.addEventListener('change', sync)
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.checked) {
      toggle.checked = false
      sync()
      burger.focus()
    }
  })
  document.querySelectorAll('.menu a, .O_menu a, .Q_scroll-progress').forEach(link => {
    link.addEventListener('click', () => { toggle.checked = false; sync() })
  })
  sync()
}
export { toggle }
