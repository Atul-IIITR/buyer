"use client";

import { useState } from "react";
import { buyerSchema } from "@/lib/validators/buyer";

export default function NewBuyerPage() {
  const [formData, setFormData] = useState<any>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = buyerSchema.safeParse(formData);

    if (!parsed.success) {
      alert(JSON.stringify(parsed.error.format()));
      return;
    }

    await fetch("/api/buyers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });

    alert("Buyer created!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Full Name"
        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
      />
      <input
        type="text"
        placeholder="Phone"
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      />
      {/* Add other inputs here */}
      <button type="submit">Submit</button>
    </form>
  );
}
