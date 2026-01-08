import { useState, useEffect } from 'react';
import { productService } from '../services/productService';
import type { Product } from '../types/product';
import './ProductCard.css';

export function ProductCard({ product, onDelete }: { product: Product; onDelete: (id: number) => void }) {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(price);
    };

    return (
        <div className="product-card">
            <div className="product-image">
                <img src={product.imageUrl || '/placeholder.jpg'} alt={product.name} />
                <span className="product-category">{product.category}</span>
            </div>
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-meta">
                    <span className="product-price">{formatPrice(product.price)}</span>
                    <span className={`product-stock ${product.stockQuantity > 10 ? 'in-stock' : 'low-stock'}`}>
                        {product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : 'Out of stock'}
                    </span>
                </div>
                <div className="product-actions">
                    <button className="btn btn-primary">View Details</button>
                    <button className="btn btn-danger" onClick={() => onDelete(product.id)}>Delete</button>
                </div>
            </div>
        </div>
    );
}

export function ProductList() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = searchTerm
                ? await productService.search(searchTerm)
                : await productService.getAll();
            setProducts(data);
            setError(null);
        } catch (err) {
            setError('Failed to load products. Please ensure the backend is running.');
            console.error('Error fetching products:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchProducts();
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await productService.delete(id);
                setProducts(products.filter(p => p.id !== id));
            } catch (err) {
                console.error('Error deleting product:', err);
                alert('Failed to delete product');
            }
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading products...</p>
            </div>
        );
    }

    return (
        <div className="product-list-container">
            <div className="search-bar">
                <form onSubmit={handleSearch}>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                    <button type="submit" className="btn btn-primary">Search</button>
                </form>
            </div>

            {error && (
                <div className="error-message">
                    <p>{error}</p>
                    <button onClick={fetchProducts} className="btn btn-primary">Retry</button>
                </div>
            )}

            {!error && products.length === 0 && (
                <div className="empty-state">
                    <h3>No products found</h3>
                    <p>Start by adding some products to your catalog</p>
                </div>
            )}

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} onDelete={handleDelete} />
                ))}
            </div>
        </div>
    );
}
