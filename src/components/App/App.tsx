import { useEffect, useState } from "react";
import SearchBox from "../SearchBox/SearchBox";
import getImages from "../../services/getImages";
import Modal from "../Modal/Modal";
import GalleryList from "../GelletyList/GalletyList";
import type ImageItem from "../../types/imageItem";
import css from "./App.module.css";
function App() {
  const [searchWord, setSearchWord] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [res, setRes] = useState<ImageItem[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);
  const [totalHits, setTotalHits] = useState<number>(0);

  const toggleModal = (): void => {
    setIsOpenModal(!isOpenModal);
  };

  useEffect(() => {
    if (searchWord.trim()) {
      getImages({ name: searchWord, pagination: page }).then((responce) => {
        const {totalHits} = responce;
        setRes((prevState) => [...prevState, ...responce.hits]);
        setTotalHits(totalHits);
      });
    }
  }, [searchWord, page]);

  const handleCount = (): void => {
    setPage((prev) => prev + 1);
  };

  const handleImageClick = (imageUrl: string): void => {
    setSelectedImage(imageUrl);
    setIsOpenModal(true);
  };

  const onSubmit = (value: string): void => {
    setPage(1);
    setSearchWord(value);
    setRes([]);
  };
const isLoadMoreDisable = res.length < totalHits;
  return (
    <div className={css.container}>
      <SearchBox onSubmit={onSubmit}/>
      <GalleryList imageList={res} onImageClick={handleImageClick} />
      {isOpenModal && selectedImage && (
        <Modal toggleModal={toggleModal}>
          <img
            className={css.modalImage}
            src={selectedImage}
            alt="img in modal"
          />
        </Modal>
      )}
      {isLoadMoreDisable && (
        <button
          className={css["load-more"]}
          type="button"
          onClick={handleCount}
        >
          Load more...
        </button>
      )}
    </div>
  );
}

export default App;
