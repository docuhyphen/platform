import {LockClosed24Filled} from "@fluentui/react-icons";
import {brandVariants} from "../../../../theme.ts";
import type {RecordFolderFrontProps} from "../../../../model/exchangeLineModels.ts";
import {FOLDER_TRACK} from "../sceneLayout.ts";
import {SoftSolid} from "../soft-solid/SoftSolid.tsx";
import {useRecordFolderStyles} from "./RecordFolderStyles.tsx";

const [start, end] = FOLDER_TRACK;

export function RecordFolderFront({code}: RecordFolderFrontProps)
{
    const styles = useRecordFolderStyles();

    return (
        <SoftSolid
            id="record-folder-front-panel"
            plane="wall"
            origin={[start, -100]}
            size={[end - start, 84]}
            depth={[108, 114]}
            radius={18}
            tone="azure"
        >
            <text
                id="record-folder-label"
                className={styles.label}
                x={14}
                y={26}
            >
                Exchange
            </text>
            <text
                id="record-folder-code"
                className={styles.code}
                x={14}
                y={49}
            >
                {code}
            </text>
            <g
                id="record-folder-lock"
                color={brandVariants[50]}
                transform={`translate(${end - start - 34} 56) scale(0.8)`}
            >
                <LockClosed24Filled id="record-folder-lock-icon"/>
            </g>
        </SoftSolid>
    );
}
