import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUp, ArrowUpRight, ChefHat, Heart, Search, Snowflake, X } from 'lucide-react'
import { categories, recipes } from './recipes'
import { Modal, CookieButton, HeartButton, Meta, Sticker, Twinkle, photo } from './ui'
import Recipe from './Recipe'
import Snow from './Snow'
import './style.css'

function useStored(key, fallback) {
  const name = 'prazdnik.v1.' + key
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(name)) ?? fallback }
    catch { return fallback }
  })
  useEffect(() => {
    try { localStorage.setItem(name, JSON.stringify(value)) }
    catch { /* В приватном режиме сохраняем выбор до закрытия страницы. */ }
  }, [name, value])
  return [value, setValue]
}

function Prediction({ wish, close, next }) {
  return <Modal className="wish" label="Новогоднее предсказание" close={close}>
    <div className="fortune">
      <Twinkle /><Sticker type="cookie" /><Twinkle />
    </div>
    <h2>Ваше предсказание</h2>
    <p key={wish} aria-live="polite">{wish}</p>
    <button className="outline" onClick={next || close}>{!next ? 'К рецепту' : 'Ещё предсказание'}</button>
  </Modal>
}

function Dish({ recipe, saved, toggle, open }) {
  return <article>
    <button className="dish" onClick={open} aria-label={'Открыть рецепт «' + recipe.title + '»'}>
      <img className="food" src={photo(recipe.id)} alt="" />
      <span className="caption">
        <span className="name">{recipe.title}</span>
        <Meta {...recipe} />
        <ArrowUpRight className="arrow" />
      </span>
    </button>
    <HeartButton recipe={recipe} saved={saved} toggle={toggle} />
  </article>
}

function normal(text) {
  return text.toLowerCase().replaceAll('ё', 'е')
}
const searchIndex = new Map(recipes.map(r => [r.id, normal([r.title, ...r.ingredients.map(row => row[0])].join(' '))]))
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const params = new URLSearchParams(location.hash.slice(1))

function App() {
  const [category, select] = useState(categories.includes(params.get('menu')) ? params.get('menu') : categories[0])
  const [favorites, setFavorites] = useStored('favorites', [])
  const [onlySaved, filterSaved] = useState(params.has('fav'))
  const [snow, setSnow] = useState(!motion.matches)
  const [search, setSearch] = useState(params.has('q'))
  const [query, change] = useState(params.get('q') || '')
  const [recipe, open] = useState(null)
  const [wish, predict] = useState(null)
  const input = useRef(null)
  const bag = useRef([])
  useEffect(() => {
    const followPreference = () => setSnow(!motion.matches)
    motion.addEventListener('change', followPreference)
    return () => motion.removeEventListener('change', followPreference)
  }, [])
  const words = normal(query.trim()).split(/\s+/)
  const items = recipes.filter(r => (!onlySaved || favorites.includes(r.id)) &&
    (category === categories[0] || r.category === category) &&
    words.every(word => searchIndex.get(r.id).includes(word)))

  useEffect(() => {
    const filters = new URLSearchParams()
    if (category !== categories[0]) filters.set('menu', category)
    if (onlySaved) filters.set('fav', '1')
    if (query) filters.set('q', query)
    const hash = filters.size ? '#' + filters : ''
    if (hash !== location.hash) history.replaceState(null, '', location.href.split('#')[0] + hash)
  }, [category, onlySaved, query])

  function toggle(id) {
    setFavorites(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id])
  }

  function surprise() {
    if (!bag.current.length) bag.current = recipes.map(r => r.wish).filter(w => w !== wish)
    const index = Math.floor(Math.random() * bag.current.length)
    predict(bag.current.splice(index, 1)[0])
  }

  function top() {
    window.scrollTo({ top: 0, behavior: motion.matches ? 'instant' : 'smooth' })
  }
  function reset() {
    select(categories[0])
    filterSaved(false)
    change('')
    setSearch(false)
    top()
  }
  function closeWish() { predict(null) }
  function toggleSearch() {
    if (search) change('')
    setSearch(!search)
  }

  return <>
    <div className="street" aria-hidden="true" />
    <Snow enabled={snow} />
    <div className="container">
      <header>
        <button className="brand" onClick={reset}><ChefHat /><Twinkle />Вкус праздника</button>
        <div className="tools">
          <button className="round" aria-label="Поиск" title="Поиск" aria-expanded={search} onClick={toggleSearch}><Search /></button>
          <button className="round weather" aria-label={snow ? 'Выключить снег' : 'Включить снег'}
            title={snow ? 'Выключить снег' : 'Включить снег'} aria-pressed={snow} onClick={() => setSnow(!snow)}><Snowflake /></button>
          <button className="outline favorites" aria-label="Избранное" aria-pressed={onlySaved} onClick={() => {
            filterSaved(!onlySaved); select(categories[0]); change(''); setSearch(false)
          }}><Heart /><span>Избранное</span>{favorites.length > 0 && <b>{favorites.length}</b>}</button>
        </div>
      </header>
      <main>
        <div className="hero">
          <h1><Twinkle />Новогоднее меню<Twinkle /></h1>
          <p>Выбирайте блюда и открывайте предсказания</p>
          <CookieButton onClick={surprise} />
        </div>
        {search && <div className="search">
          <Search />
          <input ref={input} autoFocus aria-label="Поиск по блюдам и ингредиентам" placeholder="Блюдо или ингредиент"
            value={query} onChange={e => change(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') toggleSearch() }} />
          <button className="round" aria-label={query ? 'Очистить запрос' : 'Закрыть поиск'} onClick={() => {
            if (!query) toggleSearch()
            else { change(''); input.current.focus() }
          }}><X /></button>
        </div>}
        <nav aria-label="Разделы меню">
          {categories.map((name, i) => <button key={name} onClick={e => {
            select(name)
            e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: motion.matches ? 'instant' : 'smooth' })
          }} aria-pressed={category === name}><Sticker type={i} />{name}</button>)}
        </nav>
        <div className="visually-hidden" role="status">Найдено рецептов: {items.length}</div>
        {items.length ? <div className="grid">
          {items.map(r => <Dish key={r.id} recipe={r} saved={favorites.includes(r.id)} toggle={toggle} open={() => open(r)}/>)}
        </div> : <div className="empty">
          <h2>{onlySaved && !favorites.length ? 'Пока нет любимых блюд' : 'Таких блюд не нашлось'}</h2>
          <p>{onlySaved && !favorites.length ? 'Нажмите на сердечко у рецепта, чтобы он появился здесь.' : 'Попробуйте другой продукт или загляните в соседний раздел.'}</p>
          <button className="outline" onClick={reset}>Показать все блюда</button>
        </div>}
      </main>
      {!!items.length && <footer><CookieButton onClick={surprise} /><button className="round" aria-label="Наверх" onClick={top}><ArrowUp /></button></footer>}
    </div>
    {recipe && <Recipe recipe={recipe} saved={favorites.includes(recipe.id)} toggle={toggle}
      close={() => open(null)} predict={() => predict(recipe.wish)} />}
    {wish && <Prediction wish={wish} close={closeWish} next={recipe ? null : surprise} />}
  </>
}

createRoot(document.getElementById('root')).render(<App />)
