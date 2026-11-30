import { useState } from 'react'
import { products } from '../../data/products'
import type { FilterValues } from '../../App'
import './Filters.css'

const PRICE_GROUP = 'Ціна'

const filterGroups = [
  { title: 'Тип', options: [] },
  { title: 'Відвантаження', options: [] },
  { title: 'Бренд', options: ['Apple'] },
  { title: "Об'єм накопичувача", options: ['256GB', '512GB', '1TB'] },
  { title: 'Навігація', options: [] },
  { title: 'Формат SIM-карти', options: ['eSim'] },
  { title: 'Основна камера', options: [] },
  { title: 'Колір', options: ['Black', 'Burgundy', 'Glacier', 'Silver'] },
]

type FiltersProps = {
  onApply: (filters: FilterValues) => void
  minPrice: string
  maxPrice: string
}

function Filters({ onApply, minPrice, maxPrice }: FiltersProps) {
  const [openGroups, setOpenGroups] = useState<string[]>([
    PRICE_GROUP,
    ...filterGroups.filter((group) => group.options.length > 0).map((group) => group.title),
  ])
  const [priceFrom, setPriceFrom] = useState('')
  const [priceTo, setPriceTo] = useState('')
  const [selected, setSelected] = useState<Record<string, string[]>>({})

  const toggleGroup = (title: string) => {
    setOpenGroups(
      openGroups.includes(title)
        ? openGroups.filter((group) => group !== title)
        : [...openGroups, title],
    )
  }

  const toggleOption = (title: string, option: string) => {
    const current = selected[title] ?? []
    setSelected({
      ...selected,
      [title]: current.includes(option)
        ? current.filter((value) => value !== option)
        : [...current, option],
    })
  }

  const countProducts = (option: string) =>
    products.filter((product) => product.name.includes(option)).length

  const handleShow = () => {
    onApply({ priceFrom, priceTo, selected })
  }

  const handleReset = () => {
    setPriceFrom('')
    setPriceTo('')
    setSelected({})
    onApply({ priceFrom: '', priceTo: '', selected: {} })
  }

  const renderHeader = (title: string) => (
    <div className="filters-header" onClick={() => toggleGroup(title)}>
      <span className="filters-title">{title}</span>
      <span className={openGroups.includes(title) ? 'filters-arrow filters-arrow-open' : 'filters-arrow'}></span>
    </div>
  )

  return (
    <aside className="filters">
      <ul className="filters-list">
        <li className="filters-item">
          {renderHeader(PRICE_GROUP)}
          {openGroups.includes(PRICE_GROUP) && (
            <div className="filters-price">
              <label className="filters-price-label">
                Від
                <input
                  className="filters-price-input"
                  type="text"
                  value={priceFrom !== '' ? priceFrom : minPrice}
                  onChange={(event) => setPriceFrom(event.target.value)}
                />
              </label>
              <label className="filters-price-label">
                До
                <input
                  className="filters-price-input"
                  type="text"
                  value={priceTo !== '' ? priceTo : maxPrice}
                  onChange={(event) => setPriceTo(event.target.value)}
                />
              </label>
            </div>
          )}
        </li>
        {filterGroups.map((group) => (
          <li className="filters-item" key={group.title}>
            {renderHeader(group.title)}
            {openGroups.includes(group.title) && group.options.length > 0 && (
              <ul className="filters-options">
                {group.options.map((option) => (
                  <li className="filters-option" key={option}>
                    <label className="filters-option-label">
                      <input
                        type="checkbox"
                        checked={selected[group.title]?.includes(option) ?? false}
                        onChange={() => toggleOption(group.title, option)}
                      />
                      {option} ({countProducts(option)})
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <div className="filters-controls">
        <button className="filters-button filters-button-show" onClick={handleShow}>
          Показати
        </button>
        <button className="filters-button filters-button-reset" onClick={handleReset}>
          Скинути
        </button>
      </div>
    </aside>
  )
}

export default Filters