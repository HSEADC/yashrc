# Главная и стайлгайд по UDF

Главная (`src/index.html`) и стайлгайд (`src/pages/styleguide.html`) свёрстаны с классами по методологии UDF.
Остальные страницы пока на старых стилях `exo.css`.

| Уровень | Префикс | Примеры на главной |
| --- | --- | --- |
| Константы | `--c-*`, `--font`, `--r-*` | цвета разделов, шрифт YFF Zusker, радиусы, форма закладки |
| Переменные | `--fs-*`, `--side`, `--section` | кегли и отступы, меняются на 1024 и 640 |
| Кварки | `Q_` | `Q_logo__mark`, `Q_bookmark`, `Q_sticker`, `Q_pill`, `Q_progress__bar` |
| Атомы | `A_` | `A_logo`, `A_button--pink`, `A_nav__link`, `A_chip`, `A_stamp`, `A_title`, `A_input` |
| Молекулы | `M_` | `M_folder`, `M_article-card`, `M_checklist`, `M_section-head`, `M_form` |
| Организмы | `O_` | `O_header`, `O_hero`, `O_flip-card`, `O_quiz-card`, `O_ticket`, `O_footer` |
| Суперорганизмы | `S_` | `S_picker` — доска «Определи вид» |
| Обёртки | `W_` | `W_container`, `W_actions`, `W_split`, `W_ticket-stack` |
| Коллекции | `C_` | `C_fan`, `C_species`, `C_articles`, `C_checklists`, `C_nav` |

Имя класса: `Префикс_блок__элемент--модификатор`. Состояния, которые ставит JS, тоже модификаторы:
`O_flip-card--open`, `A_checklist__item--done`, `O_header--hidden`.

Файлы:

- `src/stylesheets/main.css` — стили главной, разделы файла идут по уровням UDF;
- `src/javascripts/main.js` — анимации и интерактив главной;
- `src/pages/styleguide.html`, `src/stylesheets/styleguide.css`, `src/javascripts/styleguide.js` — стайлгайд, ссылка в подвале главной.

В Figma: секция «UI-кит · UDF» на странице «предпросмотр» (фреймы по уровням) и секция «главная · копия с именами по UDF».

## Работа с ИИ

| Инструмент и модель | Для каких задач | Уровень участия |
| --- | --- | --- |
| Claude (Cowork) | разметка главной и стайлгайда по UDF, анимации, UI-кит и переименование слоёв в Figma | 4 |

Классы и уровни сверяли с памяткой UDF и примером преподавателя (`Q_`, `A_`, `M_`, `O_`, `W_`, `C_`).
