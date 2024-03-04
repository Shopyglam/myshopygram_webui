'use client';
import Typography from "@mui/material/Typography";

// let listOfAddress = [
//   {
//     "address": {
//       "street": "123 Main Street",
//       "city": "Cityville",
//       "state": "Stateville",
//       "postalCode": "12345",
//       "country": "Countryland",
//       "Contact": "999999999"
//     }
//   },
// ]
interface contentData {
//   address: {
//     road: string;
//     city: string;
//     area: string;
//     // country: string;
//     pincode: string;
//     phoneNo: string; 
//   };
}
interface DynamicCardProps {
  onClick?: () => void;
  color?: "inherit" | "primary" | "secondary";
  variant?: "h5" | "body2";
  size?: "small" | "medium" | "large";
  className?: string;
  content?: any;
  action?: string;
  FlatNo?: string;
  Contact?: string;
}


export const AddressListCard : React.FC<DynamicCardProps> = ({
  onClick = () => { },
  color = 'primary',
  variant = 'body2',
  size = 'medium',
  className ='',
  content ='',
  action = '',
  FlatNo ='',
  Contact = ''

}) =>{
  return (
    <>
      {content ? content.map((data: any) => (
        <div
          className={`${className} my-8 border-2 border-solid border-gray-300`}
          color={color}
          key={data?.pincode}
        >
          <div>
            <div className="m-4 overflow-hidden break-words">
              {/* {!action ? <strong className="mt-2">Approved</strong> : ''} */}
              {/* {!action ? <strong className="mt-2 float-right text-blue-500">Edit</strong> : ''} */}
              <div className="flex justify-between">
              <p className="font-bold fs-18 mt-1 mb-4">Delivery Address</p> 
                <p className="float-right fs-18 cursor-pointer"> {action}</p>
              </div>
              <p className="fs-16 overflow-auto">
                 {data?.road}{data?.city},
                 {data?.area},
                 {data?.pincode}
              </p>
              <Typography>
                <span> {Contact}</span> : {data?.phoneNo}
              </Typography>
            </div>
          </div>
        </div>
      )) : ''}
    </>
  );
}
