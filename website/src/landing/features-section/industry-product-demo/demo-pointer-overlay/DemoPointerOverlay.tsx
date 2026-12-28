import {Cursor24Filled} from "@fluentui/react-icons";
import {useEffect, useRef} from "react";
import type {DemoPointerOverlayProps} from "../../../../model/workspaceDemoModels.ts";
import {useDemoPointerOverlayStyles} from "./DemoPointerOverlayStyles.tsx";

export function DemoPointerOverlay({containerRef, targetId}: DemoPointerOverlayProps)
{
    const styles = useDemoPointerOverlayStyles();
    const pointerRef = useRef<HTMLSpanElement>(null);

    useEffect(() =>
    {
        const container = containerRef.current;
        if (!container) return;

        const movePointer = () =>
        {
            const target = document.getElementById(targetId);
            const pointer = pointerRef.current;
            if (!target || !pointer) return;

            const containerBounds = container.getBoundingClientRect();
            const targetBounds = target.getBoundingClientRect();
            const left = targetBounds.left - containerBounds.left + targetBounds.width * 0.7;
            const top = targetBounds.top - containerBounds.top + targetBounds.height * 0.6;
            pointer.style.setProperty("--demo-pointer-x", `${left}px`);
            pointer.style.setProperty("--demo-pointer-y", `${top}px`);
        };
        const observer = new ResizeObserver(movePointer);
        observer.observe(container);
        movePointer();

        return () => observer.disconnect();
    }, [containerRef, targetId]);

    return (
        <span
            id="demo-pointer"
            ref={pointerRef}
            className={styles.pointer}
            aria-hidden="true"
        >
            <Cursor24Filled id="demo-pointer-icon"/>
        </span>
    );
}
