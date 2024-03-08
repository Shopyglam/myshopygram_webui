import { MSButton } from "@/components/Shared/button/page";
import { Button } from "@mui/material";

export default function Inventorys() {
  return (
    <>
      <div className="max-w-lg mx-auto my-8 p-6 bg-white rounded-lg shadow-md">
        <div className="mb-4 font-semibold">Color - Blue</div>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-sm">1Y-2Y</div>
            <div className="flex space-x-2">
              <Button className="bg-gray-200 text-black">-</Button>
              <div className="px-4 py-2 text-sm border">1</div>
              <Button className="bg-gray-200 text-black">+</Button>
            </div>
          </div>
          <div className="border-t my-4" />
          <div className="flex justify-between items-center">
            <div className="text-sm">2Y-3Y</div>
            <div className="flex space-x-2">
              <Button className="bg-gray-200 text-black">-</Button>
              <div className="px-4 py-2 text-sm border">1</div>
              <Button className="bg-gray-200 text-black">+</Button>
            </div>
          </div>
          <div className="border-t my-4" />
          <div className="flex justify-between items-center">
            <div className="text-sm">18Y & Above</div>
            <div className="flex space-x-2">
              <Button className="bg-gray-200 text-black">-</Button>
              <div className="px-4 py-2 text-sm border">1</div>
              <Button className="bg-gray-200 text-black">+</Button>
            </div>
          </div>
        </div>
        <div className="border-t my-4" />
        <div className="mt-6">
          <MSButton text="Save" className="w-full rounded-full bgPurple" />
        </div>
      </div>
    </>
  );
}
