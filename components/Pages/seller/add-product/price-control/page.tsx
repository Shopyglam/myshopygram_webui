import { MSButton } from "@/components/Shared/button/page";
import { Button, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

export default function PriceControl() {
  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-lg font-semibold">Price Control</h2>
      <p className="text-sm text-gray-600">Color - Blue</p>
      <div className="mt-4">
        <Table>
          <TableHead className="bgSoftPeach">
            <TableRow>
              <TableCell>Size</TableCell>
              <TableCell>MRP</TableCell>
              <TableCell>Selling Price</TableCell>
              <TableCell>GST</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>1Y-2Y</TableCell>
              <TableCell>500</TableCell>
              <TableCell>350</TableCell>
              <TableCell>GST 5%</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>2Y-3Y</TableCell>
              <TableCell>500</TableCell>
              <TableCell>350</TableCell>
              <TableCell>GST 5%</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>18Y & Above</TableCell>
              <TableCell>500</TableCell>
              <TableCell>350</TableCell>
              <TableCell>GST 5%</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
      <div className="mt-6 flex justify-end">
        <MSButton text="Next" className="rounded-full w-1/2 bgPurple"/>
      </div>
    </div>
  );
}
