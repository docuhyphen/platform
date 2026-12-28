import type {DocumentPageProps} from "../../../../model/exchangeLineModels.ts";
import {PAGE_BASE, PAGE_HEIGHT, PAGE_LEFT, PAGE_SCALE, PAGE_WIDTH} from "../sceneLayout.ts";
import {SoftSolid} from "../soft-solid/SoftSolid.tsx";
import {PageArtwork} from "./PageArtwork.tsx";

export function DocumentPage({id, kind, title, children}: DocumentPageProps)
{
    return (
        <SoftSolid
            id={id}
            plane="wall"
            origin={[PAGE_LEFT, -(PAGE_BASE + PAGE_HEIGHT)]}
            size={[PAGE_WIDTH, PAGE_HEIGHT]}
            depth={[88, 91.5]}
            radius={11}
            tone="paper"
        >
            <g
                id={`${id}-content`}
                transform={`scale(${PAGE_SCALE})`}
            >
                <PageArtwork
                    id={id}
                    kind={kind}
                    title={title}
                />
                {children}
            </g>
        </SoftSolid>
    );
}
