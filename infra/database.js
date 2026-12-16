import { Client } from "pg";

function getSSLValues() {
  if (process.env.POSTGRES_CA) {
    return {
      ca: process.env.POSTGRES_CA,
    };
  }

  return process.env.POSTGRES_SSL === "true";
}

/**
 * Creates and connects a new PostgreSQL client using environment configuration.
 * @returns {Promise<Client>} Connected pg Client instance.
 */
async function getNewClient() {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT || 5432),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    ssl: getSSLValues(),
  });

  await client.connect();
  return client;
}

/**
 * Executes a SQL query against PostgreSQL and closes the client connection.
 * @param {string | import("pg").QueryConfig} queryObject
 * @returns {Promise<import("pg").QueryResult>}
 */
async function query(queryObject) {
  let client;
  try {
    client = await getNewClient();
    return await client.query(queryObject);
  } catch (error) {
    console.error(error);
    throw error;
  } finally {
    await client?.end();
  }
}

const database = {
  query,
  getNewClient,
};

export default database;
