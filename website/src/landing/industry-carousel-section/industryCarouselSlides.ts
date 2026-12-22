export type IndustryVisualClass =
    | "visualNavy"
    | "visualSlate"
    | "visualIndigo"
    | "visualTeal"
    | "visualAzure";

export type IndustrySlide = {
    title: string;
    visualClass: IndustryVisualClass;
    screenshotSrc: string;
};

export const industrySlides: IndustrySlide[] = [
    {
        title: "Accounting & Audit Firms",
        visualClass: "visualIndigo",
        screenshotSrc: "/demo-screenshots/app-screenshot-accounting.JPG",
    },
    {
        title: "Banks & Lending Institutions",
        visualClass: "visualAzure",
        screenshotSrc: "/demo-screenshots/app-screenshot-banking-lending.JPG",
    },
    {
        title: "Law Firms & Legal Practices",
        visualClass: "visualNavy",
        screenshotSrc: "/demo-screenshots/app-screenshot-legal.JPG",
    },
    {
        title: "Real Estate & Property Management",
        visualClass: "visualSlate",
        screenshotSrc: "/demo-screenshots/app-screenshot-real-estate.JPG",
    },
    {
        title: "Healthcare & Medical Practices",
        visualClass: "visualTeal",
        screenshotSrc: "/demo-screenshots/app-screenshot-healthcare.JPG",
    },
];
