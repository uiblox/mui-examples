import { Routes, Route } from "react-router";
import { BasicSearch } from "../pages/BasicSearch";

export const AllRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<BasicSearch />} />
        {/* <Route path="/movies/popular" element={} /> */}
      </Routes>
    </>
  );
};
