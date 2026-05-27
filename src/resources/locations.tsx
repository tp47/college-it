import {
  List,
  Datagrid,
  TextField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
} from "react-admin";

const LocationForm = () => (
  <>
    <TextInput source="room_number" label="Номер кабинета" fullWidth required />
    <TextInput source="room_type" label="Тип помещения" fullWidth />
    <TextInput source="building" label="Корпус" fullWidth />
  </>
);

export const LocationList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="room_number" label="Кабинет" />
      <TextField source="room_type" label="Тип" />
      <TextField source="building" label="Корпус" />
    </Datagrid>
  </List>
);

export const LocationEdit = () => (
  <Edit>
    <SimpleForm>
      <LocationForm />
    </SimpleForm>
  </Edit>
);

export const LocationCreate = () => (
  <Create>
    <SimpleForm>
      <LocationForm />
    </SimpleForm>
  </Create>
);
