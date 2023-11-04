import React ,{useEffect, useState} from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';

interface DynamicImageProps{
    imagesList:any
}

export default function MasonryImageList({imagesList=[]}:DynamicImageProps) {
  const [viewportWidth, setViewportWidth] = useState<any>();
  useEffect(() => {
        setViewportWidth(window.innerWidth);
  }, []); // Empty dependency array means this effect runs once after initial render
  const columns = viewportWidth < 768 ? 2 :  3 ;
  return (
      <ImageList variant="masonry" cols={columns} gap={6}>
        {imagesList.map((item:any) => (
          <ImageListItem key={item.id}>
            <img
              className='rounded-lg'
              srcSet={`${item.img}?w=248&fit=crop&auto=format&dpr=2 2x`}
              src={`${item.img}?w=248&fit=crop&auto=format`}
              alt={item.title}
              loading="lazy"
            />
              <p>
                {item.title}
              </p>
          </ImageListItem>
        ))}
      </ImageList>
  );
}

