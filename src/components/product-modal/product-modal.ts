import { Product } from '../../types';
import { addItem } from '../cart/cart';
import { renderCartItems } from '../cart/cartUI';
import './product-modal.css';

let currentProduct: Product | null = null;

let overlay: HTMLDivElement;
let mainImage: HTMLImageElement;
let thumbnailsContainer: HTMLDivElement;
let titleElement: HTMLHeadingElement;
let priceElement: HTMLSpanElement;
let oldPriceElement: HTMLSpanElement;
let descriptionElement: HTMLParagraphElement;

function addProductToCart(product: Product) {
    addItem(product, 'default', 'default', 1);

    const cartContainer = document.getElementById('cart-items-container');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total-price');
    const cartPanel = document.getElementById('cart-panel');
    const cartOverlay = document.getElementById('cart-overlay');

    if (cartContainer instanceof HTMLElement && cartCount instanceof HTMLElement && cartTotal instanceof HTMLElement) {
        renderCartItems(cartContainer, cartCount, cartTotal);
    }

    cartPanel?.classList.add('open');
    cartOverlay?.classList.remove('hidden');
}

export function initProductModal() {
    const modalRoot = document.createElement('div');
    modalRoot.id = 'product-modal-root';

    overlay = document.createElement('div');
    overlay.id = 'product-modal-overlay';
    overlay.classList.add('product-modal-overlay', 'hidden');

    const modal = document.createElement('div');
    modal.classList.add('product-modal');

    const closeButton = document.createElement('button');
    closeButton.id = 'close-product-modal';
    closeButton.classList.add('product-modal__close');
    closeButton.type = 'button';
    closeButton.textContent = '✕';

    const content = document.createElement('div');
    content.classList.add('product-modal__content');

    const gallery = document.createElement('div');
    gallery.classList.add('product-modal__gallery');

    mainImage = document.createElement('img');
    mainImage.id = 'modal-main-image';
    mainImage.classList.add('product-modal__main-img');
    mainImage.alt = 'Товар';

    thumbnailsContainer = document.createElement('div');
    thumbnailsContainer.id = 'modal-thumbnails';
    thumbnailsContainer.classList.add('product-modal__thumbnails');

    gallery.append(mainImage, thumbnailsContainer);

    const info = document.createElement('div');
    info.classList.add('product-modal__info');

    titleElement = document.createElement('h2');
    titleElement.id = 'modal-title';
    titleElement.classList.add('product-modal__title');

    const prices = document.createElement('div');
    prices.classList.add('product-modal__prices');

    priceElement = document.createElement('span');
    priceElement.id = 'modal-price';
    priceElement.classList.add('product-modal__price');

    oldPriceElement = document.createElement('span');
    oldPriceElement.id = 'modal-old-price';
    oldPriceElement.classList.add('product-modal__old-price');

    prices.append(priceElement, oldPriceElement);

    descriptionElement = document.createElement('p');
    descriptionElement.id = 'modal-description';
    descriptionElement.classList.add('product-modal__desc');

    const addToCartButton = document.createElement('button');
    addToCartButton.id = 'modal-add-to-cart';
    addToCartButton.classList.add('product-modal__btn');
    addToCartButton.type = 'button';
    addToCartButton.textContent = 'В корзину';

    info.append(titleElement, prices, descriptionElement, addToCartButton);
    content.append(gallery, info);
    modal.append(closeButton, content);
    overlay.append(modal);
    modalRoot.append(overlay);

    const closeModal = () => {
        overlay.classList.add('hidden');
        currentProduct = null;
    };

    closeButton.addEventListener('click', closeModal);

    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) {
            closeModal();
        }
    });

    addToCartButton.addEventListener('click', () => {
        if (!currentProduct) return;

        addProductToCart(currentProduct);
        closeModal();
    });

    return modalRoot;
}

export function openProductModal(product: Product) {
    currentProduct = product;

    titleElement.textContent = product.title;
    priceElement.textContent = `${product.price} BYN`;
    descriptionElement.textContent = product.description ?? '';

    if (product.oldPrice) {
        oldPriceElement.textContent = `${product.oldPrice} BYN`;
        oldPriceElement.style.display = 'inline';
    } else {
        oldPriceElement.style.display = 'none';
    }

    mainImage.src = product.image;
    thumbnailsContainer.replaceChildren();

    const images = product.gallery?.length ? product.gallery : [product.image];

    images.forEach((imageSource) => {
        const thumbnail = document.createElement('img');
        thumbnail.src = imageSource;
        thumbnail.alt = product.title;
        thumbnail.classList.add('product-modal__thumb');

        thumbnail.addEventListener('click', () => {
            mainImage.src = imageSource;
        });

        thumbnailsContainer.append(thumbnail);
    });

    overlay.classList.remove('hidden');
}

export { addProductToCart };
