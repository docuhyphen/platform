import {EyeRegular, LockClosedRegular} from "@fluentui/react-icons";
import {SkeletonBar} from "../../../landing/snippets/skeleton-bar/SkeletonBar.tsx";
import {useProtectedDocumentPictureStyles} from "./ProtectedDocumentPictureStyles.tsx";

const DOCUMENT_LINES = [
    {id: "heading", size: "medium"},
    {id: "first", size: "long"},
    {id: "second", size: "long"},
    {id: "third", size: "medium"},
    {id: "fourth", size: "long"},
    {id: "fifth", size: "short"},
] as const;

export function ProtectedDocumentPicture()
{
    const styles = useProtectedDocumentPictureStyles();

    return (
        <div
            id="security-picture"
            className={styles.picture}
            aria-hidden="true"
        >
            <div
                id="security-picture-document"
                className={styles.document}
            >
                {DOCUMENT_LINES.map(({id, size}) => (
                    <SkeletonBar
                        id={`security-picture-line-${id}`}
                        key={id}
                        size={size}
                    />
                ))}
                <span
                    id="security-picture-watermark"
                    className={styles.watermark}
                >
                    Confidential
                </span>
            </div>
            <span
                id="security-picture-lock"
                className={styles.lock}
            >
                <LockClosedRegular id="security-picture-lock-icon"/>
            </span>
            <span
                id="security-picture-access"
                className={styles.access}
            >
                <EyeRegular id="security-picture-access-icon"/>
                View only
            </span>
        </div>
    );
}
