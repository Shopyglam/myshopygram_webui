"use client";
import React, { useState } from "react";
import { MSButton } from "@/components/Shared/button/page";
import Inputs from "@/components/Shared/input/page";
import Textareas from "@/components/Shared/textarea/page";
// import Sizes from "./size/page";
// import Variants from "./variants/page";
// import Inventorys from "./Inventory/page";
import ProductMenu from "./product-menu/page";
import CategoryPicker from "./category-picker/page";

export default function AddProduct() {
  // const [activeStep, setActiveStep] = useState(0);

  // const handleNext = () => {
  //   setActiveStep((prevActiveStep) => prevActiveStep + 1);
  // };

  // const handleBack = () => {
  //   setActiveStep((prevActiveStep) => prevActiveStep - 1);
  // };

  return (
    <div className="flex  mt-5">
      <div
        className="w-1/3 mr-4"
        style={{ boxShadow: "0px 4px 15px 0px #00000040", height: "260px" }}
      >
        <ProductMenu />
      </div>

      <div className="my-2 p-6 bg-white shadow rounded-lg w-full">
        {/* <Stepper activeStep={activeStep} alternativeLabel>
        <Step>
          <StepLabel>Product Description</StepLabel>
        </Step>
        <Step>
          <StepLabel>Colors</StepLabel>
        </Step>
        <Step>
          <StepLabel>Size</StepLabel>
        </Step>
        <Step>
          <StepLabel>Price Control</StepLabel>
        </Step>
      </Stepper> */}

        {/* {activeStep === 0 && ( */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Product description</h2>
          <div className="grid grid-cols-1 gap-4 mb-4">
            <label></label>
            <div className="grid grid-cols-2 gap-4">
              <Inputs
                className="mt-2"
                label="Brand Name"
                text="Brand Name"
                placeholder="Brand Name"
              />

              <Inputs
                className="mt-2"
                label="Style No"
                text="Style No"
                placeholder="Style No"
              />
            </div>
            <Inputs
              className="mt-2"
              label="Category"
              text="Category"
              placeholder="Category"
            />
            <Textareas placeholder="Description" label="Description" rows={4} />
            <div className="grid grid-cols-2 gap-4">
              <Inputs
                className="mt-2"
                label="Product weight"
                text="Product weight"
                placeholder="Product weight"
              />
              <Inputs
                className="mt-2"
                label="HSN Code"
                text="HSN Code"
                placeholder="HSN Code"
              />
            </div>
            <Inputs
              className="mt-2"
              label="Tags"
              text="Tags"
              placeholder="Tags"
            />
          </div>
          <div style={{ boxShadow: "0px 4px 15px 0px #00000040" }}>
            <div className="p-10">
              <h2 className="text-lg font-semibold">Product Media</h2>
              <div className="mt-4 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-5">
                <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg" style={{height:"96",width:"96"}}>
                  <span className="mt-2 text-sm text-gray-500">
                    Upload Image
                  </span>
                </div>
                <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg" style={{height:"96",width:"96"}}>
                  <span className="mt-2 text-sm text-gray-500">Add Video</span>
                </div>
                <div className="flex flex-wrap space-x-2">
                  <img
                    alt="Product media"
                    className="rounded-lg"
                    height="96"
                    src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012677751557_shopygram_image.webp"
                    style={{
                      objectFit: "cover",
                    }}
                    width="96"
                  />
                  <img
                    alt="Product media"
                    className="rounded-lg"
                    height="96"
                    src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012658516322_shopygram_image.webp"
                    style={{
                      objectFit: "cover",
                    }}
                    width="96"
                  />
                  <img
                    alt="Product media"
                    className="rounded-lg"
                    height="96"
                    src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17017249985009_shopygram_image.webp"
                    style={{
                      objectFit: "cover",
                    }}
                    width="96"
                  />
                  <img
                    alt="Product media"
                    className="rounded-lg"
                    height="96"
                    src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012707305278_shopygram_image.webp"
                    style={{
                      objectFit: "cover",
                    }}
                    width="96"
                  />
                  <img
                    alt="Product media"
                    className="rounded-lg"
                    height="96"
                    src="https://cdn.myshopyglam.com/products/5_17060229773202_shopygram_image.webp"
                    style={{
                      objectFit: "cover",
                    }}
                    width="96"
                  />
                </div>
              </div>
            </div>
          </div>
          <CategoryPicker/>
          <MSButton
            className="bgPurple w-1/2 my-10 rounded-full text-white"
            text="Next"
            // onClick={handleNext}
          />
        </div>
      </div>
      {/* )} */}

      {/* {activeStep === 1 && ( */}
      {/* <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold">Upload Images</h3>
          </div>
          <div className="max-w-4xl mx-auto p-6">
            <h2 className="text-lg font-semibold mb-4">Product Images</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              <div
                className="border-dashed border-2 border-gray-300 rounded-md p-4 flex flex-col items-center justify-center"
                style={{ height: "200px" }}
              >
                <span className="text-sm text-gray-700">
                  Select From Desktop
                </span>
              </div>
              <div
                className="border-dashed border-2 border-gray-300 rounded-md p-4 flex flex-col items-center justify-center"
                style={{ height: "200px" }}
              >
                <span className="text-sm text-gray-700">
                  Select From Desktop
                </span>
              </div>
              <div
                className="border-dashed border-2 border-gray-300 rounded-md p-4 flex flex-col items-center justify-center"
                style={{ height: "200px" }}
              >
                <span className="text-sm text-gray-700">
                  Select From Desktop
                </span>
              </div>
              <div
                className="border-dashed border-2 border-gray-300 rounded-md p-4 flex flex-col items-center justify-center"
                style={{ height: "200px" }}
              >
                <span className="text-sm text-gray-700">
                  Select From Desktop
                </span>
              </div>
              <div
                className="border-dashed border-2 border-gray-300 rounded-md p-4 flex flex-col items-center justify-center"
                style={{ height: "200px" }}
              >
                <span className="text-sm text-gray-700">
                  Select From Desktop
                </span>
              </div>
            </div>
          </div>

          <h1 className="text-blue-600">View Price Breakdown</h1>

          <div className="grid grid-cols-2 gap-4">
            <Inputs className="mt-2" label="MRP" text="MRP" placeholder="MRP" />
            <Inputs
              className="mt-2"
              label="Selling price"
              text="Selling price"
              placeholder="Selling price"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Inputs
              className="mt-2"
              label="Transfer Price"
              text="Transfer Price"
              placeholder="Transfer Price"
            />
            <Inputs className="mt-2" label="GST" text="GST" placeholder="GST" />
          </div>
          <MSButton
            className="msSecondaryBgColor w-1/2 rounded-full text-white mt-6"
            text="Continue"
            onClick={handleNext}
          />
          <MSButton
            className="msSecondaryBgColor w-1/2 rounded-full text-white mt-6"
            text="Back"
            onClick={handleBack}
          />
        </div> */}
      {/* )} */}

      {/* {activeStep === 2 && ( */}
      {/* <div>
          <h2 className="text-lg font-semibold">Select Size</h2>
          <div className="mt-6">
            <h3 className="font-medium">Age - Years</h3>
            <div className="mt-2 grid grid-cols-4 gap-2">
              <Button className="w-full">1Y - 2Y</Button>
              <Button className="w-full">2Y - 3Y</Button>
              <Button className="w-full">3Y - 4Y</Button>
              <Button className="w-full">4Y - 5Y</Button>
              <Button className="w-full">5Y - 6Y</Button>
              <Button className="w-full">6Y - 7Y</Button>
              <Button className="w-full">7Y - 8Y</Button>
              <Button className="w-full">8Y - 9Y</Button>
              <Button className="w-full">9Y - 10Y</Button>
              <Button className="w-full">10Y - 11Y</Button>
              <Button className="w-full">11Y - 12Y</Button>
              <Button className="w-full">12Y - 13Y</Button>
              <Button className="w-full">13Y - 14Y</Button>
              <Button className="w-full">14Y - 15Y</Button>
              <Button className="w-full">15Y - 16Y</Button>
              <Button className="w-full">16Y - 17Y</Button>
              <Button className="w-full">17Y - 18Y</Button>
              <Button className="w-full col-span-2">18Y & Above</Button>
            </div>
          </div>
          <MSButton
            className="msSecondaryBgColor w-1/2 rounded-full text-white mt-6"
            text="Continue"
            onClick={handleNext}
          />
          <MSButton
            className="msSecondaryBgColor w-1/2 rounded-full text-white mt-6"
            text="Back"
            onClick={handleBack}
          />
        </div> */}
      {/* )} */}

      {/* {activeStep === 2 && <div></div>} */}
    </div>
  );
}
