import { manageInventory, sideBar } from "./selectors";

export const manageInventoryHandler = () => {
  sideBar.classList.toggle("translate-x-full");
  sideBar.classList.toggle("duration-300");
};
export const closeBtnHandler = () => {
  sideBar.classList.toggle("translate-x-full");
};

export const checkoutHandler = () => {
  window.print();
};
