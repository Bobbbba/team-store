import './styles/reset.css';
import './styles/global.css';
import './styles/colors.css';
import { generationHeader } from './components/header/header';
import { generationFooter } from './components/footer/footer';
import { renderSlider } from './components/slider/slider';
import { renderCategories } from './components/categories/categories';
import { renderPopular } from './components/popular/popular';
import { initCartUI } from './components/cart/cartUI';
import { initProductModal } from './components/product-modal/product-modal';
import { renderCartButton } from './components/cart/cart-button';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
    throw new Error('App element not found');
}

const page = document.createElement('main');
page.id = 'page';

page.append(renderCategories(), renderPopular());

app.append(
    generationHeader(),
    renderSlider(),
    page,
    generationFooter(),
    initCartUI(),
    initProductModal(),
    renderCartButton()
);
