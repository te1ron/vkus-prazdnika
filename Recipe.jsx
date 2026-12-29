import React, { useState } from 'react'
import { Minus, Plus, Check } from 'lucide-react'
import { Modal, HeartButton, CookieButton, Sticker, photo, portions } from './ui'

const number = new Intl.NumberFormat('ru', { maximumFractionDigits: 1 })
function amount([name, base, unit = 'г'], count, initial) {
  let n = base * count / initial
  if (name === 'Яйца' && !Number.isInteger(n)) {
    return Math.round(n * 50) + ' г без скорлупы'
  }
  return number.format(n) + ' ' + unit
}

function ChecklistItem({ children }) {
  return <li><label><input type="checkbox" /><span className="check"><Check /></span>{children}</label></li>
}

export default function Recipe({ recipe, saved, toggle, close, predict }) {
  const { title, time, servings, ingredients, steps } = recipe
  const [count, setCount] = useState(servings)
  return <Modal label={title} className="detail" close={close}>
    <div className="scroll" onScroll={e => e.currentTarget.classList.toggle("scrolled", e.currentTarget.scrollTop > 40)}>
      <div className="pinned" aria-hidden="true">{title}</div>
      <div className="intro">
        <img className="cover" src={photo(recipe.id)} alt={title} />
        <div>
          <h2>{title}</h2>
          <p>Общее время</p>
          <strong>{time}</strong>
          <CookieButton onClick={predict} />
        </div>
      </div>
      <div className="instructions">
        <section>
          <h3>Ингредиенты</h3>
          <div className="counter">
            <button className="round" aria-label="Уменьшить порции" disabled={count === 1} onClick={() => setCount(count - 1)}><Minus /></button>
            <output>{portions(count)}</output>
            <button className="round" aria-label="Увеличить порции" disabled={count === 30} onClick={() => setCount(count + 1)}><Plus /></button>
          </div>
          <ul className="ingredients">
            {ingredients.map(item => <ChecklistItem key={item[0]}>
              <span>{item[0]}</span><b>{amount(item, count, servings)}</b>
            </ChecklistItem>)}
          </ul>
          {count !== servings && <p className="hint">Время указано для исходного количества порций. Учитывайте размер кусков и толщину слоя в форме.</p>}
        </section>
        <section>
          <h3>Как готовить</h3>
          <ol className="steps">
            {steps.map(([icon, text], i) => <ChecklistItem key={text}>
              <Sticker type={icon} />
              <span><b>Шаг {i+1}</b>{text}</span>
            </ChecklistItem>)}
          </ol>
          <CookieButton onClick={predict} />
        </section>
      </div>
    </div>
    <HeartButton recipe={recipe} saved={saved} toggle={toggle} />
  </Modal>
}
