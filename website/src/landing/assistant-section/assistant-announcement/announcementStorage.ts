export const ANNOUNCEMENT_STORAGE_KEY = "dh_ai_tools_announcement_seen";

let isSeenThisSession = false;

export function isAnnouncementSeen(): boolean
{
    try
    {
        return isSeenThisSession || localStorage.getItem(ANNOUNCEMENT_STORAGE_KEY) !== null;
    }
    catch
    {
        return isSeenThisSession;
    }
}

export function markAnnouncementSeen(): void
{
    isSeenThisSession = true;
    try
    {
        localStorage.setItem(ANNOUNCEMENT_STORAGE_KEY, "true");
    }
    catch
    {
        return;
    }
}

export function resetAnnouncementSession(): void
{
    isSeenThisSession = false;
}
