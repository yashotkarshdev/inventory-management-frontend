"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import API from "@/lib/api";

export default function EditShop() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    location: "",
    status: "active",
  });

  const [loading, setLoading] = useState(false);

  // 🔥 FETCH SHOP DATA
  useEffect(() => {
    const fetchShop = async () => {
      try {
        const res = await API.get(`/shops/${id}`);
        setForm(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load shop");
      }
    };

    if (id) fetchShop();
  }, [id]);

  // 🔥 UPDATE
  const submit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.put(`/shops/${id}`, form);

      router.push("/shops");

    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen flex justify-center">
      <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow">

        <h2 className="text-xl font-bold mb-5">Edit Shop</h2>

        <form onSubmit={submit} className="space-y-4">

          {/* NAME */}
          <div>
            <label className="text-sm mb-1 block">Shop Name</label>
            <input
              value={form.name}
              className="border p-2 w-full rounded"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
          </div>

          {/* LOCATION */}
          <div>
            <label className="text-sm mb-1 block">Location</label>
            <input
              value={form.location}
              className="border p-2 w-full rounded"
              onChange={(e) =>
                setForm({ ...form, location: e.target.value })
              }
            />
          </div>

          {/* STATUS */}
          <div>
            <label className="text-sm mb-1 block">Status</label>
            <select
              value={form.status}
              className="border p-2 w-full rounded"
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* BUTTON */}
          <div className="flex justify-end">
            <button
              disabled={loading}
              className="bg-[#22d3ee] hover:bg-[#0891b2] text-white px-5 py-2 rounded"
            >
              {loading ? "Updating..." : "Update"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}