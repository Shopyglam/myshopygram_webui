import React from 'react';
import returnRefundsData from '../../../../data/returnRefundsPolicy.json';
import SubHeader from '../../../../components/Shared/subheader/page';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import styles from './style.module.css'
import { returnRefund } from '../../../../core/constant';
import { Metadata } from 'next';
import { siteMetadata } from '@/data/siteMetadata';

const pageTitle = 'Return, Refunds And Replacement Policy';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

type DataItem = {
    introduction: string;
    subPoint: string
    subIntroFirst: string
};

interface Data {
    data: DataItem[];
}

const ReturnRefundsPolicy: React.FC<Data> = () => {
    if (!returnRefundsData || !Array.isArray(returnRefundsData)) {
        return <div>No data available</div>;
    }

    return (
        <>
            <SubHeader title={returnRefund}/>
            <div className='p-3 fs-14'>
                {returnRefundsData.map((item, index) => (
                    <div key={index} className='text-justify'>
                        <p className='mb-3 indent-8'>{item.introduction}</p>
                        <strong className='mb-3'>{item.point}</strong>
                        <p className='mb-3'>{item.introFirst}</p>
                        <p className='mb-3'>{item.introSecond}</p>
                        <p className='mb-3'>{item.introThird}
                            <strong className='underline decoration-1'>{item.appLink}</strong>
                        </p>
                        <p className='mb-3'>{item.introFourth}</p>
                        <span className='mb-3'>{item.introFifth}</span>
                        {
                            item.firstTableData?.map((tableData, tableIndex) => (
                                <TableContainer key={tableIndex}>
                                    <Table className={styles.tableBorder}>
                                        <TableHead >
                                            <TableRow>
                                                <TableCell className={styles.tableBorder}>
                                                    <strong className='flex justify-center text-center'>
                                                        {tableData.tableHeadFirst}
                                                    </strong>
                                                </TableCell>
                                                <TableCell className={styles.tableBorder}>
                                                    <strong className='flex justify-center'>
                                                        {tableData.tableHeadSecond}
                                                    </strong>
                                                </TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody >
                                            <TableRow>
                                                <TableCell className={styles.tableBorder} rowSpan={4}>
                                                    {tableData.ProductInfo}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell className={styles.tableBorder}>
                                                    {tableData.ProductDeli}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell className={styles.tableBorder}>
                                                    {tableData.productColor}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell className={styles.tableBorder}>
                                                    {tableData.productCheck}
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                        <TableBody>
                                            <TableRow >
                                                <TableCell className={styles.tableBorder} rowSpan={4}>
                                                    {tableData.productQuality}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow >
                                                <TableCell className={styles.tableBorder}>
                                                    {tableData.productDirty}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell className={styles.tableBorder}>
                                                    {tableData.productBroken}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell className={styles.tableBorder}>
                                                    {tableData.productTorn}
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                        <TableBody>
                                            <TableRow>
                                                <TableCell className={styles.tableBorder} rowSpan={3}>
                                                    {tableData.productStatus}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell className={styles.tableBorder}>
                                                    {tableData.productMissing}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell className={styles.tableBorder}>
                                                    {tableData.productQuantity}
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            ))
                        }{
                            item.SecondTableData?.map((secondData, subTableIndex) => (
                                <div>
                                    <TableContainer>
                                        <Table>
                                            <TableHead >
                                                <TableRow>
                                                    <TableCell className={styles.tableBorder}>
                                                        <strong className='flex justify-center text-center'>
                                                            {secondData.refundType}
                                                        </strong>
                                                    </TableCell>
                                                    <TableCell className={styles.tableBorder}>
                                                        <strong className='flex justify-center text-center'>
                                                            {secondData.refundTime}
                                                        </strong>
                                                    </TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody >
                                                <TableRow>
                                                    <TableCell className={styles.tableBorder}>
                                                        {secondData.trnsType}
                                                    </TableCell>
                                                    <TableCell className={styles.tableBorder}>
                                                        {secondData.returnDay}
                                                    </TableCell>
                                                </TableRow>
                                            </TableBody>
                                            <TableBody >
                                                <TableRow>
                                                    <TableCell className={styles.tableBorder}>
                                                        {secondData.DelivRefundType}
                                                    </TableCell>
                                                    <TableCell className={styles.tableBorder}>
                                                        {secondData.bankReturn}
                                                    </TableCell>
                                                </TableRow>
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </div>
                            ))
                        }
                        <p>{item.tableCaption}</p>
                        {
                            item.pointsList?.map((subItem, subIndex) => (
                                <div className='mb-3' key={subIndex}>
                                    <strong>{`${String.fromCharCode(97 + subIndex)}.`}</strong>{" "} {subItem.subPoint}
                                </div>
                            ))
                        }
                        <p className='mb-3'>{item?.subIntroFirst}</p>
                        <p className='mb-3'>{item?.subIntroSecond}</p>
                        <p className='mb-3'>{item?.subKey}</p>
                        {
                            item.subPontData?.map((data, sunSubIndex) => (
                                <div className='mb-3' key={sunSubIndex}>
                                    <strong>{`${String.fromCharCode(98 + sunSubIndex - 1)}.`}</strong>{" "} {data.subPointList}
                                </div>
                            ))
                        }
                        <p className='mb-3'>{item?.descData}</p>
                    </div>
                ))}
            </div>
        </>
    );
};

export default ReturnRefundsPolicy;