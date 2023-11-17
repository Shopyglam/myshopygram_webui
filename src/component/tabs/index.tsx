import React, { useState } from 'react';
import { Tab, Tabs } from '@mui/material';
import styles from '../tabs/style.module.css'

const PostTypeSegment = (  ) => {
const [postType, setPostType] = useState(1); 
const handlePostTypeChange = (e:React.SyntheticEvent<Element, Event>,newValue:number) => {
  setPostType(newValue);
};
const tabStyle = {
    indicator: {
      display: 'none',
    },
  }

  return (
    <Tabs
    className={styles.tabsWidth}
      value={postType}
      variant="fullWidth"
      onChange={handlePostTypeChange}
      TabIndicatorProps={{ style: tabStyle.indicator }} 
    >
      <Tab
        label="Following"
        value={2}
        className={postType === 2 ? `${styles.active}` : `${styles.inactive}`} 
      />
      <Tab
        label="Trending"
        value={1}
        className={postType === 1 ? `${styles.active}`: `${styles.inactive}`} 
      />
      <Tab
        label="Recent"
        value={4}
        className={postType === 4 ? `${styles.active}` : `${styles.inactive}`}
      />
    </Tabs>
  );
};

export default PostTypeSegment;