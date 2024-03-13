"use client";
import {
  Avatar,
  Badge,
  Button,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { MSButton } from "../button/page";
import style from "./style.module.css";
export default function ManageProductCardWeb() {
  const currentUrl = window.location.pathname;

  // Sample product data
  const products = [
    {
      styleNo: "#4844458",
      productName: "Black Mat With Boosted Sound",
      Description: "black Mat with Boosted sound black Mat with Boosted sound",
      brandName: "Krockers",
      sizes: 8,
      quantity: 14,
      colors: 5,
      status: "Promote",
      action: "Active",
      img: "https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012629979155_shopygram_image.webp",
    },
    {
      styleNo: "#4844458",
      productName: "Black Mat With Boosted Sound",
      Description: "black Mat with Boosted sound black Mat with Boosted sound",
      brandName: "Krockers",
      sizes: 8,
      quantity: 14,
      colors: 5,
      status: "Promote",
      action: "Deactive",
      img: "https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012629979155_shopygram_image.webp",
    },
    // Add more product objects as needed
  ];

  return (
    // <div className="container my-8 ">
    //   <h1 className="text-2xl font-semibold mb-6">Manage Product</h1>
    //   <div className="overflow-x-auto shadow rounded-lg">
    //     <Table style={{ border: " 1px solid lightgray", borderRadius: "10px" }}>
    //       <TableHead className="font-semibold mb-3">
    //         <TableRow className="bgSoftPeach ">
    //           <TableCell>Style No</TableCell>
    //           <TableCell>Product</TableCell>
    //           <TableCell>Description</TableCell>
    //           <TableCell>Brand Name</TableCell>
    //           <TableCell>Sizes</TableCell>
    //           <TableCell>QTY</TableCell>
    //           <TableCell>Colors</TableCell>
    //           <TableCell>Promote</TableCell>
    //           <TableCell>Action</TableCell>
    //           <TableCell className={`${style.tableHeader} textPurple fs-15`}></TableCell>
    //         </TableRow>
    //       </TableHead>
    //       <TableHead className="font-semibold my-3 "></TableHead>
    //       <TableBody
    //         style={{ border: " 1px solid lightgray", borderRadius: "10px" }}
    //       >

    //         {products.map((product, index) => (
    //           <TableRow key={index}>
    //             <TableCell>
    //               <div className="flex items-center space-x-3">
    //                 <div>
    //                   <div className="font-medium">{`Style no ${product.styleNo}`}</div>
    //                   {/* <div className="text-sm text-gray-500">{product.productName}</div> */}
    //                 </div>
    //               </div>
    //             </TableCell>
    //             <TableCell>
    //               <img
    //                 src={product.img}
    //                 alt="product.productName"
    //                 style={{
    //                   height: "70px",
    //                   marginRight: "10px",
    //                   borderRadius: "5px",
    //                 }}
    //               />
    //               {/* {product.productName} */}
    //             </TableCell>
    //             <TableCell>{product.Description}</TableCell>
    //             <TableCell>{product.brandName}</TableCell>
    //             <TableCell>{product.sizes}</TableCell>
    //             <TableCell>{product.quantity}</TableCell>
    //             <TableCell>{product.colors}</TableCell>
    //             <TableCell>
    //               {/* <Badge>{product.status}</Badge> */}
    //               <Switch id="promote-3" defaultChecked color="secondary" />
    //             </TableCell>
    //             <TableCell>
    //               {/* {product.action} */}
    //               <Switch id="promote-3" />
    //             </TableCell>
    //             <TableCell>
    //               {currentUrl == "/seller/manage-products" ? (
    //                 <MSButton text="Edit" className="bg-none" />
    //               ) : (
    //                 <MSButton text="Update" className="bg-none" />
    //               )}
    //             </TableCell>
    //           </TableRow>
    //         ))}
    //       </TableBody>
    //     </Table>
    //   </div>
    // </div>
    <div className="flex flex-col items-center my-8">
      <div className="overflow-x-auto w-full p-2">
        <Table>
          <TableHead
            className={`border-none bgBlushPink shadow-cyan-500/50 ${style.tableHeadShadow}`}
          >
            <TableRow>
              <TableCell
                className={`${style.tableHeader} textPurple text-center fs-15`}
              >
                Style No
              </TableCell>
              <TableCell className={`${style.tableHeader} textPurple fs-15`}>
                Product
              </TableCell>
              <TableCell className={`${style.tableHeader} textPurple fs-15`}>
                Description
              </TableCell>
              <TableCell className={`${style.tableHeader} textPurple fs-15`}>
                Brand Name
              </TableCell>
              <TableCell className={`${style.tableHeader} textPurple fs-15`}>
                Sizes
              </TableCell>
              <TableCell className={`${style.tableHeader} textPurple fs-15`}>
                QTY
              </TableCell>
              <TableCell className={`${style.tableHeader} textPurple fs-15`}>
                Colors
              </TableCell>
              <TableCell className={`${style.tableHeader} textPurple fs-15`}>
                Promote
              </TableCell>
              <TableCell className={`${style.tableHeader} textPurple fs-15`}>
                Action
              </TableCell>
              <TableCell
                className={`${style.tableHeader} textPurple fs-15`}
              ></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow className="border-none">
              <TableCell className="border-none"> </TableCell>
            </TableRow>
          </TableBody>
          <TableBody className={style.tableBody}>
            {products.map((product, index) => (
              <TableRow key={index} className={style.rowHeight}>
                <TableCell className={`text-center fs-13 ${style.tableHeader}`}>
                  {product.styleNo}
                </TableCell>
                <TableCell className={style.tableHeader}>
                  <div className={`${style.orderData} grid-cols-2`}>
                    <img
                      alt="Product"
                      className={style.orderImgAlign}
                      src={product.img}
                    />
                    {/* <div>
                            <p className='fs-13 font-semibold'>{product.Description}</p>
                            <p className='fs-13 mediumGray'>{product.brandName}</p>
                          </div> */}
                  </div>
                </TableCell>
                <TableCell className={`${style.tableHeader} fs-13`}>
                  {" "}
                  {product.Description}
                </TableCell>
                <TableCell className={`${style.tableHeader} fs-13`}>
                  {product.brandName}
                </TableCell>
                <TableCell className={`${style.tableHeader} fs-13`}>
                  {product.sizes}
                </TableCell>
                <TableCell className={`${style.tableHeader} fs-13`}>
                  {product.quantity}
                </TableCell>
                <TableCell className={`${style.tableHeader} fs-13`}>
                  {product.colors}
                </TableCell>
                <TableCell className={`${style.tableHeader} fs-13`}>
                  {" "}
                  <Switch id="promote-3" defaultChecked color="secondary" />
                </TableCell>
                <TableCell className={`${style.tableHeader} fs-13`}>
                  <Switch id="promote-3" defaultChecked color="secondary" />
                </TableCell>
                <TableCell className={`${style.tableHeader}`}>
                  <TableCell>
                    {currentUrl == "/seller/manage-products" ? (
                      //  <MSButton text="Edit" className="bg-none" />
                      <p className="msBlueColor">Edit</p>
                    ) : (
                      //  <MSButton text="Update" className="bg-none" />
                      <p className="textGreen">Update</p>
                    )}
                  </TableCell>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
