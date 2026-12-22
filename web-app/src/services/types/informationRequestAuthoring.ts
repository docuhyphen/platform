import {InformationRequestPartyDto} from "../../app/models/models";

export interface InformationRequestPartyChange
{
    party: InformationRequestPartyDto;
    partiesETag: string;
}
