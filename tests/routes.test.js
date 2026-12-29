import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { parseEnv } from "node:util";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

function loadDevelopmentEnv() {
  const envPath = path.resolve(".env.development");
  if (!fs.existsSync(envPath)) {
    return {};
  }

  return parseEnv(fs.readFileSync(envPath, "utf8"));
}

function getAvailablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close((err) => {
        if (err) reject(err);
        else resolve(port);
      });
    });
  });
}

async function waitForServer(url, serverProcess, getStderr, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    if (serverProcess.exitCode !== null) {
      throw new Error(
        `Servidor Next.js encerrou prematuramente (código ${serverProcess.exitCode}):\n${getStderr()}`,
      );
    }

    try {
      const response = await fetch(url);
      await response.body?.cancel();
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
  }

  throw new Error(
    `Tempo limite atingido ao aguardar o servidor em ${url}.\n${getStderr()}`,
  );
}

async function startServer() {
  const port = await getAvailablePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBinPath = path.resolve("node_modules/next/dist/bin/next");

  let stderr = "";
  const serverProcess = spawn(
    process.execPath,
    [nextBinPath, "start", "-H", "127.0.0.1", "-p", String(port)],
    {
      env: {
        ...loadDevelopmentEnv(),
        ...process.env,
      },
      stdio: ["ignore", "ignore", "pipe"],
    },
  );

  serverProcess.stderr.on("data", (chunk) => {
    stderr += chunk.toString();
  });

  try {
    await waitForServer(baseUrl, serverProcess, () => stderr);
  } catch (error) {
    await stopServer(serverProcess);
    throw error;
  }

  return { baseUrl, serverProcess };
}

function stopServer(serverProcess) {
  if (!serverProcess || serverProcess.exitCode !== null) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const forceKillTimer = setTimeout(() => {
      if (serverProcess.exitCode === null) {
        serverProcess.kill("SIGKILL");
      }
    }, 5000);
    forceKillTimer.unref();

    serverProcess.once("exit", () => {
      clearTimeout(forceKillTimer);
      resolve();
    });

    serverProcess.kill("SIGTERM");
  });
}

describe("Servidor de produção Next.js", () => {
  let baseUrl;
  let serverProcess;

  beforeAll(async () => {
    const started = await startServer();
    baseUrl = started.baseUrl;
    serverProcess = started.serverProcess;
  });

  afterAll(async () => {
    await stopServer(serverProcess);
  });

  it('deve retornar status 200 e exibir "Em Construção" na home', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Em Construção");
  });

  it("deve retornar status 404 para um endereço que não existe", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);
    await response.body?.cancel();

    expect(response.status).toBe(404);
  });

  it("deve retornar status 200 e os dados do banco em /api/v1/status", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.updated_at).toBeDefined();

    const parsedUpdatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toEqual(parsedUpdatedAt);

    expect(body.dependencies.database.version).toBe("19.0");
    expect(Number.isInteger(body.dependencies.database.max_connections)).toBe(
      true,
    );
    expect(body.dependencies.database.max_connections).toBeGreaterThan(0);
    expect(
      Number.isInteger(body.dependencies.database.opened_connections),
    ).toBe(true);
    expect(
      body.dependencies.database.opened_connections,
    ).toBeGreaterThanOrEqual(1);
    expect(body.dependencies.database.opened_connections).toBeLessThanOrEqual(
      body.dependencies.database.max_connections,
    );
  });

  it("deve falhar nos checks (variável não usada, mock e expect não executado)", () => {
    const unusedVariable = "não usada";
    const mockFn = vi.fn();
    expect(mockFn).not.toHaveBeenCalled();
  });

  it("deve falhar porque o expect nunca é executado", () => {
    const items = [];
    for (const item of items) {
      expect(item).toBeDefined();
    }
  });
});
