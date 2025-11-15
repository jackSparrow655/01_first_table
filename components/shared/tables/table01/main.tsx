"use client";

import { useState } from "react";
import { DataTable } from "./DataTable";
import { generateFromTemplate } from "@/lib/utils";
import { columns } from "./Columns";

export type Product = {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
};

const sample: Product = {
  id: 0,
  name: "",
  price: 0,
  inStock: false,
};

const main = () => {
  const [data, setData] = useState<Product[]>(() =>
    generateFromTemplate<Product>(50, sample)
  );
  return <DataTable data={data} columns={columns} />;
};

export default main;
