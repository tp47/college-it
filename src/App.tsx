import { Admin, Resource } from "react-admin";
import { dataProvider, authProvider } from "./providers";
import { i18nProvider } from "./providers/i18nProvider";
import { Dashboard } from "./pages/dashboard";

// Импорт иконок
import ComputerIcon from "@mui/icons-material/Computer";
import BuildIcon from "@mui/icons-material/Build";
import CategoryIcon from "@mui/icons-material/Category";
import RoomIcon from "@mui/icons-material/Room";
import InfoIcon from "@mui/icons-material/Info";
import PeopleIcon from "@mui/icons-material/People";

import {
  EquipmentList,
  EquipmentEdit,
  EquipmentCreate,
} from "./resources/equipment";
import {
  MaintenanceLogList,
  MaintenanceLogEdit,
  MaintenanceLogCreate,
} from "./resources/maintenance_logs";
import {
  CategoryList,
  CategoryEdit,
  CategoryCreate,
} from "./resources/categories";
import { StatusList, StatusEdit, StatusCreate } from "./resources/statuses";
import {
  LocationList,
  LocationEdit,
  LocationCreate,
} from "./resources/locations";
import {
  EmployeeList,
  EmployeeEdit,
  EmployeeCreate,
} from "./resources/employees";
import { darkTheme, lightTheme } from "./theme";

export const App = () => (
  <Admin
    dataProvider={dataProvider}
    authProvider={authProvider}
    i18nProvider={i18nProvider}
    dashboard={Dashboard}
    theme={lightTheme}
    darkTheme={darkTheme}
    requireAuth
  >
    <Resource
      name="equipment"
      list={EquipmentList}
      edit={EquipmentEdit}
      create={EquipmentCreate}
      options={{ label: "Оборудование" }}
      recordRepresentation="name"
      icon={ComputerIcon}
    />
    <Resource
      name="maintenance_logs"
      list={MaintenanceLogList}
      edit={MaintenanceLogEdit}
      create={MaintenanceLogCreate}
      options={{ label: "Журнал ТО" }}
      icon={BuildIcon}
    />
    <Resource
      name="categories"
      list={CategoryList}
      edit={CategoryEdit}
      create={CategoryCreate}
      options={{ label: "Категории" }}
      recordRepresentation="name"
      icon={CategoryIcon}
    />
    <Resource
      name="locations"
      list={LocationList}
      edit={LocationEdit}
      create={LocationCreate}
      options={{ label: "Аудитории" }}
      recordRepresentation="room_number"
      icon={RoomIcon}
    />
    <Resource
      name="statuses"
      list={StatusList}
      edit={StatusEdit}
      create={StatusCreate}
      options={{ label: "Статусы" }}
      recordRepresentation="name"
      icon={InfoIcon}
    />
    <Resource
      name="employees"
      list={EmployeeList}
      edit={EmployeeEdit}
      create={EmployeeCreate}
      options={{ label: "Сотрудники" }}
      recordRepresentation="full_name"
      icon={PeopleIcon}
    />
  </Admin>
);
