"use client";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { Box, CardActionArea, Dialog, Grid, Link } from "@mui/material";
import style from "./style.module.css";
import { MSButton } from "../button/page";
import deleteIcon from "../../../public/icons/deleteIcon.svg";
import wishlistIcon from "../../../public/icons/wishlistWhite.svg";
import { WishlistCard } from "../wishlist-card/page";
import { GET_ALL_PRODUCTS } from "@/graphql/queries/product";
import { getAuthToken } from "@/services/auth";
import { useQuery } from "@apollo/client";
interface DynamicWishlistProps {
  wishlistImg?: string;
  name?: string;
  description?: string;
  sellingPrice?: string;
  pricingMRP?: string;
  finalDiscount?: string;
  discountStatus?: string;
  buttonName?: string;
  iconName?: {};
  onClick?: () => void;
  isOpen: any;
  onClose: any;
}
const wishlistNavigate = () => {};
const moveToBag = () => {};
const removeToWishlist = () => {};
export const ProductModalCard: React.FC<DynamicWishlistProps> = ({
  wishlistImg = "https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17017255072159_shopygram_image.webp",
  name = "Wishlist",
  description = "The Good Product",
  sellingPrice = "1000",
  pricingMRP = "2000",
  finalDiscount = "50",
  discountStatus = "off",
  buttonName = "Button",
  iconName = "DeleteIcon",
  onClick = () => {},
  isOpen,
  onClose,
}) => {
  let Token = getAuthToken
  ();

  // const data = await fetchGraphQL(GET_ALL_PRODUCTS, { Token });


  const {
    loading: Product_DataLoading,
    error: Product_DataError,
    data: Product_Data,
  } = useQuery(GET_ALL_PRODUCTS, {
    variables: { Token },
  });
  return (
    <>
      <Dialog open={isOpen} onClose={onClose} fullWidth>
        {/* <div className={style.cardContainer}>
            <div>
                <CardActionArea onClick={onClose}>
                    <CardMedia
                        className={style.imageAlignment}
                        component="img"
                        src={wishlistImg}
                        alt="shopyglam"
                    />
                    <CardContent className="text-xs p-2 leading-snug">
                    <span className="text-xs">
                                <span className="fs-20 font-medium">
                                    &#8377;{sellingPrice}
                                </span>
                                  &nbsp;&nbsp;
                            <span className="fs-13">
                                <s>&#8377;{pricingMRP}</s>
                            </span>
                            &nbsp;&nbsp;
                            <span className="textDarkRed fs-13">
                                &#8377;{finalDiscount}<span>&#37; {discountStatus}</span>
                            </span>
                        </span>
                        <p className="fs-13 font-medium">
                            {description}
                        </p>
                    </CardContent>
                </CardActionArea>
            </div>
        </div> */}

        <main className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4 py-2 md:py-4 md:px-2" onClick={onClose}>
          <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-transform duration-300 ease-in-out hover:-translate-y-2">
            <Link  className="absolute inset-0 z-10" prefetch={false}>
              <span className="sr-only">View</span>
            </Link>
            <img
              src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012610339617_shopygram_image.webp"
              alt="Product 1"
              width={300} // Adjusted width
              height={240} // Adjusted height
              className="object-cover w-full"
            />
            <div className="bg-white p-2 dark:bg-gray-950">
              {" "}
              {/* Reduced padding */}
              <h3 className="font-bold text-lg">Floral Maxi Dress</h3>{" "}
              {/* Reduced font size */}
              <p className="text-xs text-gray-500">
                Elegant and comfortable
              </p>{" "}
              {/* Reduced font size */}
              <h4 className="font-semibold text-md md:text-lg">$59.99</h4>{" "}
              {/* Reduced font size */}
            </div>
            {/* <MSButton text="Add To Cart" className="w-full bgRedMaroon" /> */}
          </div>
          <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-transform duration-300 ease-in-out hover:-translate-y-2">
            <Link href="#" className="absolute inset-0 z-10" prefetch={false}>
              <span className="sr-only">View</span>
            </Link>
            <img
              src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012610339617_shopygram_image.webp"
              alt="Product 1"
              width={300} // Adjusted width
              height={240} // Adjusted height
              className="object-cover w-full"
            />
            <div className="bg-white p-2 dark:bg-gray-950">
              {" "}
              {/* Reduced padding */}
              <h3 className="font-bold text-lg">Floral Maxi Dress</h3>{" "}
              {/* Reduced font size */}
              <p className="text-xs text-gray-500">
                Elegant and comfortable
              </p>{" "}
              {/* Reduced font size */}
              <h4 className="font-semibold text-md md:text-lg">$59.99</h4>{" "}
            </div>
          </div>
        </main>
      </Dialog>
    </>
  );
};
