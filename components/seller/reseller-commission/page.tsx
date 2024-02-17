import { Table, TableBody, TableCell, TableRow } from "@mui/material";

/**
 * v0 by Vercel.
 * @see https://v0.dev/t/tFpiXkA0TMy
 * Documentation: https://v0.dev/docs#integrating-generated-code-into-your-nextjs-app
 */
export default function ResellerCommission() {
    return (
      <div className="bg-white p-6">
        <div className="flex items-center justify-between border-b pb-4">
          <h1 className="text-xl font-semibold">Affiliate Commission</h1>
          <span className="text-xl font-semibold">₹0</span>
        </div>
        <div className="mt-4 mb-6">
          <h2 className="text-lg font-medium">Total Commissions</h2>
        </div>
        <div className="flex flex-col items-center justify-center">
          <div className="flex justify-between w-full pb-2 border-b">
            <span className="text-sm font-semibold fs-16">Order#</span>
            <span className="text-sm font-semibold fs-16">Date</span>
            <span className="text-sm font-semibold fs-16">Commission</span>
            <span className="text-sm font-semibold fs-16">Earning</span>
            
          </div>

          <Table className={`w-full}`}>
          <TableBody className="w-full">
            <TableRow>
              <TableCell className="fs-16">7843-111681-3569</TableCell>
              <TableCell className="fs-16">19 Jan 24</TableCell>
              <TableCell className="fs-16">₹297.00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="fs-16">7843-624369-9958</TableCell>
              <TableCell className="fs-16">17 Jan 24</TableCell>
              <TableCell className="fs-16">₹554.00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="fs-16">7843-651953-3029</TableCell>
              <TableCell className="fs-16">17 Jan 24</TableCell>
              <TableCell className="fs-16">₹416.00</TableCell>
            </TableRow>
          </TableBody>
        </Table>
          {/* <div className="flex flex-col items-center justify-center py-10">
            <img
              alt="No Data"
              className="mb-4"
              height="120"
              src="/placeholder.svg"
              style={{
                aspectRatio: "120/120",
                objectFit: "cover",
              }}
              width="120"
            />
            <p className="text-lg font-medium">No Found !</p>
            <p className="text-sm text-gray-500">Data Not Available!</p>
          </div> */}
        </div>
      </div>
    )
  }
  
  