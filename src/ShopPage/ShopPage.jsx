import React, { useState, useMemo } from 'react'
import Sidebar from './Sidebar'
import heroBg from '../assets/Images/Gift-rec.png'
import "./ShopPage.css"
import SearchBar from './SearchBar'
import Products from './Products'
import Footer from '../FooterSection/Footer'
import productsData from './productsData'

export default function ShopPage() {

  const [activeCategory, setActiveCategory] = useState("All Products")
  const [stock, setStock] = useState({ inStock: false, outOfStock: false })

  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const categoryMatch =
        activeCategory === "All Products" || product.category === activeCategory

      const noStockFilterApplied = !stock.inStock && !stock.outOfStock
      const stockMatch =
        noStockFilterApplied ||
        (stock.inStock && product.inStock) ||
        (stock.outOfStock && !product.inStock)

      return categoryMatch && stockMatch
    })
  }, [activeCategory, stock])

  return (
    <div>
      <div>
        <img className='topimage' src={heroBg} alt="" />

        <div className="shop-layout">

          <Sidebar
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            stock={stock}
            onStockChange={setStock}
          />

          <div className="products-section">

            <SearchBar />

            <Products products={filteredProducts} />

          </div>

        </div>

      </div>
      <Footer />
    </div>
  )
}
