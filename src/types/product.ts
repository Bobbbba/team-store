export type ProductGender = 'women' | 'men';

export type ProductCategory =
    'underwear' | 'bustiers' | 'bodysuits' | 'sleepwear' | 'sportswear' | 'outerwear' | 'lingerie-tops';

export interface ProductBase {
    id: number;
    title: string;
    image: string;
    available: boolean;
    price: number;
    href: string;
    gender: ProductGender;
    category: ProductCategory;
    isNew?: boolean;
    isPopular: boolean;
}

export interface ProductFilters {
    gender?: ProductGender;
    category?: ProductCategory;
    isPopular?: boolean;
    isNew?: boolean;
    available?: boolean;
}

import image1 from '../../asset/image/image1.png';
import image2 from '../../asset/image/image2.png';
import image3 from '../../asset/image/image3.png';
import image4 from '../../asset/image/image4.png';
import image5 from '../../asset/image/image5.png';
import image6 from '../../asset/image/image6.png';
import image7 from '../../asset/image/image7.png';
import menImage1 from '../../asset/image/men-image1.png';
import menImage2 from '../../asset/image/men-image2.png';
import menImage3 from '../../asset/image/men-image3.png';
import menImage4 from '../../asset/image/men-image4.png';
import menImage5 from '../../asset/image/men-image5.png';

export const products: ProductBase[] = [
    {
        id: 1,
        title: 'Сорочка ночная женская',
        image: image1,
        available: true,
        price: 89,
        href: 'product/1',
        isNew: true,
        isPopular: true,
        gender: 'women',
        category: 'sleepwear',
    },
    {
        id: 2,
        title: 'Пижама женская',
        image: image2,
        available: true,
        price: 129,
        href: 'product/2',
        isNew: false,
        isPopular: true,
        gender: 'women',
        category: 'sleepwear',
    },
    {
        id: 3,
        title: 'Бюстье женское',
        image: image3,
        available: false,
        price: 159,
        href: 'product/3',
        isNew: true,
        isPopular: true,
        gender: 'women',
        category: 'bustiers',
    },
    {
        id: 4,
        title: 'Халат женский',
        image: image4,
        available: true,
        price: 145,
        href: 'product/4',
        isNew: false,
        isPopular: false,
        gender: 'women',
        category: 'sleepwear',
    },
    {
        id: 5,
        title: 'Легинсы женские',
        image: image5,
        available: true,
        price: 179,
        href: 'product/5',
        isNew: false,
        isPopular: true,
        gender: 'women',
        category: 'sportswear',
    },
    {
        id: 6,
        title: 'Джемпер женский',
        image: image6,
        available: false,
        price: 249,
        href: 'product/6',
        isNew: true,
        isPopular: false,
        gender: 'women',
        category: 'sportswear',
    },
    {
        id: 7,
        title: 'Джемпер женский',
        image: image7,
        available: true,
        price: 139,
        href: 'product/7',
        isNew: false,
        isPopular: true,
        gender: 'women',
        category: 'sportswear',
    },
    {
        id: 8,
        title: 'Трусы мужские',
        image: menImage1,
        available: true,
        price: 59,
        href: 'product/8',
        isNew: true,
        isPopular: true,
        gender: 'men',
        category: 'underwear',
    },
    {
        id: 9,
        title: 'Майка мужская',
        image: menImage2,
        available: true,
        price: 69,
        href: 'product/9',
        isNew: false,
        isPopular: true,
        gender: 'men',
        category: 'underwear',
    },
    {
        id: 10,
        title: 'Пижама мужская',
        image: menImage3,
        available: true,
        price: 149,
        href: 'product/10',
        isNew: false,
        isPopular: false,
        gender: 'men',
        category: 'sleepwear',
    },
    {
        id: 11,
        title: 'Спортивные брюки мужские',
        image: menImage4,
        available: false,
        price: 189,
        href: 'product/11',
        isNew: true,
        isPopular: false,
        gender: 'men',
        category: 'sportswear',
    },
    {
        id: 12,
        title: 'Куртка мужская',
        image: menImage5,
        available: true,
        price: 299,
        href: 'product/12',
        isNew: false,
        isPopular: true,
        gender: 'men',
        category: 'outerwear',
    },
];
