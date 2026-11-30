(function () {
    let e = document.createElement(`link`).relList;
    if (e && e.supports && e.supports(`modulepreload`)) return;
    for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
    new MutationObserver((e) => {
        for (let t of e)
            if (t.type === `childList`)
                for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
    }).observe(document, { childList: !0, subtree: !0 });
    function t(e) {
        let t = {};
        return (
            e.integrity && (t.integrity = e.integrity),
            e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
            (t.credentials =
                e.crossOrigin === `use-credentials`
                    ? `include`
                    : e.crossOrigin === `anonymous`
                      ? `omit`
                      : `same-origin`),
            t
        );
    }
    function n(e) {
        if (e.ep) return;
        e.ep = !0;
        let n = t(e);
        fetch(e.href, n);
    }
})();
var e = [
        { title: `Женщинам`, href: `/women`, image: `src/components/categories/images/women.png` },
        { title: `Мужчинам`, href: `/men`, image: `src/components/categories/images/men.png` },
        { title: `Новинки`, href: `/new`, image: `src/components/categories/images/new.png` },
        { title: `Каталог`, href: `/catalog`, image: `src/components/categories/images/sale.png` },
    ],
    t = [
        {
            id: 1,
            title: `Сорочка ночная женская`,
            image: `src/asset/image/image1.png`,
            available: !0,
            price: 89,
            href: `/product/1`,
            isNew: !0,
            isPopular: !0,
            gender: `women`,
            category: `sleepwear`,
        },
        {
            id: 2,
            title: `Пижама женская`,
            image: `src/asset/image/image2.png`,
            available: !0,
            price: 129,
            href: `/product/2`,
            isNew: !1,
            isPopular: !0,
            gender: `women`,
            category: `sleepwear`,
        },
        {
            id: 3,
            title: `Бюстье женское`,
            image: `src/asset/image/image3.png`,
            available: !1,
            price: 159,
            href: `/product/3`,
            isNew: !0,
            isPopular: !0,
            gender: `women`,
            category: `bustiers`,
        },
        {
            id: 4,
            title: `Халат женский`,
            image: `src/asset/image/image4.png`,
            available: !0,
            price: 145,
            href: `/product/4`,
            isNew: !1,
            isPopular: !1,
            gender: `women`,
            category: `sleepwear`,
        },
        {
            id: 5,
            title: `Легинсы женские`,
            image: `src/asset/image/image5.png`,
            available: !0,
            price: 179,
            href: `/product/5`,
            isNew: !1,
            isPopular: !0,
            gender: `women`,
            category: `sportswear`,
        },
        {
            id: 6,
            title: `Джемпер женский`,
            image: `src/asset/image/image6.png`,
            available: !1,
            price: 249,
            href: `/product/6`,
            isNew: !0,
            isPopular: !1,
            gender: `women`,
            category: `sportswear`,
        },
        {
            id: 7,
            title: `Джемпер женский`,
            image: `src/asset/image/image7.png`,
            available: !0,
            price: 139,
            href: `/product/7`,
            isNew: !1,
            isPopular: !0,
            gender: `women`,
            category: `sportswear`,
        },
        {
            id: 8,
            title: `Трусы мужские`,
            image: `src/asset/image/men-image1.png`,
            available: !0,
            price: 59,
            href: `/product/8`,
            isNew: !0,
            isPopular: !0,
            gender: `men`,
            category: `underwear`,
        },
        {
            id: 9,
            title: `Майка мужская`,
            image: `src/asset/image/men-image2.png`,
            available: !0,
            price: 69,
            href: `/product/9`,
            isNew: !1,
            isPopular: !0,
            gender: `men`,
            category: `underwear`,
        },
        {
            id: 10,
            title: `Пижама мужская`,
            image: `src/asset/image/men-image3.png`,
            available: !0,
            price: 149,
            href: `/product/10`,
            isNew: !1,
            isPopular: !1,
            gender: `men`,
            category: `sleepwear`,
        },
        {
            id: 11,
            title: `Спортивные брюки мужские`,
            image: `src/asset/image/men-image4.png`,
            available: !1,
            price: 189,
            href: `/product/11`,
            isNew: !0,
            isPopular: !1,
            gender: `men`,
            category: `sportswear`,
        },
        {
            id: 12,
            title: `Куртка мужская`,
            image: `src/asset/image/men-image5.png`,
            available: !0,
            price: 299,
            href: `/product/12`,
            isNew: !1,
            isPopular: !0,
            gender: `men`,
            category: `outerwear`,
        },
    ],
    n = {
        women: [
            { title: `Нижнее бельё`, value: `underwear` },
            { title: `Бюстье`, value: `bustiers` },
            { title: `Боди`, value: `bodysuits` },
            { title: `Домашняя одежда`, value: `sleepwear` },
            { title: `Спортивная одежда`, value: `sportswear` },
            { title: `Верхняя одежда`, value: `outerwear` },
            { title: `Топы`, value: `lingerie-tops` },
        ],
        men: [
            { title: `Нижнее бельё`, value: `underwear` },
            { title: `Майки`, value: `lingerie-tops` },
            { title: `Домашняя одежда`, value: `sleepwear` },
            { title: `Спортивная одежда`, value: `sportswear` },
            { title: `Верхняя одежда`, value: `outerwear` },
        ],
    },
    r = [
        { gender: `women`, title: `Женщинам` },
        { gender: `men`, title: `Мужчинам` },
    ],
    i = [`XS`, `S`, `M`, `L`, `XL`, `XXL`],
    a = [
        { title: `Белый`, value: `white`, color: `#ffffff` },
        { title: `Чёрный`, value: `black`, color: `#000000` },
        { title: `Бежевый`, value: `beige`, color: `#dfc5a5` },
        { title: `Серый`, value: `gray`, color: `#999999` },
        { title: `Красный`, value: `red`, color: `#a52a2a` },
        { title: `Розовый`, value: `pink`, color: `#e8a0b5` },
    ];
function o(e, t) {
    let n = document.createElement(`div`);
    n.classList.add(`catalog-filters__section`);
    let r = document.createElement(`button`);
    (r.classList.add(`catalog-filters__header`),
        (r.type = `button`),
        (r.textContent = e),
        r.setAttribute(`aria-expanded`, `true`));
    let i = document.createElement(`span`);
    (i.classList.add(`catalog-filters__arrow`), r.append(i));
    let a = document.createElement(`div`);
    return (
        a.classList.add(`catalog-filters__options`, t),
        r.addEventListener(`click`, () => {
            let e = r.getAttribute(`aria-expanded`) === `true`;
            (r.setAttribute(`aria-expanded`, String(!e)), (a.hidden = e));
        }),
        n.append(r, a),
        { section: n, content: a }
    );
}
function s(e, t) {
    let n = document.createElement(`label`);
    n.classList.add(`catalog-filters__option`);
    let r = document.createElement(`input`);
    ((r.type = `checkbox`), (r.value = t));
    let i = document.createElement(`span`);
    return ((i.textContent = e), n.append(r, i), n);
}
function c(e) {
    let t = null,
        c = document.createElement(`aside`);
    c.classList.add(`catalog__filters`);
    let l = document.createElement(`h2`);
    (l.classList.add(`catalog-filters__title`), (l.textContent = `Фильтры`));
    let u = document.createElement(`div`);
    u.classList.add(`catalog-filters__gender`);
    let d = o(`Категории`, `catalog-filters__categories`),
        f = () => {
            (d.content.replaceChildren(),
                (t ? n[t] : [...n.women, ...n.men]).forEach(({ title: e, value: t }) => {
                    d.content.append(s(e, t));
                }));
        };
    (r.forEach(({ gender: n, title: i }) => {
        let a = document.createElement(`button`);
        (a.classList.add(`catalog-filters__gender-button`),
            (a.type = `button`),
            (a.textContent = i),
            a.addEventListener(`click`, () => {
                ((t = t === n ? null : n),
                    u.querySelectorAll(`button`).forEach((e, n) => {
                        e.classList.toggle(`catalog-filters__gender-button--active`, r[n]?.gender === t);
                    }),
                    f(),
                    e(t));
            }),
            u.append(a));
    }),
        f());
    let p = o(`Размеры`, `catalog-filters__sizes`);
    i.forEach((e) => {
        p.content.append(s(e, e));
    });
    let m = o(`Цвета`, `catalog-filters__colors`);
    return (
        a.forEach(({ title: e, value: t, color: n }) => {
            let r = s(e, t);
            r.classList.add(`catalog-filters__color`);
            let i = document.createElement(`span`);
            (i.classList.add(`catalog-filters__color-preview`),
                (i.style.backgroundColor = n),
                r.prepend(i),
                m.content.append(r));
        }),
        c.append(l, u, d.section, p.section, m.section),
        c
    );
}
var l = [];
function u() {
    let e = localStorage.getItem(`team-store-cart`);
    if (e)
        try {
            l = JSON.parse(e);
        } catch (e) {
            (console.error(`Ошибка чтения корзины`, e), (l = []));
        }
}
function d() {
    localStorage.setItem(`team-store-cart`, JSON.stringify(l));
}
function f() {
    return [...l];
}
function p(e, t, n, r = 1) {
    let i = l.find((r) => r.id === e.id && r.selectedSize === t && r.selectedColor === n);
    (i ? (i.quantity += r) : l.push({ ...e, selectedSize: t, selectedColor: n, quantity: r }), d());
}
function m() {
    ((l = []), d());
}
function h() {
    return l.reduce((e, t) => e + t.price * t.quantity, 0);
}
function g() {
    return l.reduce((e, t) => e + t.quantity, 0);
}
u();
function _(e, t, n) {
    let r = f();
    if (e && t && n) {
        if (
            ((t.textContent = `${g()} товар(а)`),
            (n.textContent = `${h().toFixed(2)} BYN`),
            e.replaceChildren(),
            r.length === 0)
        ) {
            let t = document.createElement(`p`);
            ((t.className = `cart-empty`), (t.textContent = `Корзина пуста`), e.append(t));
        } else
            r.forEach((t) => {
                let n = document.createElement(`div`);
                ((n.className = `cart-item`),
                    (n.dataset.id = String(t.id)),
                    (n.dataset.size = t.selectedSize),
                    (n.dataset.color = t.selectedColor));
                let r = document.createElement(`img`);
                ((r.src = t.image), (r.alt = t.title), (r.className = `cart-item__img`));
                let i = document.createElement(`div`);
                i.className = `cart-item__info`;
                let a = document.createElement(`h3`);
                a.textContent = t.title;
                let o = document.createElement(`p`);
                ((o.textContent = `${t.price} BYN`), i.append(a, o), n.append(r, i), e.append(n));
            });
    }
}
function v() {
    let e = document.createElement(`div`);
    e.id = `cart-root`;
    let t = document.createElement(`div`);
    ((t.id = `cart-overlay`), (t.className = `cart-overlay hidden`));
    let n = document.createElement(`aside`);
    ((n.id = `cart-panel`), (n.className = `cart-panel`));
    let r = document.createElement(`div`);
    r.className = `cart-header`;
    let i = document.createElement(`h2`);
    i.textContent = `Ваша корзина `;
    let a = document.createElement(`span`);
    ((a.id = `cart-count`), (a.className = `cart-header__count`), (a.textContent = `0 товаров`), i.append(a));
    let o = document.createElement(`div`);
    o.className = `cart-header__actions`;
    let s = document.createElement(`button`);
    ((s.id = `clear-cart-btn`), (s.className = `cart-header__clear`), (s.textContent = `Очистить корзину`));
    let c = document.createElement(`button`);
    ((c.id = `close-cart-btn`),
        (c.className = `cart-header__close`),
        (c.textContent = `✕`),
        o.append(s, c),
        r.append(i, o));
    let l = document.createElement(`div`);
    ((l.id = `cart-items-container`), (l.className = `cart-items`));
    let u = document.createElement(`div`);
    u.className = `cart-footer`;
    let d = document.createElement(`div`);
    d.className = `cart-footer__summary`;
    let f = document.createElement(`div`);
    ((f.className = `cart-footer__row`), (f.innerHTML = `<span>Всего:</span>`));
    let p = document.createElement(`span`);
    ((p.id = `cart-total-price`), (p.className = `cart-footer__total`), (p.textContent = `0 BYN`), f.append(p));
    let h = document.createElement(`div`);
    h.className = `cart-footer__row cart-footer__row--old`;
    let g = document.createElement(`span`);
    ((g.id = `cart-old-price`), (g.textContent = `0 BYN`), h.append(g));
    let v = document.createElement(`div`);
    v.className = `cart-footer__row cart-footer__row--savings`;
    let y = document.createElement(`span`);
    y.textContent = `Экономия: `;
    let b = document.createElement(`span`);
    ((b.id = `cart-savings`), (b.textContent = `0 BYN`), y.append(b), v.append(y), d.append(f, h, v));
    let x = document.createElement(`div`);
    x.className = `cart-footer__buttons`;
    let S = document.createElement(`button`);
    ((S.className = `btn-checkout`), (S.textContent = `Оформить заказ`));
    let C = document.createElement(`a`);
    ((C.href = `#`), (C.className = `cart-footer__link`), (C.textContent = `Перейти в корзину`), x.append(S, C));
    let w = document.createElement(`div`);
    w.className = `cart-footer__payments`;
    let T = document.createElement(`span`);
    T.textContent = `VISA`;
    let E = document.createElement(`span`);
    ((E.textContent = `Mastercard`), w.append(T, E), u.append(d, x, w));
    let D = document.createElement(`div`);
    ((D.id = `confirm-modal`), (D.className = `confirm-modal hidden`));
    let O = document.createElement(`div`);
    O.className = `confirm-modal__content`;
    let k = document.createElement(`p`);
    k.textContent = `Вы уверены, что хотите очистить корзину?`;
    let A = document.createElement(`div`);
    A.className = `confirm-modal__buttons`;
    let j = document.createElement(`button`);
    ((j.id = `confirm-yes`), (j.className = `btn-checkout`), (j.textContent = `Да, очистить`));
    let M = document.createElement(`button`);
    ((M.id = `confirm-no`),
        (M.className = `cart-footer__link`),
        (M.textContent = `Отмена`),
        A.append(j, M),
        O.append(k, A),
        D.append(O),
        n.append(r, l, u, D),
        e.append(t, n));
    let N = () => {
        (n.classList.remove(`open`), t.classList.add(`hidden`));
    };
    return (
        c.addEventListener(`click`, N),
        t.addEventListener(`click`, N),
        s.addEventListener(`click`, () => {
            D.classList.remove(`hidden`);
        }),
        M.addEventListener(`click`, () => {
            D.classList.add(`hidden`);
        }),
        j.addEventListener(`click`, () => {
            (m(), _(l, a, p), D.classList.add(`hidden`));
        }),
        window.addEventListener(`open-cart`, () => {
            (n.classList.add(`open`), t.classList.remove(`hidden`), _(l, a, p));
        }),
        _(l, a, p),
        e
    );
}
var y = null,
    b,
    x,
    S,
    C,
    w,
    T,
    E;
function D(e) {
    p(e, `default`, `default`, 1);
    let t = document.getElementById(`cart-items-container`),
        n = document.getElementById(`cart-count`),
        r = document.getElementById(`cart-total-price`),
        i = document.getElementById(`cart-panel`),
        a = document.getElementById(`cart-overlay`);
    (t instanceof HTMLElement && n instanceof HTMLElement && r instanceof HTMLElement && _(t, n, r),
        i?.classList.add(`open`),
        a?.classList.remove(`hidden`));
}
function O() {
    let e = document.createElement(`div`);
    ((e.id = `product-modal-root`),
        (b = document.createElement(`div`)),
        (b.id = `product-modal-overlay`),
        b.classList.add(`product-modal-overlay`, `hidden`));
    let t = document.createElement(`div`);
    t.classList.add(`product-modal`);
    let n = document.createElement(`button`);
    ((n.id = `close-product-modal`),
        n.classList.add(`product-modal__close`),
        (n.type = `button`),
        (n.textContent = `✕`));
    let r = document.createElement(`div`);
    r.classList.add(`product-modal__content`);
    let i = document.createElement(`div`);
    (i.classList.add(`product-modal__gallery`),
        (x = document.createElement(`img`)),
        (x.id = `modal-main-image`),
        x.classList.add(`product-modal__main-img`),
        (x.alt = `Товар`),
        (S = document.createElement(`div`)),
        (S.id = `modal-thumbnails`),
        S.classList.add(`product-modal__thumbnails`),
        i.append(x, S));
    let a = document.createElement(`div`);
    (a.classList.add(`product-modal__info`),
        (C = document.createElement(`h2`)),
        (C.id = `modal-title`),
        C.classList.add(`product-modal__title`));
    let o = document.createElement(`div`);
    (o.classList.add(`product-modal__prices`),
        (w = document.createElement(`span`)),
        (w.id = `modal-price`),
        w.classList.add(`product-modal__price`),
        (T = document.createElement(`span`)),
        (T.id = `modal-old-price`),
        T.classList.add(`product-modal__old-price`),
        o.append(w, T),
        (E = document.createElement(`p`)),
        (E.id = `modal-description`),
        E.classList.add(`product-modal__desc`));
    let s = document.createElement(`button`);
    ((s.id = `modal-add-to-cart`),
        s.classList.add(`product-modal__btn`),
        (s.type = `button`),
        (s.textContent = `В корзину`),
        a.append(C, o, E, s),
        r.append(i, a),
        t.append(n, r),
        b.append(t),
        e.append(b));
    let c = () => {
        (b.classList.add(`hidden`), (y = null));
    };
    return (
        n.addEventListener(`click`, c),
        b.addEventListener(`click`, (e) => {
            e.target === b && c();
        }),
        s.addEventListener(`click`, () => {
            y && (D(y), c());
        }),
        e
    );
}
function k(e) {
    ((y = e),
        (C.textContent = e.title),
        (w.textContent = `${e.price} BYN`),
        (E.textContent = e.description ?? ``),
        e.oldPrice ? ((T.textContent = `${e.oldPrice} BYN`), (T.style.display = `inline`)) : (T.style.display = `none`),
        (x.src = e.image),
        S.replaceChildren(),
        (e.gallery?.length ? e.gallery : [e.image]).forEach((t) => {
            let n = document.createElement(`img`);
            ((n.src = t),
                (n.alt = e.title),
                n.classList.add(`product-modal__thumb`),
                n.addEventListener(`click`, () => {
                    x.src = t;
                }),
                S.append(n));
        }),
        b.classList.remove(`hidden`));
}
function A({ id: e, title: t, image: n, available: r, price: i, href: a, isNew: o }) {
    let s = document.createElement(`article`);
    if ((s.classList.add(`product-card`), (s.dataset.id = String(e)), o)) {
        let e = document.createElement(`span`);
        (e.classList.add(`product-card__badge`), (e.textContent = `NEW`), s.append(e));
    }
    let c = document.createElement(`img`);
    (c.classList.add(`product-card__image`), (c.src = n), (c.alt = t));
    let l = document.createElement(`h3`);
    (l.classList.add(`product-card__title`), (l.textContent = t));
    let u = document.createElement(`p`);
    (u.classList.add(
        `product-card__availability`,
        r ? `product-card__availability--available` : `product-card__availability--unavailable`
    ),
        (u.textContent = r ? `В наличии` : `Нет в наличии`));
    let d = document.createElement(`p`);
    (d.classList.add(`product-card__price`),
        r || d.classList.add(`product-card__price--unavailable`),
        (d.textContent = `${i} BYN`));
    let f = document.createElement(`div`);
    f.classList.add(`product-card__buttons`);
    let p = document.createElement(`button`);
    (p.classList.add(`product-card__link`),
        (p.type = `button`),
        (p.textContent = `Подробнее`),
        (p.dataset.id = String(e)),
        (p.dataset.href = a));
    let m = document.createElement(`button`);
    return (
        m.classList.add(`product-card__cart`),
        (m.type = `button`),
        (m.textContent = `🛒`),
        (m.dataset.id = String(e)),
        m.setAttribute(`aria-label`, `Добавить в корзину`),
        f.append(p, m),
        p.addEventListener(`click`, () => {
            k({
                id: e,
                title: t,
                price: i,
                image: n,
                available: r,
                category: `default`,
                gallery: [n],
                sizes: [],
                colors: [],
            });
        }),
        m.addEventListener(`click`, () => {
            D({
                id: e,
                title: t,
                price: i,
                image: n,
                available: r,
                category: `default`,
                gallery: [n],
                sizes: [],
                colors: [],
            });
        }),
        s.append(c, l, u, d, f),
        s
    );
}
function j(e, t = {}) {
    let n = document.createElement(`div`);
    return (
        e
            .filter((e) => Object.entries(t).every(([t, n]) => e[t] === n))
            .forEach((e) => {
                n.append(A(e));
            }),
        n
    );
}
function M() {
    let e = document.querySelector(`#page`);
    if (!e) throw Error(`Page element not found`);
    e.replaceChildren();
    let n = document.createElement(`section`);
    n.classList.add(`catalog`);
    let r = j(t);
    r.classList.add(`catalog__products`);
    let i = c((e) => {
        let n = e ? t.filter((t) => t.gender === e) : t;
        r.replaceChildren(...j(n).children);
    });
    (n.append(i, r), e.append(n));
}
function N() {
    let t = document.createElement(`header`);
    t.classList.add(`header`);
    let n = document.createElement(`a`);
    (n.classList.add(`header__logo`), (n.href = `/`), (n.textContent = `SERGE`));
    let r = document.createElement(`nav`);
    r.classList.add(`header__navigation`);
    let i = document.createElement(`ul`);
    (i.classList.add(`header__list`),
        e.forEach(({ title: e, href: t }) => {
            let n = document.createElement(`li`);
            n.classList.add(`header__item`);
            let r = document.createElement(`a`);
            (r.classList.add(`header__link`),
                (r.href = t),
                (r.textContent = e),
                t === `/catalog` &&
                    r.addEventListener(`click`, (e) => {
                        (e.preventDefault(), M());
                    }),
                n.append(r),
                i.append(n));
        }),
        r.append(i));
    let a = document.createElement(`a`);
    return (a.classList.add(`header__cart`), (a.href = `/cart`), t.append(n, r, a), t);
}
var P = [{ phone: `+375 (XX) XXX-XX-XX` }, { phone: `+375 (XX) XXX-XX-XX` }],
    F = [
        { title: `Instagram`, href: `https://www.instagram.com/` },
        { title: `Telegram`, href: `https://t.me/` },
        { title: `Facebook`, href: `https://www.facebook.com/` },
    ];
function I() {
    let t = document.createElement(`footer`);
    t.classList.add(`footer`);
    let n = document.createElement(`div`);
    n.classList.add(`footer__block`, `footer__logo-block`);
    let r = document.createElement(`a`);
    (r.classList.add(`footer__logo`), (r.href = `/`), (r.textContent = `SERGE`), n.append(r));
    let i = document.createElement(`div`);
    i.classList.add(`footer__block`);
    let a = document.createElement(`h3`);
    (a.classList.add(`footer__title`), (a.textContent = `Навигация`));
    let o = document.createElement(`ul`);
    (o.classList.add(`footer__list`),
        e.forEach(({ title: e, href: t }) => {
            let n = document.createElement(`li`);
            n.classList.add(`footer__item`);
            let r = document.createElement(`a`);
            (r.classList.add(`footer__link`), (r.href = t), (r.textContent = e), n.append(r), o.append(n));
        }),
        i.append(a, o));
    let s = document.createElement(`div`);
    s.classList.add(`footer__block`);
    let c = document.createElement(`h3`);
    (c.classList.add(`footer__title`), (c.textContent = `Мы в соцсетях`));
    let l = document.createElement(`ul`);
    (l.classList.add(`footer__list`),
        F.forEach(({ title: e, href: t }) => {
            let n = document.createElement(`li`);
            n.classList.add(`footer__item`);
            let r = document.createElement(`a`);
            (r.classList.add(`footer__link`),
                (r.href = t),
                (r.target = `_blank`),
                (r.textContent = e),
                n.append(r),
                l.append(n));
        }),
        s.append(c, l));
    let u = document.createElement(`div`);
    u.classList.add(`footer__block`);
    let d = document.createElement(`h3`);
    (d.classList.add(`footer__title`), (d.textContent = `Контакты`));
    let f = document.createElement(`ul`);
    return (
        f.classList.add(`footer__list`),
        P.forEach(({ phone: e }) => {
            let t = document.createElement(`li`);
            (t.classList.add(`footer__item`), (t.textContent = e), f.append(t));
        }),
        u.append(d, f),
        t.append(n, i, s, u),
        t
    );
}
var L = [`src/components/slider/images/image.png`, `src/components/slider/images/image2.png`];
function R() {
    let e = document.createElement(`section`);
    e.classList.add(`slider`);
    let t = document.createElement(`img`);
    t.classList.add(`slider__image`);
    let n = document.createElement(`div`);
    n.classList.add(`slider__dots`);
    let r = 0,
        i = () => {
            let e = L[r];
            e &&
                ((t.src = e),
                (t.alt = `Слайд ${r + 1}`),
                n.replaceChildren(),
                L.forEach((e, t) => {
                    let a = document.createElement(`button`);
                    (a.classList.add(`slider__dot`),
                        t === r && a.classList.add(`slider__dot--active`),
                        a.setAttribute(`aria-label`, `Слайд ${t + 1}`),
                        a.addEventListener(`click`, () => {
                            ((r = t), i());
                        }),
                        n.append(a));
                }));
        };
    return (e.append(t, n), i(), e);
}
function z() {
    let t = document.createElement(`section`);
    return (
        t.classList.add(`categories`),
        e.forEach(({ title: e, href: n, image: r }) => {
            let i = document.createElement(`div`);
            (i.classList.add(`categories__item`), (i.style.backgroundImage = `url("${r}")`));
            let a = document.createElement(`a`);
            (a.classList.add(`categories__link`), (a.href = n), (a.textContent = e), i.append(a), t.append(i));
        }),
        t
    );
}
function B() {
    let e = document.createElement(`section`);
    e.classList.add(`popular`);
    let n = document.createElement(`div`);
    n.classList.add(`popular__header`);
    let r = document.createElement(`h2`);
    (r.classList.add(`popular__title`), (r.textContent = `Популярное`));
    let i = document.createElement(`a`);
    (i.classList.add(`popular__button`),
        (i.type = `button`),
        (i.textContent = `Все товары →`),
        (i.href = `all`),
        n.append(r, i));
    let a = j(t, { isPopular: !0 });
    return (
        a.classList.add(`popular__list`),
        e.append(n, a),
        i.addEventListener(`click`, (e) => {
            (e.preventDefault(), M());
        }),
        e
    );
}
function V() {
    let e = document.createElement(`button`);
    return (
        e.classList.add(`cart-button`),
        (e.type = `button`),
        (e.textContent = `🛒`),
        e.setAttribute(`aria-label`, `Открыть корзину`),
        e.addEventListener(`click`, (e) => {
            (e.preventDefault(), window.dispatchEvent(new Event(`open-cart`)));
        }),
        e
    );
}
var H = document.querySelector(`#app`);
if (!H) throw Error(`App element not found`);
var U = document.createElement(`main`);
((U.id = `page`), U.append(z(), B()), H.append(N(), R(), U, I(), v(), O(), V()));
