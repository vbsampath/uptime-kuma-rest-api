import { expect, test } from "vitest"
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

test("getOverallStatusBadge function", async() => {
    const overallStatus = await client.badges.getOverallStatusBadge("uptimekuma")
    expect(overallStatus).toBeTruthy()
    expect(typeof overallStatus).toBe('string');
    expect(overallStatus).toContain('svg')
})

test("getMonitorBadge function", async() => {
    const monitorBadge = await client.badges.getMonitorBadge(27)
    expect(monitorBadge).toBeTruthy()
    expect(typeof monitorBadge).toBe('string');
    expect(monitorBadge).toContain('svg')
})

test("getMonitorUptimeBadge function", async() => {
    const monitorUptimeBadge = await client.badges.getMonitorUptimeBadge(27, '1h')
    expect(monitorUptimeBadge).toBeTruthy()
    expect(typeof monitorUptimeBadge).toBe('string');
    expect(monitorUptimeBadge).toContain('svg')
})

test("getMonitorPingBadge function", async() => {
    const monitorPingBadge = await client.badges.getMonitorPingBadge(27, '1h')
    expect(monitorPingBadge).toBeTruthy()
    expect(typeof monitorPingBadge).toBe('string');
    expect(monitorPingBadge).toContain('svg')
})

test("getMonitorCertificateExpiryBadge function", async() => {
    const monitorCertExpBadge = await client.badges.getMonitorCertificateExpiryBadge(27)
    expect(monitorCertExpBadge).toBeTruthy()
    expect(typeof monitorCertExpBadge).toBe('string');
    expect(monitorCertExpBadge).toContain('svg')
})