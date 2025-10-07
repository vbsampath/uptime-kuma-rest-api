import { Client } from "../client";
import { RequestConfig } from "../requestConfig";
import { Urls } from "../urls";

export class Badges {
    constructor(private client: Client) {}

    config: RequestConfig = {
        method: "GET",
        headers: {
            "Content-Type": "image/svg+xml; charset=utf-8"
        }
    }
    async getOverallStatusBadge(slug: string) {
        this.config.url = Urls.GET_OVERALL_STATUS_BADGE.replace(":slug", slug)
        const response = await this.client.sendRequest(this.config)
        return response
    }

    async getMonitorBadge(monitorId: number) {
        if(!Number.isInteger(monitorId) || monitorId == 0) throw new Error("Monitor Id must be valid number")
        this.config.url = Urls.GET_MONITOR_STATUS_BADGE.replace(":monitorId", String(monitorId))
        const response = await this.client.sendRequest(this.config)
        return response
    }

    async getMonitorUptimeBadge(monitorId: number, uptime: string) {
        this.config.url = Urls.GET_MONITOR_UPTIME_BADGE.replace(":monitorId", String(monitorId)).replace(":uptime", uptime)
        const response = await this.client.sendRequest(this.config)
        return response
    }

    async getMonitorPingBadge(monitorId: number, uptime: string) {
        this.config.url = Urls.GET_MONITOR_PING_BADGE.replace(":monitorId", String(monitorId)).replace(":uptime", uptime)
        const response = await this.client.sendRequest(this.config)
        return response
    }

    async getMonitorCertificateExpiryBadge(monitorId: number) {
        this.config.url = Urls.GET_MONITOR_CERTIFICATE_EXPIRY_BADGE.replace(":monitorId", String(monitorId))
        const response = await this.client.sendRequest(this.config)
        return response
    }
}