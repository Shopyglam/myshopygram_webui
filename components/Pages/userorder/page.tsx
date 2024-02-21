'use client';
import Card from "@mui/material/Card";
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import styles from "./style.module.css"

interface DynamicUserOrderProps {
    orderImg?: string;
    date?: string;
    name?: string;
    description?: string;
    size?: string;
    quantity?: string;
    orderStatus?: string;
    onClick?: () => void;
}
const orderNavigate = () => {
};
const goToProduct = () => {
};
export const UserOrder: React.FC<DynamicUserOrderProps> = (
    {
        orderImg = 'shopyglam',
        date = "Jan 01 2024",
        name = 'Order',
        description = 'The Good Product',
        size = "XL",
        quantity = "10",
        orderStatus = "ORDERED",
        onClick = () => { },
    }) => {
    return (
        <>
            <div>
                <Card
                    className="p-3 hover:bg-gray-50 cursor-pointer"
                >
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container spacing={2.5}>
                            <Grid item xs={3.5}>
                                <img src={orderImg}
                                    alt="Shopyglam"
                                    onClick={goToProduct}
                                    className={styles.orderImage}
                                />
                            </Grid>
                            <Grid item xs={8.5} className="fs-14">
                                <div onClick={orderNavigate}>
                                    <Grid item xs>
                                        <strong>
                                            {date}
                                        </strong>
                                        <br />
                                        <strong>
                                            {name}
                                        </strong>
                                        <p className="msGrayColor">
                                            {description}
                                        </p>
                                        <Grid container spacing={1}>
                                            <Grid item xs={6}>
                                                <span className="msGrayColor">Size : </span>
                                                <strong> {size}</strong>
                                            </Grid>
                                            <Grid item xs={6}>
                                                <span className="msGrayColor]"> Qty :  </span>
                                                <strong> {quantity} </strong>
                                            </Grid>
                                        </Grid>
                                        <p className={styles.orderStatus}>
                                            {orderStatus}
                                        </p>
                                    </Grid>
                                </div>
                            </Grid>
                        </Grid>
                    </Box>
                </Card>
            </div>
        </>
    );
}