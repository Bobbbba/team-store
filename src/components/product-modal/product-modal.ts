import { Product } from '../../types';
import { addItem } from '../cart/cart';
import { renderCartItems } from '../cart/cartUI';
import './product-modal.css';

let currentProduct: Product | null = null;

export function initProductModal() {
    // Создаем контейнер
    const modalRoot = document.createElement('div');
    modalRoot.id = 'product-modal-root';

    modalRoot.innerHTML = `
    <div id="product-modal-overlay" class="product-modal-overlay hidden">
      <div class="product-modal">
        <button class="product-modal__close" id="close-product-modal">✕</button>
        
        <div class="product-modal__content">
          <div class="product-modal__gallery">
            <img id="modal-main-image" class="product-modal__main-img" src="" alt="Товар">
            <div id="modal-thumbnails" class="product-modal__thumbnails"></div>
          </div>

          <div class="product-modal__info">
            <h2 id="modal-title" class="product-modal__title">Название</h2>
            <div class="product-modal__prices">
              <span id="modal-price" class="product-modal__price">0 BYN</span>
              <span id="modal-old-price" class="product-modal__old-price"></span>
            </div>
            <p id="modal-description" class="product-modal__desc">Описание товара...</p>
            
            <button id="modal-add-to-cart" class="product-modal__btn">В корзину</button>
          </div>
        </div>
      </div>
    </div>
  `;

    const overlay = modalRoot.querySelector('#product-modal-overlay') as HTMLElement;
    const closeBtn = modalRoot.querySelector('#close-product-modal') as HTMLElement;
    const addToCartBtn = modalRoot.querySelector('#modal-add-to-cart') as HTMLElement;

    const closeModal = () => {
        overlay.classList.add('hidden');
        currentProduct = null;
    };

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    addToCartBtn.addEventListener('click', () => {
        if (currentProduct) {
            addItem(currentProduct, 'default', 'default', 1);

            const cartContainer = document.getElementById('cart-items-container');
            const cartCount = document.getElementById('cart-count');
            const cartTotal = document.getElementById('cart-total-price');
            const cartPanel = document.getElementById('cart-panel');
            const cartOverlay = document.getElementById('cart-overlay');

            if (cartContainer && cartCount && cartTotal) {
                renderCartItems(cartContainer, cartCount, cartTotal);
            }

            cartPanel?.classList.add('open');
            cartOverlay?.classList.remove('hidden');

            closeModal();
        }
    });

    return modalRoot;
}

export function openProductModal(product: Product) {
    currentProduct = product;

    const overlay = document.getElementById('product-modal-overlay');
    const mainImage = document.getElementById('modal-main-image') as HTMLImageElement;
    const thumbnailsContainer = document.getElementById('modal-thumbnails');

    if (!overlay || !mainImage || !thumbnailsContainer) return;

    (document.getElementById('modal-title') as HTMLElement).textContent = product.title;
    (document.getElementById('modal-price') as HTMLElement).textContent = `${product.price} BYN`;

    const oldPriceEl = document.getElementById('modal-old-price') as HTMLElement;
    if (product.oldPrice) {
        oldPriceEl.textContent = `${product.oldPrice} BYN`;
        oldPriceEl.style.display = 'inline';
    } else {
        oldPriceEl.style.display = 'none';
    }

    mainImage.src = product.image;

    thumbnailsContainer.innerHTML = '';
    if (product.gallery && product.gallery.length > 0) {
        product.gallery.forEach((imgSrc) => {
            const thumb = document.createElement('img');
            thumb.src = imgSrc;
            thumb.classList.add('product-modal__thumb');

            thumb.addEventListener('click', () => {
                mainImage.src = imgSrc;
            });
            thumbnailsContainer.append(thumb);
        });
    }

    overlay.classList.remove('hidden');
}
