import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import { useGetList } from "react-admin";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend,
  Area,
  ComposedChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import type { NameType } from "recharts/types/component/DefaultTooltipContent";

const PIE_COLORS = [
  "#1976d2",
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
  "#9c27b0",
  "#0288d1",
];

export const Dashboard = () => {
  const { data: equipment, isLoading: isLoadingEq } = useGetList("equipment", {
    pagination: { page: 1, perPage: 2000 },
  });
  const { data: categories, isLoading: isLoadingCat } = useGetList(
    "categories",
    { pagination: { page: 1, perPage: 100 } },
  );
  const { data: statuses, isLoading: isLoadingStat } = useGetList("statuses", {
    pagination: { page: 1, perPage: 100 },
  });
  const { data: locations, isLoading: isLoadingLoc } = useGetList("locations", {
    pagination: { page: 1, perPage: 100 },
  });
  const { data: maintenanceLogs, isLoading: isLoadingMaint } = useGetList(
    "maintenance_logs",
    { pagination: { page: 1, perPage: 2000 } },
  );

  if (
    isLoadingEq ||
    isLoadingCat ||
    isLoadingStat ||
    isLoadingLoc ||
    isLoadingMaint
  ) {
    return <CircularProgress sx={{ display: "block", margin: "20px auto" }} />;
  }

  if (
    !equipment ||
    !categories ||
    !statuses ||
    !locations ||
    !maintenanceLogs
  ) {
    return (
      <Typography color="error" sx={{ m: 2 }}>
        Ошибка загрузки данных
      </Typography>
    );
  }

  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c.name]));
  const statusMap = Object.fromEntries(statuses.map((s) => [s.id, s.name]));
  const locationMap = Object.fromEntries(
    locations.map((l) => [l.id, `Ауд. ${l.room_number}`]),
  );
  const equipmentMap = Object.fromEntries(
    equipment.map((e) => [e.id, { name: e.name, category_id: e.category_id }]),
  );

  const locationMatrixMap: Record<string, any> = {};
  const categoryAnalysisMap: Record<
    string,
    { name: string; total: number; issue: number }
  > = {};

  let inRepair = 0;
  let writtenOff = 0;

  equipment.forEach((item) => {
    const locName = item.location_id ? locationMap[item.location_id] : "Склад";
    const statName = statusMap[item.status_id] || "Неизвестно";
    const catName = categoryMap[item.category_id] || "Без категории";

    if (statName === "В ремонте") inRepair++;
    if (statName === "Списано") writtenOff++;

    if (!locationMatrixMap[locName]) {
      locationMatrixMap[locName] = {
        name: locName,
        "В эксплуатации": 0,
        "В ремонте": 0,
        Списано: 0,
        Резерв: 0,
      };
    }
    if (locationMatrixMap[locName][statName] !== undefined) {
      locationMatrixMap[locName][statName] += 1;
    } else {
      locationMatrixMap[locName][statName] = 1;
    }

    if (!categoryAnalysisMap[catName]) {
      categoryAnalysisMap[catName] = { name: catName, total: 0, issue: 0 };
    }
    categoryAnalysisMap[catName].total += 1;
    if (statName === "В ремонте" || statName === "Списано") {
      categoryAnalysisMap[catName].issue += 1;
    }
  });

  const locationMatrixData = Object.values(locationMatrixMap).sort(
    (a, b) =>
      b["В эксплуатации"] +
      b["В ремонте"] -
      (a["В эксплуатации"] + a["В ремонте"]),
  );

  const categoryAnalysisData = Object.values(categoryAnalysisMap).sort(
    (a, b) => b.total - a.total,
  );

  let totalCost = 0;
  const timelineMap: Record<
    string,
    { date: string; cost: number; count: number }
  > = {};
  const costByCategoryMap: Record<string, number> = {};
  const maintCountByEquipmentMap: Record<string, number> = {};

  maintenanceLogs.forEach((log) => {
    const cost = Number(log.cost) || 0;
    totalCost += cost;

    if (log.action_date) {
      const dateObj = new Date(log.action_date);
      const monthYear = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}`;
      if (!timelineMap[monthYear]) {
        timelineMap[monthYear] = { date: monthYear, cost: 0, count: 0 };
      }
      timelineMap[monthYear].cost += cost;
      timelineMap[monthYear].count += 1;
    }

    const eqInfo = equipmentMap[log.equipment_id];
    if (eqInfo) {
      const catName = categoryMap[eqInfo.category_id] || "Без категории";
      costByCategoryMap[catName] = (costByCategoryMap[catName] || 0) + cost;
      maintCountByEquipmentMap[eqInfo.name] =
        (maintCountByEquipmentMap[eqInfo.name] || 0) + 1;
    }
  });

  const timelineData = Object.values(timelineMap).sort((a, b) =>
    a.date.localeCompare(b.date),
  );

  const costByCategoryData = Object.keys(costByCategoryMap)
    .map((key) => ({ name: key, value: costByCategoryMap[key] }))
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value);

  const frequentRepairsData = Object.keys(maintCountByEquipmentMap)
    .map((key) => ({ name: key, count: maintCountByEquipmentMap[key] }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5); // Топ-5 для читаемости

  return (
    <Box sx={{ flexGrow: 1, mt: 2 }}>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Комплексный аналитический мониторинг
      </Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardHeader title="Фонд (Единиц)" />
            <CardContent>
              <Typography variant="h4">{equipment.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardHeader title="Дефектура (В ремонте)" />
            <CardContent>
              <Typography variant="h4" color="warning.main">
                {inRepair}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardHeader title="Амортизация (Списано)" />
            <CardContent>
              <Typography variant="h4" color="error.main">
                {writtenOff}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardHeader title="Общие издержки на ТО" />
            <CardContent>
              <Typography variant="h4" color="primary.main">
                {totalCost.toLocaleString("ru-RU")} ₽
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12 }}>
          <Card sx={{ height: 500 }}>
            <CardHeader title="Кросс-анализ оборудования по аудиториям и статусам" />
            <CardContent sx={{ height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={locationMatrixData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip />
                  <Legend />
                  <Bar dataKey="В эксплуатации" stackId="a" fill="#2e7d32" />
                  <Bar dataKey="Резерв" stackId="a" fill="#1976d2" />
                  <Bar dataKey="В ремонте" stackId="a" fill="#ed6c02" />
                  <Bar dataKey="Списано" stackId="a" fill="#d32f2f" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Card sx={{ height: 500 }}>
            <CardHeader title="Временной ряд: Финансовые издержки и частота обслуживания" />
            <CardContent sx={{ height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={timelineData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis yAxisId="left" orientation="left" stroke="#2e7d32" />
                  <YAxis yAxisId="right" orientation="right" stroke="#ed6c02" />
                  <RechartsTooltip
                    formatter={(value: any, name: NameType | undefined) =>
                      name === "Затраты (₽)"
                        ? `${Number(value).toLocaleString("ru-RU")} ₽`
                        : value
                    }
                  />
                  <Legend />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="cost"
                    fill="#81c784"
                    stroke="#2e7d32"
                    name="Затраты (₽)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="count"
                    stroke="#ed6c02"
                    strokeWidth={3}
                    name="Количество актов ТО"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Card sx={{ height: 500 }}>
            <CardHeader title="Сравнительный анализ: Объем фонда vs Выход из строя" />
            <CardContent sx={{ height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryAnalysisData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip />
                  <Legend />
                  <Bar dataKey="total" fill="#1976d2" name="Всего на балансе" />
                  <Bar
                    dataKey="issue"
                    fill="#d32f2f"
                    name="Проблемные (Ремонт/Списание)"
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Новые графики */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: 500 }}>
            <CardHeader title="Структура затрат на ТО по категориям оборудования" />
            <CardContent sx={{ height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={costByCategoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={130}
                    paddingAngle={2}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) =>
                      `${name} ${(percent ?? 0 * 100).toFixed(0)}%`
                    }
                  >
                    {costByCategoryData.map((_entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    formatter={(value: any) =>
                      `${Number(value).toLocaleString("ru-RU")} ₽`
                    }
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: 500 }}>
            <CardHeader title="Топ-5 проблемного оборудования (по числу обращений)" />
            <CardContent sx={{ height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={frequentRepairsData}
                  layout="vertical"
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" allowDecimals={false} />
                  <YAxis dataKey="name" type="category" width={150} />
                  <RechartsTooltip />
                  <Bar
                    dataKey="count"
                    fill="#d32f2f"
                    name="Количество актов ТО"
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
