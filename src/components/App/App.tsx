import { useEffect, useState } from "react";
import SearchBox from "../SearchBox/SearchBox";
import getImages from "../../services/getImages";
import GalleryList from "../GelletyList/GalletyList";
import type ImageItem from "../../types/imageItem";
import css from "./App.module.css";
function App() {
  const [searchWord, setSearchWord] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [res, setRes] = useState<ImageItem[]>([]);
  const [totalHits, setTotalHits] = useState<number>(0);
  useEffect(() => {
    if (searchWord.trim()) {
      getImages({ name: searchWord, pagination: page }).then((responce) => {
        const { totalHits } = responce;
        setRes((prevState) => [...prevState, ...responce.hits]);
        setTotalHits(totalHits);
      });
    }
  }, [searchWord, page]);
  const isLoadMoreDisable = res.length < totalHits;
  const handleCount = (): void => {
    setPage((prev) => prev + 1);
  };
  const onSubmit = (value: string): void => {
    setPage(1);
    setSearchWord(value);
    setRes([]);
  };

  return (
    <div className={css.container}>
      <SearchBox onSubmit={onSubmit} />
      <GalleryList imageList={res} />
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
