import Swal from "sweetalert2";
import {
  creatProductForm,
  productSelect,
  recordGroup,
  recordNetTotal,
  recordRowTemplate,
  recordTax,
  recordTotal,
} from "./selectors";
import { products } from "./state";
import { v4 as uuidv4 } from "uuid";
export const creatProductFormHandler = (event) => {
  event.preventDefault();
  console.log("U submit form");
  const formData = new FormData(creatProductForm);
  console.log(formData.get("product-select"));
  console.log(formData.get("quantity"));

  const currentProduct = products.find(({ id }) => {
    return id == formData.get("product-select");
  });

  const isExitedRecord = document.querySelector(
    `[product-id='${currentProduct.id}']`
  );

  if (isExitedRecord === null) {
    recordGroup.append(
      createRecordRowTemplate(currentProduct, formData.get("quantity"))
    );
  } else {
    Swal.fire({
      title: `Are you sure to add quantity to ${currentProduct.name}?`,
      text: "You won't be able to revert this!",
      icon: "question",
      showCancelButton: true,
      // confirmButtonColor: "#3085d6",
      // cancelButtonColor: "#d33",
      confirmButtonText: "Yes, add it!",
    }).then((result) => {
      if (result.isConfirmed) {
        updateRecordQuantity(
          isExitedRecord.getAttribute("row-id"),
          parseInt(formData.get("quantity"))
        );
      }
    });
  }

  //   productSelect.value = "";
  //   quantity.value = "";
  creatProductForm.reset();
};

export const createRecordRowTemplate = ({ id, name, price }, quantity) => {
  const recordRow = recordRowTemplate.content.cloneNode(true);
  const recordProductName = recordRow.querySelector(".record-product-name");
  const recordProductPrice = recordRow.querySelector(".record-product-price");
  const recordProductQuantity = recordRow.querySelector(
    ".record-product-quantity"
  );
  const recordProductId = recordRow.querySelector(".record-product-id");

  const recordProductCost = recordRow.querySelector(".record-product-cost");

  const currentRecordRow = recordRow.querySelector(".record-row");

  currentRecordRow.setAttribute("product-id", id);
  currentRecordRow.setAttribute("row-id", uuidv4());

  //   recordProductId.innerText = count;
  recordProductName.innerText = name;
  recordProductPrice.innerText = price;
  recordProductQuantity.innerText = quantity;
  const cost = price * quantity;
  recordProductCost.innerText = cost.toPrecision(2);
  return recordRow;
};
export const calculateTax = (amount, percentage = 5) => {
  const tax = (amount / 100) * percentage;
  return tax.toPrecision(2);
};

export const calculateCost = () => {
  let total = 0;
  recordGroup.querySelectorAll("#recordCost").forEach((cost) => {
    total += parseFloat(cost.innerText);
  });
  return total;
};

export const removeRecord = (rowId) => {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    // confirmButtonColor: "#3085d6",
    // cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      const currentRecordRow = document.querySelector(`[row-id='${rowId}']`);
      currentRecordRow.remove();

      Swal.fire({
        title: "Deleted!",
        text: "Your record has been deleted",
        icon: "success",
      });
    }
  });
};

// export const quantityAdd = (rowId) => {
//   const currentRecordRow = document.querySelector(`[row-id='${rowId}']`);

//   const recordProductPrice = currentRecordRow.querySelector(
//     ".record-product-price"
//   );
//   const recordProductQuantity = currentRecordRow.querySelector(
//     ".record-product-quantity"
//   );
//   const recordProductCost = currentRecordRow.querySelector(
//     ".record-product-cost"
//   );

//   recordProductQuantity.innerText =
//     parseInt(recordProductQuantity.innerText) + 1;

//   recordProductCost.innerText =
//     recordProductQuantity.innerText * recordProductPrice.innerText;
// };

// export const quantitySubtract = (rowId) => {
//   const currentRecordRow = document.querySelector(`[row-id='${rowId}']`);

//   const recordProductPrice = currentRecordRow.querySelector(
//     ".record-product-price"
//   );
//   const recordProductQuantity = currentRecordRow.querySelector(
//     ".record-product-quantity"
//   );
//   const recordProductCost = currentRecordRow.querySelector(
//     ".record-product-cost"
//   );

//   if (recordProductQuantity.innerText > 1) {
//     recordProductQuantity.innerText =
//       parseInt(recordProductQuantity.innerText) - 1;

//     recordProductCost.innerText =
//       recordProductQuantity.innerText * recordProductPrice.innerText;
//   }
// };

export const updateRecordQuantity = (rowId, newQuantity) => {
  const currentRecordRow = document.querySelector(`[row-id='${rowId}']`);
  console.log(currentRecordRow);
  const recordProductPrice = currentRecordRow.querySelector(
    ".record-product-price"
  );
  const recordProductQuantity = currentRecordRow.querySelector(
    ".record-product-quantity"
  );
  const recordProductCost = currentRecordRow.querySelector(
    ".record-product-cost"
  );

  if (newQuantity > 0 || recordProductQuantity.innerText > 1) {
    recordProductQuantity.innerText =
      parseInt(recordProductQuantity.innerText) + newQuantity;

    recordProductCost.innerText =
      recordProductQuantity.innerText * recordProductPrice.innerText;
  }
};
export const recordGroupHandler = (event) => {
  if (event.target.classList.contains("record-remove")) {
    const currentRow = event.target.closest(".record-row");
    console.log(currentRow);
    removeRecord(currentRow.getAttribute("row-id"));
  } else if (event.target.classList.contains("quantity-add")) {
    console.log("U add");
    const currentRow = event.target.closest(".record-row");
    // quantityAdd(currentRow.getAttribute("row-id"));
    updateRecordQuantity(currentRow.getAttribute("row-id"), 1);
    // add.innerText =
  } else if (event.target.classList.contains("quantity-sub")) {
    console.log("U del");
    const currentRow = event.target.closest(".record-row");
    // quantitySubtract(currentRow.getAttribute("row-id"));
    updateRecordQuantity(currentRow.getAttribute("row-id"), -1);
  }
};

export const recordGroupObserver = () => {
  const observerOptions = {
    childList: true,
    subtree: true,
  };

  const updateTotal = () => {
    const costTotal = calculateCost();
    const tax = parseFloat(calculateTax(costTotal));

    recordTotal.innerText = costTotal;
    recordTax.innerText = tax;

    recordNetTotal.innerText = parseFloat(costTotal + tax).toPrecision();
  };

  const observer = new MutationObserver(updateTotal);
  observer.observe(recordGroup, observerOptions);
};
