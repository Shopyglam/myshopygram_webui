import React from "react";
import MasonryImageList from "../../component/MasonryImageList";
import Searchs from "../../component/search";

export default function Explore(){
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
    return(
        <>
        <Searchs text="Search Product, Post, Shop" size="large" className="w-full rounded-full mt-2"/>
        <br />
        <br />
        <MasonryImageList imagesList={itemData}/>
        </>
    )
}