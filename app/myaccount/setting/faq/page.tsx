import React from 'react';
import SubHeader from "../../../../components/Shared/subheader/page";
import faqData from "../../../../data/faqData.json"
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { MSLOGO } from '../../../../core/constant';
import styles from './style.module.css'
import { Faqs } from '../../../../core/constant';
import { Metadata } from 'next';
import { siteMetadata } from '@/data/siteMetadata';

const pageTitle = 'FAQ page';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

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
            <SubHeader title={Faqs}/>       
            <div className='p-3 fs-14'>
                <div className={styles.logo}>                 
                    <img src={MSLOGO}/>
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