import CardProduct from "@/app/component/CardProduct";
import React from "react";

export default function product() {
  return (
    <div className="grid gap-x-2 gap-y-8 grid-cols-4">
      <CardProduct/>
      <CardProduct/>
      <CardProduct/>
      <CardProduct/>
    </div>
  )
}
