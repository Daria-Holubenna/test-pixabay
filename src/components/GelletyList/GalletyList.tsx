import type ImageItem from '../../types/imageItem';
import css from './GalleryList.module.css'

interface GalleryListProps {
    onImageClick: (imageUrl: string) => void;
       imageList: ImageItem[]; 
}

export default function GalleryList({onImageClick, imageList}:GalleryListProps){
    return (
        <ul className={css.list}>
            {imageList.map(({ webformatURL, tags, likes, id, largeImageURL}:ImageItem) => (
                <li className={css['list-item']} key={id} onClick={()=>onImageClick(largeImageURL)}>
                    <img src={webformatURL}/>
                    <p>{tags}</p>
                    <p>🤍{likes}🤍</p>
                </li>
            ))}
        </ul>
    )
}