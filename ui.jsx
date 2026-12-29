import React, { useEffect, useRef } from 'react'
import { Heart, Users, Clock, X } from 'lucide-react'

const assets = import.meta.glob(['./images/*.webp', '!./images/street.webp'], { eager: true, import: 'default' })
const icons = ['serve', 'salad', 'toast', 'roast', 'bun', 'cake', 'drink', 'cookie',
  'cut', 'boil', 'mix', 'pour', 'bake', 'fry', 'add', 'chill']

export function photo(id) {
  return assets['./images/' + id + '.webp']
}

export function Sticker({ type }) {
  const index = typeof type === 'string' ? icons.indexOf(type) : type
  return <img className="sticker" src={photo('s' + index)} alt="" />
}

export function Twinkle() {
  return <svg viewBox="0 0 32 32" className="star" aria-hidden="true">
    <path d="M16 0C18 13 19 14 32 16C19 18 18 19 16 32C14 19 13 18 0 16C13 14 14 13 16 0Z" fill="currentColor"/>
  </svg>
}

export function HeartButton({ recipe, saved, toggle }) {
  const action = saved ? 'Убрать из избранного' : 'Добавить в избранное'
  return <button className="round heart" aria-label={action + ', ' + recipe.title} title={action}
    aria-pressed={saved} onClick={() => toggle(recipe.id)}><Heart /></button>
}

const plurals = new Intl.PluralRules('ru')
export function portions(n) {
  const word = { one: 'порция', few: 'порции', many: 'порций' }
  return n + ' ' + word[plurals.select(n)]
}

export function Meta({ time, servings }) {
  return <span className="meta">
    <span><Clock />{time}</span>
    <span><Users />{portions(servings)}</span>
  </span>
}

export function CookieButton({ onClick }) {
  return <button className="gold" onClick={onClick}><Sticker type="cookie" />Открыть предсказание</button>
}

export function Modal({ close, children, className, label }) {
  const ref = useRef(null)
  useEffect(() => {
    const box = ref.current
    box.showModal()
    return () => box.close()
  }, [])
  return <dialog ref={ref} className={className} aria-label={label}
    onCancel={e => { e.preventDefault(); close() }}
    onClick={e => { if (e.target === e.currentTarget) close() }}>
    <div className="sheet">
      <button className="round close" aria-label="Закрыть" onClick={close}><X /></button>
      {children}
    </div>
  </dialog>
}
