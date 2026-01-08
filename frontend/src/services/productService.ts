import axios from 'axios';
import type { Product, CreateProductDto } from '../types/product';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const productService = {
    getAll: async (): Promise<Product[]> => {
        const response = await api.get<Product[]>('/products');
        return response.data;
    },

    getById: async (id: number): Promise<Product> => {
        const response = await api.get<Product>(`/products/${id}`);
        return response.data;
    },

    create: async (product: CreateProductDto): Promise<Product> => {
        const response = await api.post<Product>('/products', product);
        return response.data;
    },

    update: async (id: number, product: CreateProductDto): Promise<Product> => {
        const response = await api.put<Product>(`/products/${id}`, product);
        return response.data;
    },

    delete: async (id: number): Promise<void> => {
        await api.delete(`/products/${id}`);
    },

    getByCategory: async (category: string): Promise<Product[]> => {
        const response = await api.get<Product[]>(`/products/category/${category}`);
        return response.data;
    },

    search: async (term: string): Promise<Product[]> => {
        const response = await api.get<Product[]>(`/products/search?term=${encodeURIComponent(term)}`);
        return response.data;
    },
};
