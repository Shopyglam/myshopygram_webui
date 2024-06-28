"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import styles from "../post-cards/style.module.css";
import { useEffect, useState } from "react";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
export default function Swipers(postData: any) {
  console.log(postData);
  
  const [viewportWidth, setViewportWidth] = useState<number>();
  const [isLiked, setIsLiked] = useState(false); // State to track if the item is liked

  const handleLikeClick = () => {
    // Toggle the state when the user clicks on the like button
    setIsLiked((prevIsLiked) => !prevIsLiked);
  };
  useEffect(() => {
    setViewportWidth(window.innerWidth);
  }, []); // Empty dependency array means this effect runs once after initial render
  const columns = viewportWidth ? (viewportWidth < 768 ? 2 : 4) : 4;
  return (
    <>
      <ImageList
        variant="masonry"
        cols={columns}
        gap={10}
        className={`${styles.feedCard} mt-6`}
      >
        {postData?.imagesList?.map((item: any, index: number) => (
          <div key={index + 1}>
            <ImageListItem>
              <Swiper className="z-0 px-1">
                {item?.postmedias?.map((y: any, index: any) => (
                  <SwiperSlide
                    key={index + 1}
                    onClick={(e: any) => {
                      //   goToPostDetail(y);
                    }}
                  >
                    <div
                      style={{
                        borderRadius: "12px",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                        srcSet={`${y.media}?w=248&fit=crop&auto=format&dpr=2 2x`}
                        src={`${y.media}?w=248&fit=crop&auto=format`}
                        alt={item.caption}
                        loading="lazy"
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                          boxShadow:
                            "inset 8px 0 12px -8px rgba(218 210 210), inset -8px 0 12px -8px rgba(218 210 210), inset 0 8px 12px -8px rgba(218 210 210)",
                          borderRadius: "12px",
                        }}
                      />
                    </div>

                    <div className={`${styles.bottomtoplefts}`}>
                      {isLiked ? (
                        <FavoriteIcon
                          className="text-red-600 mb-2 text-3xl"
                          onClick={handleLikeClick} // Toggle the like state when clicked
                        />
                      ) : (
                        <FavoriteBorderOutlinedIcon
                          className="text-white mb-2 text-3xl"
                          onClick={handleLikeClick} // Toggle the like state when clicked
                        />
                      )}
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <p className="fs-11 mt-2 ml-2 oneLine">{item.caption}</p>
            </ImageListItem>
          </div>
        ))}
      </ImageList>
    </>
  );
}
