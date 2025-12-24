document.addEventListener('alpine:init', () => {
 ALpine.data('products', () => ({
  items: [
    { id: 1, name: 'subeydi', img: '1.jpg', price: 20000 },
    { id: 2, name: 'muheb', img: '2.jpg', price: 25000 },
    { id: 3, name: 'panji', img: '3.jpg', price: 30000 },
    { id: 4, name: 'abul', img: '4.jpg', price: 35000 },
    { id: 5, name: 'farel', img: '5.jpg', price: 40000 },
],
  

 }));
});