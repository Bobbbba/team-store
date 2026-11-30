import { products } from '../../types/product';
import { renderCatalogFilters } from '../catalog-filters/catalog-filters';
import { renderProductsList } from '../product-list/product-list';
import './catalog.css';

function renderCatalog() {
    const page = document.querySelector<HTMLDivElement>('#page');

    if (!page) {
        throw new Error('Page element not found');
    }

    page.replaceChildren();

    const catalog = document.createElement('section');
    catalog.classList.add('catalog');

    const productsContainer = renderProductsList(products);
    productsContainer.classList.add('catalog__products');

    const catalogFilters = renderCatalogFilters((gender) => {
        const filteredProducts = gender ? products.filter((product) => product.gender === gender) : products;

        productsContainer.replaceChildren(...renderProductsList(filteredProducts).children);
    });

    catalog.append(catalogFilters, productsContainer);

    page.append(catalog);
}

export { renderCatalog };
