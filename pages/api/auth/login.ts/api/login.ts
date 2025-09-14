import { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { email } = req.body;
  if (email) {
    res.setHeader(
      "Set-Cookie",
      `user=${email}; Path=/; HttpOnly; Max-Age=86400`
    );
    res.status(200).json({ success: true });
  } else {
    res.status(400).json({ error: "Email required" });
  }
}
