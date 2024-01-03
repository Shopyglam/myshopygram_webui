'use client'
import Dropdown from "../../../../components/dropdown/page";
import { MSButton } from "../../../../components/button/page";

export default function FilterPage() {

  const applyFilter=()=>{
    console.log("clicked");
    
  };

  return (
    <>
      <div className="bg-gray-200 mt-2 ">
        <h3 className="font-bold m-2">Product Filter</h3>
        <div className="p-2">
          <Dropdown className="mb-3 bg-white " options = {["mens", "women", "kids"]} labelName="Category" />
          <Dropdown className="mb-3 bg-white"  options = {["HnM", "ZARA", "Fendi"]} labelName="Brand" />
          <Dropdown className="mb-3 bg-white"  options = {["M", "L", "XL"]} labelName="Size" />
          <Dropdown className="mb-3 bg-white"  options = {["Black", "White"]} labelName="Color" />
          <Dropdown className="mb-3 bg-white"  options = {["1000", "150"]} labelName="Price" />
          <Dropdown className="mb-3 bg-white"  options = {["50%", "80%", "99%"]} labelName="Discount" />
          <Dropdown className="mb-3 bg-white"  options = {["lastest", "trending", "low to high"]} labelName="Sort" />
        </div>

        <MSButton
          text="Apply flter"
          color="msSecondaryBgColor"
          className="mt-1 float-right"
          onClick={applyFilter}
        />
      </div>
    </>
  );
}
