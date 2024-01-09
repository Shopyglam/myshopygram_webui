import React from "react";
import style from "./style.module.css";
import { Box, Stack } from "@mui/material";

interface collectiondata {
  sellerImageUrl: [];
  sellerName: string;
  count: number;
}

interface CollectionListProps {
  collectiondata: any;
}

let collectionListData = [
  {
    sellerImageUrl: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    ],
    sellerName: "Name1",
    count: 1,
  },
];

const CollectionList: React.FC<CollectionListProps> = ({
  collectiondata = collectionListData,
 
}) => {
  function openGroup(){console.log("worked");
};
  return (
    <div className={style.storyList}>
      <div className={style.scrollhorizontal}>
        <div className="p-4 mr-4 h-24 w-20 border border-black text-center text-xs" onClick={openGroup}> 
          +New Group
        </div>
        {collectiondata.map((itemdata: any, index: any) => (
          <div className={style.scrollitem} key={index}>
            <div className="item-avatar">
              <div className={style.newstyle}>
                <div className={style.gridContainer}>
                  {/* First row */}
                  <div className={style.gridItem}>
                    {itemdata.sellerImageUrl.map(
                      (x: any) => (
                        // <img src={x} alt="image" className={style.imgWidth} />
                        <Box sx={{ width: 150 }}>
                        <Stack direction="column" spacing={0.5} flexWrap="wrap">
                          {/* Top two images */}
                          <Stack direction="row" spacing={0.5}>
                            <img src={x} alt="image" width="30px" height="30px" className="inline-flex" />
                            <img src={x} alt="image" width="30px" height="30px" className="inline-flex" />
                          </Stack>
                  
                          {/* Bottom two images */}
                          <Stack direction="row" spacing={0.5}>
                            <img src={x} alt="image" width="30px" height="30px" className="inline-flex" />
                            <img src={x} alt="image" width="30px" height="30px" className="inline-flex" />
                          </Stack>
                        </Stack>
                      </Box>
                      )
                      // <img
                      //   src="assets/profile-persona.png"
                      //   alt="image"
                      //   className={style.imgWidth}
                      // />
                    )}
                  </div>

               

                  {/* Add more grid items for the first row if needed */}
                  {/* <div className={style.gridItem}>
                    {itemdata.sellerImageUrl ? (
                      <img
                        src={itemdata.sellerImageUrl}
                        alt="image"
                        className={style.imgWidth}
                      />
                    ) : (
                      <img
                        src="assets/profile-persona.png"
                        alt="image"
                        className={style.imgWidth}
                      />
                    )}
                  </div> */}

                  {/* Second row */}
                  {/* <div className={style.gridItem}>
                    {itemdata.sellerImageUrl ? (
                      <img
                        src={itemdata.sellerImageUrl}
                        alt="image"
                        className={style.imgWidth}
                      />
                    ) : (
                      <img
                        src="assets/profile-persona.png"
                        alt="image"
                        className={style.imgWidth}
                      />
                    )}
                  </div> */}

                  {/* Add more grid items for the second row if needed */}
                  {/* <div className={style.gridItem}>
                    {itemdata.sellerImageUrl ? (
                      <img
                        src={itemdata.sellerImageUrl}
                        alt="image"
                        className={style.imgWidth}
                      />
                    ) : (
                      <img
                        src="assets/profile-persona.png"
                        alt="image"
                        className={style.imgWidth}
                      />
                    )}
                  </div> */}
                </div>
                <p
                  className={`${style.storycount} msWhiteColor msOrangebgColor`}
                >
                  {itemdata.count}
                </p>
              </div>
            </div>
            <div className={`${style.itemLabel} fs-14`}>
              {itemdata.sellerName}
            </div>
          

          </div>
        ))}
      </div>
    </div>
  );
};

export default CollectionList;
