"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import API from "@/lib/api";

export default function ShopsPage() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await API.get("/shops");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete shop?")) return;

    await API.delete(`/shops/${id}`);
    fetchData();
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Shops</h1>

        <Link
          href="/shops/add"
          className="bg-[#22d3ee] text-white px-4 py-2 rounded"
        >
          + Add Shop
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full table-fixed">

          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-4 w-[40%]">Shop</th>
              <th className="p-4 w-[30%]">Location</th>
              <th className="p-4 w-[15%]">Status</th>
              <th className="p-4 w-[15%] text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((s) => (
              <tr key={s._id} className="border-t">

                <td className="p-4 font-medium">{s.name}</td>

                <td className="p-4 text-gray-600">
                  {s.location || "—"}
                </td>

                <td className="p-4">
                  <span className={`px-2 py-1 text-sm rounded ${
                    s.status === "active"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}>
                    {s.status}
                  </span>
                </td>

                <td className="p-4 text-right space-x-2">
                  <Link href={`/shops/edit/${s._id}`} className="text-blue-500">
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(s._id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}