import {
    Accordion,
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    Text,
    Title2,
} from "@fluentui/react-components";
import type {QuestionListProps} from "../../model/pageSectionModels.ts";
import {useQuestionListStyles} from "./QuestionListStyles.tsx";

export function QuestionList({id, title, questions, children}: QuestionListProps)
{
    const styles = useQuestionListStyles();

    return (
        <section
            id={id}
            className={styles.wrapper}
            aria-labelledby={`${id}-heading`}
        >
            <div
                id={`${id}-content`}
                className={styles.container}
            >
                <Title2
                    id={`${id}-heading`}
                    as="h2"
                    className={styles.heading}
                >
                    {title}
                </Title2>
                <Accordion
                    id={`${id}-list`}
                    className={styles.list}
                    collapsible
                >
                    {questions.map(({id: questionId, question, answer}) => (
                        <AccordionItem
                            id={`${id}-${questionId}`}
                            key={questionId}
                            value={questionId}
                            className={styles.item}
                        >
                            <AccordionHeader
                                id={`${id}-${questionId}-header`}
                                as="h3"
                                size="large"
                                expandIconPosition="end"
                                button={{id: `${id}-${questionId}-button`, className: styles.button}}
                            >
                                {question}
                            </AccordionHeader>
                            <AccordionPanel
                                id={`${id}-${questionId}-panel`}
                                className={styles.panel}
                            >
                                <Text
                                    id={`${id}-${questionId}-answer`}
                                    className={styles.answer}
                                >
                                    {answer}
                                </Text>
                            </AccordionPanel>
                        </AccordionItem>
                    ))}
                </Accordion>
                {children}
            </div>
        </section>
    );
}
