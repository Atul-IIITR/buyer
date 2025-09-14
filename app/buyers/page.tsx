import { PrismaClient } from "@prisma/client";
export const prisma = new PrismaClient(); // Ensure you set up prisma client in lib/prisma.ts

export default async function BuyersPage({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const page = parseInt(searchParams.page || "1");
  const buyers = await prisma.buyer.findMany({
    skip: (page - 1) * 10,
    take: 10,
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div>
      <h1>Buyer List</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {buyers.map((buyer) => (
            <tr key={buyer.id}>
              <td>{buyer.fullName}</td>
              <td>{buyer.phone}</td>
              <td>{buyer.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
