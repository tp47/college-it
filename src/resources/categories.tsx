import {
  List,
  Datagrid,
  TextField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
} from "react-admin";

const CategoryForm = () => (
  <>
    <TextInput source="name" label="Название" fullWidth required />
    <TextInput source="description" label="Описание" multiline fullWidth />
  </>
);

export const CategoryList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="name" label="Название" />
      <TextField source="description" label="Описание" />
    </Datagrid>
  </List>
);

export const CategoryEdit = () => (
  <Edit>
    <SimpleForm>
      <CategoryForm />
    </SimpleForm>
  </Edit>
);

export const CategoryCreate = () => (
  <Create>
    <SimpleForm>
      <CategoryForm />
    </SimpleForm>
  </Create>
);
