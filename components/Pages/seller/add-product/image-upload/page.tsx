import React, { useState, useEffect, useCallback } from 'react';
import Cropper from 'react-cropper';
import 'cropperjs/dist/cropper.css';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Snackbar, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface ImageUploadProps {
    onImagesChange: (images: string[]) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImagesChange }) => {
    const [images, setImages] = useState<File[]>([]);
    const [croppedImages, setCroppedImages] = useState<string[]>([]);
    const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
    const [openDialog, setOpenDialog] = useState<boolean>(false);
    const [cropper, setCropper] = useState<Cropper | null>(null);
    const [showUploadButton, setShowUploadButton] = useState<boolean>(true);
    const [alertMessage, setAlertMessage] = useState<string | null>(null);

    const handleUpload = useCallback(() => {
        const uploadedImages = croppedImages.filter(image => !!image);
        onImagesChange(uploadedImages);
    }, [croppedImages, onImagesChange]);

    useEffect(() => {
        setShowUploadButton(images.length < 5);
    }, [images]);

    useEffect(() => {
        if (images.length > 0 && croppedImages.length < images.length) {
            setOpenDialog(true);
        }
    }, [images, croppedImages]);

    useEffect(() => {
        onImagesChange(croppedImages);
    }, [croppedImages, onImagesChange]);

    const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files) {
            const newImages = Array.from(files);
            const uniqueNewImages = newImages.filter(newImage => !images.some(image => image.name === newImage.name));
            const remainingSlots = 5 - images.length;
            const limitedImages = uniqueNewImages.slice(0, remainingSlots);

            if (uniqueNewImages.length !== newImages.length) {
                setAlertMessage('You have already uploaded this image');
            }

            setImages(prevImages => [...prevImages, ...limitedImages]);
            setCurrentImageIndex(croppedImages.length);
        }
    }, [images, croppedImages]);

    const handleNextImage = useCallback(() => {
        if (currentImageIndex < images.length - 1) {
            setCurrentImageIndex(prevIndex => prevIndex + 1);
            setOpenDialog(true);
        } else {
            setOpenDialog(false);
        }
    }, [currentImageIndex, images.length]);

    const handleCrop = useCallback(() => {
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
    }, [cropper, images, currentImageIndex, handleNextImage]);

    const handleDialogClose = useCallback(() => {
        setOpenDialog(false);
        setCurrentImageIndex(croppedImages.length);
    }, [croppedImages]);

    const handleCropperInit = useCallback((cropper: Cropper) => {
        setCropper(cropper);
    }, []);

    const handleCloseSnackbar = useCallback(() => {
        setAlertMessage(null);
    }, []);

    const handleRemoveImage = useCallback((index: number) => {
        setImages(prevImages => prevImages.filter((_, i) => i !== index));
        setCroppedImages(prevCroppedImages => prevCroppedImages.filter((_, i) => i !== index));
        setCurrentImageIndex(prevIndex => (prevIndex > 0 ? prevIndex - 1 : 0));
    }, []);

    useEffect(() => {
        if (typeof onImagesChange === 'function') {
            onImagesChange(croppedImages);
        } else {
        }
    }, [croppedImages, onImagesChange]);

    return (
        <div className='flex flex-row-reverse justify-end'>
            {showUploadButton && (
                <Button component="label" style={{ marginTop: '22px' }} className='w-24 h-24 border-dashed border-2 border-gray-300 flex items-center ml-2'>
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
                    <div key={index} style={{ position: 'relative', marginTop: '20px', marginRight: '10px' }}>
                        <img
                            src={image}
                            alt={`Cropped Image ${index + 1}`}
                            style={{ maxWidth: '100px', maxHeight: '100px' }}
                            className='border-dashed border-2 border-gray-500 ml-2'
                        />
                        <p className='flex justify-center msGrayColor mt-1 font-semibold'>{index + 1}</p>
                        <IconButton
                            style={{ position: 'absolute', top: '-8px', right: '-8px', backgroundColor: 'red', color: 'white', height: '20px', width: '20px' }}
                            onClick={() => handleRemoveImage(index)}
                        >
                            <CloseIcon className='w-4 h-4' />
                        </IconButton>
                    </div>
                ))}
            </div>
            <Snackbar
                open={alertMessage !== null}
                autoHideDuration={3000}
                onClose={handleCloseSnackbar}
                message={alertMessage}
            />
        </div>
    );
};

export default ImageUpload;
