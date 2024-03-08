import { MSButton } from "@/components/Shared/button/page";
import { Button } from "@mui/material";

export default function Sizes() {
  return (
    <>
      <div>
        <div style={{ boxShadow: "0px 4px 15px 0px #00000040" }}>
          <div className="p-10">
            <h2 className="text-lg font-semibold">Product Media</h2>
            <div className="mt-4 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-5">
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                <span className="mt-2 text-sm text-gray-500">Upload Image</span>
              </div>
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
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
                  src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012677751557_shopygram_image.webp"
                  style={{
                    objectFit: "cover",
                  }}
                  width="96"
                />
              </div>
            </div>
          </div>
        </div>
        <h2 className="text-lg font-semibold">Select Size</h2>
        <div className="mt-6">
          <h3 className="font-medium">Age - Years</h3>
          <div className="mt-2 grid grid-cols-4 gap-2">
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              1Y - 2Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              2Y - 3Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              3Y - 4Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              4Y - 5Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              5Y - 6Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              6Y - 7Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              7Y - 8Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              8Y - 9Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              9Y - 10Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              10Y - 11Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              11Y - 12Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              12Y - 13Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              13Y - 14Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              14Y - 15Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              15Y - 16Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              16Y - 17Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              17Y - 18Y
            </Button>
            <Button className="w-full" style={{ border: "1px solid #000000" }}>
              18Y & Above
            </Button>
          </div>
        </div>
        <MSButton
          className="msSecondaryBgColor w-1/2 rounded-full text-white mt-6"
          text="Next"
          // onClick={handleNext}
        />
        {/* <MSButton
            className="msSecondaryBgColor w-1/2 rounded-full text-white mt-6"
            text="Back"
            onClick={handleBack}
          /> */}
      </div>
    </>
  );
}
