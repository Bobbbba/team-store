import { describe, it, expect, beforeEach } from 'vitest';
import { addItem, getTotalPrice, clear } from './cart';
import { Product } from '../../types';

const mockProduct: Product = {
    id: 1,
    title: 'Тестовый товар',
    price: 100,
    image: 'test.jpg',
    category: 'test',
    available: true,
    gallery: [],
    sizes: [],
    colors: [],
};

describe('Логика корзины (cart.ts)', () => {
    beforeEach(() => {
        clear();
    });

    it('сумма для одного товара с кол 2', () => {
        addItem(mockProduct, 'default', 'default', 2);
        expect(getTotalPrice()).toBe(200);
    });
});
