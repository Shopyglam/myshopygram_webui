import {
  SELLER_REGISTRATION, FOLLOWERS, MY_SHOP, MANAGE_PRODUCTS, MANAGE_INVENTORY, MANAGE_POST,
  ORDERS, SELLER_REPORT, SELLER_PAYMENT, DISPUTE, RESELLER_PRODUCT, RESELLER_COMMISSION,
  PICKUP_ADDRESS, WATCH_AND_LEARN, AFFILIATED_PRODUCT, USER, MYACCOUNT, EXPRLORE, BAG,
  NOTIFICATION, KYC, BANKDETAIL, SHOPCREATED, TERMS_AND_CONDITION, FAQS
} from '../core/routes'


// Account Navigation
export const accountPage = "My Account"
export const following = "Following";
export const likes = "Likes";
export const wishlist = "Wishlist";
export interface AccountTab {
  id: string;
  name: string;
}

export const myAccountPage: AccountTab[] = [
  { id: '1', name: 'Orders' },
  { id: '2', name: 'Address' },
  { id: '3', name: 'Payments' },
  { id: '4', name: 'About Us' },
  { id: '5', name: 'Contact Us' },
];

//  Setting Navigation
export interface SettingTabs {
  id: string;
  name: string;
}

export const settingPage: SettingTabs[] = [
  { id: '1', name: 'Terms and Conditions' },
  { id: '2', name: 'Privacy Policy' },
  { id: '3', name: 'Support' },
  { id: '4', name: 'FAQs' },
  { id: '5', name: 'Returns & Refunds Policy' },
  { id: '6', name: 'Shipping-and-delivery' },
  { id: '7', name: 'Log-out' },
  { id: '8', name: 'Cancel' },
];

// seller dashboard  Navigation
export const dashboardPage = "My Account"
export const products = "Products";
export const posts = "Posts";
export const followers = "Followers";
export interface DashboardTab {
  id: string;
  name: string;
  path: string;
}

export const sellerDashboardPage: DashboardTab[] = [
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

// Orders Tabs
export interface OrderTabs {
  id: string;
  label: string;
}

export const ordersTabs: OrderTabs[] = [
  { id: '1', label: 'All' },
  { id: '2', label: 'Ordered' },
  { id: '3', label: 'Accepted' },
  { id: '4', label: 'Ready' },
  { id: '5', label: 'Shipped' },
  { id: '6', label: 'Delivered' },
  { id: '7', label: 'Cancelled' },
  { id: '8', label: 'Failed' },
  { id: '9', label: 'Undelivered' },
  { id: '10', label: 'Return Requested' },
  { id: '11', label: 'Return Approved' },
  { id: '12', label: 'Return Shipped' },
  { id: '13', label: 'Return Received' },
  { id: '14', label: 'Refunded' },
]