import {vi} from "vitest";

export function stubMatchMedia(isMatching: (query: string) => boolean): void
{
    vi.stubGlobal("matchMedia", (query: string) => ({
        matches: isMatching(query),
        media: query,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
    }));
}

export function stubLayoutObservers(): void
{
    class ObserverStub
    {
        observe(): void
        {
            return;
        }

        unobserve(): void
        {
            return;
        }

        disconnect(): void
        {
            return;
        }
    }

    vi.stubGlobal("IntersectionObserver", ObserverStub);
    vi.stubGlobal("ResizeObserver", ObserverStub);
    vi.stubGlobal("scrollTo", () => undefined);
}
