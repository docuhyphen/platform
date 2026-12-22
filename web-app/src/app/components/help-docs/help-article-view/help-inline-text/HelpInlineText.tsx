import React, {useMemo} from "react";
import {parseHelpInline} from "../../helpInlineMarkup.ts";
import {useHelpInlineTextStyles} from "./HelpInlineTextStyles.tsx";
import HelpArticleLink from "../HelpArticleLink.tsx";

type HelpInlineTextProps = {
    id: string;
    text: string;
};

const HelpInlineText: React.FC<HelpInlineTextProps> = ({id, text}) =>
{
    const styles = useHelpInlineTextStyles();
    const tokens = useMemo(() => parseHelpInline(text), [text]);

    return (
        <>
            {tokens.map((token, index) =>
            {
                const tokenId = `${id}-token-${index}`;
                switch (token.kind)
                {
                    case "bold":
                        return <b id={tokenId}
                                  key={tokenId}>{token.text}</b>;
                    case "code":
                        return <code id={tokenId}
                                     key={tokenId}
                                     className={styles.code}>{token.text}</code>;
                    case "link":
                        return <HelpArticleLink id={tokenId}
                                                key={tokenId}
                                                articleId={token.articleId}>{token.text}</HelpArticleLink>;
                    default:
                        return <React.Fragment key={tokenId}>{token.text}</React.Fragment>;
                }
            })}
        </>
    );
};

export default HelpInlineText;
