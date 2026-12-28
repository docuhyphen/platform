import {Button, Text, Title2} from "@fluentui/react-components";
import {ChatHelp24Regular, Location24Regular, Mail24Regular} from "@fluentui/react-icons";
import {useStoryProfile} from "../../context/useStoryProfile.ts";
import {SALES_EMAIL_URL} from "../shared.ts";
import {SpeakToSalesDialog} from "../speak-to-sales-dialog/SpeakToSalesDialog.tsx";
import {ContactCard} from "./contact-card/ContactCard.tsx";
import {useContactInfoSectionStyles} from "./ContactInfoSectionStyles.tsx";

export function ContactInfoSection()
{
    const styles = useContactInfoSectionStyles();
    const {activeProfile: {contact}} = useStoryProfile();

    return (
        <section
            id="home-contact-info"
            className={styles.wrapper}
            aria-labelledby="home-contact-info-title"
        >
            <div
                id="home-contact-info-content"
                className={styles.container}
            >
                <div
                    id="home-contact-info-intro"
                    className={styles.introduction}
                >
                    <Title2
                        id="home-contact-info-title"
                        as="h2"
                        className={styles.heading}
                    >
                        {contact.headline}
                    </Title2>
                    <Text
                        id="home-contact-info-subheading"
                        as="p"
                        className={styles.subheading}
                    >
                        {contact.subheading}
                    </Text>
                    <div
                        id="home-contact-info-actions"
                        className={styles.actions}
                    >
                        <SpeakToSalesDialog
                            trigger={(
                                <Button
                                    id="home-contact-info-speak-to-sales"
                                    appearance="primary"
                                    shape="circular"
                                    size="large"
                                    className={styles.action}
                                >
                                    Speak to sales
                                </Button>
                            )}
                        />
                        <Button
                            id="home-contact-info-email"
                            as="a"
                            href={SALES_EMAIL_URL}
                            appearance="secondary"
                            shape="circular"
                            size="large"
                            className={styles.action}
                        >
                            Email us directly
                        </Button>
                    </div>
                </div>
                <div
                    id="home-contact-info-cards"
                    className={styles.cards}
                >
                    <ContactCard
                        id="home-contact-info-sales"
                        title="Sales"
                        icon={<Mail24Regular id="home-contact-info-sales-icon"/>}
                        description="For pricing, procurement, and security reviews."
                        email="sales@docuhyphen.com"
                    />
                    <ContactCard
                        id="home-contact-info-support"
                        title="Support"
                        icon={<ChatHelp24Regular id="home-contact-info-support-icon"/>}
                        description="For help with your account or technical issues."
                        email="support@docuhyphen.com"
                    />
                    <ContactCard
                        id="home-contact-info-office"
                        title="Office"
                        icon={<Location24Regular id="home-contact-info-office-icon"/>}
                        description="Based in South Africa. Available for meetings across SAST hours."
                    />
                </div>
            </div>
        </section>
    );
}
