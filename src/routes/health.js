import express from "express";
import { client } from "../config/elasticsearch.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const health = await client.cluster.health();
    const info = await client.info();
    await client.ping();
    res.json({
      status: "ok",
      elasticsearch: {
        connection: "Connected",
        health,
        info,
      }
    });
  } catch (error) {
    console.error('Error connecting to Elasticsearch:', error);
    res.status(500).json({
      status: "error",
      elasticsearch: {
        connection: "Disconnected",
      },
      message: "Unable to connect to Elasticsearch",
      error: error.message,
    });
  }
});
export default router;