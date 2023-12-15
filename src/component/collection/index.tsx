import React from 'react';
import style from './style.module.css';

interface collectiondata {
  sellerImageUrl: string;
  sellerName: string;
  count: number;
}

interface CollectionListProps {
  collectiondata: collectiondata[];
}

let collectionListData = [
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    sellerName: "Name1",
    count: 1,
  }
];

const CollectionList: React.FC<CollectionListProps> = ({ collectiondata = collectionListData }) => {
  return (
    <div className={style.storyList}>
      <div className={style.scrollhorizontal}>
        {collectiondata.map((itemdata, index) => (
          <div className={style.scrollitem} key={index}>
            <div className="item-avatar">
              <div className={style.newstyle}>
                <div className={style.gridContainer}>
                  {/* First row */}
                  <div className={style.gridItem}>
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
                  </div>

                  {/* Add more grid items for the first row if needed */}
                  <div className={style.gridItem}>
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
                  </div>

                  {/* Second row */}
                  <div className={style.gridItem}>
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
                  </div>

                  {/* Add more grid items for the second row if needed */}
                  <div className={style.gridItem}>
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
                  </div>
                </div>
                <p className={`${style.storycount} msWhiteColor msOrangebgColor`}>
                  {itemdata.count}
                </p>
              </div>
            </div>
            <div className={`${style.itemLabel} fs-14`}>{itemdata.sellerName}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollectionList;
