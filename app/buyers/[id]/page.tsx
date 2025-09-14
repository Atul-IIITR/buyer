import { prisma } from "@/lib/prisma";
import { buyerSchema } from "@/lib/validators/buyer";

export default async function EditBuyerPage({
  params,
}: {
  params: { id: string };
}) {
  const buyer = await prisma.buyer.findUnique({
    where: { id: params.id },
  });

  if (!buyer) {
    return <p>Buyer not found</p>;
  }

  return (
    <form method="POST" action={`/api/buyers/${params.id}`}>
      <input
        type="hidden"
        name="updatedAt"
        value={buyer.updatedAt.toISOString()}
      />
      <input
        type="text"
        name="fullName"
        defaultValue={buyer.fullName}
        required
      />
      <input type="text" name="phone" defaultValue={buyer.phone} required />
      {/* Add other fields */}
      <button type="submit">Save</button>
    </form>
  );
}
