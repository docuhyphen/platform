import {Avatar, Button, Text} from "@fluentui/react-components";
import {AlertRegular, ShareAndroidRegular} from "@fluentui/react-icons";
import mark from "../../../../../assets/brand/mark.svg";
import type {WorkspacePersonaProps} from "../../../../model/workspaceDemoModels.ts";
import {useIndustryDemoHeaderStyles} from "./IndustryDemoHeaderStyles.tsx";

export function IndustryDemoHeader({persona}: WorkspacePersonaProps)
{
    const styles = useIndustryDemoHeaderStyles();

    return (
        <header
            id="industry-demo-app-header"
            className={styles.header}
        >
            <div
                id="industry-demo-brand"
                className={styles.brand}
            >
                <img
                    id="industry-demo-logo"
                    className={styles.logo}
                    src={mark}
                    alt=""
                    width={64}
                    height={64}
                />
                <Text
                    id="industry-demo-organization-short-name"
                    className={styles.organization}
                >
                    {persona.organizationShortName}
                </Text>
            </div>
            <div
                id="industry-demo-header-actions"
                className={styles.actions}
                inert
            >
                <Button
                    id="industry-demo-start-exchange"
                    appearance="primary"
                    shape="circular"
                    icon={<ShareAndroidRegular id="industry-demo-start-exchange-icon"/>}
                >
                    Start Exchange
                </Button>
                <Button
                    id="industry-demo-notifications-button"
                    appearance="subtle"
                    shape="circular"
                    aria-label="Notifications"
                    icon={<AlertRegular id="industry-demo-notifications-icon"/>}
                />
            </div>
            <div
                id="industry-demo-persona"
                className={styles.persona}
            >
                <Avatar
                    id="industry-demo-persona-avatar"
                    name={persona.name}
                    color="brand"
                    size={32}
                />
                <div
                    id="industry-demo-persona-copy"
                    className={styles.personaCopy}
                >
                    <Text
                        id="industry-demo-persona-name"
                        weight="semibold"
                    >
                        {persona.name}
                    </Text>
                    <Text
                        id="industry-demo-persona-organization"
                        className={styles.organization}
                    >
                        {persona.organization}
                    </Text>
                </div>
            </div>
        </header>
    );
}
