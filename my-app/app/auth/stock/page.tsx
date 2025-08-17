import React, { Component, useState } from "react";
import { getStock } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { DeleteButton, EditButton } from "@/app/component/buttons";


const StockForm = async () => {
  const stock = await getStock();

  return (
    <div className="text-center">
      <h1
        className="m-8 text-5xl font-bold"
        style={{ fontSize: "50px", textTransform: "uppercase" }}
      >
        Product STOCK
      </h1>

      <div className="tooltip" data-tip="Create">
        <a href="/auth/create">
          <button className="btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </button>
        </a>
      </div>

      <div className="flex flex-col px-2 py-2">
        <div>
          <table className=" w-full text-center whitespace-nowrap">
            <thead>
              <tr>
                <th className="px-3 py-6 font-medium text-gray-700 text-sm">
                  {" "}
                  #{" "}
                </th>
                <th className="px-3 py-6 font-medium text-gray-700 text-sm">
                  {" "}
                  Product Name{" "}
                </th>
                <th className="px-3 py-6 font-medium text-gray-700 text-sm">
                  {" "}
                  Price{" "}
                </th>
                <th className="px-3 py-6 font-medium text-gray-700 text-sm">
                  {" "}
                  Remain{" "}
                </th>
                <th className="px-3 py-6 font-medium text-gray-700 text-sm">
                  {" "}
                  Created At{" "}
                </th>
                <th className="px-3 py-6 font-medium text-gray-700 text-sm">
                  {" "}
                  Actions{" "}
                </th>
              </tr>
            </thead>
            <tbody>
              {stock.map((stock, index) => (
                <tr key={stock.id} className="bg-white border-b">
                  <td className="px-3 py-6 font-medium text-gray-700 text-sm">
                    {index + 1}
                  </td>
                  <td className="px-3 py-6 font-medium text-gray-700 text-sm">
                    {stock.productname}
                  </td>
                  <td className="px-3 py-6 font-medium text-gray-700 text-sm">
                    {stock.price}
                  </td>
                  <td className="px-3 py-6 font-medium text-gray-700 text-sm">
                    {stock.remain}
                  </td>
                  <td className="px-3 py-6 font-medium text-gray-700 text-sm">
                    {formatDate(stock.createdAt.toString())}
                  </td>
                  <td className="px-3 py-6 font-medium text-gray-700 text-sm flex justify-center">
                    <EditButton id ={stock.id}/>
                    <DeleteButton id ={stock.id}/>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default StockForm;
