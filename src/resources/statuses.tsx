import {
  List,
  Datagrid,
  TextField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
} from "react-admin";

const StatusForm = () => (
  <TextInput source="name" label="Название статуса" fullWidth required />
);

export const StatusList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="name" label="Статус" />
    </Datagrid>
  </List>
);

export const StatusEdit = () => (
  <Edit>
    <SimpleForm>
      <StatusForm />
    </SimpleForm>
  </Edit>
);

export const StatusCreate = () => (
  <Create>
    <SimpleForm>
      <StatusForm />
    </SimpleForm>
  </Create>
);
