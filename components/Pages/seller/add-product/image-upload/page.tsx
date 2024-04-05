import React, { useState } from 'react';
import { Cropper } from 'react-cropper';
import 'cropperjs/dist/cropper.css';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

const ImageUpload: React.FC = () => {
    const [images, setImages] = useState<(Blob | null)[]>([]);
    const [croppedImages, setCroppedImages] = useState<Array<string | ArrayBuffer | null>>([]);
    const [currentImageIndex, setCurrentImageIndex] = useState<number | null>(null);
    const [cropper, setCropper] = useState<any>(null);
    const [openDialog, setOpenDialog] = useState<boolean>(false);

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        const reader = new FileReader();
        reader.onload = () => {
            if (file) {
                setImages([...images, file]);
                setCurrentImageIndex(images.length);
                setOpenDialog(true);
            }
        };
        if (file) {
            reader.readAsDataURL(file);
        }
    };

    const handleCrop = () => {
        if (typeof cropper !== 'undefined' && currentImageIndex !== null) {
            const croppedImage = cropper.getCroppedCanvas().toDataURL();
            setCroppedImages([...croppedImages, croppedImage]);
        }
        setOpenDialog(false);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', }}>
            <label htmlFor="image-upload" style={{ marginBottom: '20px' }}>
                <input id="image-upload" type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} multiple />
                <Button variant="contained" component="span">
                    Select Image
                </Button>
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', }}>
                {croppedImages.map((croppedImage, index) => (
                    <div key={index} style={{ marginTop: '20px', marginRight: '10px' }}>
                        <img
                            src={croppedImage as string}
                            alt={`Cropped Image ${index + 1}`}
                            style={{ maxWidth: '100%', maxHeight: '137px', borderRadius: '12px' }}
                        />

                    </div>
                ))}
            </div>
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="md">
                <DialogTitle>Crop Image</DialogTitle>
                <DialogContent>
                    {images[currentImageIndex ?? 0] && (
                        <Cropper
                            style={{ height: 400, width: '100%' }}
                            aspectRatio={16 / 12}
                            src={images[currentImageIndex ?? 0] ? URL.createObjectURL(images[currentImageIndex ?? 0] as Blob) : ''}
                            onInitialized={(instance) => {
                                setCropper(instance);
                            }}
                        />
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                    <Button onClick={handleCrop}>Crop</Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default ImageUpload;
