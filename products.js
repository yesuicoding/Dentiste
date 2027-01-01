// Prices live here only. The shop page, the admin page and the Excel file all read this list.
// More pictures of a product: photos: ['images/kids-2.jpg', 'images/kids-3.jpg'] after img.
const PRODUCTS = [
  { name: 'Премиум арчилгааны шүдний оо', price: 49900, img: 'images/premium.jpg' },
  { name: 'Цайруулах шүдний оо', price: 46900, img: 'images/white.jpg' },
  { name: 'Шөнийн шүдний оо', price: 39900, img: 'images/night.jpg' },
  { name: 'Хүүхдийн шүдний оо', price: 33900, img: 'images/kids.jpg', photos: ['images/kids-2.jpg', 'images/kids-3.jpg'] },
  { name: 'Зөөлөн үстэй сойз', price: 14900, img: 'images/brush.jpg' }
];
const money = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',') + '₮';
