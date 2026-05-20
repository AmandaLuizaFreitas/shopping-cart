import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("\n ==============================LISTA DE COMPRAS==============================\n");

//-> criando três itens
const item1 = await createItem("Notebook", 5000, 2);
const item2 = await createItem("Smartphone", 3000, 1);
const item3 = await createItem("Fone de ouvido", 200, 3);

//-> adicionando os itens no carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.addItem(myCart, item3);

//-> mostrando o carrinho
await cartService.displayCart(myCart);

//-> calculando o total do carrinho
await cartService.calculateTotal(myCart);

//-> removendo um item do carrinho
await cartService.removeItem(myCart, item1);

//-> mostrando o carrinho atualizado
await cartService.displayCart(myCart);

//-> calculando o total do carrinho atualizado
await cartService.calculateTotal(myCart);