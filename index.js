import dotenv from "dotenv";
dotenv.config(); // Load environment variables before anything else

import app from "./src/app.js";
import { PORT } from "./src/config/server.js";

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});