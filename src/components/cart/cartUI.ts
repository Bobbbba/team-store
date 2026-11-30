import { getItems, getTotalCount, getTotalPrice, clear } from './cart';
import './cart.css';

export function renderCartItems(container: HTMLElement, countEl: HTMLElement, totalEl: HTMLElement) {
    const items = getItems();

    if (!container || !countEl || !totalEl) return;

    countEl.textContent = `${getTotalCount()} товар(а)`;
    totalEl.textContent = `${getTotalPrice().toFixed(2)} BYN`;

    container.replaceChildren();

    if (items.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.className = 'cart-empty';
        emptyMsg.textContent = 'Корзина пуста';
        container.append(emptyMsg);
        return;
    }

    items.forEach((item) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.dataset.id = String(item.id);
        itemDiv.dataset.size = item.selectedSize;
        itemDiv.dataset.color = item.selectedColor;

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.title;
        img.className = 'cart-item__img';

        const infoDiv = document.createElement('div');
        infoDiv.className = 'cart-item__info';

        const title = document.createElement('h3');
        title.textContent = item.title;

        const price = document.createElement('p');
        price.textContent = `${item.price} BYN`;

        infoDiv.append(title, price);
        itemDiv.append(img, infoDiv);
        container.append(itemDiv);
    });
}

export function initCartUI() {
    const cartRoot = document.createElement('div');
    cartRoot.id = 'cart-root';

    const overlay = document.createElement('div');
    overlay.id = 'cart-overlay';
    overlay.className = 'cart-overlay hidden';

    const panel = document.createElement('aside');
    panel.id = 'cart-panel';
    panel.className = 'cart-panel';

    const header = document.createElement('div');
    header.className = 'cart-header';

    const h2 = document.createElement('h2');
    h2.textContent = 'Ваша корзина ';
    const countSpan = document.createElement('span');
    countSpan.id = 'cart-count';
    countSpan.className = 'cart-header__count';
    countSpan.textContent = '0 товаров';
    h2.append(countSpan);

    const headerActions = document.createElement('div');
    headerActions.className = 'cart-header__actions';

    const clearBtn = document.createElement('button');
    clearBtn.id = 'clear-cart-btn';
    clearBtn.className = 'cart-header__clear';
    clearBtn.textContent = 'Очистить корзину';

    const closeBtn = document.createElement('button');
    closeBtn.id = 'close-cart-btn';
    closeBtn.className = 'cart-header__close';
    closeBtn.textContent = '✕';

    headerActions.append(clearBtn, closeBtn);
    header.append(h2, headerActions);

    const itemsContainer = document.createElement('div');
    itemsContainer.id = 'cart-items-container';
    itemsContainer.className = 'cart-items';

    const footer = document.createElement('div');
    footer.className = 'cart-footer';

    const summary = document.createElement('div');
    summary.className = 'cart-footer__summary';

    const rowTotal = document.createElement('div');
    rowTotal.className = 'cart-footer__row';
    rowTotal.innerHTML = '<span>Всего:</span>'; // Тут можно оставить, т.к. статика
    const totalPriceSpan = document.createElement('span');
    totalPriceSpan.id = 'cart-total-price';
    totalPriceSpan.className = 'cart-footer__total';
    totalPriceSpan.textContent = '0 BYN';
    rowTotal.append(totalPriceSpan);

    const rowOld = document.createElement('div');
    rowOld.className = 'cart-footer__row cart-footer__row--old';
    const oldPriceSpan = document.createElement('span');
    oldPriceSpan.id = 'cart-old-price';
    oldPriceSpan.textContent = '0 BYN';
    rowOld.append(oldPriceSpan);

    const rowSavings = document.createElement('div');
    rowSavings.className = 'cart-footer__row cart-footer__row--savings';
    const savingsText = document.createElement('span');
    savingsText.textContent = 'Экономия: ';
    const savingsSpan = document.createElement('span');
    savingsSpan.id = 'cart-savings';
    savingsSpan.textContent = '0 BYN';
    savingsText.append(savingsSpan);
    rowSavings.append(savingsText);

    summary.append(rowTotal, rowOld, rowSavings);

    const footerButtons = document.createElement('div');
    footerButtons.className = 'cart-footer__buttons';

    const checkoutBtn = document.createElement('button');
    checkoutBtn.className = 'btn-checkout';
    checkoutBtn.textContent = 'Оформить заказ';

    const linkToCart = document.createElement('a');
    linkToCart.href = '#';
    linkToCart.className = 'cart-footer__link';
    linkToCart.textContent = 'Перейти в корзину';

    footerButtons.append(checkoutBtn, linkToCart);

    const payments = document.createElement('div');
    payments.className = 'cart-footer__payments';
    const visa = document.createElement('span');
    visa.textContent = 'VISA';
    const mc = document.createElement('span');
    mc.textContent = 'Mastercard';
    payments.append(visa, mc);

    footer.append(summary, footerButtons, payments);

    const confirmModal = document.createElement('div');
    confirmModal.id = 'confirm-modal';
    confirmModal.className = 'confirm-modal hidden';

    const confirmContent = document.createElement('div');
    confirmContent.className = 'confirm-modal__content';

    const confirmText = document.createElement('p');
    confirmText.textContent = 'Вы уверены, что хотите очистить корзину?';

    const confirmButtons = document.createElement('div');
    confirmButtons.className = 'confirm-modal__buttons';

    const confirmYes = document.createElement('button');
    confirmYes.id = 'confirm-yes';
    confirmYes.className = 'btn-checkout';
    confirmYes.textContent = 'Да, очистить';

    const confirmNo = document.createElement('button');
    confirmNo.id = 'confirm-no';
    confirmNo.className = 'cart-footer__link';
    confirmNo.textContent = 'Отмена';

    confirmButtons.append(confirmYes, confirmNo);
    confirmContent.append(confirmText, confirmButtons);
    confirmModal.append(confirmContent);

    panel.append(header, itemsContainer, footer, confirmModal);
    cartRoot.append(overlay, panel);

    const closeCart = () => {
        panel.classList.remove('open');
        overlay.classList.add('hidden');
    };

    closeBtn.addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);

    clearBtn.addEventListener('click', () => {
        confirmModal.classList.remove('hidden');
    });

    confirmNo.addEventListener('click', () => {
        confirmModal.classList.add('hidden');
    });

    confirmYes.addEventListener('click', () => {
        clear();
        renderCartItems(itemsContainer, countSpan, totalPriceSpan);
        confirmModal.classList.add('hidden');
    });

    window.addEventListener('open-cart', () => {
        panel.classList.add('open');
        overlay.classList.remove('hidden');
        renderCartItems(itemsContainer, countSpan, totalPriceSpan);
    });

    renderCartItems(itemsContainer, countSpan, totalPriceSpan);

    return cartRoot;
}
