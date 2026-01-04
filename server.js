import { createClient } from "@supabase/supabase-js";
import express from "express";
import "dotenv/config";

const app = express();
const port = 3009;
app.use(express.json());

export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});
