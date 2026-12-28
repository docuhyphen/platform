import {mergeClasses} from "@fluentui/react-components";
import type {AppLogoProps} from "../model/appLogoModels.ts";
import mark from "../../assets/brand/mark.svg";
import logo from "../../assets/logo.svg";
import {FULL_LOGO_MEDIA, useAppLogoStyles} from "./AppLogoStyles.tsx";

function AppLogo({idPrefix, inHeader = false}: AppLogoProps)
{
    const styles = useAppLogoStyles();

    return (
        <picture id={`${idPrefix}-logo-container`}>
            {inHeader && (
                <source
                    id={`${idPrefix}-logo-full-source`}
                    media={FULL_LOGO_MEDIA}
                    srcSet={logo}
                />
            )}
            <img
                id={`${idPrefix}-logo-image`}
                src={inHeader ? mark : logo}
                alt="DocuHyphen"
                className={mergeClasses(styles.appLogo, inHeader && styles.headerLogo)}
            />
        </picture>
    );
}

export default AppLogo;
