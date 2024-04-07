// pages/index.tsx
"use client"
// pages/index.tsx

import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import CategoryPicker from '../new/page';

const IndexPage: React.FC = () => {
  const [categoryModal, setCategoryModal] = useState<boolean>(false);
  const [formData, setFormData] = useState({ category: '' });

  const handleCategoryOnClick = () => {
    setCategoryModal(true);
  };

  const closeModal = () => {
    setCategoryModal(false);
  };

  const handleCategorySelection = (category: string) => {
    setFormData({ category });
    closeModal(); // close the CategoryPicker dialog after selection
  };

  return (
    <div>
      <TextField
        required
        label="Category"
        name="category"
        value={formData.category}
        onClick={handleCategoryOnClick}
      />
      {categoryModal && (
        <CategoryPicker open={categoryModal} onClose={closeModal} onSelect={handleCategorySelection} />
      )}
    </div>
  );
};

export default IndexPage;
