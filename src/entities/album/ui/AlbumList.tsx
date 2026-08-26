import { useAppSelector } from "@/app/store/hooks";
import { selectAlbumError, selectAlbums, selectAlbumStatus } from "@/entities/user/model/userSelector";
import AlbumCard from "./AlbumCard";


function AlbumList(): React.JSX.Element {

  const classAlbumList = 'album-list'

  const albums = useAppSelector(selectAlbums)
  const albumsStatus = useAppSelector(selectAlbumStatus)
  const albumError = useAppSelector(selectAlbumError)

  if (albumsStatus === 'loading') {
    return <div className="text-center text-4xl
    absolute top-1/2 left-1/2
    -translate-x-1/2 -translate-y-1/2">
      Loading...
    </div>
  }

  if (albumsStatus === 'idle') {
    return <div className="text-center">Select a user to see albums.</div>
  }

  if (albumsStatus === 'failed') {
    return <div>{albumError}</div>
  }

  if (albumsStatus === 'success' && albums.length === 0) {
    return <div>No albums found.</div>
  }

  return (
    <ul className={classAlbumList}>
      {albums.map((album) => (
        <li
          key={album.id}
          className={`${classAlbumList}__item`}
        >
          <AlbumCard
            className="red"
            album={album} />
        </li>
      ))}
    </ul>
  );
}

export default AlbumList;