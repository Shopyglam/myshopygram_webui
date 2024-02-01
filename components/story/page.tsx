"use client";
import React from "react";
import Styles from "../story/style.module.css";

interface StoryData {
  sellerImageUrl: string;
  sellerName: string;
  count: any;
}

interface StoryListProps {
  storydata: StoryData[];
}
let storyListData = [
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    sellerName: "Name1",
    count: 1,
  },
];
const StoryList: React.FC<StoryListProps> = ({ storydata = storyListData }) => {
  return (
    <div className={Styles.storyList}>
      <>
        <p className="userNames mb-8 fs-20 font-bold">Trending Creaters</p>
        {/* <p className="ion-margin-start userNames">Creator You Follow</p> */}
        <div className={Styles.scrollhorizontal}>
          {storydata.map((itemdata, index) => (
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
                  {/* <p className={`${Styles.storycount} msWhiteColor msOrangebgColor`}>

                    </p> */}
                  <div className={`${Styles.storycount}`}>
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
      </>
    </div>
  );
};

export default StoryList;
