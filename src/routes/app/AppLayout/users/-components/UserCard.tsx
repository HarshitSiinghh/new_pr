interface Props {
  user: {
    name: string;
    email: string;
    role: string;
    status: string;
  };
}

export default function UserCard({ user }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 space-y-2 w-full">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">{user.name}</h3>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            user.status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {user.status}
        </span>
      </div>

      <p className="text-sm text-gray-600">{user.email}</p>
      <p className="text-sm">
        <span className="text-gray-500">Role:</span> {user.role}
      </p>

      <div className="flex gap-3 pt-2">
        <button className="flex-1 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm  transition">
          View
        </button>
        <button className="flex-1 py-2 rounded-lg bg-gray-100 text-sm hover:bg-gray-200 transition">
          Edit
        </button>
      </div>
    </div>
  );
}
