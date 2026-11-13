import React, {useContext} from "react";
import {Link} from "@fluentui/react-components";
import {HelpArticleLinkContext} from "./helpArticleLinkContext.ts";
import {buildHelpArticleUrl} from "../helpDocLinks.ts";

type HelpArticleLinkProps = {
    id: string;
    articleId: string;
    children: React.ReactNode;
};

const HelpArticleLink: React.FC<HelpArticleLinkProps> = ({id, articleId, children}) =>
{
    const {isPublic, isArticleVisible, onNavigate} = useContext(HelpArticleLinkContext);

    if (!isArticleVisible(articleId)) return <>{children}</>;

    if (isPublic)
    {
        return (
            <Link id={id}
                  as="button"
                  inline
                  onClick={() => onNavigate(articleId)}>
                {children}
            </Link>
        );
    }

    const onClick = (event: React.MouseEvent<HTMLElement>) =>
    {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onNavigate(articleId);
    };

    return (
        <Link id={id}
              inline
              href={buildHelpArticleUrl(articleId, false)}
              onClick={onClick}>
            {children}
        </Link>
    );
};

export default HelpArticleLink;
