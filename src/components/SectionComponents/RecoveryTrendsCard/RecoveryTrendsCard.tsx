import dayjs from "dayjs";
import { Box, Group, Text } from "@mantine/core";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAppReducedMotion } from "../../../shared/hooks/useAppReducedMotion/useAppReducedMotion";
import type { ReactNode } from "react";
import SectionCard from "../../baseComponents/SectionCard/SectionCard";
import styles from "./RecoveryTrendsCard.module.scss";

type TrendPoint = {
  rawDate: string;
  date: string;
  pain: number | null;
  fatigue: number | null;
  mobility: number | null;
  confidence: number | null;
};

type RecoveryTrendsCardProps = {
  data: TrendPoint[];
  topContent?: ReactNode;
};

type MetricKey = "pain" | "fatigue" | "mobility" | "confidence";
type RangeKey = "14d" | "28d" | "3m" | "6m" | "1y";

const METRIC_LABELS: Record<MetricKey, string> = {
  pain: "Pain",
  fatigue: "Fatigue",
  mobility: "Mobility",
  confidence: "Confidence",
};

const RANGE_LABELS: Record<RangeKey, string> = {
  "14d": "14d",
  "28d": "28d",
  "3m": "3m",
  "6m": "6m",
  "1y": "1y",
};

const RANGE_DAYS: Record<RangeKey, number> = {
  "14d": 14,
  "28d": 28,
  "3m": 90,
  "6m": 180,
  "1y": 365,
};

export default function RecoveryTrendsCard({
  data,
  topContent,
}: RecoveryTrendsCardProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>("pain");
  const [selectedRange, setSelectedRange] = useState<RangeKey>("14d");
  const shouldReduceMotion = useAppReducedMotion();

  const filteredData = useMemo(() => {
    if (data.length === 0) return [];

    const latestDate = dayjs(data[data.length - 1].rawDate);
    const startDate = latestDate.subtract(RANGE_DAYS[selectedRange] - 1, "day");

    return data.filter((point) => {
      const pointDate = dayjs(point.rawDate);
      return (
        pointDate.isSame(startDate, "day") ||
        pointDate.isAfter(startDate, "day")
      );
    });
  }, [data, selectedRange]);

  const chartColor = "#4d8fe8";

  const hasEnoughDataForRange =
    data.length > 0 &&
    dayjs(data[data.length - 1].rawDate).diff(dayjs(data[0].rawDate), "day") +
      1 >=
      RANGE_DAYS[selectedRange];

  return (
    <SectionCard title="Recovery Trends" className={styles.card}>
      <Box className={styles.wrapper}>
        {topContent && <Box className={styles.topContent}>{topContent}</Box>}

        <Group justify="space-between" align="center" className={styles.topRow}>
          <Group gap="sm" className={styles.metricTabs}>
            {(["pain", "fatigue", "mobility", "confidence"] as MetricKey[]).map(
              (metric) => (
                <button
                  key={metric}
                  type="button"
                  className={[
                    styles.metricTab,
                    selectedMetric === metric ? styles.metricTabActive : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => setSelectedMetric(metric)}
                >
                  {METRIC_LABELS[metric]}
                </button>
              )
            )}
          </Group>

          <Group gap="xs" className={styles.rangeTabs}>
            {(["14d", "28d", "3m", "6m", "1y"] as RangeKey[]).map((range) => (
              <button
                key={range}
                type="button"
                className={[
                  styles.rangeTab,
                  selectedRange === range ? styles.rangeTabActive : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => setSelectedRange(range)}
              >
                {RANGE_LABELS[range]}
              </button>
            ))}
          </Group>
        </Group>

        <Box className={styles.chartWrap}>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart
              key={`${selectedMetric}-${selectedRange}`}
              data={filteredData}
            >
              <defs>
                <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColor} stopOpacity={0.22} />
                  <stop
                    offset="95%"
                    stopColor={chartColor}
                    stopOpacity={0.03}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                minTickGap={18}
              />

              <YAxis
                domain={[0, 10]}
                ticks={[0, 2, 4, 6, 8, 10]}
                tickLine={false}
                axisLine={false}
                tickMargin={6}
                width={28}
              />

              <Tooltip
                cursor={{ stroke: "rgba(77, 143, 232, 0.18)", strokeWidth: 2 }}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid rgba(47, 141, 228, 0.10)",
                  boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
                  background: "rgba(255,255,255,0.96)",
                }}
                formatter={(value) => {
                  const safeValue =
                    typeof value === "number"
                      ? value
                      : Number(Array.isArray(value) ? value[0] : value) || 0;

                  return [`${safeValue}/10`, METRIC_LABELS[selectedMetric]];
                }}
              />

              <Area
                type="monotone"
                dataKey={selectedMetric}
                connectNulls
                stroke={chartColor}
                strokeWidth={3}
                fill="url(#trendFill)"
                isAnimationActive={!shouldReduceMotion}
                animationDuration={shouldReduceMotion ? 0 : 300}
                dot={{
                  r: 3,
                  strokeWidth: 2,
                  fill: "#ffffff",
                  stroke: chartColor,
                }}
                activeDot={{
                  r: 5,
                  strokeWidth: 2,
                  fill: "#ffffff",
                  stroke: chartColor,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>

        <Text className={styles.helperText}>
          {selectedMetric === "pain" || selectedMetric === "fatigue"
            ? "Lower is better over time."
            : "Higher is better over time."}
          {!hasEnoughDataForRange
            ? " More data is needed before longer ranges look different."
            : ""}
        </Text>
      </Box>
    </SectionCard>
  );
}
