import './brandCursor.js'
const form = document.querySelector('#my-form')
const email = form.querySelector('[name="email"]')
const button = form.querySelector('[type="submit"]')
const status = form.querySelector('[data-fs-success]')
const ticket = form.closest('.O_ticket')
status.setAttribute('role', 'status')
status.textContent = ''
form.noValidate = true

form.addEventListener('submit', async (event) => {
  event.preventDefault()
  if (button.disabled) return
  ticket?.classList.remove('O_ticket--sent')
  if (!email.value || !email.validity.valid) {
    status.textContent = 'Проверьте адрес почты. Туда мы пришлём первую карточку.'
    email.focus()
    return
  }
  button.disabled = true
  email.readOnly = true
  status.textContent = 'Оформляем абонемент…'
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    })
    if (!response.ok) throw new Error('Subscription failed')
    form.reset()
    ticket?.classList.add('O_ticket--sent')
    status.textContent = 'Абонемент ваш! Раз в неделю будем присылать на почту карточку вида и статью.'
  } catch {
    status.textContent = 'Не удалось оформить абонемент. Попробуйте ещё раз чуть позже.'
  } finally {
    button.disabled = false
    email.readOnly = false
  }
})
