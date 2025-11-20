import {
  newProductName,
  newProductPrice,
  productList,
  productListTemplate,
  productSelect,
} from "./selectors";

import { v4 as uuidv4 } from "uuid";
import { products } from "./state";

export const addNewProductBtnHandler = () => {
  const creatId = uuidv4();
  productList.append(
    createProductCard(
      creatId,
      newProductName.value,
      newProductPrice.valueAsNumber
    )
  );
  productSelect.append(new Option(`${newProductName.value} - ${newProductPrice.valueAsNumber}`, creatId));

  products.push({
    id: creatId,
    name: newProductName.value,
    price: newProductPrice.valueAsNumber,
  });
  console.log(products);
  newProductName.value = "";
  newProductPrice.value = "";
};

// export const productRender = (products) => {
//   products.forEach((product) => {
//     productList.append(
//       createProductCard(product.id, product.name, product.price)
//     );
//   });
// };

export const productRender = (products) => {
  products.forEach(({ id, name, price }) => {
    productList.append(createProductCard(id, name, price));
    productSelect.append(new Option(`${name} - ${price}`, id));
  });
};

const createProductCard = (id, name, price) => {
  const productCard = productListTemplate.content.cloneNode(true);
  const currentProductCard = productCard.querySelector(".product-card");
  const productName = productCard.querySelector(".product-name");
  const productPrice = productCard.querySelector(".product-price");

  productCard.id = id;
  productName.innerText = name;
  productPrice.innerText = price;

  return productCard;
};
