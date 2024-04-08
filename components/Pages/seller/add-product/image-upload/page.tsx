import React, { useState, useEffect } from 'react';
import { Cropper } from 'react-cropper';
import 'cropperjs/dist/cropper.css';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

const ImageUpload: React.FC = () => {
    const [images, setImages] = useState<File[]>([]);
    const [croppedImages, setCroppedImages] = useState<string[]>([]);
    const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [cropper, setCropper] = useState<Cropper | null>(null);
    const [showUploadButton, setShowUploadButton] = useState<boolean>(true);

    useEffect(() => {
        if (croppedImages.length < images.length) {
            setOpenDialog(true);
        }
    }, [images, croppedImages]);

    useEffect(() => {
        if (images.length >= 5) {
            setShowUploadButton(false);
        }
    }, [images]);

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files) {
            const newImages = Array.from(files);
            const uniqueNewImages = newImages.filter(newImage => !images.some(image => image.name === newImage.name));
            const remainingSlots = 5 - images.length;
            const limitedImages = uniqueNewImages.slice(0, remainingSlots);

            const duplicates = newImages.filter(newImage => images.some(image => image.name === newImage.name));
            if (duplicates.length > 0) {
                window.alert(`You have already uploaded this image`);
            }

            setImages(prevImages => [...prevImages, ...limitedImages]);
            setCurrentImageIndex(croppedImages.length);
        }
    };

    const handleNextImage = () => {
        if (currentImageIndex < images.length - 1) {
            setCurrentImageIndex(prevIndex => prevIndex + 1);
            setOpenDialog(true);
        } else {
            setOpenDialog(false);
            handleUpload();
        }
    };

    const handleCrop = () => {
        if (cropper && images[currentImageIndex]) {
            const croppedCanvas = cropper.getCroppedCanvas();
            if (croppedCanvas) {
                const croppedImage = croppedCanvas.toDataURL();
                setCroppedImages(prevCroppedImages => {
                    const updatedCroppedImages = [...prevCroppedImages];
                    updatedCroppedImages[currentImageIndex] = croppedImage;
                    return updatedCroppedImages;
                });
                handleNextImage();
            }
        }
    };

    const handleDialogClose = () => {
        setOpenDialog(false);
        if (croppedImages.length < images.length) {
            setCurrentImageIndex(croppedImages.length);
        }
    };

    const handleCropperInit = (cropper: Cropper) => {
        setCropper(cropper);
    };

    const handleUpload = () => {
        console.log("Uploaded images:");
        images.forEach(image => {
            console.log(image.name);
        });
    };

    return (
        <div className='flex flex-row-reverse justify-end'>
            {showUploadButton && (
                <Button component="label" className='w-16 h-16 border-dashed border-2 border-gray-300 flex items-center mt-9'>
                    Upload
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        hidden
                        multiple={true}
                    />
                </Button>
            )}
            <Dialog open={openDialog} onClose={handleDialogClose} fullWidth maxWidth="md">
                <DialogTitle>Crop Image</DialogTitle>
                <DialogContent>
                    {images.length > 0 && (
                        <div>
                            <Cropper
                                style={{ height: 400, width: '100%' }}
                                aspectRatio={1}
                                src={images[currentImageIndex] && URL.createObjectURL(images[currentImageIndex])}
                                onInitialized={handleCropperInit}
                            />
                        </div>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleDialogClose}>Cancel</Button>
                    <Button onClick={handleCrop}>Crop</Button>
                </DialogActions>
            </Dialog>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {croppedImages.map((image, index) => (
                    <div key={index} style={{ marginTop: '20px', marginRight: '10px' }}>
                        <img
                            src={image}
                            alt={`Cropped Image ${index + 1}`}
                            style={{ maxWidth: '100px', maxHeight: '100px', }}
                            className='border-dashed border-2 border-gray-500'
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageUpload;
