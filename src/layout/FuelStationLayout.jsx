import { Outlet } from "react-router-dom";
import FuelStations from "../pages/FuelStations";

const FuelStationLayout = () => {
    return (
        <div>
            <Outlet />
        </div>
    );
};
export default FuelStationLayout;