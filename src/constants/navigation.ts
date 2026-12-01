interface NavigationItem {
    title: string;
    href: string;
    image: string;
}

import womenImage from './images/women.png';
import menImage from './images/men.png';
import newImage from './images/new.png';
import saleImage from './images/sale.png';

export const navigationItems: NavigationItem[] = [
    {
        title: 'Женщинам',
        href: 'women',
        image: womenImage,
    },
    {
        title: 'Мужчинам',
        href: 'men',
        image: menImage,
    },
    {
        title: 'Новинки',
        href: 'new',
        image: newImage,
    },
    {
        title: 'Каталог',
        href: 'catalog',
        image: saleImage,
    },
];
