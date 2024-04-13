'use client'
import Dropdown from "../../../../Shared/dropdown/page"
import { MSButton } from "@/components/Shared/button/page";
import styles from "./style.module.css";
export default function FilterPage() {

  const applyFilter=()=>{
    console.log("clicked");
    
  };

  return (
    <>
      <div className="bg-gray-200 mt-2 ">
        <h3 className="font-bold m-2">Product Filter</h3>
        <div  className={`${styles.discData} p-2`}>
          <Dropdown className={`${styles.discData} mb-3 bg-white`} options = {["mens", "women", "kids"]} labelName="Category" />
          <Dropdown className={`${styles.discData} mb-3 bg-white`}  options = {["HnM", "ZARA", "Fendi"]} labelName="Brand" />
          <Dropdown className={`${styles.discData} mb-3 bg-white`}  options = {["M", "L", "XL"]} labelName="Size" />
          <Dropdown className={`${styles.discData} mb-3 bg-white`}  options = {["Black", "White"]} labelName="Color" />
          <Dropdown className={`${styles.discData} mb-3 bg-white`}  options = {["1000", "150"]} labelName="Price" />
          <Dropdown className={`${styles.discData} mb-3 bg-white`} options = {["50%", "80%", "99%"]} labelName="Discount" />
          <Dropdown className={`${styles.discData} mb-3 bg-white`}  options = {["lastest", "trending", "low to high"]} labelName="Sort" />
        </div>

        <MSButton
          text="Apply flter"
          color="msSecondaryBgColor"
          className="mt-5 float-right"
          onClick={applyFilter}
        />
      </div>
    </>
  );
}
