import { Client } from "./client";
import { Main } from "./api/main";
import { Badges } from "./api/badges";

export class UptimeKumaClient extends Client {
    main = new Main(this)
    badges = new Badges(this)
}