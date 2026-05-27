import {
  List,
  Datagrid,
  TextField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
} from "react-admin";

const EmployeeForm = () => (
  <>
    <TextInput source="full_name" label="ФИО" fullWidth required />
    <TextInput source="position" label="Должность" fullWidth required />
    <TextInput source="department" label="Отдел / Кафедра" fullWidth />
  </>
);

export const EmployeeList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="full_name" label="ФИО" />
      <TextField source="position" label="Должность" />
      <TextField source="department" label="Отдел" />
    </Datagrid>
  </List>
);

export const EmployeeEdit = () => (
  <Edit>
    <SimpleForm>
      <EmployeeForm />
    </SimpleForm>
  </Edit>
);

export const EmployeeCreate = () => (
  <Create>
    <SimpleForm>
      <EmployeeForm />
    </SimpleForm>
  </Create>
);
