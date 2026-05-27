import {
  List,
  Datagrid,
  TextField,
  ReferenceField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  ReferenceInput,
  SelectInput,
  DateInput,
  FunctionField,
  regex,
  required,
  DateField,
  FormTab,
  NumberField,
  ReferenceManyField,
  TabbedForm,
} from "react-admin";
import { Chip } from "@mui/material";

const equipmentFilters = [
  <TextInput source="inventory_number" label="Поиск по Инв. №" alwaysOn />,
  <ReferenceInput source="status_id" reference="statuses" label="Статус">
    <SelectInput optionText="name" />
  </ReferenceInput>,
  <ReferenceInput source="location_id" reference="locations" label="Аудитория">
    <SelectInput optionText="room_number" />
  </ReferenceInput>,
];

const macValidation = regex(
  /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/,
  "Неверный формат MAC",
);
const ipValidation = regex(
  /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/,
  "Неверный формат IP",
);

const EquipmentForm = () => (
  <>
    <TextInput
      source="inventory_number"
      label="Инвентарный номер"
      fullWidth
      validate={[required()]}
    />
    <TextInput
      source="name"
      label="Наименование"
      fullWidth
      validate={[required()]}
    />
    <TextInput source="serial_number" label="Серийный номер" fullWidth />
    <TextInput
      source="mac_address"
      label="MAC-адрес"
      fullWidth
      validate={macValidation}
    />
    <TextInput
      source="ip_address"
      label="IP-адрес"
      fullWidth
      validate={ipValidation}
    />
    <DateInput
      source="purchase_date"
      label="Дата постановки на баланс"
      fullWidth
    />

    <ReferenceInput source="category_id" reference="categories">
      <SelectInput optionText="name" label="Категория" fullWidth />
    </ReferenceInput>

    <ReferenceInput source="status_id" reference="statuses">
      <SelectInput optionText="name" label="Статус" fullWidth />
    </ReferenceInput>

    <ReferenceInput source="location_id" reference="locations">
      <SelectInput optionText="room_number" label="Аудитория" fullWidth />
    </ReferenceInput>

    <ReferenceInput source="responsible_employee_id" reference="employees">
      <SelectInput
        optionText="full_name"
        label="Ответственный сотрудник"
        fullWidth
      />
    </ReferenceInput>
  </>
);

export const EquipmentList = () => (
  <List filters={equipmentFilters}>
    <Datagrid rowClick="edit">
      <TextField source="inventory_number" label="Инв. №" />
      <TextField source="name" label="Наименование" />

      <ReferenceField
        source="category_id"
        reference="categories"
        label="Категория"
      >
        <TextField source="name" />
      </ReferenceField>

      <ReferenceField source="status_id" reference="statuses" label="Статус">
        <FunctionField
          render={(record: any) => {
            let color: "default" | "success" | "warning" | "error" = "default";
            if (record.name === "В эксплуатации") color = "success";
            if (record.name === "В ремонте") color = "warning";
            if (record.name === "Списано") color = "error";

            return <Chip label={record.name} color={color} size="small" />;
          }}
        />
      </ReferenceField>

      <ReferenceField
        source="location_id"
        reference="locations"
        label="Аудитория"
      >
        <TextField source="room_number" />
      </ReferenceField>

      <ReferenceField
        source="responsible_employee_id"
        reference="employees"
        label="МОЛ"
      >
        <TextField source="full_name" />
      </ReferenceField>
    </Datagrid>
  </List>
);

export const EquipmentEdit = () => (
  <Edit>
    <TabbedForm>
      <FormTab label="Основная информация">
        <EquipmentForm />
      </FormTab>

      <FormTab label="История ТО">
        <ReferenceManyField
          reference="maintenance_logs"
          target="equipment_id"
          label=""
        >
          <Datagrid>
            <DateField source="action_date" label="Дата" />
            <TextField source="action_type" label="Тип работ" />
            <TextField source="description" label="Описание" />
            <NumberField source="cost" label="Стоимость" />
          </Datagrid>
        </ReferenceManyField>
      </FormTab>
    </TabbedForm>
  </Edit>
);

export const EquipmentCreate = () => (
  <Create>
    <SimpleForm>
      <EquipmentForm />
    </SimpleForm>
  </Create>
);
