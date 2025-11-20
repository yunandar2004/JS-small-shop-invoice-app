import {
  checkoutHandler,
  closeBtnHandler,
  manageInventoryHandler,
} from "./handler";
import { addNewProductBtnHandler } from "./inventory";
import { creatProductFormHandler, recordGroupHandler } from "./record";
import {
  addNewProductBtn,
  checkOut,
  closeBtn,
  creatProductForm,
  manageInventory,
  recordGroup,
} from "./selectors";

const listener = () => {
  manageInventory.addEventListener("click", manageInventoryHandler);
  closeBtn.addEventListener("click", closeBtnHandler);
  addNewProductBtn.addEventListener("click", addNewProductBtnHandler);
  creatProductForm.addEventListener("submit", creatProductFormHandler);
  recordGroup.addEventListener("click", recordGroupHandler);
  checkOut.addEventListener("click", checkoutHandler);
};

export default listener;
