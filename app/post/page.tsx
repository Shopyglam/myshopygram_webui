"use client"
import React, { useState, ChangeEvent, FormEvent } from "react";
import SubHeader from "../../components/Shared/subheader/page";
import Inputs from "../../components/Shared/input/page";
import { MSButton } from "../../components/Shared/button/page";
import { Chip, FormControl } from "@mui/material";
// import styles from "../.././pages/sample.module.scss";
import {
  validateCharactersAllowed,
  validateRequiredField,
} from "../../helpers/formValidation";
import router from "next/router";
import { newPost } from "../../core/constant";
import { Metadata } from "next";
import { genPageMetadata } from "../seo";

const pageTitle = "Post"

// export const metadata: Metadata = genPageMetadata({
//   title: pageTitle,
//   description: 'page description',
// })
interface FormData {
  caption: string;
  tags: string;
}

interface FormErrors {
  caption: string;
  tags: string;
}

const AddPost: React.FC = () => {
  const [userNameTouched, setUserNameTouched] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    caption: "",
    tags: "",
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({
    caption: "",
    tags: "",
  });

  const [tags, setTags] = useState<string[]>([]);

  const handleBackClick = () => {
    router.back();
  };

  const handleInputChange = (
    key: keyof FormData,
    value: string,
    limit?: number
  ) => {
    setUserNameTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "caption" || key === "tags") {
      errorMessage =
        validateRequiredField(value) || validateCharactersAllowed(value);
    }

    setFormErrors({ ...formErrors, [key]: errorMessage });
  };

  const handleDelete = (tagToDelete: string) => () => {
    setTags((prevTags) => prevTags.filter((tag) => tag !== tagToDelete));
  };

  // const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  //   if (e.key === "Enter") {
  //     e.preventDefault();
  //     setTags([...tags, e.currentTarget.value.trim()]);
  //     setFormData((prevData) => ({ ...prevData, tags: "" }));
  //   }
  // };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setTags((prevTags) => [...prevTags, e.currentTarget.value.trim()]);
      setFormData((prevData) => ({ ...prevData, tags: "" }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData) {
      // logic 
      console.log(formData);
      
    }
  };

  return (
    <>
      <SubHeader title={newPost} />
      <br />
      <form onSubmit={handleSubmit} className="mt-4 w-full ">
        <FormControl className="w-full">
          <Inputs
            label="caption*"
            // className={`${styles.field} w-full`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange("caption", e.target.value)}
            variant="outlined"
            value={formData.caption}   />
          {userNameTouched && formErrors.caption && (
            <p className="msRedColor">{formErrors.caption}</p>
          )}
          <br />
          <Inputs
            label="tags*"
            // className={styles.field}

            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              handleInputChange("tags", e.target.value)
            }
            onKeyDown={handleKeyDown}

            value={formData.tags}
            variant="outlined"
          />
          {userNameTouched && formErrors.tags && (
            <p className="msRedColor">{formErrors.tags}</p>
          )}

          <div>
            {tags.map((tag, index) => (
              <Chip
                key={index}
                // label={tag}
                label="Fashion"
                variant="outlined"
                onDelete={handleDelete(tag)}
                // className={styles.chip} 
              />
            ))}
          </div>
          <br />
        </FormControl>
        <div>
          <MSButton text="Add Link" className="w-full mt-2 rounded-full" />
          <br />
          <MSButton text="Link product" className="w-full mt-2 rounded-full" />
          <br />
          <MSButton text="Link Group" className="w-full mt-2 rounded-full" />
          <br />
          <MSButton text="Add product" className="w-full mt-2 rounded-full" />
          <br />
        </div>
        <MSButton
          className={` w-full mt-5 rounded-full`}
          text="Post"
          color="msSecondaryBgColor"
          disabled={
            Object.values(formData).some((value) => value.trim() === "") ||
            !!Object.values(formErrors).find((error) => error)
          }
          type="submit"
        />
      </form>
    </>
  );
};

export default AddPost;
