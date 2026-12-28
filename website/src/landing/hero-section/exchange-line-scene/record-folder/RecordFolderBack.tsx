import {FOLDER_TRACK} from "../sceneLayout.ts";
import {PAGE_COUNT, PAGE_SPACING} from "../sceneMotion.ts";
import {travelOffset} from "../sceneProjection.ts";
import {SoftSolid} from "../soft-solid/SoftSolid.tsx";
import {DocumentPage} from "../travelling-pages/DocumentPage.tsx";

const [start, end] = FOLDER_TRACK;
const filedOffset = travelOffset((PAGE_COUNT - 1) * PAGE_SPACING);

export function RecordFolderBack()
{
    return (
        <g id="record-folder-back">
            <SoftSolid
                id="record-folder-plinth"
                plane="floor"
                origin={[start - 14, 38]}
                size={[end - start + 28, 104]}
                depth={[2, 15]}
                radius={50}
                tone="belt"
            />
            <SoftSolid
                id="record-folder-tab"
                plane="wall"
                origin={[end - 74, -152]}
                size={[62, 50]}
                depth={[66, 71]}
                radius={14}
                tone="ocean"
            />
            <SoftSolid
                id="record-folder-back-panel"
                plane="wall"
                origin={[start, -138]}
                size={[end - start, 122]}
                depth={[66, 71]}
                radius={17}
                tone="ocean"
            />
            <g
                id="record-folder-filed-page"
                transform={`translate(${filedOffset.x} ${filedOffset.y})`}
            >
                <DocumentPage
                    id="record-folder-page"
                    kind="identity"
                    title="Signed Form"
                />
            </g>
        </g>
    );
}
