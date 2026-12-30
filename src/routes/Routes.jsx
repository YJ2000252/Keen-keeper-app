import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layout/MainLayout";
import HomePage from "../HomePage/HomePage";
import Timeline from "../Timeline/Timeline";
import ShowDetails from "../ShowDetails/ShowDetails";
import ErrorPage from "../ErrorPage/ErrorPage";

export const router = createBrowserRouter([

{
    path:"/",
    element:<MainLayout/>,
    children: [
        {
            index:true,
            path: "/",
            element:<HomePage/>
        },
        {
            path: "timeline",
            element: <Timeline/>
        },
        {
            path : "stats",
            hydrateFallbackElement: (
                <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-label="Loading analytics">
                    <span className="loading loading-spinner loading-lg text-[#244D3F]"></span>
                </div>
            ),
            lazy: async () => {
                const { default: Stats } = await import("../stats/Stats");
                return { Component: Stats };
            }
        },

        {
            path:"/friend/:id",
            element: <ShowDetails />
        },

    ]
},

{
    path: "*",
    element: <ErrorPage />
}

]);