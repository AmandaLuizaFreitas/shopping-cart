
//-> adicionar item no carrinho

async function addItem(userCart, item) {
  userCart.push(item);
};

//-> calcular o total do carrinho

async function calculateTotal(userCart) {
 const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
 console.log(`\nTOTAL DO CARRINHO: R$ ${result}`);
  console.log("\n ==============================");
};

//-> deletar item do carrinho

async function deleteItem(userCart, name){
   const index = userCart.findIndex((item) => item.name === name);
     if (index !== -1) {
    userCart.splice(index, 1);
  }
};
//-> remover um item - diminui um item

async function removeItem(userCart, item) {
  const indexFound = userCart.findIndex((product) => product.name === item.name);

    if (indexFound == -1) {
    console.log("item não encontrado");
    return;
  };
  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    return;
  };
  if (userCart[indexFound].quantity == 1) {
    userCart.splice(indexFound, 1);
    return;
  };

};
//-> mostra todos os items do carrinho
async function displayCart(userCart) {
  console.log("\n ------------------------------");
  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. Produto: ${item.name} \n Preço:R$ ${item.price} \n Quantidade: ${
        item.quantity
      }x \n Subtotal: R$ ${item.subtotal()}`
    );
      console.log("\n ------------------------------");
  });
};

export { 
  addItem,
  calculateTotal,
  deleteItem,
  removeItem,
  displayCart 
};