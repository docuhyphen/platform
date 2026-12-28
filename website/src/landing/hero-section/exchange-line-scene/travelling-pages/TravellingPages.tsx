import {mergeClasses} from "@fluentui/react-components";
import type {TravellingPagesProps} from "../../../../model/exchangeLineModels.ts";
import {DecisionSeal} from "./DecisionSeal.tsx";
import {DocumentPage} from "./DocumentPage.tsx";
import {useTravellingPagesStyles} from "./TravellingPagesStyles.tsx";

export function TravellingPages({titles: [summaryTitle, certificateTitle]}: TravellingPagesProps)
{
    const styles = useTravellingPagesStyles();
    const pages = [
        {id: "line-page-first", kind: "summary", title: summaryTitle, outcome: "accepted", className: styles.first},
        {id: "line-page-second", kind: "identity", title: "Signed Form", outcome: "returned", className: styles.second},
        {
            id: "line-page-third",
            kind: "certificate",
            title: certificateTitle,
            outcome: "accepted",
            className: styles.third,
        },
        {id: "line-page-fourth", kind: "identity", title: "Signed Form", outcome: "declined", className: styles.fourth},
    ] as const;

    return (
        <g id="line-pages">
            {[...pages].reverse().map(({id, kind, title, outcome, className}) => (
                <g
                    id={`${id}-journey`}
                    key={id}
                    className={mergeClasses(styles.page, className)}
                >
                    <DocumentPage
                        id={id}
                        kind={kind}
                        title={title}
                    >
                        <g
                            id={`${id}-seal`}
                            className={mergeClasses(styles.seal, className)}
                        >
                            <DecisionSeal
                                id={`${id}-seal`}
                                outcome={outcome}
                            />
                        </g>
                    </DocumentPage>
                </g>
            ))}
        </g>
    );
}
