'use client';
import React, { useState } from 'react';
import Styles from '../story/style.module.css'
import Avatar from '@mui/material/Avatar';
interface CategoryData {
  sellerImageUrl: string;
  sellerName: string;
  count: number;
}

interface CategoryListProps {
  categorydata: CategoryData[];
}
const CategoryList: React.FC<CategoryListProps> = ({ categorydata }) => {

    const [hoveredIndex, setHoveredIndex] = useState(null);

    const handleMouseEnter = (index:any) => {
      setHoveredIndex(index);
    };
  
    const handleMouseLeave = () => {
      setHoveredIndex(null);
    };
  return (
    <div className={Styles.storyList}>
        <>
          {/* <p className="ion-margin-start userNames">Categories</p> */}
          <div className={Styles.scrollhorizontal}>
      {categorydata.map((itemdata, index) => (
        <div
          key={index}
          className={Styles.scrollitem}
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="item-avatar">
            <div className={Styles.newstyle}>
              {itemdata.sellerImageUrl ? (
                <Avatar
                  alt="Remy Sharp"
                  src={itemdata.sellerImageUrl}
                  className={Styles.imgWidth}
                  sx={{ width: 75, height: 75 }}
                />
              ) : (
                <img
                  src="assets/profile-persona.png"
                  alt="image"
                  className={Styles.imgWidth}
                />
              )}
            </div>
          </div>
          <div className={`${Styles.itemLabel} fs-14`}>{itemdata.sellerName}</div>
          {hoveredIndex === index && (
            <div className={Styles.categoryList}>
              {/*  example: */}
              <ul>
                <li>Category 1</li>
                <li>Category 2</li>
                {/*here category should be comming dynamic */}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
        </>
    </div>
  );
};

export default CategoryList;
