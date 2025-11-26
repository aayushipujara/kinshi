function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(product + ' added to cart!');
}

function addToFav(product) {
  let fav = JSON.parse(localStorage.getItem('favourites')) || [];
  fav.push(product);
  localStorage.setItem('favourites', JSON.stringify(fav));
  alert(product + ' added to favourites!');
}

window.onload = function () {
  if (document.getElementById('cart-list')) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    document.getElementById('cart-list').innerHTML = cart.map(item => `<li>${item}</li>`).join('');
  }
  if (document.getElementById('fav-list')) {
    let fav = JSON.parse(localStorage.getItem('favourites')) || [];
    document.getElementById('fav-list').innerHTML = fav.map(item => `<li>${item}</li>`).join('');
  }
};
