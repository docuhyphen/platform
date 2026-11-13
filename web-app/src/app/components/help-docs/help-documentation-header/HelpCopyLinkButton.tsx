import React, {useEffect, useState} from "react";
import {CheckmarkRegular, LinkRegular} from "@fluentui/react-icons";
import HelpHeaderButton from "./HelpHeaderButton.tsx";
import {buildHelpArticleUrl} from "../helpDocLinks.ts";

const COPIED_FEEDBACK_MS = 2000;

type HelpCopyLinkButtonProps = {
    articleId: string;
};

const HelpCopyLinkButton: React.FC<HelpCopyLinkButtonProps> = ({articleId}) =>
{
    const [copied, setCopied] = useState(false);

    useEffect(() =>
    {
        if (!copied) return;
        const timer = window.setTimeout(() => setCopied(false), COPIED_FEEDBACK_MS);
        return () => window.clearTimeout(timer);
    }, [copied]);

    useEffect(() => setCopied(false), [articleId]);

    const copyLink = async () =>
    {
        try
        {
            await navigator.clipboard.writeText(buildHelpArticleUrl(articleId, true));
            setCopied(true);
        }
        catch
        {
            setCopied(false);
        }
    };

    return (
        <HelpHeaderButton id="help-copy-link-btn"
                          label={copied ? "Link copied" : "Copy link"}
                          icon={copied ? <CheckmarkRegular/> : <LinkRegular/>}
                          onClick={() => void copyLink()}/>
    );
};

export default HelpCopyLinkButton;
