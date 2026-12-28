import {useEffect, useState} from "react";
import type {RefObject} from "react";

export function useInView(targetRef: RefObject<Element | null>, threshold = 0): boolean
{
    const [isInView, setIsInView] = useState(false);

    useEffect(() =>
    {
        const target = targetRef.current;
        if (!target) return;

        const observer = new IntersectionObserver(
            (entries) => setIsInView(entries.at(-1)?.isIntersecting ?? false),
            {threshold},
        );
        observer.observe(target);

        return () => observer.disconnect();
    }, [targetRef, threshold]);

    return isInView;
}
