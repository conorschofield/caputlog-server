import ElasticsearchAPIConnector from "@elastic/search-ui-elasticsearch-connector";
import { Client } from '@elastic/elasticsearch';
import dotenv from "dotenv";
import { ca } from "./certificates.js";

dotenv.config();

const client = new Client({
  node: process.env.ELASTICSEARCH_HOST,
  auth: {
    apiKey: process.env.ELASTICSEARCH_API_KEY,
  },
  tls: {
    ca: [ca],
    rejectUnauthorized: true
  }
});

const getQueryFn = (state, queryConfig) => {
  const searchTerm = state.searchTerm;
  // Exclude @timestamp from search fields
  const fields = queryConfig?.search_fields
    ? Object.keys(queryConfig.search_fields).filter(f => f !== "@timestamp")
    : [];
  const keywordFields = fields.map(f => `${f}.keyword`);
  let mainQuery;
  if (searchTerm.endsWith('.*')) {
    const prefix = searchTerm.slice(0, -2);
    mainQuery = {
      multi_match: {
        query: prefix,
        type: "phrase_prefix",
        fields: fields
      }
    };
  } else {
    // Build the main query
    mainQuery = {
      bool: {
        should: keywordFields.map(field => ({
          wildcard: {
            [field]: {
              value: searchTerm,
            }
          }
        }))
      }
    };
  }
  // Build filters if present
  let filter = [];
  if (state.filters && state.filters.length > 0) {
    filter = state.filters.map(f => {
      if (
        f.type === "all" &&
        f.field === "@timestamp" &&
        f.values.length === 1 &&
        typeof f.values[0] === "object" &&
        f.values[0].from &&
        f.values[0].to
      ) {
        // Date range filter (from Search UI's RangeFilter)
        return {
          range: {
            [f.field]: {
              gte: f.values[0].from,
              lte: f.values[0].to
            }
          }
        };
      }
      return {
        terms: {
          [f.field]: f.values
        }
      };
    });
  }

  // Combine query and filters
  const finalQuery = filter.length > 0
    ? {
      bool: {
        must: [mainQuery],
        filter: filter
      }
    }
    : mainQuery;
  return finalQuery;
};

const connector = new ElasticsearchAPIConnector({
  host: process.env.ELASTICSEARCH_HOST,
  index: process.env.ELASTICSEARCH_INDEX,
  allow_partial_search_results: true,
  apiKey: process.env.ELASTICSEARCH_API_KEY,
  connectionOptions: {
    tls: {
      ca: [ca],
      rejectUnauthorized: true
    }
  },
  getQueryFn,
});

export { client, connector };
