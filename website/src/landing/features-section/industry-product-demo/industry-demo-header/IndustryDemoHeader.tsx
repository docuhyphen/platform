import {
    Button,
    Persona,
    SplitButton,
} from "@fluentui/react-components";
import {
    AlertFilled,
    AlertRegular,
    ChannelShareFilled,
    ChannelShareRegular,
    ShareAndroidRegular,
} from "@fluentui/react-icons";
import {BundledIcon} from "../../../../shared/bundled-icon/BundledIcon.tsx";
import logo from "../../../../../assets/logo.svg";
import type {IndustryPersona} from "../../../../model/industryModels.ts";
import {useIndustryDemoHeaderStyles} from "./IndustryDemoHeaderStyles.tsx";

interface IndustryDemoHeaderProps
{
    persona: IndustryPersona;
}

export function IndustryDemoHeader({persona}: IndustryDemoHeaderProps)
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
                    src={logo}
                    alt="DocuHyphen"
                    width={140}
                    height={80}
                />
                <span
                    id="industry-demo-organization-short-name"
                    className={styles.organizationShortName}
                >
                    {persona.organizationShortName}
                </span>
            </div>

            <div
                id="industry-demo-header-actions"
                className={styles.actions}
            >
                <SplitButton
                    id="industry-demo-start-exchange"
                    appearance="primary"
                    className={styles.startButton}
                    shape="circular"
                    primaryActionButton={{id: "industry-demo-start-exchange-primary-action"}}
                    menuButton={{
                        id: "industry-demo-start-exchange-menu-button",
                        "aria-label": "Choose sharing type",
                    }}
                    icon={
                        <ShareAndroidRegular
                            id="industry-demo-start-exchange-icon"
                            aria-hidden="true"
                        />
                    }
                >
                    <span
                        id="industry-demo-start-exchange-label"
                    >
                        Start Exchange
                    </span>
                </SplitButton>
                <Button
                    id="industry-demo-exchanges-button"
                    appearance="subtle"
                    className={styles.iconButton}
                    shape="circular"
                    aria-label="Open Exchanges"
                    icon={
                        <BundledIcon
                            id="industry-demo-exchanges-icon"
                            filledIcon={ChannelShareFilled}
                            regularIcon={ChannelShareRegular}
                            aria-hidden="true"
                        />
                    }
                />
                <div
                    id="industry-demo-notification-control"
                    className={styles.notificationControl}
                >
                    <Button
                        id="industry-demo-notifications-button"
                        appearance="subtle"
                        className={styles.iconButton}
                        shape="circular"
                        aria-label="Open notifications"
                        icon={
                            <BundledIcon
                                id="industry-demo-notifications-icon"
                                filledIcon={AlertFilled}
                                regularIcon={AlertRegular}
                                aria-hidden="true"
                            />
                        }
                    />
                    <span
                        id="industry-demo-notification-indicator"
                        className={styles.notificationIndicator}
                        aria-label="Unread notifications"
                    />
                </div>
                <Button
                    id="industry-demo-persona"
                    className={styles.persona}
                    appearance="subtle"
                    shape="circular"
                    aria-label={`Account menu for ${persona.email}`}
                >
                    <Persona
                        id="industry-demo-persona-details"
                        name={persona.name}
                        secondaryText={persona.email}
                        avatar={{
                            id: "industry-demo-persona-avatar",
                            initials: {id: "industry-demo-persona-avatar-initials"},
                        }}
                    />
                </Button>
            </div>
        </header>
    );
}
