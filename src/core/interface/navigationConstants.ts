import {
    SELLER_REGISTRATION, FOLLOWERS, MY_SHOP, MANAGE_PRODUCTS, MANAGE_INVENTORY, MANAGE_POST,
    ORDERS, SELLER_REPORT, SELLER_PAYMENT, DISPUTE, RESELLER_PRODUCT, RESELLER_COMMISSION,
    PICKUP_ADDRESS, WATCH_AND_LEARN, AFFILIATED_PRODUCT, USER, MYACCOUNT, EXPRLORE, BAG,
    NOTIFICATION, KYC, BANKDETAIL, SHOPCREATED, TERMS_AND_CONDITION, FAQS, USER_PROFILE, USER_ORDER,
    USER_ADDRESS, USER_PAYMENT, ABOUT_US, CONTACT_US, PRIVACY_POLICY, SUPPORT, RETURN_REFUND_POLICY,
    SHIPPING_AND_DELIVERY,
} from '../routes'
import { NavigateTabData } from './interfaces'


export const sellerDashboardPage: NavigateTabData[] = [
    { id: '1', name: 'My Shop', path: '' },                     // Page Pending
    { id: '2', name: 'Products', path: MANAGE_PRODUCTS },
    { id: '3', name: 'Inventory', path: MANAGE_INVENTORY },
    { id: '4', name: 'Manage Post', path: MANAGE_POST },
    { id: '5', name: 'Orders', path: ORDERS },
    { id: '6', name: 'Sales Report', path: SELLER_REPORT },
    { id: '7', name: 'Payment', path: SELLER_PAYMENT },
    { id: '8', name: 'Dispute', path: DISPUTE },
    { id: '9', name: 'Reseller Products', path: RESELLER_PRODUCT },
    { id: '10', name: 'Reseller Commission', path: '' },            // Page Pending
    { id: '11', name: 'Pickup Address', path: PICKUP_ADDRESS },
    { id: '12', name: 'Watch and learn', path: WATCH_AND_LEARN },
    { id: '13', name: 'FAQs', path: FAQS },
    { id: '14', name: 'Terms & Conditions', path: TERMS_AND_CONDITION },
];

export const myAccountPage: NavigateTabData[] = [
    { id: '1', name: 'Orders', path: USER_ORDER },
    { id: '2', name: 'Address', path: USER_ADDRESS },
    { id: '3', name: 'Payments', path: USER_PAYMENT },
    { id: '4', name: 'About Us', path: ABOUT_US },
    { id: '5', name: 'Contact Us', path: CONTACT_US },
];

export const settingPage: NavigateTabData[] = [
    { id: '1', name: 'Terms and Conditions', path: TERMS_AND_CONDITION },
    { id: '2', name: 'Privacy Policy', path: PRIVACY_POLICY },
    { id: '3', name: 'Support', path: SUPPORT },
    { id: '4', name: 'FAQs', path: FAQS },
    { id: '5', name: 'Returns & Refunds Policy', path: RETURN_REFUND_POLICY },
    { id: '6', name: 'Shipping-and-delivery', path: SHIPPING_AND_DELIVERY },
    { id: '7', name: 'Log-out', path: '' },
    { id: '8', name: 'Cancel', path: '' },
];