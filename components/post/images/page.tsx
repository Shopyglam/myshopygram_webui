'use client'
import React, { useRef, useState } from "react";
import SubHeader from "../../../components/subheader/page";
import { MSButton } from "../../../components/button/page";
import IconButtons from "../../../components/icon-button/page";
import CancelIcon from "@mui/icons-material/Cancel";
import styles from './style.module.css'
import { selectPostMedia } from "../../../core/constant";
import { useRouter } from "next/navigation";
import { postUpload } from '../../../core/routes'

export default function PostImage() {
  const [imageList, setImageList] = useState<File[]>([]);
  const fileInputRef1 = useRef<HTMLInputElement | null>(null);
  const router = useRouter();
  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>): void {
    const selectedFiles = e?.target.files;
    const newFiles: File[] = [];
    if (selectedFiles) {
      for (let i = 0; i < Math.min(5, selectedFiles.length); i++) {
        newFiles.push(selectedFiles[i]);
      }
      setImageList([...imageList, ...newFiles]);
    }
    if (selectedFiles && selectedFiles.length > 5) {
      alert("Please select up to 5 files.");
      if (fileInputRef1?.current) {
        fileInputRef1.current.value = "";
      }
      return;
    }
  }
  const handleAttachButtonClick = () => {
    const fileInputRef = fileInputRef1;
    if (fileInputRef?.current) {
      fileInputRef.current.click();
    }
  };

  function handleUpload()
  {
    router.push(postUpload)
  }
  return (
    <>
      <div>
        {/* <SubHeader title={selectPostMedia} /> */}
        <div>
          {imageList.map((x: any) => (
            <div>
              <IconButtons
                iconName={<CancelIcon />}
                ariaLabel="remove"
                className="float-end"
              />
              <img
                src={x ? URL.createObjectURL(x) : "/broken-image.jpg"}
                alt=""
              />
            </div>
          ))}
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => handleImageChange(e)}
          ref={fileInputRef1}
          style={{ display: "none" }}
          multiple
        />
      <div  className={`${styles.processButton}`}>
      <div className="flex flex-col space-y-4">
      <MSButton
            color="msSecondaryBgColor"
            className="rounded-full float-end"
            text="Click to upload media"
            onClick={handleAttachButtonClick}
          />
      </div>
      <div className="mt-6">
      <MSButton
          color="msSecondaryBgColor"
          className="rounded-full w-full"
          text="Save & Proces"
          onClick={handleUpload}
        />
      </div>
      </div>
      </div>
    </>
  );
}
