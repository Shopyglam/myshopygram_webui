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
  // { id: '8', name: 'Cancel' },
 
];

// seller dashboard  Navigation
export const dashboardPage = "My Account"
export const products = "Products";
export const posts = "Posts";
export const followers = "Followers";
export interface DashboardTab {
  id: string;
  name: string;
}

export const sellerDashboardPage: DashboardTab[] = [
  { id: '1', name: 'My Shop' },
  { id: '2', name: 'Products' },
  { id: '3', name: 'Inventory' },
  { id: '4', name: 'Manage Post' },
  { id: '5', name: 'Orders' },
  { id: '6', name: 'Sales Report' },
  { id: '7', name: 'Payment' },
  { id: '8', name: 'Dispute' },
  { id: '9', name: 'Reseller Products' },
  { id: '10', name: 'Reseller Commission' },
  { id: '11', name: 'Pickup Address' },
  { id: '12', name: 'Watch and learn' },
  { id: '13', name: 'FAQs' },
  { id: '14', name: 'Terms & Conditions' },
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