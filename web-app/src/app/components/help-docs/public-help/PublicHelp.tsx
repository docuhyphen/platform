import React from "react";
import {Button} from "@fluentui/react-components";
import {QuestionCircleRegular} from "@fluentui/react-icons";
import {HelpSidebarContext} from "../../../../context/HelpSidebarContext.tsx";
import {useHelpHost} from "../help-host/useHelpHost.ts";
import {PUBLIC_HELP_VIEWER} from "../helpDocVisibility.ts";
import HelpDocumentationSidebar from "../HelpDocumentationSidebar.tsx";

type PublicHelpProps = {
    topic: string;
};

const PublicHelp: React.FC<PublicHelpProps> = ({topic}) =>
{
    const help = useHelpHost(true, topic);

    return (
        <HelpSidebarContext.Provider value={help.contextValue}>
            <Button id="public-help-btn"
                    appearance="subtle"
                    shape="circular"
                    icon={<QuestionCircleRegular/>}
                    onClick={help.toggleHelp}>
                Help
            </Button>
            <HelpDocumentationSidebar isOpen={help.isOpen}
                                      onOpenChange={help.setIsOpen}
                                      viewer={PUBLIC_HELP_VIEWER}
                                      request={help.request}
                                      reserveSpace={false}/>
        </HelpSidebarContext.Provider>
    );
};

export default PublicHelp;
