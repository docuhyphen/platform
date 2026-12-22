import logo from "../../assets/logo.svg";
import {useAppLogoStyles} from "./AppLogoStyles.tsx";

interface AppLogoProps
{
    idPrefix: string;
}

function AppLogo({idPrefix}: AppLogoProps)
{
    const styles = useAppLogoStyles();

    return (
        <span id={`${idPrefix}-logo-container`}>
            <img
                id={`${idPrefix}-logo-image`}
                src={logo}
                alt="DocuHyphen"
                className={styles.appLogo}
            />
        </span>
    );
}

export default AppLogo;
