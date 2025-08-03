import Cookies from 'js-cookie';

export const getCart = () => {
  return JSON.parse(Cookies.get('cart') || '[]');
};

export const addToCart = (product) => {
  const currentCart = getCart();
  currentCart.push(product);
  Cookies.set('cart', JSON.stringify(currentCart), { expires: 7 }); 
};

export const removeFromCart = (id) => {
  const currentCart = getCart();
  const updatedCart = currentCart.filter(item => item.id !== id);
  Cookies.set('cart', JSON.stringify(updatedCart));
};

export const clearCart = () => {
  Cookies.remove('cart');
};
