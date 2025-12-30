import { X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CreateTraderModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 "
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 bg-[#0f0f0f65] flex items-center justify-center p-4">
        <div className="w-full max-w-lg bg-white rounded-xl shadow-lg overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 ">
            <h2 className="text-lg font-semibold">Add New Trader</h2>
            {/* <button onClick={onClose}>
              <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button> */}
          </div>

          {/* Body */}
          <div className="px-6 py-4 space-y-4 max-h-[70vh] overflow-y-auto">

            <div>
              <label className="block text-sm font-medium mb-1">
                Trader Name
              </label>
              <input
                type="text"
                placeholder="John Trader"
                className="w-full rounded-lg bg-gray-100 text-gray-500 text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="trader@email.com"
                className="w-full rounded-lg bg-gray-100 text-gray-500 text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Phone
              </label>
              <input
                type="tel"
                placeholder="+91 9876543210"
                className="w-full rounded-lg bg-gray-100 text-gray-500 text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Assigned Broker
              </label>
              <select className="w-full rounded-lg bg-gray-100 text-gray-500 text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Select Broker</option>
                <option>Alpha Markets</option>
                <option>Prime Trades</option>
                <option>Global FX</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Trading Account ID
              </label>
              <input
                type="text"
                placeholder="MT-458721"
                className="w-full rounded-lg bg-gray-100 text-gray-500 text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Status
              </label>
              <select className="w-full rounded-lg bg-gray-100 text-gray-500 text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Active</option>
                <option>Inactive</option>
                <option>Suspended</option>
              </select>
            </div>

          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 px-6 py-4 ">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-100 text-gray-500 cursor-pointer text-sm hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 cursor-pointer to-indigo-500 text-white text-sm"
            >
              Create Trader
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
