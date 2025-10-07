import { expect, test, vi } from "vitest"
import { UptimeKumaClient } from "../src/index"
import { Config } from "../src/config";

const config: Config = {
  host: process.env.HOST!,
  authentication: {
      username: process.env.USERNAME!,
      password: process.env.PASSWORD!,
    }
};

const client = new UptimeKumaClient(config)
vi.mock("node-fetch")
const mockFetch = vi.fn()
global.fetch = mockFetch

test("getEntryPage function", async() => {
    const mockEntryPage = {
        "type": "entryPage",
        "entryPage": "dashboard"
    }
    mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockEntryPage)
    })
    const entryPage = await client.main.getEntryPage()
    expect(entryPage).toEqual(mockEntryPage)
})

test("getStatus function", async() => {
    const mockStatus = {
        config: {
            title: "Status"
        }
    }
    mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockStatus)
    })
    const status = await client.main.getStatus("uptimekuma")
    expect(status).toBeTruthy()
    expect(typeof status).toBe('object');
    expect(status).toHaveProperty('config.title')
})

test("getHeartbeat function", async() => {
    const heartbeat = await client.main.getHeartbeat("uptimekuma")
    expect(heartbeat).toBeTruthy()
    expect(typeof heartbeat).toBe('object')
    expect(heartbeat).toHaveProperty('heartbeatList')
    expect(heartbeat).toHaveProperty('uptimeList')
})
