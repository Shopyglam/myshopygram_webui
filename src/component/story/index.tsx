import React from 'react';
import Styles from '../story/style.module.css'

interface StoryData {
  sellerImageUrl: string;
  sellerName: string;
  count: number;
}

interface StoryListProps {
  storydata: StoryData[];
}
const StoryList: React.FC<StoryListProps> = ({ storydata }) => {
  return (
    <div className={Styles.storyList}>
        <>
          {/* <p className="ion-margin-start userNames">Creator You Follow</p> */}
          <div className={Styles.scrollhorizontal}>
            {storydata.map((itemdata, index) => (
              <div className={Styles.scrollitem} key={index}>
                <div className="item-avatar">
                  <div
                    className={Styles.newstyle}
                  >
                    {itemdata.sellerImageUrl ? (
                      <img src={itemdata.sellerImageUrl} alt="image" className={Styles.imgWidth}/>
                    ) : (
                      <img src="assets/profile-persona.png" alt="image" className={Styles.imgWidth}/>
                    )}
                    <p className={Styles.storycount}>{itemdata.count}</p>
                  </div>
                </div>
                <div className={Styles.itemLabel}>{itemdata.sellerName}</div>
              </div>
            ))}
          </div>
        </>
    </div>
  );
};

export default StoryList;
