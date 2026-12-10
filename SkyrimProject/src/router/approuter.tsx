import { Route, Routes } from "react-router-dom"
import { HomePage } from "../pages/homepage/homepage"
import { Map } from "../pages/map/map"
import { Lore } from "../pages/lore/lore"
import { Locations } from "../pages/locations/locations"

export const AppRouter = () => {
    return(
        <Routes>
            <Route index element={<HomePage />} />
            <Route path="/map" element={<Map />} />
            <Route path="/locations/:cityId?" element={<Locations />} />
            <Route path="/lore" element={<Lore />} />
        </Routes>
    )
}