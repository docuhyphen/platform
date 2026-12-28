import React from "react";
import AppLogo from "../../../components/app-logo/AppLogo.tsx";
import {Button, Text} from "@fluentui/react-components";
import {useNavigate} from "react-router-dom";
import {useNoAuthExchangeHeaderStyles} from "./NoAuthExchangeHeaderStyles.tsx";
import PublicHelp from "../../../components/help-docs/public-help/PublicHelp.tsx";

const NoAuthExchangeHeader: React.FC = () =>
{
    const navigate = useNavigate();
    const styles = useNoAuthExchangeHeaderStyles();

    return (
        <header
            id={"no-auth-exchange-header"}
            className={styles.container}
        >
            <div id={"no-auth-exchange-header-div-1"}
                 className={styles.brandContainer}>
                <AppLogo
                    inHeader
                    alwaysOnLightSurface
                />
                <Text id={"no-auth-exchange-header-text-1"}
                      className={styles.secureRequestLabel}>Secure Exchange</Text>
            </div>
            <div id={"no-auth-exchange-header-div-2"}
                 className={styles.signInButtonContainer}>
                <PublicHelp topic="responding-to-an-exchange"/>
                <Text id={"no-auth-exchange-header-text-2"}
                      className={styles.signInPrompt}>Already have an account?</Text>
                <Button
                    id={"no-auth-exchange-header-sign-in-btn"}
                    onClick={() => navigate('/sign-in')}
                    className={styles.signInButton}
                    appearance={"primary"}
                    shape={"circular"}
                >
                    Sign in
                </Button>
            </div>
        </header>
    );
};

export default NoAuthExchangeHeader;
