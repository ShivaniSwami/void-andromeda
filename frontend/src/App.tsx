import { ProductList } from './components/ProductList'
import './index.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <a href="/" className="logo">
            <span className="logo-icon">🚀</span>
            Void Andromeda
          </a>
          <nav className="nav-links">
            <a href="/">Products</a>
            <a href="#categories">Categories</a>
            <a href="#about">About</a>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <h1 className="page-title">Product Catalog</h1>
        <p className="page-subtitle">Discover our amazing collection of products</p>

        <ProductList />
      </main>
    </div>
  )
}

export default App
