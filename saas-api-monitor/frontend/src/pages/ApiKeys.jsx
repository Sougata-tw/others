import { useEffect, useState } from "react";
import authenticatedAxios from "../services/api";
import ProtectedLayout from "../components/ProtectedLayout";
import Modal from "../components/Modal";

export default function ApiKeys() {
  const [keys, setKeys] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  useEffect(() => {
    console.log("Fetching API keys with token:", localStorage.getItem("token"));
    authenticatedAxios.get("/apikeys").then((res) => {
      console.log("API keys response:", res.data);
      setKeys(res.data.apiKeys);
    });
  }, []);

  const generateKey = async () => {
    const { data } = await authenticatedAxios.post("/apikeys",{
      name: newKeyName
    });
    setKeys([...keys, data]);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">API Keys</h1>

      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-indigo-600 text-white px-4 py-2 rounded mb-4"
      >
        Generate New Key
      </button>

      <div className="bg-white shadow rounded-xl p-6">
        {keys?.map((key) => (
          <div
            key={key._id}
            className="border-b py-2 flex justify-between"
          >
            <span className="font-mono">{key.name}: <span></span></span>
          </div>
        ))}
      </div>
      {isModalOpen && (
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={generateKey}>
          <h2 className="text-xl font-bold mb-4">New API Key for</h2>
          <input type="text" value={newKeyName} onChange={(e) => setNewKeyName(e.target.value)} className="border p-2 w-full mb-4"/>
        </Modal>)}
    </div>
  );
}
