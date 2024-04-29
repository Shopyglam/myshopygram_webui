'use client'
import React, { useRef, useState, useEffect } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa"; // Example: Using Font Awesome icons
import Styles from "../category/style.module.css";
import { Grid } from "@mui/material";
import leftIcon from '../../../public/icons/arrow-left-circle-fill.svg'
import RightIcon from '../../../public/icons/arrow-right-circle-fill.svg'
import { useIsMobile } from "@/core/constant";

interface CategoryData {
  sellerImageUrl: string;
  sellerName: string;
  count: any;
}

interface CategoryListProps {
  categorydata: CategoryData[];
}

const CategoryList: React.FC<CategoryListProps> = ({ categorydata = [] }) => {
  const isMobile=useIsMobile();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [showLeftButton, setShowLeftButton] = useState(false);
  const [showRightButton, setShowRightButton] = useState(false);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollContainer = scrollContainerRef.current;

      if (direction === "left" && scrollContainer.scrollLeft > 0) {
        const scrollAmount = 300; // Adjust the scroll amount as needed
        scrollContainer.scrollLeft -= scrollAmount;
      } else if (direction === "right" && scrollContainer.scrollLeft < (scrollContainer.scrollWidth - scrollContainer.clientWidth)) {
        const scrollAmount = 300; // Adjust the scroll amount as needed
        scrollContainer.scrollLeft += scrollAmount;
      }
    }
  };

  const updateScrollButtonsVisibility = () => {
    if (scrollContainerRef.current) {
      const scrollContainer = scrollContainerRef.current;
      setShowLeftButton(scrollContainer.scrollLeft > 0);
      setShowRightButton(scrollContainer.scrollLeft < (scrollContainer.scrollWidth - scrollContainer.clientWidth));
    }
  };

  useEffect(() => {
    updateScrollButtonsVisibility();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categorydata]); // Update visibility when the content changes

  return (
    <div className={Styles.storyList}>
      <Grid container>
      {isMobile ? '' :  <Grid item xs={0.2}>
          {showLeftButton && (
            <button onClick={() => handleScroll("left")} style={{ marginTop: '35px' }}>
              <img src={leftIcon.src} alt="left" width="50px" height="50px" />
            </button>
          )}
        </Grid>}
        <Grid item xs={11.6}>
          <div style={isMobile ? { display: 'flex', overflowX: 'scroll' } : {display: 'flex', overflowX: 'hidden' }} ref={scrollContainerRef} onScroll={updateScrollButtonsVisibility}>
            {categorydata.map((itemdata, index) => (
              <div className={Styles.scrollitem} key={index}>
                <div className="item-avatar">
                  <div className={Styles.newstyle}>
                    {itemdata.sellerImageUrl ? (
                      <img
                        src={itemdata.sellerImageUrl}
                        alt="image"
                        className={Styles.imgWidth}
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
                <div className={`${Styles.itemLabel} fs-14`}>
                  {itemdata.sellerName}
                </div>
              </div>
            ))}
          </div>
        </Grid>
        {isMobile ? '' :   <Grid item xs={0.2}>
          {showRightButton && (
            <button onClick={() => handleScroll("right")} style={{ marginTop: '35px' }}>
              <img src={RightIcon.src} alt="right" width="50px" height="50px" />
            </button>
          )}
        </Grid>}
      </Grid>
    </div>
  );
};

export default CategoryList;
