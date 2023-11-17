// YourPage.tsx

import React, { useState } from 'react';
import DynamicInput from '../../component/input';

const YourPage: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('');

  const handleInputChange = (value: string) => {
    setInputValue(value);
  };

  return (
    <div>
      <DynamicInput label="Your Label" value={inputValue} onChange={handleInputChange} />
    </div>
  );
};

export default YourPage;
