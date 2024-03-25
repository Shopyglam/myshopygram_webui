'use client'
import { useEffect, useState } from 'react';

interface SelectedSizes {
  [key: string]: {
    inputData: string;
    selectData: string;
  };
}

const PriceControl: React.FC = () => {
  const [selectedSizes, setSelectedSizes] = useState<SelectedSizes>({});
  const [formData, setFormData] = useState<{ selectedSizes: SelectedSizes }>({ selectedSizes: {} });

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem('formData') || '{}');
    setFormData(existingFormData);
    setSelectedSizes(existingFormData.selectedSizes || {});
  }, []);

  const handleInputChange = (size: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const updatedSelectedSizes = {
      ...selectedSizes,
      [size]: {
        inputData: e.target.value,
        selectData: selectedSizes[size]?.selectData || ''
      }
    };
    setSelectedSizes(updatedSelectedSizes);
  };

  const handleSelectChange = (size: string, e: React.ChangeEvent<HTMLSelectElement>) => {
    const updatedSelectedSizes = {
      ...selectedSizes,
      [size]: {
        inputData: selectedSizes[size]?.inputData || '',
        selectData: e.target.value
      }
    };
    setSelectedSizes(updatedSelectedSizes);
  };

  const handleSubmit = () => {
    const updatedFormData = { ...formData, selectedSizes };
    localStorage.setItem('formData', JSON.stringify(updatedFormData));
    console.log('Form data submitted:', updatedFormData);
  };

  return (
    <div>
      <h1>Selected Sizes Data</h1>
      {Object.keys(selectedSizes).map((size) => (
        <div key={size}>
          <h2>{size}</h2>
          <input
            type="text"
            value={selectedSizes[size]?.inputData || ''}
            onChange={(e) => handleInputChange(size, e)}
            placeholder="Enter data"
          />
          <select
            value={selectedSizes[size]?.selectData || ''}
            onChange={(e) => handleSelectChange(size, e)}
          >
            <option value="">Select an option</option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
          </select>
        </div>
      ))}
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default PriceControl;