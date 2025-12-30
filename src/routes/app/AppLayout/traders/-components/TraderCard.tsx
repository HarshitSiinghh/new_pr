interface Props {
  trader: {
    name: string;
    email: string;
    broker: string;
    balance: string;
    trades: number;
    kyc: string;
    status: string;
  };
}

export default function TraderCard({ trader }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 space-y-2 w-full">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">{trader.name}</h3>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            trader.status === "Active"
              ? "bg-blue-100 text-blue-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {trader.status}
        </span>
      </div>

      <p className="text-sm text-gray-600">{trader.email}</p>
      <p className="text-sm">
        <span className="text-gray-500">Broker:</span> {trader.broker}
      </p>
      <p className="text-sm">
        <span className="text-gray-500">Balance:</span> {trader.balance}
      </p>
      <p className="text-sm">
        <span className="text-gray-500">Trades:</span> {trader.trades}
      </p>

      <span
        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
          trader.kyc === "Verified"
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
        }`}
      >
        KYC {trader.kyc}
      </span>

      <div className="flex gap-3 pt-2">
        <button className="flex-1 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm  transition">
          View
        </button>
        {trader.status === "Active" ? (
          <button className="flex-1 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-400  text-white text-sm  transition">
            Block
          </button>
        ) : (
          <button className="flex-1 py-2 rounded-lg bg-gradient-to-r from-red-400 to-rose-400 text-white text-sm  transition">
            Activate
          </button>
        )}
      </div>
    </div>
  );
}
