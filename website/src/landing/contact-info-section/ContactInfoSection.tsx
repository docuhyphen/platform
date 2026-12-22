import {Divider, Text, Title2} from "@fluentui/react-components";
import {Mail24Regular, ChatHelp24Regular, Location24Regular} from "@fluentui/react-icons";
import {SALES_EMAIL_URL} from "../shared.ts";
import {GuidedDemoPanel} from "../guided-demo-panel/GuidedDemoPanel.tsx";
import {useContactInfoSectionStyles} from "./ContactInfoSectionStyles.tsx";

export function ContactInfoSection()
{
    const styles = useContactInfoSectionStyles();

    return (
        <>
            <section
                id="home-contact-info"
                className={styles.wrapper}
                aria-labelledby="home-contact-info-title"
            >
                <div id={"home-contact-info-intro-wrapper"}
                     className={styles.introWrapper}>
                    <div id={"home-contact-info-intro"}
                         className={styles.intro}>
                        <Title2
                            id="home-contact-info-title"
                            align="start"
                            className={styles.sectionTitle}
                        >
                            Get in touch
                        </Title2>
                        <Text id={"home-contact-info-subheading"}
                              size={500}
                              className={styles.subheading}>
                            Whether you&apos;re evaluating, mid-rollout, or already a customer, we&apos;re here to help.
                        </Text>
                    </div>
                </div>

                <div
                    id="home-contact-info-grid"
                    className={styles.grid}
                >
                    <div
                        id="home-contact-info-cards"
                        className={styles.cardsColumn}
                    >
                        <article
                            id="home-contact-info-sales"
                            className={styles.card}
                        >
                            <div id={"home-contact-info-sales-header"}
                                 className={styles.cardHeader}>
                                <div id={"home-contact-info-sales-icon-wrapper"}
                                     className={styles.icon}><Mail24Regular id={"home-contact-info-sales-icon"}/></div>
                                <Text id={"home-contact-info-sales-title"}
                                      as="h3"
                                      className={styles.cardTitle}>Sales</Text>
                            </div>
                            <div id={"home-contact-info-sales-content"}
                                 className={styles.cardContent}>
                                <Text id={"home-contact-info-sales-description"}>For pricing, procurement, and security reviews.</Text>
                                <a
                                    id={"home-contact-info-sales-email"}
                                    className={styles.link}
                                    href={SALES_EMAIL_URL}
                                >
                                    sales@docuhyphen.com
                                </a>
                            </div>
                        </article>

                        <article
                            id="home-contact-info-support"
                            className={styles.card}
                        >
                            <div id={"home-contact-info-support-header"}
                                 className={styles.cardHeader}>
                                <div id={"home-contact-info-support-icon-wrapper"}
                                     className={styles.icon}><ChatHelp24Regular id={"home-contact-info-support-icon"}/></div>
                                <Text id={"home-contact-info-support-title"}
                                      as="h3"
                                      className={styles.cardTitle}>Support</Text>
                            </div>
                            <div id={"home-contact-info-support-content"}
                                 className={styles.cardContent}>
                                <Text id={"home-contact-info-support-description"}>For help with your account or technical issues.</Text>
                                <a
                                    id={"home-contact-info-support-email"}
                                    className={styles.link}
                                    href="mailto:support@docuhyphen.com"
                                >
                                    support@docuhyphen.com
                                </a>
                            </div>
                        </article>

                        <article
                            id="home-contact-info-office"
                            className={styles.card}
                        >
                            <div id={"home-contact-info-office-header"}
                                 className={styles.cardHeader}>
                                <div id={"home-contact-info-office-icon-wrapper"}
                                     className={styles.icon}><Location24Regular id={"home-contact-info-office-icon"}/></div>
                                <Text id={"home-contact-info-office-title"}
                                      as="h3"
                                      className={styles.cardTitle}>Office</Text>
                            </div>
                            <div id={"home-contact-info-office-content"}
                                 className={styles.cardContent}>
                                <Text id={"home-contact-info-office-description"}>
                                    We are based in South Africa.<br id={"home-contact-info-office-line-break"}/>
                                    Available for meetings across SAST hours.
                                </Text>
                            </div>
                        </article>
                    </div>

                    <GuidedDemoPanel idPrefix="home-contact-info"/>
                </div>
            </section>
            <Divider id={"home-contact-info-divider"}/>
        </>
    );
}



