import * as React from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';

interface DynamicImageProps{
    imagesList:any
}

export default function MasonryImageList({imagesList=[]}:DynamicImageProps) {
  return (
      <ImageList variant="masonry" cols={2} gap={6}>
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

