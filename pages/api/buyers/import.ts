import { NextApiRequest, NextApiResponse } from "next";
import Papa from "papaparse";
import { prisma } from "@/lib/prisma";
import { buyerSchema } from "@/lib/validators/buyer";
import { Prisma } from "@prisma/client";
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const csvContent = req.body.csvFileContent; // The CSV content sent from frontend

  const result = Papa.parse(csvContent, { header: true });
  const errors = [];
  const validRows = [];

  for (const row of result.data as any[]) {
    const parsed = buyerSchema.safeParse(row);
    if (!parsed.success) {
      errors.push({ row, error: parsed.error.format() });
    } else {
      validRows.push(parsed.data);
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  await prisma.$transaction(
    validRows.map((row) =>
      prisma.buyer.create({ data: row as Prisma.BuyerCreateInput })
    )
  );

  res.status(200).json({ success: true });
}
