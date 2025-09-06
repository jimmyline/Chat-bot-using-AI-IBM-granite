import express from "express";
import Replicate from "replicate";
import dotenv from "dotenv";
import cors from "cors";



dotenv.config();

const app = express();
const port = 3000;

console.log("TOKEN TERBACA?", process.env.REPLICATE_API_TOKEN ? "✅ YES" : "❌ NO");
console.log("Isi TOKEN dari .env:", process.env.REPLICATE_API_TOKEN);

// Middleware biar bisa baca JSON dari frontend
app.use(express.json());
app.use(cors()); // sebelum route

// Inisialisasi Replicate
const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

// Route utama (cek server jalan)
app.get("/", (req, res) => {
  res.send("Hello dari Express + Replicate!");
});

// Route chatbot
// Route chatbot
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body; // ambil pesan dari frontend

    const model =
      "ibm-granite/granite-3.3-8b-instruct:3ff9e6e20ff1f31263bf4f36c242bd9be1acb2025122daeefe2b06e883df0996";

    const input = {
      prompt: message, // pesan user masuk ke sini
      max_tokens: 200,
      temperature: 0.7,
      top_p: 0.9,
    };

    const output = await replicate.run(model, { input });
    console.log("RESPON REPILCATE:", output);
    res.json({ reply: output });


    res.json({ reply: output }); // kirim jawaban ke frontend
  } catch (error) {
    console.error("🔥 ERROR DETAIL:", error); // tampilkan error lengkap
    res.status(500).json({ error: error.message || "Terjadi kesalahan di server" });
  }
});


// Jalankan server
app.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`);
});



