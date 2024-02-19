"use client";
import React, { useState } from "react";
import styles from "../shop-filter/style.module.css";
import { Checkbox, FormControlLabel, Grid } from "@mui/material";
import Inputs from "../input/page";
import { MSButton } from "../button/page";

const filterOptions = [
  "Category",
  "Brand",
  "Size",
  "Color",
  "Price",
  "Discount",
  "Sort",
];

const categoryOptions = [
  { label: "Men Fashion", value: "menFashion" },
  { label: "Women Fashion", value: "womenFashion" },
  { label: "Kids & Toys", value: "kidsToys" },
  { label: "Mobile & Accessories", value: "mobileAccessories" },
  { label: "Beauty & Makeup", value: "beautyMakeup" },
  { label: "Sports & Fitness", value: "sportsFitness" },
  { label: "Bags & Accessories", value: "bagsAccessories" },
];

const brandOptions = [
  { label: "Nike", value: "Nike" },
  { label: "Jorden", value: "Jorden" },
  { label: "Spark", value: "Spark" },
  // Add your actual brand options here
];

const sizeOptions = [
  { label: "M", value: "M" },
  { label: "L", value: "L" },
  { label: "M", value: "M" },
  { label: "L", value: "L" },
  // Add your actual size options here
];
const ColorOptions = [
  { label: "black", value: "black" },
  { label: "red", value: "red" },
  { label: "pink", value: "pink" },
  // Add your actual size options here
];

const SortOptions = [
  { label: "Top Trending", value: "Top Trending" },
  { label: "Most Sold", value: "Most Sold" },
  { label: "Recently Added", value: "Recently Added" },
  { label: "Low to High", value: "Low to High" },
  { label: "High to Low", value: "High to Low" },
  // Add your actual size options here
];

const PriceOptions = [
  {
    label: "Enter Price Range",
    value1: "Min Price",
    value2: "Max Price ",
  },
];
const DiscountOptions = [
  {
    label: "Enter Discount Range",
    value1: "Min Discount",
    value2: "Max Discount ",
  },
];

export default function Filter(params: any) {
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  const handleFilterChange = (filter: string) => {
    setSelectedFilter(filter);
  };

  return (
    <>
      <aside className={`${styles.filter_sidebar}`}>
        <form className={`${styles.filter_form}`}>
          <Grid container>
            <Grid item xs={4}>
              <div className={`${styles.filter_header}`}>
                <h2>Filter</h2>
              </div>
              <section className={`${styles.filter_section}`}>
                {filterOptions.map((filter) => (
                  <div>
                    <div className={`${styles.subEvents} cursor-pointer`}></div>
                    <h3
                      key={filter}
                      onClick={() => handleFilterChange(filter)}
                      className={`py-2 ${
                        selectedFilter === filter ? styles.boldText : ""
                      }`}
                    >
                      {filter}
                    </h3>
                  </div>
                ))}
              </section>
            </Grid>
            <Grid
              item
              xs={8}
              style={{ backgroundColor: "white", padding: "15px" }}
            >
              <div>
                <button className={`${styles.close_button}`}>
                  <h1>Close</h1>
                </button>
              </div>
              <Grid item xs={12}>
                {selectedFilter === "Category" &&
                  categoryOptions.map((option) => (
                    <div>
                      <div
                        className={`${styles.subEvents} cursor-pointer`}
                      ></div>
                      <FormControlLabel
                        control={<Checkbox />}
                        label={option.label}
                        key={option.value}
                        className={styles.filter_option}
                      />
                    </div>
                  ))}
                {selectedFilter === "Brand" &&
                  brandOptions.map((option) => (
                    <div>
                      <div
                        className={`${styles.subEvents} cursor-pointer`}
                      ></div>
                      <FormControlLabel
                        control={<Checkbox />}
                        label={option.label}
                        key={option.value}
                        className={styles.filter_option}
                      />
                    </div>
                  ))}
                {selectedFilter === "Size" &&
                  sizeOptions.map((option) => (
                    <div>
                      <div
                        className={`${styles.subEvents} cursor-pointer`}
                      ></div>
                      <FormControlLabel
                        control={<Checkbox />}
                        label={option.label}
                        key={option.value}
                        className={styles.filter_option}
                      />
                    </div>
                  ))}

                {selectedFilter === "Color" &&
                  ColorOptions.map((option) => (
                    <div>
                      <div
                        className={`${styles.subEvents} cursor-pointer`}
                      ></div>
                      <FormControlLabel
                        control={<Checkbox />}
                        label={option.label}
                        key={option.value}
                        className={styles.filter_option}
                      />
                    </div>
                  ))}

                {selectedFilter === "Sort" &&
                  SortOptions.map((option) => (
                    <div>
                      <div
                        className={`${styles.subEvents} cursor-pointer`}
                      ></div>
                      <FormControlLabel
                        control={<Checkbox />}
                        label={option.label}
                        key={option.value}
                        className={styles.filter_option}
                      />
                    </div>
                  ))}

                {selectedFilter === "Price" &&
                  PriceOptions.map((option) => (
                    <div>
                      <h1 className="mb-2">{option.label}</h1>
                      <div
                        className={`${styles.subEvents} cursor-pointer`}
                      ></div>
                      <label> {option.value1}</label>
                      <Inputs text={option.value1} className="py-4" />

                      <label> {option.value2}</label>
                      <Inputs text={option.value2} className="py-4" />
                    </div>
                  ))}

                {selectedFilter === "Discount" &&
                  DiscountOptions.map((option) => (
                    <div>
                      <h1 className="mb-2">{option.label}</h1>
                      <div
                        className={`${styles.subEvents} cursor-pointer`}
                      ></div>
                      <label> {option.value1}</label>
                      <Inputs text={option.value1} className="py-4" />

                      <label> {option.value2}</label>
                      <Inputs text={option.value2} className="py-4" />
                    </div>
                  ))}
              </Grid>
            </Grid>
          </Grid>
        </form>
        <footer>
          <div className={`${styles.footer}`}>
            <MSButton
              className={`${styles.footerButton} msgrayBgColor`}
              onClick={() => console.log(" Clear All")}
              text="Clear All"
            />
            <MSButton
              className={`${styles.footerButton} msSecondaryBgColor`}
              onClick={() => console.log(" Apply")}
              text="Apply"
            />
          </div>
        </footer>
      </aside>
    </>
  );
}
