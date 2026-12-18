const rounds = {
  photo: [
    ['Как называется этот геккон?', ['Леопардовый геккон', 'Реснитчатый геккон', 'Бородатая агама'], 1, 'Посмотрите на гребни над глазами. Они похожи на ресницы и тянутся дальше по бокам головы.'],
    ['Кто прячется под водой?', ['Аксолотль', 'Рогатка', 'Красноухая черепаха'], 0, 'У аксолотля по бокам головы видны наружные жабры. Они похожи на маленькие веточки.'],
    ['Узнаёте змею?', ['Королевский питон', 'Молочная змея', 'Маисовый полоз'], 2, 'Это маисовый полоз. У этой особи по спине идёт ряд крупных пятен. У других полозов окраска может отличаться.'],
    ['Кто выбрался погреться?', ['Среднеазиатская черепаха', 'Красноухая черепаха', 'Бородатая агама'], 1, 'Красноухую черепаху выдают цветные полоски позади глаз.'],
    ['Что за зверёк с большими глазами?', ['Сахарный поссум', 'Короткохвостый опоссум', 'Реснитчатый геккон'], 0, 'Тёмная полоса на лбу, большие глаза и пушистый хвост — приметы сахарного поссума.']
  ],
  habits: [
    ['Кто просыпается к вечеру и проводит ночь с сородичами?', ['Бородатая агама', 'Сахарный поссум', 'Среднеазиатская черепаха'], 1, 'Сахарные поссумы активны по ночам. Днём они собираются в укрытии и спят вместе.'],
    ['Кого можно долго искать, пока не заметишь глаза над грунтом?', ['Рогатку', 'Аксолотля', 'Реснитчатого геккона'], 0, 'Рогатка прячется в грунте и из засады поджидает добычу.'],
    ['Кто чаще выходит на открытое место погреться при свете дня?', ['Королевский питон', 'Сахарный поссум', 'Бородатая агама'], 2, 'Агама активна днём. Она перемещается между местом прогрева и прохладными участками.'],
    ['Кто умеет планировать с ветки на ветку?', ['Сахарный поссум', 'Короткохвостый опоссум', 'Леопардовый геккон'], 0, 'Между передними и задними лапами поссума есть кожная перепонка. В прыжке он расправляет её.'],
    ['Кто может сбросить старую кожу одной длинной «рубашкой»?', ['Красноухая черепаха', 'Маисовый полоз', 'Рогатка'], 1, 'Когда полоз линяет, старая кожа выворачивается наизнанку, как чулок.']
  ],
  home: [
    ['Для кого готовят аквариум с прохладной водой и слабым течением?', ['Аксолотль', 'Рогатка', 'Королевский питон'], 0, 'Аксолотль всю жизнь проводит в воде. Ему нужны укрытия и спокойная вода без сильной струи от фильтра.'],
    ['Кому нужны и место для плавания, и сухой островок под лампами?', ['Среднеазиатская черепаха', 'Аксолотль', 'Красноухая черепаха'], 2, 'Красноухая черепаха плавает и кормится в воде, а для прогрева выходит на сушу.'],
    ['Для какого геккона особенно важны высота и ветки на разных уровнях?', ['Леопардовый', 'Реснитчатый'], 1, 'Реснитчатый геккон живёт на деревьях. Ветки и листва дают ему маршруты для лазания и места для отдыха.'],
    ['Кому из этих животных пригодится отдельное влажное укрытие для линьки в сухом террариуме?', ['Леопардовый геккон', 'Аксолотль', 'Сахарный поссум'], 0, 'Влажное укрытие даёт геккону возможность самому выбрать подходящие условия во время линьки.'],
    ['Для кого особенно опасна большая высота от грунта до крышки?', ['Реснитчатый геккон', 'Сахарный поссум', 'Красноколенный птицеед'], 2, 'Наземный птицеед может травмироваться при падении. Важно учитывать расстояние от поверхности грунта до крышки.']
  ]
}

const $ = selector => document.querySelector(selector)
const params = new URLSearchParams(location.search)
const type = params.get('quiz')
if (type === 'match' || Object.hasOwn(rounds, type)) start()

function start() {
  const match = type === 'match'
  const questions = rounds[type]
  const steps = [...document.querySelectorAll('.quiz-step')]
  const bars = [...document.querySelectorAll('.qcard__progress i')]
  const answers = []
  const first = params.get('first')
  if (match && /^[012]$/.test(first)) {
    answers.push(Number(first))
    try { history.replaceState(null, '', '?quiz=match') } catch { /* локальная копия */ }
  }
  $('.quiz-home').hidden = true
  $('.quiz-room').hidden = false
  $('#quiz-name').textContent = $('.quiz-cover[href="?quiz=' + type + '"] strong').textContent
  document.title = $('#quiz-name').textContent + ' — ящрц'
  $('#quiz-intro').textContent = match
    ? 'Пять вопросов о вашем ритме жизни. Результат подскажет, с какого вида начать знакомство.'
    : 'Пять вопросов с подсказками после каждого ответа.'
  const photos = $('#photos')
  photos.hidden = type !== 'photo'
  const opts = $('#trivia .options')
  const feedback = $('.quiz-feedback')
  const next = $('#next')

  function focusOn(el) {
    el.tabIndex = -1
    el.focus({ preventScroll: true })
    const box = $('[data-quiz]').getBoundingClientRect()
    if (box.top < 0 || box.bottom > innerHeight) $('[data-quiz]').scrollIntoView({ block: 'start' })
  }

  function show(focus = true) {
    const n = answers.length
    const end = n === bars.length
    bars.forEach((bar, i) => bar.classList.toggle('on', i <= n))
    $('#back').hidden = !n || end
    $('#match').hidden = !match
    $('#summary').hidden = match || !end
    $('#trivia').hidden = match || end
    if (match) {
      steps.forEach((step, i) => step.classList.toggle('on', i === n))
      if (end) {
        const points = {}
        answers.forEach((choice, i) => {
          const ids = steps[i].querySelectorAll('.opt')[choice].dataset.score.split(' ')
          ids.forEach(id => { points[id] = (points[id] || 0) + 1 })
        })
        const best = Object.keys(points).sort((a, b) => points[b] - points[a])[0]
        steps[n].querySelectorAll('.result').forEach(el => { el.hidden = el.dataset.id !== best })
      }
      if (focus) focusOn(steps[n].querySelector(end ? '.result:not([hidden]) h3' : 'h3'))
    } else if (end) {
      const score = answers.filter((answer, i) => answer === questions[i][2]).length
      $('#summary h3').textContent = score + ' из ' + n
      $('#summary p').textContent = score === n ? 'Вы узнали всех обитателей этой подборки. Попробуем другую тему?' : 'Загляните в паспорта животных. Там можно сравнить их привычки и условия жизни.'
      $('#more').href = score === n ? 'test.html' : 'dictionary.html'
      $('#more').textContent = score === n ? 'другие тесты' : 'открыть справочник'
      focusOn($('#summary h3'))
    } else {
      const [question, choices, correct, reason] = questions[n]
      $('#counter').textContent = 'вопрос ' + (n + 1) + ' из ' + questions.length
      $('#question').textContent = question
      Array.from(photos.children).forEach((img, i) => { img.hidden = n !== i })
      opts.replaceChildren()
      feedback.hidden = true
      choices.forEach((choice, i) => {
        const button = document.createElement('button')
        button.className = 'opt'
        button.type = 'button'
        button.appendChild(document.createElement('b')).textContent = 'абв'[i]
        button.append(choice)
        opts.append(button)
        button.onclick = () => {
          Array.from(opts.children).forEach(el => { el.disabled = true })
          opts.children[correct].classList.add('correct')
          button.classList.add('chosen')
          feedback.hidden = false
          feedback.querySelector('p').textContent = (correct === i ? 'Верно! ' : 'Правильный ответ — «' + choices[correct] + '». ') + reason
          next.textContent = n === questions.length - 1 ? 'узнать результат' : 'дальше'
          next.onclick = () => { answers.push(i); show() }
          next.focus({ preventScroll: true })
          feedback.scrollIntoView({ block: 'nearest' })
        }
      })
      if (focus) focusOn($('#question'))
    }
  }
  steps.forEach(step => step.querySelectorAll('.opt').forEach((el, i) => {
    el.onclick = () => { answers.push(i); show() }
  }))
  $('#back').onclick = () => { answers.pop(); show() }
  document.querySelectorAll('[data-restart]').forEach(button => {
    button.onclick = () => { answers.length = 0; show() }
  })
  show(answers.length > 0)
}
