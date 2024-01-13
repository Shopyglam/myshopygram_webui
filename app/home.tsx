// import PostCard from '@/components/post-cards/page';
// import React from 'react';

// const Home: React.FC = () => {
//   const data = [
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
//       ],
//       title: "Storage",
//       id: 1,
//     },
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//       ],
//       title: "Storage",
//       id: 2,
//     },
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//       ],
//       title: "Storage",
//       id: 3,
//     },
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//       ],
//       title: "Storage",
//       id: 4,
//     },
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//       ],
//       title: "Storage",
//       id: 5,
//     },
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//       ],
//       title: "Storage",
//       id: 6,
//     },
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//       ],
//       title: "Storage",
//       id: 7,
//     },
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//       ],
//       title: "Storage",
//       id: 8,
//     },
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//       ],
//       title: "Storage",
//       id: 9,
//     },
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//       ],
//       title: "Storage",
//       id: 10,
//     },
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//       ],
//       title: "Candle",
//       id: 11,
//     },
//     {
//       img: [
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//         "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
//       ],
//       title: "Coffee table",
//       id: 12,
//     },
//   ]
//   console.log("Data",data)
//   return (
//     <main>
//       <h1>A List of Blog Posts</h1>
//       <PostCard imagesList={data}/>
    
//     </main>
//   );
// }
// export default Home;

// //API

// // import React from "react";
// // async function get() {
// //   const response = await fetch('https://jsonplaceholder.typicode.com/comments', {
// //   })
// //   return await response.json();
// // }
// // const git = async () => {
// //   const data = await get();
// //   return (
// //       <div className="bg-white	text-black	">
// //           {data && Array.isArray(data) && data.map((data: any) =>
// //               <div key={data.id}>
// //                   <h1>{data.id}</h1>
// //                   <h2>
// //                       <b>Name :</b> {data.name}
// //                   </h2>
// //                   <h3>
// //                       <b>Email :</b> {data.email}
// //                   </h3>
// //                   <h3>
// //                       <b>Description :</b> {data.body}
// //                   </h3>
// //               </div>
// //           )}
// //       </div>
// //   )
// // };
// // export default git;