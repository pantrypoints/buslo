import { writable } from 'svelte/store';

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} name
 * @property {string} material
 * @property {string} price
 * @property {string} image
 * @property {string} url - external marketplace/shop link the card redirects to
 */

/** @type {Product[]} */
const latestProducts = [
	{
		id: 'p01',
		name: 'Tinapyas Fruit Buslo',
		material: 'Woven rattan, bamboo rim',
		price: '₱850',
		image: 'https://placehold.co/600x600/8c5a34/f1e8d8?text=Tinapyas+Buslo',
		url: 'https://www.facebook.com/marketplace'
	},
	{
		id: 'p02',
		name: 'Sinamak Table Runner',
		material: 'Handloomed abaca fiber',
		price: '₱620',
		image: 'https://placehold.co/600x600/b0502b/f1e8d8?text=Sinamak+Runner',
		url: 'https://shopee.ph'
	},
	{
		id: 'p03',
		name: 'Lantay Wall Basket',
		material: 'Split bamboo, natural dye',
		price: '₱1,150',
		image: 'https://placehold.co/600x600/5b6247/f1e8d8?text=Lantay+Wall+Basket',
		url: 'https://www.lazada.com.ph'
	},
	{
		id: 'p04',
		name: 'Anahaw Coin Pouch',
		material: 'Woven anahaw leaf, cotton lining',
		price: '₱340',
		image: 'https://placehold.co/600x600/3f2c1c/f1e8d8?text=Anahaw+Pouch',
		url: 'https://www.instagram.com'
	}
];

export const products = writable(latestProducts);
