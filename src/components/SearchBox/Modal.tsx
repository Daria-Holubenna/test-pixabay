import { useEffect } from "react";
import css from "./Modal.module.css";

export default function Modal({ children, toggleModal }) {
  const closeByClick = (ev) => {
    if (ev.target === ev.currentTarget) {
      toggleModal();
    }
  };
  useEffect(() => {
    const closeByEsc = (ev) => {
      console.log(ev.code);
      if (ev.code === "Escape") {
        toggleModal();
      }
    };
    document.addEventListener("keydown", closeByEsc);
    return () => {
      document.removeEventListener("keydown", closeByEsc);
    };
  }, []);

  return (
    <div className={css.backdrop} onClick={closeByClick}>
      <div className={css.modal}>
        <button type="button" onClick={toggleModal}>
          X
        </button>
        {children}
      </div>
    </div>
  );
}
