import SubHeader from "../../../component/subheader";
import { WishlistCard } from "../../../component/wishlist-card";
import styles from "./style.module.css"
import { wishlistPage } from '../../../data/pageTitles'
import LoadingButtons from "../../../component/loading-button";

const Wishlist = () => {
  return (
    <>
      <SubHeader title={wishlistPage} />
      <div className={styles.cardContainer}>
        <WishlistCard
          wishlistImg="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/25_16958082461881_shopygram_image.jpg"
          name="Wishlist Product"
          description="The Good Product"
          sellingPrice="1000"
          pricingMRP="2000"
          finalDiscount="50"
          discountStatus="Off"
          buttonName="Move to Bag"
        />
      </div>
      <LoadingButtons/>
    </>
  )
}
export default Wishlist;