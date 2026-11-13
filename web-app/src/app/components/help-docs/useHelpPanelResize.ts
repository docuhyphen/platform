import React, {useCallback, useEffect, useMemo, useRef, useState} from "react";
import {
    clampHelpPanelWidth,
    DEFAULT_HELP_PANEL_WIDTH,
    maxHelpPanelWidth,
    MIN_HELP_PANEL_WIDTH,
} from "./helpPanelWidth.ts";
import {readStoredHelpPanelWidth, storeHelpPanelWidth} from "./helpDocStorage.ts";

const KEYBOARD_RESIZE_STEP = 16;
const STORE_DELAY_MS = 250;

const keyboardResizeTargets: Record<string, (width: number) => number> = {
    ArrowLeft: (width) => width + KEYBOARD_RESIZE_STEP,
    ArrowRight: (width) => width - KEYBOARD_RESIZE_STEP,
    Home: () => MIN_HELP_PANEL_WIDTH,
    End: () => maxHelpPanelWidth(),
};

export const useHelpPanelResize = () =>
{
    const [panelWidth, setPanelWidth] = useState(() =>
        clampHelpPanelWidth(readStoredHelpPanelWidth() ?? DEFAULT_HELP_PANEL_WIDTH));
    const dragStartRef = useRef<{ startX: number; startWidth: number } | null>(null);

    const onResizePointerMove = useCallback((event: PointerEvent) =>
    {
        if (!dragStartRef.current) return;
        const deltaX = dragStartRef.current.startX - event.clientX;
        setPanelWidth(clampHelpPanelWidth(dragStartRef.current.startWidth + deltaX));
    }, []);

    const stopResize = useCallback(() =>
    {
        dragStartRef.current = null;
        window.removeEventListener("pointermove", onResizePointerMove);
        window.removeEventListener("pointerup", stopResize);
    }, [onResizePointerMove]);

    const onResizePointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) =>
    {
        event.preventDefault();
        dragStartRef.current = {startX: event.clientX, startWidth: panelWidth};
        window.addEventListener("pointermove", onResizePointerMove);
        window.addEventListener("pointerup", stopResize);
    }, [onResizePointerMove, panelWidth, stopResize]);

    const onResizeKeyDown = useCallback((event: React.KeyboardEvent<HTMLDivElement>) =>
    {
        const target = keyboardResizeTargets[event.key];
        if (!target) return;
        event.preventDefault();
        setPanelWidth((width) => clampHelpPanelWidth(target(width)));
    }, []);

    useEffect(() =>
    {
        const onWindowResize = () => setPanelWidth((width) => clampHelpPanelWidth(width));
        window.addEventListener("resize", onWindowResize);
        return () =>
        {
            window.removeEventListener("resize", onWindowResize);
            stopResize();
        };
    }, [stopResize]);

    useEffect(() =>
    {
        const timer = window.setTimeout(() => storeHelpPanelWidth(panelWidth), STORE_DELAY_MS);
        return () => window.clearTimeout(timer);
    }, [panelWidth]);

    const panelStyle = useMemo(
        () => ({"--help-doc-panel-width": `${panelWidth}px`}) as React.CSSProperties,
        [panelWidth],
    );

    return {panelWidth, panelStyle, onResizePointerDown, onResizeKeyDown};
};
