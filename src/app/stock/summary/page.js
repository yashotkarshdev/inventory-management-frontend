"use client";

import { useEffect, useState } from "react";
import API from "@/lib/api";

export default function StockSummary() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await API.get("/stock/summary");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      <h1 className="text-2xl font-bold mb-6">
        Stock Summary
      </h1>

      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full table-fixed">

          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-4 w-[40%]">Product</th>
              <th className="p-4 w-[30%]">Shop</th>
              <th className="p-4 w-[30%]">Available</th>
            </tr>
          </thead>

          <tbody>
            {data.map((s, i) => (
              <tr key={i} className="border-t">

                {/* PRODUCT */}
                <td className="p-4 flex items-center gap-3">
                  <img
                    src={s.product.image}
                    className="w-10 h-10 rounded"
                  />
                  {s.product.name}
                </td>

                {/* SHOP */}
                <td className="p-4">{s.shop.name}</td>

                {/* TOTAL */}
                <td className="p-4 font-bold">
                  <span className={
                    s.total < 0
                      ? "text-red-500"
                      : "text-green-600"
                  }>
                    {s.total}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}