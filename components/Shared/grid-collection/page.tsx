// import React from "react";
import style from "../../Shared/grid-collection/styles.module.css";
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
  function openGroup() {
    console.log("worked");
  }
  return (
    <div className={style.storyList}>
      <div className={style.scrollhorizontal}>
        <div
          className="p-4 mr-4 border border-black text-center text-xs"
          onClick={openGroup}
          style={{ width: "180px", height: "200px" }}
        >
          +New Group
        </div>
        {collectiondata.map((itemdata: any, index: any) => (
          <div className={style.scrollitem} key={index}>
            {itemdata.sellerImageUrl.map((x: any) => (
              <div>
                <Stack
                  direction="column"
                  spacing={0.2}
                  flexWrap="wrap"
                  style={{ width: "180px", height: "210px" }}
                >
                  <Stack direction="row" spacing={0.2}>
                    <img
                      src={x}
                      alt="image"
                      className="inline-flex"
                      style={{ width: "80px", height: "100px" }}
                    />
                    <img
                      src={x}
                      alt="image"
                      className="inline-flex"
                      style={{ width: "80px", height: "100px" }}
                    />
                  </Stack>

                  <Stack direction="row" spacing={0.2}>
                    <img
                      src={x}
                      alt="image"
                      className="inline-flex"
                      style={{ width: "80px", height: "100px" }}
                    />
                    <img
                      src={x}
                      alt="image"
                      className="inline-flex"
                      style={{ width: "80px", height: "100px" }}
                    />
                  </Stack>
                </Stack>
                <div className={`${style.itemLabel} fs-14`}>
                  {itemdata.sellerName}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollectionList;
