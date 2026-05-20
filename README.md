
# 🛒 Carrinho de Compra (Node.js)
Um projeto simples desenvolvido em Node.js com o objetivo de estudar lógica de programação, manipulação de arrays e estruturas de objetos em JavaScript. O script roda diretamente pelo terminal.
---
## 🧠 Objetivos de Estudo
Este projeto foi criado para praticar conceitos essenciais do JavaScript moderno (ES6+):
Criação e manipulação de arrays de objetos.
Uso de métodos nativos como ```.push()```, ```.splice()``` e ```.reduce()```.
Cálculos matemáticos baseados em propriedades de objetos.

## 🛠️ Tecnologias Utilizadas

*   **Node.js** (Ambiente de execução JavaScript)
*   **JavaScript (ES6+)**

###  Funcionalidades Implementadas
O script contém as seguintes funções e lógicas de negócio:
  * **Criar item com Subtotal:** Função que recebe o nome, preço e quantidade do produto, gerando automaticamente a propriedade subtotal (Price × Quantity).
  * **Adicionar item no carrinho:** Insere o objeto do produto dentro da lista do carrinho.
  * **Remover um item (diminuir quantidade):** Reduz a quantidade de um produto específico em 1 unidade. Se a quantidade chegar a 0, o item sai do carrinho.
  * **Deletar item do carrinho:** Remove o produto completamente da lista, não importando a quantidade que havia dele.
  * **Calcular o total do carrinho:** Percorre toda a lista e soma os subtotais de cada item, retornando o valor final da compra.
