import {Avatar, mergeClasses} from "@fluentui/react-components";
import {BranchFork24Regular, CheckmarkCircle24Filled} from "@fluentui/react-icons";
import type {FeatureBackdropProps} from "../../../model/storySectionModels.ts";
import {SkeletonBar} from "../../snippets/skeleton-bar/SkeletonBar.tsx";
import {useFeatureBackdropStyles} from "./FeatureBackdropStyles.tsx";

const DOCUMENT_LINES = [
    {id: "heading", size: "medium"},
    {id: "first", size: "long"},
    {id: "second", size: "long"},
    {id: "third", size: "medium"},
] as const;

const RECORD_LINES = [
    {id: "first", size: "medium"},
    {id: "second", size: "long"},
    {id: "third", size: "short"},
] as const;

export function FeatureBackdrop({demo}: FeatureBackdropProps)
{
    const styles = useFeatureBackdropStyles();

    return (
        <div
            id="feature-backdrop"
            className={styles.backdrop}
            aria-hidden="true"
        >
            <div
                id="feature-backdrop-start"
                className={mergeClasses(styles.cluster, styles.start)}
            >
                <div
                    id="backdrop-document"
                    className={mergeClasses(styles.fragment, styles.panel, styles.document)}
                >
                    {DOCUMENT_LINES.map(({id, size}) => (
                        <SkeletonBar
                            id={`backdrop-document-${id}`}
                            key={id}
                            size={size}
                        />
                    ))}
                </div>
                <div
                    id="backdrop-request"
                    className={mergeClasses(styles.fragment, styles.request)}
                >
                    <Avatar
                        id="backdrop-request-avatar"
                        name={demo.persona.name}
                        size={28}
                        color="brand"
                        className={styles.requestAvatar}
                    />
                    What are we still waiting for?
                </div>
            </div>
            <div
                id="feature-backdrop-end"
                className={mergeClasses(styles.cluster, styles.end)}
            >
                <div
                    id="backdrop-record"
                    className={mergeClasses(styles.fragment, styles.panel, styles.record)}
                >
                    {RECORD_LINES.map(({id, size}) => (
                        <div
                            id={`backdrop-record-${id}`}
                            key={id}
                            className={styles.recordRow}
                        >
                            <CheckmarkCircle24Filled
                                id={`backdrop-record-${id}-icon`}
                                className={styles.recordIcon}
                            />
                            <SkeletonBar
                                id={`backdrop-record-${id}-skeleton`}
                                size={size}
                            />
                        </div>
                    ))}
                </div>
                <div
                    id="backdrop-decision"
                    className={mergeClasses(styles.fragment, styles.decision)}
                >
                    <BranchFork24Regular
                        id="backdrop-decision-icon"
                        className={styles.decisionIcon}
                    />
                </div>
            </div>
        </div>
    );
}
