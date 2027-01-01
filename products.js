// Prices live here only. The shop page, the admin page and the Excel file all read this list.
// More pictures of a product: photos: ['images/kids-2.jpg', 'images/kids-3.jpg'] after img.
const PRODUCTS = [
  { name: 'Премиум арчилгааны шүдний оо', price: 49900, img: 'images/premium-main.jpg', photos: ['images/premium-mn.jpg'] },
  { name: 'Цайруулах шүдний оо', price: 46900, img: 'images/white-main.jpg', photos: ['images/white-mn.jpg'] },
  { name: 'Шөнийн шүдний оо', price: 39900, img: 'images/night-main.jpg', photos: ['images/night-mn.jpg'] },
  { name: 'Хүүхдийн шүдний оо', price: 33900, img: 'images/kids-main.jpg', photos: ['images/kids-2.jpg', 'images/kids-3.jpg'] },
  { name: 'Зөөлөн үстэй сойз', price: 14900, img: 'images/brush-main.jpg', photos: ['images/brush-2.jpg'] }
];
const money = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',') + '₮';
