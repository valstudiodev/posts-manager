import { Album } from "../model/types";
import '../styles/albumStyles.scss';

interface AlbumCardProps {
  album: Album;
  className?: string;
}

function AlbumCard({
  album,
  className = ''
}: AlbumCardProps) {

  const classAlbumCard = 'album-card'

  return (
    <article
      className={`${classAlbumCard} ${className}`}
    >
      <div className={`${classAlbumCard}__inner`}>
        <span className={`${classAlbumCard}__id`}>
          {album.userId}
        </span>
        <span className={`${classAlbumCard}__title`}>
          {album.title}
        </span>
      </div>
    </article>
  );
}

export default AlbumCard;