import { useEffect, useState } from "react";
import SearchBox from "./components/SearchBox/SearchBox";
import getImages from "./services/getImages";
import Modal from "./components/SearchBox/Modal";

function App() {
  const [searchWord, setSearchWord] = useState("");
  const [page, setPage] = useState(1);
  const [res, setRes] = useState([]);

  const [isOpenModal, setIsOpenModal] = useState(false);
  const toggleModal = () => {
    setIsOpenModal(!isOpenModal);
  };
  // const toggleImg = (ev) => {
  //   console.log("ev.tagret", ev.tagret);
  //   console.log("ev.currentTarget", ev.currentTarget);
  };
  useEffect(() => {
    if (searchWord.trim()) {
      getImages({ name: searchWord, pagination: page }).then((responce) => {
        setRes((prevState) => [...prevState, ...responce.hits]);
      });
    }
  }, [searchWord, page]);
  const handleCount = () => {
    setPage((prev) => prev + 1);
  };
  const onSubmit = (value: string) => {
    setPage(1);
    setSearchWord(value);
  };

  return (
    <>
      <SearchBox onSubmit={onSubmit} />
      <ul>
        {res.map(({ webformatURL, tags, likes, id }) => (
          <li key={id} onClick={toggleModal}>
            <img src={webformatURL} width={300} />
            {/* {isOpenModal && (
              <Modal toggleModal={toggleModal}>
                <img src={webformatURL} width={350} />
              </Modal>
            )} */}
            <p>{tags}</p>
            <p>{likes}</p>
          </li>
        ))}
      </ul>
      {/* {isOpenModal && (
        <Modal toggleModal={toggleModal}>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Similique
          ratione animi nemo, soluta voluptate nostrum? Sunt eligendi est
          recusandae quia, eos repellat beatae consequatur necessitatibus! Ipsa,
          totam? Expedita, atque blanditiis!
        </Modal>
      )} */}
      {/* {res.length > 0 && (
        <button type="button" onClick={handleCount}>
          Load more...
        </button>
      )} */}
      {res.length > 0 ? (
        <button type="button" onClick={handleCount}>
          Load more...
        </button>
      ) : (
        <p>WRITE "CATS"</p>
      )}
    </>
  );
}

export default App;
