import type ImageItem from "../../types/imageItem";
import css from "./GalleryList.module.css";
import Modal from "../Modal/Modal";
import { useState } from "react";
export default function ListItem({
  webformatURL,
  tags,
  likes,
  largeImageURL,
}: ImageItem) {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const toggleModal = () => {
    setIsOpenModal(!isOpenModal);
  };
  return (
    <>
      <li className={css["list-item"]} onClick={toggleModal}>
        <img src={webformatURL} />
        <p>{tags}</p>
        <p>🤍{likes}🤍</p>
      </li>
      {isOpenModal && (
        <Modal toggleModal={toggleModal}>
          <img
            className={css.modalImage}
            src={largeImageURL}
            alt="img in modal"
          />
        </Modal>
      )}
    </>
  );
}
