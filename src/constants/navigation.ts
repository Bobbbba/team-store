interface NavigationItem {
    title: string;
    href: string;
    image: string;
}
import womenImage from '../components/categories/images/women.png';
import menImage from '../components/categories/images/men.png';
import newImage from '../components/categories/images/new.png';
import saleImage from '../components/categories/images/sale.png';

export const navigationItems: NavigationItem[] = [
    {
        title: 'Женщинам',
        href: `${import.meta.env.BASE_URL}women`,
        image: womenImage,
    },
    {
        title: 'Мужчинам',
        href: `${import.meta.env.BASE_URL}men`,
        image: menImage,
    },
    {
        title: 'Новинки',
        href: `${import.meta.env.BASE_URL}new`,
        image: newImage,
    },
    {
        title: 'Каталог',
        href: `${import.meta.env.BASE_URL}catalog`,
        image: saleImage,
    },
];
