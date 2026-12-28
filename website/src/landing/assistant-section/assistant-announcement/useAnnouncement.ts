import {useCallback, useEffect, useState} from "react";
import type {AnnouncementStage} from "../../../model/assistantModels.ts";
import {isAnnouncementSeen, markAnnouncementSeen} from "./announcementStorage.ts";

const CHECK_INTERVAL = 500;
const DELAY = 8000;
const SCROLL_SCREENS = 1.5;
const SCROLL_SETTLE_TIME = 500;
const OPEN_OVERLAYS = "[role=dialog], [role=alertdialog], [role=menu]";

const isVisitorBusy = (): boolean =>
    document.hidden || window.location.hash !== "" || document.querySelector(OPEN_OVERLAYS) !== null;

const isOnScreen = (elementId: string): boolean =>
{
    const bounds = document.getElementById(elementId)?.getBoundingClientRect();
    return bounds !== undefined && bounds.top < window.innerHeight && bounds.bottom > 0 && bounds.height > 0;
};

export function useAnnouncement(sectionId: string)
{
    const [stage, setStage] = useState<AnnouncementStage>("hidden");

    useEffect(() =>
    {
        if (isAnnouncementSeen()) return;

        const startedAt = Date.now();
        let scrolledAt = 0;
        const recordScroll = () =>
        {
            scrolledAt = Date.now();
        };

        const stop = () =>
        {
            window.clearInterval(timer);
            window.removeEventListener("scroll", recordScroll);
        };

        const check = () =>
        {
            const now = Date.now();
            const isDue = now - startedAt >= DELAY || window.scrollY >= window.innerHeight * SCROLL_SCREENS;
            if (!isDue || now - scrolledAt < SCROLL_SETTLE_TIME || isVisitorBusy()) return;

            stop();
            markAnnouncementSeen();
            if (!isOnScreen(sectionId)) setStage("invitation");
        };

        const timer = window.setInterval(check, CHECK_INTERVAL);
        window.addEventListener("scroll", recordScroll, {passive: true});

        return stop;
    }, [sectionId]);

    const open = useCallback(() => setStage("dialog"), []);
    const close = useCallback(() => setStage("hidden"), []);

    return {stage, open, close};
}
