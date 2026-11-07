import React from "react";
import {Link, TableCell, TableRow} from "@fluentui/react-components";
import {AuditEventDto} from "../../../models/models.tsx";
import {formatDateTime} from "../../../helpers.ts";
import {
    formatAuditActor,
    formatAuditEntityLabel,
    formatAuditEventType,
    formatAuditOutcome,
} from "../../auditDisplayFormatters.ts";
import AuditCategoryBadge from "../audit-category-badge/AuditCategoryBadge.tsx";

interface AuditEventTableRowProps
{
    event: AuditEventDto;
    className: string;
    onEventClick: (event: AuditEventDto) => void;
}

const AuditEventTableRow: React.FC<AuditEventTableRowProps> = ({event, className, onEventClick}) =>
{
    const occurredAt = formatDateTime(event.occurredAt);
    const eventType = formatAuditEventType(event.eventTypeKey);

    const openDetails = (clickEvent: React.MouseEvent) =>
    {
        clickEvent.stopPropagation();
        onEventClick(event);
    };

    return (
        <TableRow id={`audit-event-row-${event.eventId}`}
                  className={className}
                  onClick={() => onEventClick(event)}>
            <TableCell id={"audit-event-table-table-cell-1"}>
                <Link id={`audit-event-row-details-${event.eventId}`}
                      as="button"
                      aria-label={`${occurredAt} ${eventType}, view details`}
                      onClick={openDetails}>
                    {occurredAt}
                </Link>
            </TableCell>
            <TableCell id={"audit-event-table-table-cell-2"}>
                <AuditCategoryBadge category={event.category}/>
            </TableCell>
            <TableCell id={"audit-event-table-table-cell-3"}>{eventType}</TableCell>
            <TableCell id={"audit-event-table-table-cell-4"}>{formatAuditOutcome(event.outcome)}</TableCell>
            <TableCell id={"audit-event-table-table-cell-5"}>{formatAuditActor(event.actorKind, event.actorLabel)}</TableCell>
            <TableCell id={"audit-event-table-table-cell-6"}>{formatAuditEntityLabel(event.targetLabel, event.targetType)}</TableCell>
        </TableRow>
    );
};

export default AuditEventTableRow;
