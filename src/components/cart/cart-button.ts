import './cart-button.css';

function renderCartButton() {
    const cartButton = document.createElement('button');
    cartButton.classList.add('cart-button');
    cartButton.type = 'button';
    cartButton.textContent = '🛒';
    cartButton.setAttribute('aria-label', 'Открыть корзину');

    cartButton.addEventListener('click', (e) => {
        e.preventDefault();

        window.dispatchEvent(new Event('open-cart'));
    });

    return cartButton;
}

export { renderCartButton };
