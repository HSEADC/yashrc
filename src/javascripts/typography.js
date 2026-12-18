// Не отделяем предлоги и короткие союзы от следующего слова.
// Сохраняем разметку, пробелы между блоками и текст в полях ввода.
const shortWords = /(?<![\p{L}\p{N}-])(без|безо|в|во|для|до|за|из|изо|из-за|из-под|к|ко|между|на|над|надо|о|об|обо|от|ото|перед|передо|по|под|подо|при|про|с|со|у|через|вне|после|кроме|возле|около|вместо|вокруг|среди|ради|а|и|но|или|не|ни)[ \t\r\n]+(?=\S)/giu

function bindText(node) {
  if (!/[а-яё]/i.test(node.data) || node.parentElement?.closest('script, style, pre, code, textarea, [contenteditable], .m-letter, .Q_letter')) return
  const text = node.data.replace(shortWords, '$1\u00a0')
  if (text !== node.data) node.data = text
}

function format(root) {
  if (root.nodeType === Node.TEXT_NODE) return bindText(root)
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) bindText(walker.currentNode)
}

format(document.body)
// Тексты вопросов, результатов тестов и пунктов чек-листов меняются без перезагрузки.
new MutationObserver(records => {
  for (const record of records) {
    for (const node of record.addedNodes) format(node)
  }
}).observe(document.body, { childList: true, subtree: true })
