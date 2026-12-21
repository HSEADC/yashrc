import paw from '../images/cursor-ferret.svg?raw'
import link from '../images/cursor-link.svg?raw'
import arrow from '../images/cursor.svg?raw'
import '../stylesheets/brandCursor.css'

// One persistent SVG, independent of the element under the mouse.
const root = document.documentElement
const pointer = document.createElement('div')
pointer.id = 'yashrc-pointer'
pointer.setAttribute('aria-hidden', 'true')
pointer.innerHTML = arrow + link + paw
let dragging = false
document.body.append(pointer)

function hide() {
  dragging = false
  root.classList.remove('has-yashrc-pointer')
}
function move(event) {
  if (event.pointerType !== 'mouse') return hide()
  const target = event.target
  if (!(target instanceof Element)) return
  const sticker = target.closest('.Q_sticker--drag, .sticker')
  if (event.type === 'pointerdown') dragging = !!sticker
  if (event.type === 'pointerup') dragging = false
  let mode = 'arrow'
  if (dragging) mode = 'paw'
  else if (!target.closest(':disabled,[aria-disabled="true"]')) {
    if (sticker || target.closest('button,.A_button,.M_folder,.O_flip-card,a[class*="card"],[role="button"],label,summary,select,[data-copy],input:is([type=submit],[type=checkbox],[type=radio]),[data-cursor]')) mode = 'paw'
    else if (target.closest('a[href],[role="link"]')) mode = 'link'
  }
  if (pointer.dataset.mode !== mode) pointer.dataset.mode = mode
  pointer.style.transform = `translate3d(${event.clientX - 5}px,${event.clientY - 3}px,0)`
  if (!root.classList.contains('has-yashrc-pointer')) {
    root.classList.add('has-yashrc-pointer')
  }
}
const options = {capture: true, passive: true}
for (const type of ['pointermove','pointerdown','pointerup','pointerover']) {
  window.addEventListener(type, move, options)
}
root.addEventListener('pointerleave', hide)
window.addEventListener('blur', hide)
window.addEventListener('pagehide', hide)
document.addEventListener('visibilitychange', hide)

window.addEventListener('pointercancel', hide, options)
