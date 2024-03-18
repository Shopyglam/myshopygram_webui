"use client"
import React, { useState } from 'react';

const ImageUpload: React.FC = () => {
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [imageURLs, setImageURLs] = useState<string[]>([]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            const files = Array.from(event.target.files);
            setSelectedFiles(files);

            const urls: string[] = [];
            files.forEach(file => {
                const reader = new FileReader();
                reader.onload = () => {
                    if (reader.result) {
                        urls.push(reader.result as string);
                        setImageURLs([...urls]);
                    }
                };
                reader.readAsDataURL(file);
                console.log("Image",file.name)
            });
        }
    };

    return (
        <div>
            <input type="file" accept="image/*" multiple onChange={handleFileChange} />
            {imageURLs.length > 0 && (
                <div>
                    <h2>Selected Files:</h2>
                    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                        {imageURLs.map((url, index) => (
                            <img
                                key={index}
                                src={url}
                                alt={`Selected Image ${index + 1}`}
                                style={{ width: '200px', height: '200px', margin: '5px' }}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImageUpload;
