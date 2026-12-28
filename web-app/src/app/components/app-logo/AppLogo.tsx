import React from 'react';
import type {AppLogoProps} from "./model/appLogoModels.ts";
import {mergeClasses} from "@fluentui/react-components";
import {
    APP_LOGO_LEFT_HALF,
    APP_LOGO_RIGHT_HALF,
    APP_LOGO_VIEW_BOX,
    APP_LOGO_WORDMARK,
} from "./appLogoShapes.ts";
import {useAppLogoStyles} from "./AppLogoStyles.tsx";

const AppLogo: React.FC<AppLogoProps> = ({inHeader = false, alwaysOnLightSurface = false}) =>
{
    const styles = useAppLogoStyles();

    return (
        <span id={"app-logo-span-1"}
              className={styles.appLogoWrapper}
              aria-label="DocuHyphen logo"
              role="img">
            <svg
                id={"app-logo-svg-1"}
                className={mergeClasses(styles.appLogo, inHeader && styles.headerLogo)}
                viewBox={APP_LOGO_VIEW_BOX}
                preserveAspectRatio="xMinYMid slice"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
            >
                <path id={"app-logo-left-half"}
                      className={mergeClasses(styles.leftHalf, !alwaysOnLightSurface && styles.whiteInDarkTheme)}
                      d={APP_LOGO_LEFT_HALF}/>
                <path id={"app-logo-right-half"}
                      className={mergeClasses(styles.rightHalf, !alwaysOnLightSurface && styles.paleInDarkTheme)}
                      d={APP_LOGO_RIGHT_HALF}/>
                <path id={"app-logo-wordmark"}
                      className={mergeClasses(styles.wordmark, !alwaysOnLightSurface && styles.whiteInDarkTheme)}
                      d={APP_LOGO_WORDMARK}/>
            </svg>
        </span>
    );
};

export default AppLogo;
