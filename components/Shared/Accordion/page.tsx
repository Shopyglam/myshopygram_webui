import React from 'react';
import { Accordion as MuiAccordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  imageSrc?: any;
}

const Accordion: React.FC<AccordionProps> = ({ title, children, imageSrc }) => {
  return (
    <MuiAccordion className='mt-4'>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        {imageSrc && <img src={imageSrc} alt="Accordion Image" style={{ marginRight: '16px', height: '40px', width: 'auto' }}/>}
        <Typography variant="h6">{title}</Typography>
      </AccordionSummary>
      <AccordionDetails>
        {children}
      </AccordionDetails>
    </MuiAccordion>
  );
};

export default Accordion;
