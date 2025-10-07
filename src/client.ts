import type { AxiosInstance, AxiosResponse } from "axios"
import { Config } from "./config"
import { RequestConfig } from "./requestConfig"
import axios from "axios"


export class Client {
    private instance: AxiosInstance
    // private config: Config

    constructor(config: Config) {
        // this.config = config
        this.instance = axios.create({
            baseURL: config.host,
            auth: config.authentication
        })
    }

    async sendRequest(requestConfig: RequestConfig): Promise<void| AxiosResponse> {
        try {
            let modifiedRequestConfig = {
                ...requestConfig
            }
            const response = await this.instance.request(modifiedRequestConfig)
            return response.data
        } catch (error: unknown) {
            throw error
        }
    }
}