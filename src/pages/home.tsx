// import * as React from 'react';
import MasonryImageList from '../component/MasonryImageList'
import StoryList from '../component/story';
import React,{useState} from 'react';
// import MasonryImageList from '../component/MasonryImageList'
// import StoryList from '../component/story';
import PostTypeSegment from '../component/tabs';

const itemData = [
  {
    img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp',
    'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp'
  ],
    title: 'Storage',
    id:10
},
{
  img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp',
  'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
],
  title: 'Storage',
  id:10
},
{
  img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp',
  'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
],
  title: 'Storage',
  id:10
},
{
  img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp',
  'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
],
  title: 'Storage',
  id:10
},
{
  img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp',
  'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
],
  title: 'Storage',
  id:10
},
{
  img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp',
  'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
],
  title: 'Storage',
  id:10
},
{
  img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp',
  'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
],
  title: 'Storage',
  id:10
},
{
  img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp',
  'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
],
  title: 'Storage',
  id:10
},
{
  img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp',
  'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
],
  title: 'Storage',
  id:10
},
  {
    img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp',
    'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
  ],
    title: 'Storage',
    id:10
},
  {
    img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp',
    'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
  ],
    title: 'Candle',
    id:11
},
  {
    img: ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp',
    'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
    ,
    'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
  ],
    title: 'Coffee table',
    id:12
},
];

let storydata=[
    { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name1', count: 1 },
    { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name2', count: 2 },
   { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name3', count: 3 },
  { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name4', count: 4 },
]
const Home2: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <>
    <PostTypeSegment />
    <StoryList storydata={storydata} />
    {/* <MasonryImageList imagesList={itemData}/> */}
    {/* <StoryList storydata={storydata} />
    <MasonryImageList imagesList={itemData}/> */}
    </>
  );
};

export default Home2;