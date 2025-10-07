import { z } from "zod"

export const BasicAuth = z
.object({
    username: z.string(),
    password: z.string()
})
.strict()

export type BasicAuth = z.infer<typeof BasicAuth>

export const Config = z
.object({
    host: z.string(),
    authentication: BasicAuth
})
.strict()

export type Config = z.infer<typeof Config>