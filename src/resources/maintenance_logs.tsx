import {
  List,
  Datagrid,
  TextField,
  ReferenceField,
  DateField,
  NumberField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  ReferenceInput,
  SelectInput,
  DateInput,
  NumberInput,
} from "react-admin";

const MaintenanceLogForm = () => (
  <>
    <ReferenceInput source="equipment_id" reference="equipment">
      <SelectInput optionText="name" label="Оборудование" fullWidth required />
    </ReferenceInput>
    <ReferenceInput source="employee_id" reference="employees">
      <SelectInput optionText="full_name" label="Сотрудник" fullWidth />
    </ReferenceInput>
    <DateInput
      source="action_date"
      label="Дата проведения"
      fullWidth
      required
    />
    <TextInput
      source="action_type"
      label="Тип работ (например: Замена термопасты)"
      fullWidth
      required
    />
    <TextInput
      source="description"
      label="Описание проблемы и решения"
      multiline
      fullWidth
    />
    <NumberInput source="cost" label="Стоимость (руб.)" fullWidth />
  </>
);

export const MaintenanceLogList = () => (
  <List>
    <Datagrid rowClick="edit">
      <DateField source="action_date" label="Дата" />
      <ReferenceField
        source="equipment_id"
        reference="equipment"
        label="Оборудование"
      >
        <TextField source="name" />
      </ReferenceField>
      <ReferenceField
        source="employee_id"
        reference="employees"
        label="Исполнитель"
      >
        <TextField source="full_name" />
      </ReferenceField>
      <TextField source="action_type" label="Тип работ" />
      <NumberField source="cost" label="Стоимость" />
    </Datagrid>
  </List>
);

export const MaintenanceLogEdit = () => (
  <Edit>
    <SimpleForm>
      <MaintenanceLogForm />
    </SimpleForm>
  </Edit>
);

export const MaintenanceLogCreate = () => (
  <Create>
    <SimpleForm>
      <MaintenanceLogForm />
    </SimpleForm>
  </Create>
);
