import "swiper/swiper-bundle.css";
import { Metadata } from "next";
import PostDetailCard from "@/components/Shared/post-detail-card/page";
import { genPageMetadata } from "../seo";

const pageTitle = "Post Detail page";
export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function PostDetail() {
  let datad = [
    {
      name: "Hide Post",
      id: "1",
    },
    { name: "Turn of notification for newShirt", id: "2" },
    { name: "Report Post", id: "3" },

    { name: "Cancle", id: "4" },
  ];
  const itemData = [ 
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
      ],
      title: "Storage",
      id: 1,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
      ],
      title: "Storage",
      id: 2,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
      ],
      title: "Storage",
      id: 3,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
      ],
      title: "Storage",
      id: 4,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
      ],
      title: "Storage",
      id: 5,
    },
  ];


  return (
    <div>
      <PostDetailCard itemData={itemData} settingdatad={datad} />
    </div>
  );
}
