import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { Product } from "@/types/product";

export async function GET() {
  const filePath = path.join(process.cwd(), "data", "products.json");
  const jsonData = fs.readFileSync(filePath, "utf-8");
  const products: Product[] = JSON.parse(jsonData);

  return NextResponse.json(products);
}
