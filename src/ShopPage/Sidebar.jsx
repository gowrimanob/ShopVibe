import React from 'react'
import "./Sidebar.css"
import { CATEGORIES } from './productsData'

const CATEGORY_ICONS = {
  "All Products": "🛍️",
  "Gifts": "🎁",
  "Accessories": "💍",
  "Stationery": "✏️",
  "Personalised": "💕",
  "Home Decors": "✨",
}

export default function Sidebar({ activeCategory, onCategoryChange, stock, onStockChange }) {

  return (
    <div className='sidebar'>

      <h2>Filters</h2>

      <ul>
        <hr />
        <h3>Categories</h3>
        <hr />

        {CATEGORIES.map((cat) => (
          <li
            key={cat}
            className={activeCategory === cat ? "active-filter" : ""}
            onClick={() => onCategoryChange(cat)}
          >
            {CATEGORY_ICONS[cat]} {cat}
          </li>
        ))}

        <hr />
        <h3>Availability</h3>
        <hr />

        <div className="stock-filter">
          <input
            type="checkbox"
            id="inStock"
            checked={stock.inStock}
            onChange={(e) =>
              onStockChange({ ...stock, inStock: e.target.checked })
            }
          />
          <label htmlFor="inStock">In Stock</label>
        </div>

        <div className="stock-filter">
          <input
            type="checkbox"
            id="outOfStock"
            checked={stock.outOfStock}
            onChange={(e) =>
              onStockChange({ ...stock, outOfStock: e.target.checked })
            }
          />
          <label htmlFor="outOfStock">Out of Stock</label>
        </div>

      </ul>
    </div>
  )
}
