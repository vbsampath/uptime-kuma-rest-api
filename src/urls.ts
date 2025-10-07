export const Urls = {
    GET_ENTRY_PAGE: "/api/entry-page",
    GET_STATUS: "/api/status-page/:slug",
    GET_HEARTBEAT: "/api/status-page/heartbeat/:slug",
    GET_OVERALL_STATUS_BADGE: "/api/status-page/:slug/badge",
    GET_MONITOR_STATUS_BADGE: "/api/badge/:monitorId/status",
    GET_MONITOR_UPTIME_BADGE: "/api/badge/:monitorId/uptime/:uptime",
    GET_MONITOR_PING_BADGE: "/api/badge/:monitorId/ping/:uptime",
    GET_MONITOR_CERTIFICATE_EXPIRY_BADGE: "/api/badge/:monitorId/cert-exp"
}
