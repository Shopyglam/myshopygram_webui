import React, { useEffect, useState } from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import { Avatar, Card, CardHeader, IconButton } from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import styles from '../imageslider/style.module.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';
import { useRouter } from 'next/router';
interface DynamicImageProps {
  imagesList?: any
}
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';

interface imagesListdata {
  id?: number;
  img?: any;
  title?: string
}

export default function MasonryImageList({ imagesList = [] }: DynamicImageProps) {
  const router = useRouter();
  const currentPath = router.pathname;
  const [viewportWidth, setViewportWidth] = useState<number>();
  useEffect(() => {
    setViewportWidth(window.innerWidth);
  }, []); // Empty dependency array means this effect runs once after initial render
  const columns = viewportWidth ? (viewportWidth < 768 ? 2 : 3) : 3;
  return (
    <>
    <ImageList variant="masonry" cols={columns} gap={10} className={styles.feedCard}>

      {imagesList.map((item: imagesListdata) => (
        <ImageListItem key={item.id} >

          <div className='p-0 shadow-none'>
          {currentPath!='/search-explore'?  
            <Card className={styles.profileCard} >
              <CardHeader
                className={styles.profileCard}
                avatar={
                  <Avatar style={{ width: '22px', height: '22px', margin: '0px' }}>
                    <img src={`${item.img[0]}`} alt="profile" />
                  </Avatar>
                }
                action={
                  <IconButton aria-label="settings">
                    <MoreHorizIcon />
                  </IconButton>
                }
                title="Shrimp"
              />
            </Card>
            :''} 
          </div>
          <Swiper className='z-0'>
            {item.img.map((y: string) => (
              <SwiperSlide>
                <img
                  style={{ borderRadius: '12px' }}
                  srcSet={`${y}?w=248&fit=crop&auto=format&dpr=2 2x`}
                  src={`${y}?w=248&fit=crop&auto=format`}
                  alt={item.title}
                  loading="lazy"
                />
                <FavoriteBorderOutlinedIcon className='position-absolute bottom-4 right-4 text-white text-3xl'/>
              </SwiperSlide>
            ))}
          </Swiper>
          {currentPath!='/search-explore'?
          <p>
            {item.title}
          </p>:''}
        </ImageListItem>
      ))}
    </ImageList>
    </>
  );
}