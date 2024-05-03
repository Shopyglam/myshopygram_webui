import { GET_AFFILIATED_PRODUCTS } from "@/graphql/queries/product";
import { useQuery } from "@apollo/client";
import { Button } from "@mui/material";

// ProductCard component that accepts props
interface Product {
    brand: string;
    description: string;
    price: number;
    discountedPrice: number;
    discountPercentage: number;
    views: number;
    sold: number;
    returnRate: number;
    rating: number;
    commission: number;
  }
  
//   interface ProductCardProps {
//     product: Product;
//   }
  
  export default function ProductCard({ brand,
    description,
    price,
    discountedPrice,
    discountPercentage,
    views,
    sold,
    returnRate,
    rating,
    commission,}: Product) {

      const { loading, error, data } = useQuery(GET_AFFILIATED_PRODUCTS, {
        // variables: { token },
      });

      
  return (
    <>
    <div className=" rounded-lg p-4 shadow inline-block space-x-2 w-full sm:w-1/2 md:w-1/2 lg:w-1/2 xl:w-1/2 px-2">
        <div className="flex">
          <img
            alt="Product"
            className="rounded mr-4"
            height="80"
            src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012485214871_shopygram_image.webp"
            style={{
              aspectRatio: "80/80",
              objectFit: "cover",
            }}
            width="80"
          />
          <div>
            <h2 className="text-lg font-semibold">Brand: {brand}</h2>
            <p className="text-sm text-gray-600">{description}</p>
            <div className="flex items-baseline mt-2">
              <span className="text-xl font-semibold text-red-600">
                ₹{price}
              </span>
              <span className="text-sm text-gray-500 line-through ml-2">
                ₹{discountedPrice}
              </span>
              <span className="ml-2 bg-red-200 text-red-600 text-xs font-semibold px-2.5 py-0.5 rounded">
                {discountPercentage}% Off
              </span>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-4 pt-4">
          <div className="flex justify-between">
            <div className="text-center" style={{   padding: '0px 15px',
    borderRight: '1px solid lightgray'}}>
              <p className="text-lg font-semibold">{views}</p>
              <p className="text-xs text-gray-500">View</p>
            </div>
            <div className="text-center" style={{   padding: '0px 15px',
    borderRight: '1px solid lightgray'}}>
              <p className="text-lg font-semibold">{sold}</p>
              <p className="text-xs text-gray-500">Sold</p>
            </div>
            <div className="text-center" style={{padding: '0px 15px',
    borderRight: '1px solid lightgray'}}>
              <p className="text-lg font-semibold">{returnRate}%</p>
              <p className="text-xs text-gray-500">Return</p>
            </div>
            <div className="text-center" style={{padding: '0px 15px',
    borderRight: '1px solid lightgray'}}>
              <p className="text-lg font-semibold">{rating}</p>
              <p className="text-xs text-gray-500">Rating</p>
            </div>
            <div className="text-center" style={{padding: '0px 15px',
    borderRight: '1px solid lightgray'}}>
              <p className="text-lg font-semibold">{commission}%</p>
              <p className="text-xs text-gray-500">Comm</p>
            </div>
          </div>
        </div>
        <div className="flex mt-4 space-x-4">
          <Button className="bgSoftPeach textPurple w-full">
            Remove from My Shop
          </Button>
          <Button className="w-full bgLightGray iconColor">Post</Button>
        </div>
      </div>
    </>
  );
}