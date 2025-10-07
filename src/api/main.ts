import type { Client } from "../client";
import { RequestConfig } from "../requestConfig";
import { Urls } from "../urls";

export class Main {
    constructor(private client: Client) {}

    config: RequestConfig = {
        method: "GET",
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        }
    }

    async getEntryPage() {
        this.config.url = Urls.GET_ENTRY_PAGE
        const response = await this.client.sendRequest(this.config)
        return response
    }

    async getStatus(slug: string) {
        this.config.url = Urls.GET_STATUS.replace(":slug", slug)
        const response = await this.client.sendRequest(this.config)
        return response
    }

    async getHeartbeat(slug: string) {
        this.config.url = Urls.GET_HEARTBEAT.replace(":slug", slug)
        const response = await this.client.sendRequest(this.config)
        return response
    }
}