import TraderCard from "./TraderCard";

type Trader = {
  id: number;
  name: string;
  email: string;
  broker: string;
  balance: string;
  trades: number;
  kyc: string;
  status: string;
};

type Props = {
  traders: Trader[];
};

export default function TradersTable({ traders }: Props) {
  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-auto">
        <div className="lg:max-w-[1440px] md:max-w-[500px] mx-auto w-full  shadow-sm">
          <table className="w-full bg-white rounded-xl text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-3 text-left">Trader</th>
                <th className="px-6 py-3 text-left">Broker</th>
                <th className="px-6 py-3 text-left">Balance</th>
                <th className="px-6 py-3 text-left">Trades</th>
                <th className="px-6 py-3 text-left">KYC</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {traders.map((trader) => (
                <tr key={trader.id} className="border-t border-gray-400">
                  <td className="px-6 py-4 font-medium">
                    {trader.name}
                    <div className="text-xs text-gray-500">{trader.email}</div>
                  </td>
                  <td className="px-6 py-4">{trader.broker}</td>
                  <td className="px-6 py-4">{trader.balance}</td>
                  <td className="px-6 py-4">{trader.trades}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        trader.kyc === "Verified"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {trader.kyc}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        trader.status === "Active"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {trader.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button className="text-blue-600 hover:underline">View</button>
                    {trader.status === "Active" ? (
                      <button className="text-red-600 hover:underline">Block</button>
                    ) : (
                      <button className="text-green-600 hover:underline">Activate</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        <div className="lg:max-w-[1440px] flex flex-col gap-4 md:max-w-[500px] mx-auto w-full">
          {traders.map((trader) => (
            <TraderCard key={trader.id} trader={trader} />
          ))}
        </div>
      </div>
    </>
  );
}
