import React from "react";
import type {HelpBlock} from "../../model/helpDocModels";
import {useHelpArticleBlockStyles} from "./HelpArticleBlockStyles.tsx";
import HelpInlineText from "../help-inline-text/HelpInlineText.tsx";
import HelpArticleTable from "../help-article-table/HelpArticleTable.tsx";

type HelpArticleBlockProps = {
    id: string;
    block: HelpBlock;
};

const HelpArticleBlock: React.FC<HelpArticleBlockProps> = ({id, block}) =>
{
    const styles = useHelpArticleBlockStyles();

    const renderItems = (items: string[]) => items.map((item, index) => (
        <li id={`${id}-item-${index}`}
            key={`${id}-item-${index}`}
            className={styles.listItem}>
            <HelpInlineText id={`${id}-item-${index}`}
                            text={item}/>
        </li>
    ));

    switch (block.kind)
    {
        case "heading":
            return (
                <h3 id={id}
                    className={styles.heading}>
                    <HelpInlineText id={id}
                                    text={block.text}/>
                </h3>
            );
        case "note":
            return (
                <div id={id}
                     role="note"
                     className={styles.note}>
                    <HelpInlineText id={id}
                                    text={block.text}/>
                </div>
            );
        case "steps":
            return (
                <ol id={id}
                    className={styles.list}>
                    {renderItems(block.items)}
                </ol>
            );
        case "list":
            return (
                <ul id={id}
                    className={styles.list}>
                    {renderItems(block.items)}
                </ul>
            );
        case "table":
            return (
                <HelpArticleTable id={id}
                                  columns={block.columns}
                                  rows={block.rows}/>
            );
        default:
            return (
                <p id={id}
                   className={styles.paragraph}>
                    <HelpInlineText id={id}
                                    text={block.text}/>
                </p>
            );
    }
};

export default HelpArticleBlock;
