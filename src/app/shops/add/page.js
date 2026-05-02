"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import API from "@/lib/api";

export default function AddShop() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    location: "",
    status: "active",
  });

  const submit = async (e) => {
    e.preventDefault();

    await API.post("/shops", form);

    router.push("/shops");
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen flex justify-center">
      <div className="bg-white p-6 rounded-xl w-full max-w-lg">

        <h2 className="text-xl font-bold mb-4">Add Shop</h2>

        <form onSubmit={submit} className="space-y-4">

          <input
            placeholder="Shop Name"
            className="border p-2 w-full"
            onChange={(e)=>setForm({...form,name:e.target.value})}
          />

          <input
            placeholder="Location"
            className="border p-2 w-full"
            onChange={(e)=>setForm({...form,location:e.target.value})}
          />

          <select
            className="border p-2 w-full"
            onChange={(e)=>setForm({...form,status:e.target.value})}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <button className="bg-cyan-500 text-white px-4 py-2">
            Save
          </button>

        </form>
      </div>
    </div>
  );
}