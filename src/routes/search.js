import express from "express";
import { connector } from "../config/elasticsearch.js";

const router = express.Router();

router.post("/search", async (req, res, next) => {
  try {
    const { state, queryConfig } = req.body;
    const response = await connector.onSearch(state, queryConfig);
    res.json(response);
  } catch (error) {
    next(error);
  }
});

router.post("/autocomplete", async (req, res, next) => {
  try {
    const { state, queryConfig } = req.body;
    const response = await connector.onAutocomplete(state, queryConfig);
    res.json(response);
  } catch (error) {
    next(error);
  }
});

export default router;