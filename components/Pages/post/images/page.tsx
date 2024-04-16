'use client'
// import React, { useRef, useState } from "react";
// import CancelIcon from "@mui/icons-material/Cancel";
// import styles from './style.module.css'
// import { useRouter } from "next/navigation";
// import { postUpload } from "@/core/routes";
// import IconButtons from "@/components/Shared/icon-button/page";
// import { MSButton } from "@/components/Shared/button/page";

// export default function PostImage() {
//   const [imageList, setImageList] = useState<File[]>([]);
//   const fileInputRef1 = useRef<HTMLInputElement | null>(null);
//   const router = useRouter();
//   function handleImageChange(e: React.ChangeEvent<HTMLInputElement>): void {
//     const selectedFiles = e?.target.files;
//     const newFiles: File[] = [];
//     if (selectedFiles) {
//       for (let i = 0; i < Math.min(5, selectedFiles.length); i++) {
//         newFiles.push(selectedFiles[i]);
//       }
//       setImageList([...imageList, ...newFiles]);
//     }
//     if (selectedFiles && selectedFiles.length > 5) {
//       alert("Please select up to 5 files.");
//       if (fileInputRef1?.current) {
//         fileInputRef1.current.value = "";
//       }
//       return;
//     }
//   }
//   const handleAttachButtonClick = () => {
//     const fileInputRef = fileInputRef1;
//     if (fileInputRef?.current) {
//       fileInputRef.current.click();
//     }
//   };

//   function handleUpload()
//   {
//     router.push(postUpload)
//   }
//   return (
//     <>
//       <div>
//         {/* <SubHeader title={selectPostMedia} /> */}
//         <div>
//           {imageList.map((x: any) => (
//             <div>
//               <IconButtons
//                 iconName={<CancelIcon />}
//                 ariaLabel="remove"
//                 className="float-end"
//               />
//               <img
//                 src={x ? URL.createObjectURL(x) : "/broken-image.jpg"}
//                 alt=""
//               />
//             </div>
//           ))}
//         </div>
//         <input
//           type="file"
//           accept="image/*"
//           onChange={(e) => handleImageChange(e)}
//           ref={fileInputRef1}
//           style={{ display: "none" }}
//           multiple
//         />
//       <div  className={`${styles.processButton}`}>
//       <div className="flex flex-col space-y-4">
//       <MSButton
//             color="msSecondaryBgColor"
//             className="rounded-full float-end"
//             text="Click to upload media"
//             onClick={handleAttachButtonClick}
//           />
//       </div>
//       <div className="mt-6">
//       <MSButton
//           color="msSecondaryBgColor"
//           className="rounded-full w-full"
//           text="Save & Proces"
//           onClick={handleUpload}
//         />
//       </div>
//       </div>
//       </div> 
//     </>
//   );
// }

import React, { useState } from 'react';
import { Button, Container, Grid, Typography, Avatar } from '@mui/material';

const PostImage: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Container maxWidth="sm">
      <Grid container spacing={2} justifyContent="center" alignItems="center" direction="column">

        {image && (
          <Grid item>
            <Avatar sx={{ width: 400, height: 400 }}>
              <img
                src={image}
                alt="Uploaded"
                style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: '50%' }}
              />
            </Avatar>
          </Grid>
        )}

      </Grid>
      <Grid item className='text-center'>
        <Typography variant="h4" gutterBottom className='text-center'>
          Upload Image
        </Typography>
      </Grid>
      <Grid item className='text-center'>
        <input
          accept="image/*"
          style={{ display: 'none' }}
          id="upload-image"
          type="file"
          onChange={handleFileChange}
        />
        <label htmlFor="upload-image">
          <Button variant="contained" color="primary" component="span" className='text-center'>
            Click to Upload Media
          </Button>
        </label>
      </Grid>
    </Container>
  );
};

export default PostImage;
