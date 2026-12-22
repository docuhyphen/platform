import React from "react";
import {Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow} from "@fluentui/react-components";
import {useHelpArticleTableStyles} from "./HelpArticleTableStyles.tsx";
import HelpInlineText from "../help-inline-text/HelpInlineText.tsx";

type HelpArticleTableProps = {
    id: string;
    columns: string[];
    rows: string[][];
};

const HelpArticleTable: React.FC<HelpArticleTableProps> = ({id, columns, rows}) =>
{
    const styles = useHelpArticleTableStyles();

    return (
        <div id={`${id}-scroller`}
             className={styles.tableScroller}>
            <Table id={id}
                   size="small">
                <TableHeader id={`${id}-header`}>
                    <TableRow id={`${id}-header-row`}>
                        {columns.map((column, columnIndex) => (
                            <TableHeaderCell id={`${id}-column-${columnIndex}`}
                                             key={`${id}-column-${columnIndex}`}
                                             className={styles.tableCell}>
                                <HelpInlineText id={`${id}-column-${columnIndex}`}
                                                text={column}/>
                            </TableHeaderCell>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody id={`${id}-body`}>
                    {rows.map((row, rowIndex) => (
                        <TableRow id={`${id}-row-${rowIndex}`}
                                  key={`${id}-row-${rowIndex}`}>
                            {row.map((cell, cellIndex) => (
                                <TableCell id={`${id}-row-${rowIndex}-cell-${cellIndex}`}
                                           key={`${id}-row-${rowIndex}-cell-${cellIndex}`}
                                           className={styles.tableCell}>
                                    <HelpInlineText id={`${id}-row-${rowIndex}-cell-${cellIndex}`}
                                                    text={cell}/>
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};

export default HelpArticleTable;
