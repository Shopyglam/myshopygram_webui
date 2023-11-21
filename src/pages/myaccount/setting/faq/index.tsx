import React from 'react';
import SubHeader from "../../../../component/subheader";
import faqData from "../../../../data/faqData.json"
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { goBack } from '../../../../helpers/utilityFunctions';

type DataItem = {
    points: string;
    allQuestion: string;
    question: string;
    ans: string;
};
interface Data {
    data: DataItem[];
}

const FaqPage: React.FC<Data> = () => {
    return (
        <>
            <SubHeader title='FAQ' onBackClick={goBack} />       
            <div className='overflow-auto max-h-screen py-20'>
                <div className='flex justify-center'>                 
                    <img src="../../" alt="shopygram"/>
                </div>
                {faqData.map((item, index) => (
                    <div key={index}>
                        <h3 className='text-2xl font-bold mt-5 underline decoration-2'>{item.points}</h3>
                        {item.allQuestion.map((items, index) => (
                            <div key={index}>
                                <Accordion className='shadow-none my-0'>
                                    <AccordionSummary
                                        className='hover:bg-[#ecebeb]'
                                        expandIcon={<ExpandMoreIcon className='text-black'/>}
                                    >
                                        <Typography>
                                            <strong className='fs-14 border-radius: 0px;'>
                                                {items.question}
                                            </strong>
                                        </Typography>
                                    </AccordionSummary>
                                    <AccordionDetails className='py-2 bg-[#fbfafa]'>
                                        <Typography className='italic py-0 text-justify fs-14'>
                                            {items.ans}
                                        </Typography>
                                    </AccordionDetails>
                                </Accordion>
                                <hr />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </>
    )
}
export default FaqPage;