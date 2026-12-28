import {Text, Title2} from "@fluentui/react-components";
import {useNavigate} from "react-router-dom";
import {useStoryProfile} from "../../context/useStoryProfile.ts";
import type {StoryProfileSlug} from "../../model/storyProfileModels.ts";
import {processCatalog} from "../story-catalog/processCatalog.ts";
import {ProcessCard} from "./process-card/ProcessCard.tsx";
import {useProcessCatalogSectionStyles} from "./ProcessCatalogSectionStyles.tsx";

export function ProcessCatalogSection()
{
    const styles = useProcessCatalogSectionStyles();
    const {activeProfileSlug, selectProfile} = useStoryProfile();
    const navigate = useNavigate();

    const showInWorkspace = (slug: StoryProfileSlug) =>
    {
        selectProfile(slug);
        navigate("/#live-workspace-heading");
    };

    return (
        <section
            id="beyond-one-process"
            className={styles.wrapper}
            aria-labelledby="beyond-one-process-heading"
        >
            <div
                id="beyond-one-process-content"
                className={styles.container}
            >
                <div
                    id="beyond-one-process-introduction"
                    className={styles.introduction}
                >
                    <Title2
                        id="beyond-one-process-heading"
                        as="h2"
                        className={styles.heading}
                    >
                        Same platform. Any document-driven process.
                    </Title2>
                    <Text
                        id="beyond-one-process-hint"
                        as="p"
                        className={styles.hint}
                    >
                        Pick one to watch it run.
                    </Text>
                </div>
                <ul
                    id="process-catalog"
                    className={styles.grid}
                >
                    {processCatalog.map((process) => (
                        <ProcessCard
                            key={process.profileSlug}
                            process={process}
                            isActive={process.profileSlug === activeProfileSlug}
                            onSelect={() => showInWorkspace(process.profileSlug)}
                        />
                    ))}
                </ul>
            </div>
        </section>
    );
}
