import { useEffect } from "react";
import css from "./Modal.module.css";
interface ModalProps{
children: React.ReactNode;
toggleModal: ()=>void;
}
export default function Modal({ children, toggleModal }:ModalProps) {
  const closeByClick = (ev:React.MouseEvent<HTMLDivElement>) => {
    if (ev.target === ev.currentTarget) {
      toggleModal();
    }
  };
  useEffect(() => {
    const closeByEsc = (ev: KeyboardEvent) => {
      console.log(ev.code);
      if (ev.code === "Escape") {
        toggleModal();
      }
    };
    document.addEventListener("keydown", closeByEsc);
    return () => {
      document.removeEventListener("keydown", closeByEsc);
    };
  }, [toggleModal]);

  return (
    <div className={css.backdrop} onClick={closeByClick}>
      <div className={css.modal}>
        <button className={css['close-btn']} type="button" onClick={toggleModal}>
          X
        </button>
        {children}
      </div>
    </div>
  );
}
