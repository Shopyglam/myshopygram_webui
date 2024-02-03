import React, { useRef, useState, useEffect } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa"; // Example: Using Font Awesome icons
import Styles from "../story/style.module.css";
import { Grid } from "@mui/material";
import leftIcon from '../../public/icons/arrow-left-circle-fill.svg'
import RightIcon from '../../public/icons/arrow-right-circle-fill.svg'

interface CategoryData {
  sellerImageUrl: string;
  sellerName: string;
  count: any;
}

interface CategoryListProps {
  categorydata: CategoryData[];
}

const CategoryList: React.FC<CategoryListProps> = ({ categorydata = [] }) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    if (scrollContainerRef.current) {
      setScrollPosition(scrollContainerRef.current.scrollLeft);
    }
  }, [categorydata]);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      const scrollContainer = scrollContainerRef.current;

      if (direction === "left") {
        scrollContainer.scrollLeft -= scrollAmount;
      } else {
        scrollContainer.scrollLeft += scrollAmount;
      }

      setScrollPosition(scrollContainer.scrollLeft);
    }
  };

  return (
    <div className={Styles.storyList}>
      <>
      <Grid  container >
        <Grid item xs={0.2}>
        <button
          onClick={() => handleScroll("left")}
          style={{marginTop:'35px'}}
        >
       <img src={leftIcon.src} alt="left"  width="50px" height="50px" className={`${Styles.slider}`}/>
        </button>
        </Grid>
        <Grid item xs={11.6}>
        <div className={Styles.scrollhorizontal} ref={scrollContainerRef}>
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
                  <div className={Styles.storycount}>
                    <img src={itemdata.count} alt="" />
                  </div>
                </div>
              </div>
              <div className={`${Styles.itemLabel} fs-16`}>
                {itemdata.sellerName}
              </div>
            </div>
          ))}
        </div>
        </Grid>
        <Grid item xs={0.2}>
        <button
            onClick={() => handleScroll("right")}
            style={{marginTop:'35px'}}
          >
         <img src={RightIcon.src} alt="right" width="50px" height="50px" className={`${Styles.slider}`} />
          </button>
        </Grid>
      </Grid>
      </>
    </div>
  );
};

export default CategoryList;
