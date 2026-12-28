import {Suspense} from "react";
import {Route, Routes} from "react-router-dom";
import {StoryProfileProvider} from "./context/StoryProfileContext.tsx";
import {INDUSTRY_PAGES_ENABLED} from "./landing/industryOptions.ts";
import type {AppProps} from "./model/pageModels.ts";
import {Seo} from "./seo/Seo.tsx";
import {ReadingPanelProvider} from "./shared/reading-panel/ReadingPanelContext.tsx";
import {ScrollToHashHandler} from "./shared/ScrollToHashHandler.tsx";

export default function App({pages}: AppProps)
{
    return (
        <StoryProfileProvider>
            <ReadingPanelProvider>
                <Seo/>
                <ScrollToHashHandler/>
                <Suspense>
                    <Routes>
                        <Route
                            path="/"
                            element={<pages.landing/>}
                        />
                        <Route
                            path="/pricing"
                            element={<pages.pricing/>}
                        />
                        {INDUSTRY_PAGES_ENABLED && (
                            <Route
                                path="/industries/:industry"
                                element={<pages.industries/>}
                            />
                        )}
                        <Route
                            path="/security"
                            element={<pages.security/>}
                        />
                        <Route
                            path="/privacy-policy"
                            element={<pages.privacyPolicy/>}
                        />
                        <Route
                            path="/terms-of-service"
                            element={<pages.termsOfService/>}
                        />
                        <Route
                            path="*"
                            element={<pages.notFound/>}
                        />
                    </Routes>
                </Suspense>
            </ReadingPanelProvider>
        </StoryProfileProvider>
    );
}
