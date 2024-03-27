"use client"
import React, { useState, useEffect, useRef } from 'react';
import Cropper from 'cropperjs';
import 'cropperjs/dist/cropper.css';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';

const ImageCropper: React.FC = () => {
  const [imageSrcs, setImageSrcs] = useState<(string | ArrayBuffer | null)[]>([]);
  const [croppedImagesVisible, setCroppedImagesVisible] = useState<boolean[]>([]);
  const [currentCropIndex, setCurrentCropIndex] = useState<number>(-1);
  const [openCropDialog, setOpenCropDialog] = useState<boolean>(false);
  const cropperRefs = useRef<Cropper[]>([]);

  useEffect(() => {
    setTimeout(initCroppers, 1000);
  }, [imageSrcs]);

  const readURLs = (input: any) => {
    if (input.files && input.files.length > 0) {
      const readers: FileReader[] = [];
      const newImageSrcs: (string | ArrayBuffer | null)[] = [];

      for (let i = 0; i < input.files.length; i++) {
        const reader = new FileReader();
        readers.push(reader);

        reader.onload = (e: any) => {
          newImageSrcs.push(e.target.result);
          if (newImageSrcs.length === input.files.length) {
            setImageSrcs((prevImageSrcs) => [...prevImageSrcs, ...newImageSrcs]);
            setCroppedImagesVisible((prevVisible) => [
              ...prevVisible,
              ...newImageSrcs.map(() => false),
            ]);
          }
        };

        reader.readAsDataURL(input.files[i]);
      }
    }
  };

  const initCroppers = () => {
    if (imageSrcs.length > 0) {
      cropperRefs.current.forEach((cropper) => {
        if (cropper) {
          cropper.destroy();
        }
      });

      const newCropperRefs: Cropper[] = [];
      imageSrcs.forEach((_, index) => {
        const image = document.getElementById(`blah-${index}`) as HTMLImageElement | null;
        if (image) {
          const cropper = new Cropper(image, {
            aspectRatio: 16 / 9,
            crop: () => {
              // You can perform additional actions here if needed
            },
          });
          newCropperRefs.push(cropper);
        }
      });
      cropperRefs.current = newCropperRefs;
    }
  };

  const handleCropClick = (index: number) => {
    setCurrentCropIndex(index);
    setOpenCropDialog(true);
  };

  const handleCrop = () => {
    if (currentCropIndex !== -1 && cropperRefs.current[currentCropIndex]) {
      const imgurl = cropperRefs.current[currentCropIndex].getCroppedCanvas().toDataURL();
      const img = document.createElement('img');
      img.src = imgurl;
      document.getElementById(`cropped_result-${currentCropIndex}`)?.appendChild(img);
      const updatedVisible = [...croppedImagesVisible];
      updatedVisible[currentCropIndex] = true;
      setCroppedImagesVisible(updatedVisible);
      hideImageContainer(currentCropIndex);
      setOpenCropDialog(false);
    }
  };

  const hideImageContainer = (index: number) => {
    const imageContainer = document.getElementById(`image_container-${index}`);
    if (imageContainer) {
      imageContainer.style.display = 'none';
    }
  };

  const handleSubmission = () => {
    console.log(imageSrcs);
    setImageSrcs([]);
  };

  return (
    <div>
      <style>
        {`
          .cropper-bg {
            background-image: none;
          }

          .cropper-modal {
            background-color: none;
            opacity: 0;
          }

          .inline-image-container {
            display: inline-block;
            margin-right: 10px;
          }
        `}
      </style>

      <input type="file" name="image" id="image" multiple onChange={(e) => readURLs(e.target)} />

      {imageSrcs.map((imageSrc, index) => (
        <div key={index} className="inline-image-container">
          <div id={`image_container-${index}`} style={{ display: croppedImagesVisible[index] ? 'none' : 'inline-block' }}>
            <img id={`blah-${index}`} src={imageSrc?.toString() || '#'} alt={`your image ${index}`} />
          </div>
          <div id={`cropped_result-${index}`} />
          <Button variant="contained" className='text-white bg-black' onClick={() => handleCropClick(index)}>Crop</Button>
        </div>
      ))}

      <Dialog open={openCropDialog} onClose={() => setOpenCropDialog(false)}>
        <DialogTitle>Crop Image</DialogTitle>
        <DialogContent>
          {currentCropIndex !== -1 && (
            <img id={`blah-${currentCropIndex}`} src={imageSrcs[currentCropIndex]?.toString() || '#'} alt={`your image ${currentCropIndex}`} />
          )}
        </DialogContent>
        <DialogActions>
          <Button variant="contained" className='text-white bg-black' onClick={handleCrop}>Crop</Button>
          <Button variant="contained" className='text-white bg-black' onClick={() => setOpenCropDialog(false)}>Cancel</Button>
        </DialogActions>
      </Dialog>

      <Button variant="contained" className='text-white bg-black' onClick={handleSubmission}>Submit</Button>
    </div>
  );
};

export default ImageCropper;

