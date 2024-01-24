'use client';
import React, { useEffect, useState } from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import { Avatar, Card, CardHeader, IconButton } from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import styles from '../post-cards/style.module.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';
import { useRouter } from 'next/navigation';
import MoreVertOutlinedIcon from '@mui/icons-material/MoreVertOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import { BottomDrawer } from '../drawer/page';

interface DynamicImageProps {
  imagesList?: any
}

interface imagesListdata {
  id?: number;
  img?: any;
  title?: string
}
const itemData = [
  {
    img: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
    ],
    title: "Storage",
    id: 1,
  }
]

export default function PostCard({ imagesList = itemData }: DynamicImageProps) {
  const router = useRouter();
  const currentPath = router.pathname;
  const [viewportWidth, setViewportWidth] = useState<number>();
  useEffect(() => {
    setViewportWidth(window.innerWidth);
  }, []); // Empty dependency array means this effect runs once after initial render
  const columns = viewportWidth ? (viewportWidth < 768 ? 2 : 4) : 4;
  let datad = [
    {
      name: 'Hide Post',
      id: '1'
    },
    {
      name: 'Turn of notification for newShirt',
      id: '2'
    },
    {
      name: 'Report Post',
      id: '3'
    },

    {
      name: 'Cancle',
      id: '4'
    }
  ]

  return (
    <>
      <ImageList variant="masonry" cols={columns} gap={10} className={styles.feedCard}>

        {imagesList.map((item: imagesListdata) => (
          <ImageListItem key={item.id} >

            <div className='py-2'>
              {currentPath !== '/search-explore' && currentPath !== '/introduction' ?
                <Card className={`${styles.profileCard} shadow-none`} >
                  <div className={styles.profileCard}>
                    {/* <Avatar > */}
                    {/* </Avatar> */}
                    <div>

                    </div>
                    <img src={`${item?.img[0]}`} alt="profile" className={`${styles.avt_profile} inline-flex rounded-full`} />
                    <span className='ml-3 fs-18 font-medium'>abdul</span>
                    <IconButton aria-label="settings" className={`mr-0 float-right p-0 ${styles.moreVertOut}`}>
                      <BottomDrawer
                        buttonName={<MoreVertOutlinedIcon />}
                        tabsAndPathData={datad}
                        showIcon={false}
                      />
                    </IconButton>
                  </div>
                </Card>
                : ''}
            </div>
            <Swiper className='z-0'>
              {item?.img?.map((y: string) => (
                <SwiperSlide >
                  <img
                    style={{ borderRadius: '12px' }}
                    srcSet={`${y}?w=248&fit=crop&auto=format&dpr=2 2x`}
                    src={`${y}?w=248&fit=crop&auto=format`}
                    alt={item.title}
                    loading="lazy"

                  />
                  {/* {currentPath !== '/introduction' && (
                    <FavoriteBorderOutlinedIcon className='position-absolute bottom-4 right-4 text-white text-3xl' />
                  )} */}
                </SwiperSlide>
              ))}
            </Swiper>
            {currentPath != '/search-explore' ?
              <p className='fs-16 mt-2 ml-2'>
                {item.title}
              </p> : ''}
          </ImageListItem>
        ))}
      </ImageList>
    </>
  );
}