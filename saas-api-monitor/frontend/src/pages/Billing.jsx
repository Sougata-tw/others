import authenticatedAxios from "../services/api";

export default function Billing() {

  const handleUpgrade = async () => {
    const { data } = await authenticatedAxios.post("/billing/checkout");
    window.location.href = data.url;
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Billing</h1>

      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-2">Pro Plan</h2>
        <p className="text-gray-600 mb-4">$29 / month</p>

        <button
          onClick={handleUpgrade}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Upgrade to Pro
        </button>
      </div>
    </div>
  );
}
