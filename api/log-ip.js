export default function handler(req, res) {
  // Lấy IP từ header do Vercel cung cấp
  const ip = req.headers["x-forwarded-for"] || req.connection.remoteAddress;

  // Log ra console của Vercel
  console.log(`[Visitor Log] IP: ${ip}`);

  // Trả về kết quả để Frontend biết là đã log xong
  res.status(200).json({ message: "IP logged", ip: ip });
}
