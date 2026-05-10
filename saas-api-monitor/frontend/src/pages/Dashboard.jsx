import { useEffect, useState } from "react";
import authenticatedAxios from "../services/api";
import ProtectedLayout from "../components/ProtectedLayout";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    authenticatedAxios.get("/usage/me",{
      headers: {
        "x-api-key":"glow_live_e39b294707d888eaa75b3df111380ddc"
      }
    }).then((res) => {
      console.log("res.data", res.data);
      setData(res.data);
    });
  }, []);

  if (!data) return <p className="p-6">Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-gray-500 text-sm">Current Plan</h2>
          <p className="text-xl font-semibold">{data.plan}</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-gray-500 text-sm">Daily Limit</h2>
          <p className="text-xl font-semibold">{data.dailyLimit}</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-gray-500 text-sm">Today's Usage</h2>
          <p className="text-xl font-semibold">
            {data.todaysUsage} / {data.dailyLimit}
          </p>
        </div>

      </div>
    </div>
  );
}
