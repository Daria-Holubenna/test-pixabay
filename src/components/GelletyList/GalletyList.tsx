import type ImageItem from "../../types/imageItem";
import css from "./GalleryList.module.css";
import ListItem from "./ListItem";
interface GalleryListProps {
  imageList: ImageItem[];
}
export default function GalleryList({ imageList }: GalleryListProps) {
  return (
    <ul className={css.list}>
      {imageList.map(
        ({ webformatURL, tags, likes, id, largeImageURL }: ImageItem) => (
          <ListItem
            key={id}
            webformatURL={webformatURL}
            tags={tags}
            likes={likes}
            largeImageURL={largeImageURL}
          />
        )
      )}
    </ul>
  );
}
