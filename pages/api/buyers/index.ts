import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";
import { buyerSchema } from "@/lib/validators/buyer";
import { Prisma } from "@prisma/client";
import { logBuyerHistory } from "@/lib/utils/history";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    const parsed = buyerSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json(parsed.error.format());
    }

    const newBuyer = await prisma.buyer.create({
      data: {
        ...(parsed.data as Prisma.BuyerCreateInput),
        ownerId: "demo-user-id",
      },
    });

    await logBuyerHistory(newBuyer.id, "demo-user-id", parsed.data);

    return res.status(200).json(newBuyer);
  }

  res.status(405).json({ error: "Method not allowed" });
}
