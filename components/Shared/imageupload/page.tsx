"use client"

import { useState, useEffect, useRef } from 'react';
import Cropper from 'cropperjs';
import 'cropperjs/dist/cropper.css';

const ImageCropper = () => {
  const [imageSrc, setImageSrc] = useState<string | ArrayBuffer | null>('');
  const [croppedImageVisible, setCroppedImageVisible] = useState(false);
  const cropperRef = useRef<Cropper>();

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
        setCroppedImageVisible(false); // Hide cropped image when new image is selected
      };
      reader.readAsDataURL(input.files[0]);
    }
  };

  const initCropper = () => {
    if (cropperRef.current) {
      cropperRef.current.destroy();
    }

    const image = document.getElementById('blah') as HTMLImageElement;
    cropperRef.current = new Cropper(image, {
      aspectRatio: 16 / 9,
      crop: () => {
        // You can perform additional actions here if needed
      },
    });
  };

  const handleCrop = () => {
    if (cropperRef.current) {
      const imgurl = cropperRef.current.getCroppedCanvas().toDataURL();
      const img = document.createElement('img');
      img.src = imgurl;
      document.getElementById('cropped_result')?.appendChild(img);
      setCroppedImageVisible(true); // Show cropped image
      hideImageContainer(); // Hide image container
    }
  };

  const hideImageContainer = () => {
    const imageContainer = document.getElementById('image_container');
    if (imageContainer) {
      imageContainer.style.display = 'none';
    }
  };

  return (
    <div>
      <input type="file" name="image" id="image" onChange={(e) => readURL(e.target)} />

      <div id="image_container" style={{ display: croppedImageVisible ? 'none' : 'block' }}>
        <img id="blah" src={imageSrc ? imageSrc.toString() : '#'} alt="your image" />
      </div>

  
        <div id="cropped_result">
          
        </div>
   

      <button id="crop_button" onClick={handleCrop}>
        Crop
      </button>
    </div>
  );
};

export default ImageCropper;
