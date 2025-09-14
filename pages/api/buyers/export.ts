import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";
import Papa from "papaparse";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const buyers = await prisma.buyer.findMany({}); // Optionally apply filters

  const csv = Papa.unparse(buyers);

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=buyers.csv");
  res.status(200).send(csv);
}
