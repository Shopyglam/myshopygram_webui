// Import statements...
import React, { useState, useEffect } from 'react';
import Avatar from '@mui/material/Avatar';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import style from './style.module.css';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { Box, Grid, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { MSButton } from '../../component/button';
import dynamic from 'next/dynamic';
import { WishlistCard } from '../../component/wishlist-card';
import styles from '.././home.module.css';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { DynamicFabButton } from '../../component/fabButton';

const ManageProductCard = dynamic(
  () => import('../../component/manageProductCard'),
  { ssr: false }
);

const Shoppage: React.FC = () => {
  const gotToProductList = () => {};
  const gotToPostList = () => {};
  const gotToFollowers = () => {};
  const handleDelete = () => {};
  const goBack = () => {};

  const postTypesList = ['Product', 'Post'];
  const [postType, setPostType] = useState('Product');

  const handlePostTypeChange = (newValue: string) => {
    setPostType(newValue);
  };

  const buttontab = ['Follow', 'Message'];
  const [buttonType, setButtonType] = useState('Follow');

  const handleButtonTypeChange = (newValue: string) => {
    setButtonType(newValue);
  };

  // Floating button
  const FloatingButton: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
      const handleScroll = () => {
        const isScrolled = window.scrollY > 0;
        setIsVisible(!isScrolled);
      };

      window.addEventListener('scroll', handleScroll);

      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }, []);

    const handleClick = () => {
      // Handle the click action, e.g., open the component
      console.log('Button clicked!');
      // Add logic to open the component here
    };
    
    // 
    return (
      isVisible && (
        <div
          className="fabStyle"
          onClick={handleClick}
        >
          {/* You can customize the icon or content of the button */}-
          <DynamicFabButton iconName={<FilterAltIcon />}/>
        </div>
      )
    );
  };

  return (
    <>
      <div className="m-2">
        <Box sx={{ flexGrow: 2 }}>
          <Grid container>
            <Grid item xs={0.25}>
              <IconButton
                className={style.backbutton}
                color="inherit"
                onClick={goBack}
              >
                <ChevronLeftIcon />
              </IconButton>
            </Grid>
            <Grid item xs={3}>
              <Avatar className={style.avatar} src="/broken-image.jpg">
                <CameraAltIcon />
              </Avatar>
            </Grid>
            <Grid item xs={8.75}>
              <Grid container spacing={1}>
                <Grid item xs={4}>
                  <strong className="m-auto">{'Muzammil Darbar'}</strong>
                </Grid>
                {buttontab.map((type) => (
                  <Grid item xs={4} key={type}>
                    <MSButton
                      className={
                        buttonType === type ? styles.active : styles.inactive
                      }
                      color="msSecondaryBgColor"
                      text={type}
                      onClick={() => handleButtonTypeChange(type)}
                    />
                  </Grid>
                ))}
              </Grid>
              <div className={style.mediaq}>
                <Grid container>
                  <Grid item xs={4} onClick={gotToProductList}>
                    {'105'} <br />
                    <strong>Products</strong>
                  </Grid>
                  <Grid item xs={4} onClick={gotToPostList}>
                    {'102'} <br />
                    <strong>Post</strong>
                  </Grid>
                  <Grid item xs={4} onClick={gotToFollowers}>
                    {'98'} <br />
                    <strong>Followers</strong>
                  </Grid>
                </Grid>
              </div>
              <Grid>@Khuzaima_Darbar</Grid>
              <Grid>ee</Grid>
              <Grid>
                Followed by: <strong>@Adidas</strong> and 4 more
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </div>
      <br />
      <Stack direction="row" spacing={1}>
        <Chip label="+ New Group" variant="outlined" onDelete={handleDelete} />
      </Stack>
      <br />
      <div className="w-full">
        <Grid container spacing={1}>
          {postTypesList.map((type) => (
            <Grid item xs={6} key={type}>
              <MSButton
                className={postType === type ? styles.active : styles.inactive}
                color="msSecondaryBgColor"
                text={type}
                onClick={() => handlePostTypeChange(type)}
              />
            </Grid>
          ))}
        </Grid>
      </div>

      <br />
      {postType === 'Product' && <ManageProductCard />}
      {postType === 'Post' && <WishlistCard />}
      <FloatingButton />
    </>
  );
};

export default Shoppage;
