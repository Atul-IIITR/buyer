import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";
import { buyerSchema } from "@/lib/validators/buyer";
import type { Buyer } from "@prisma/client";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { id } = req.query;
    const { updatedAt, ...data } = req.body;

    const existing = await prisma.buyer.findUnique({
      where: { id: id as string },
    });
    if (!existing) return res.status(404).json({ error: "Not found" });

    if (
      new Date(updatedAt).getTime() !== new Date(existing.updatedAt).getTime()
    ) {
      return res.status(409).json({ error: "Record changed, please refresh" });
    }

    const parsed = buyerSchema.safeParse(data);
    if (!parsed.success) {
      return res.status(400).json(parsed.error.format());
    }

    const updated = await prisma.buyer.update({
      where: { id: id as string },
      data: parsed.data as Partial<Buyer>,
    });

    res.status(200).json({ success: true, updated });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error", details: error });
  }
}
