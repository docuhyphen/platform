import {FieldValueType, FieldOption, FieldDataClassification, FieldScopeKind, SchemaTargetResourceType, SchemaCompatibility, SchemaAssignmentDto} from "../../app/models/models";

export interface FieldContractRequest
{
    valueType: FieldValueType;
    label: string;
    description?: string;
    helpText?: string;
    constraintsJson?: string;
    options?: FieldOption[];
    dataClassification?: FieldDataClassification;
    isSearchable?: boolean;
    isFilterable?: boolean;
    isSortable?: boolean;
    isReportable?: boolean;
}

export interface CreateFieldDefinitionRequest
{
    namespace: string;
    fieldKey: string;
    scopeKind?: FieldScopeKind;
    contract: FieldContractRequest;
}

export interface BindingRequest
{
    fieldContractId: string;
    displayOrder?: number;
    section?: string;
    isRequired?: boolean;
    isReadOnly?: boolean;
    defaultValueJson?: string;
    visibility?: FieldDataClassification;
}

export interface CreateSchemaRequest
{
    namespace: string;
    schemaKey: string;
    displayName: string;
    description?: string;
    scopeKind?: FieldScopeKind;
    targetResourceType?: SchemaTargetResourceType;
    bindings?: BindingRequest[];
}

export interface UpdateBindingsRequest
{
    bindings: BindingRequest[];
}

export interface PublishSchemaRequest
{
    compatibility?: SchemaCompatibility;
}

export interface FieldValueEntry
{
    fieldContractId: string;
    value: unknown;
}

export interface SetFieldValuesRequest
{
    values: FieldValueEntry[];
}

export interface AssignSchemaRequest
{
    schemaDefinitionId: string;
}

export interface ListFieldDefinitionsParams
{
    scopeKind?: FieldScopeKind;
}

export interface ListSchemasParams
{
    scopeKind?: FieldScopeKind;
}

export type SetFieldValuesResult =
    | { outcome: 'SAVED'; assignment: SchemaAssignmentDto }
    | { outcome: 'STALE' };
