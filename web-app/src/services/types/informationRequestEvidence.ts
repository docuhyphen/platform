import {InformationRequestEvidenceCommandResultDto} from "../../app/models/models";
import {RuntimeCommandOptions} from "./informationRequestRuntime";

export interface InformationRequestEvidenceAttributesInput
{
    issuer?: string;
    jurisdiction?: string;
    language?: string;
    issuedOn?: string;
    expiresOn?: string;
    coverageStartsOn?: string;
    coverageEndsOn?: string;
    certificationReference?: string;
    signatureReference?: string;
}

export interface InformationRequestEvidenceUploadOptions extends RuntimeCommandOptions
{
    attributes?: InformationRequestEvidenceAttributesInput;
    onProgress?: (percent: number) => void;
}

export type InformationRequestEvidenceCommandOutcome =
    | { outcome: "SAVED"; result: InformationRequestEvidenceCommandResultDto }
    | { outcome: "STALE" };

export type InformationRequestEvidenceContentUse = "content" | "preview";
