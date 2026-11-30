import { useState } from 'react'
import { products } from './data/products'
import Header from './components/Header/Header'
import Filters from './components/Filters/Filters'
import Catalog from './components/Catalog/Catalog'
import Footer from './components/Footer/Footer'
import './App.css'

export type FilterValues = {
  priceFrom: string
  priceTo: string
  selected: Record<string, string[]>
}

const emptyFilters: FilterValues = {
  priceFrom: '',
  priceTo: '',
  selected: {},
}

function App() {
  const [filters, setFilters] = useState<FilterValues>(emptyFilters)

  const visibleProducts = products.filter((product) => {
    if (filters.priceFrom && product.price < Number(filters.priceFrom)) return false
    if (filters.priceTo && product.price > Number(filters.priceTo)) return false
    return Object.values(filters.selected).every(
      (values) => values.length === 0 || values.some((value) => product.name.includes(value)),
    )
  })

  const prices = visibleProducts.map((product) => product.price)
  const minPrice = prices.length > 0 ? String(Math.min(...prices)) : ''
  const maxPrice = prices.length > 0 ? String(Math.max(...prices)) : ''
  
  return (
    <div className="app">
      <Header />
      <div className="app-body">
        <Filters onApply={setFilters} minPrice={minPrice} maxPrice={maxPrice} />
        <Catalog products={visibleProducts} />
      </div>
      <Footer />
    </div>
  )
}

export default App