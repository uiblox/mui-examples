import { Routes, Route } from "react-router";
import { BasicSearch } from "../pages/BasicSearch/BasicSearch";
import { AutoComplete } from "../pages/AutoComplete/AutoComplete";

export const AllRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<BasicSearch />} />
        <Route path="/autoComplete" element={<AutoComplete />} />
      </Routes>
    </>
  );
};
