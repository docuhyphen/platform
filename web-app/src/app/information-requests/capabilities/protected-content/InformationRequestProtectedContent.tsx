import React from "react";
import {Navigate} from "react-router-dom";
import {
    InformationRequestAvailabilityGate,
    useInformationRequestAvailability,
} from "../useInformationRequestAvailability.ts";

interface InformationRequestProtectedContentProps
{
    element: React.ReactElement;
    requires: InformationRequestAvailabilityGate;
    deniedPath?: string;
}

const InformationRequestProtectedContent = ({
    element,
    requires,
    deniedPath = "/exchanges",
}: InformationRequestProtectedContentProps) =>
{
    const availability = useInformationRequestAvailability();

    return !availability.known || availability[requires]
        ? element
        : <Navigate to={deniedPath}
                    replace/>;
};

export default InformationRequestProtectedContent;
