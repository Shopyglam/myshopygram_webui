"use client"
// import React, { useState } from 'react';

// const ImageUpload: React.FC = () => {
//     const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
//     const [imageURLs, setImageURLs] = useState<string[]>([]);

//     const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//         if (event.target.files && event.target.files.length > 0) {
//             const files = Array.from(event.target.files);
//             setSelectedFiles(files);

//             const urls: string[] = [];
//             files.forEach(file => {
//                 const reader = new FileReader();
//                 reader.onload = () => {
//                     if (reader.result) {
//                         urls.push(reader.result as string);
//                         setImageURLs([...urls]);
//                     }
//                 };
//                 reader.readAsDataURL(file);
//                 console.log("Image",file.name)
//             });
//         }
//     };

//     return (
//         <div>
//             <input type="file" accept="image/*" multiple onChange={handleFileChange} />
//             {imageURLs.length > 0 && (
//                 <div>
//                     <h2>Selected Files:</h2>
//                     <div style={{ display: 'flex', flexWrap: 'wrap' }}>
//                         {imageURLs.map((url, index) => (
//                             <img
//                                 key={index}
//                                 src={url}
//                                 alt={`Selected Image ${index + 1}`}
//                                 style={{ width: '200px', height: '200px', margin: '5px' }}
//                             />
//                         ))}
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// pages/index.tsx


// components/ImageCropper.tsx

import { useState, useEffect } from 'react';
import Cropper from 'cropperjs';
import 'cropperjs/dist/cropper.css';

const ImageCropper = () => {
  const [imageSrc, setImageSrc] = useState<string | ArrayBuffer | null>('');
  let cropper: Cropper;

  useEffect(() => {
    if (imageSrc) {
      setTimeout(initCropper, 1000);
    }
  }, [imageSrc]);

  const readURL = (input: any) => {
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        setImageSrc(e.target.result);
      };
      reader.readAsDataURL(input.files[0]);
    }
  };

  const initCropper = () => {
    if (cropper) {
      cropper.destroy();
    }

    const image = document.getElementById('blah') as HTMLImageElement;
    cropper = new Cropper(image, {
      aspectRatio: 16 / 9,
      crop: (e) => {
        console.log(e.detail.x);
        console.log(e.detail.y);
      },
    });
  };

  const handleCrop = () => {
    if (cropper) {
      const imgurl = cropper.getCroppedCanvas().toDataURL();
      const img = document.createElement('img');
      img.src = imgurl;
      document.getElementById('cropped_result')?.appendChild(img);
      // Here, you can add your code to send the cropped image to the server
    }
  };

  return (
    <div>
      <input type="file" name="image" id="image" onChange={(e) => readURL(e.target)} />

      <div className="image_container">
        <img id="blah" src={imageSrc ? imageSrc.toString() : '#'} alt="your image" />
      </div>

      <div id="cropped_result"></div>

      <button id="crop_button" onClick={handleCrop}>
        Crop
      </button>
    </div>
  );
};

export default ImageCropper;
