import {
    MY_SHOP, MANAGE_PRODUCTS, MANAGE_INVENTORY, MANAGE_POST, ORDERS, SELLER_REPORT, SELLER_PAYMENT,
    DISPUTE, RESELLER_PRODUCT, RESELLER_COMMISSION, PICKUP_ADDRESS, WATCH_AND_LEARN, TERMS_AND_CONDITION,
    FAQS, USER_ORDER, USER_ADDRESS, USER_PAYMENT, ABOUT_US, CONTACT_US, PRIVACY_POLICY,
    SUPPORT, RETURN_REFUND_POLICY, SHIPPING_AND_DELIVERY,
} from './routes'
import { NavigateTabData, SettingTabs } from './interface/navigation'
import { FooterTabs } from './interface/footer'

// Seller Page

export const sellerDashboardPage: NavigateTabData[] = [
    { id: '1', name: 'My Shop', path: MY_SHOP },                     // Page Pending
    { id: '2', name: 'Products', path: MANAGE_PRODUCTS },
    { id: '3', name: 'Inventory', path: MANAGE_INVENTORY },
    { id: '4', name: 'Manage Post', path: MANAGE_POST },
    { id: '5', name: 'Orders', path: ORDERS },
    { id: '6', name: 'Sales Report', path: SELLER_REPORT },
    { id: '7', name: 'Payment', path: SELLER_PAYMENT },
    { id: '8', name: 'Dispute', path: DISPUTE },
    { id: '9', name: 'Reseller Products', path: RESELLER_PRODUCT },
    { id: '10', name: 'Reseller Commission', path: RESELLER_COMMISSION },            // Page Pending
    { id: '11', name: 'Pickup Address', path: PICKUP_ADDRESS },
    { id: '12', name: 'Watch and learn', path: WATCH_AND_LEARN },
    { id: '13', name: 'FAQs', path: FAQS },
    { id: '14', name: 'Terms & Conditions', path: TERMS_AND_CONDITION },
];

// Account Page

export const myAccountPage: NavigateTabData[] = [
    { id: '1', name: 'Orders', path: USER_ORDER },
    { id: '2', name: 'Address', path: USER_ADDRESS },
    { id: '3', name: 'Payments', path: USER_PAYMENT },
    { id: '4', name: 'About Us', path: ABOUT_US },
    { id: '5', name: 'Contact Us', path: CONTACT_US },
];

//  Setting Page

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

// Account Navigation
export const accountPage = "My Account"
export const following = "Following";
export const likes = "Likes";
export const wishlist = "Wishlist";

// seller dashboard  Navigation
export const dashboardPage = "Dashboard"
export const products = "Products";
export const posts = "Posts";
export const followers = "Followers";




//  Left navigation's

export const feedSettingPage: SettingTabs[] = [
    { id: '8', name: 'About Us' },
    { id: '9', name: 'Contact Us' },
    { id: '1', name: 'Terms and Conditions' },
    { id: '2', name: 'Privacy Policy' },
    { id: '3', name: 'Support' },
    { id: '4', name: 'FAQs' },
    { id: '5', name: 'Returns & Refunds Policy' },
    { id: '6', name: 'Shipping-and-delivery' },
    { id: '7', name: 'Log-out' },
];

// Footer Page

export const learnMore: FooterTabs[] = [
    { id: 1, title: 'About Us',path: ABOUT_US },
    { id: 2, title: 'Become a seller', path: '' },
    { id: 3, title: 'Help Center', path: SUPPORT },
    { id: 4, title: 'Contact Us',  path: CONTACT_US },
    { id: 5, title: 'FAQ', path: FAQS },
]
export const legal: FooterTabs[] = [
    { id: 1, title: 'Terms of Condition', path: TERMS_AND_CONDITION },
    { id: 2, title: 'Privacy Policy', path: PRIVACY_POLICY},
    { id: 3, title: 'Shipping & Delivery', path: SHIPPING_AND_DELIVERY },
    { id: 4, title: 'Returns & Refund Policy', path: RETURN_REFUND_POLICY },
]