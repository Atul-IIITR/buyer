import { prisma } from "@/lib/prisma";

export async function logBuyerHistory(
  buyerId: string,
  changedBy: string,
  diff: object
) {
  await prisma.buyerHistory.create({
    data: {
      buyerId,
      changedBy,
      diff: JSON.stringify(diff),
    },
  });
}
