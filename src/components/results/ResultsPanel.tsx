"use client";

import dynamic from "next/dynamic";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { PrimaryMetrics } from "./PrimaryMetrics";
import { VarianceRow } from "./VarianceRow";
import { MentalShortcuts } from "./MentalShortcuts";
import type { ChargingResults, CalculatorInputs, CostVsPriceDataPoint, TimeVsSpeedDataPoint, SessionBreakdownDataPoint } from "@/types";

// Dynamic chart imports — avoids Recharts SSR issues
const CostVsPriceChart = dynamic(
  () => import("@/components/charts/CostVsPriceChart").then((m) => m.CostVsPriceChart),
  { ssr: false, loading: () => <ChartSkeleton /> }
);
const TimeVsSpeedChart = dynamic(
  () => import("@/components/charts/TimeVsSpeedChart").then((m) => m.TimeVsSpeedChart),
  { ssr: false, loading: () => <ChartSkeleton /> }
);
const SessionBreakdownChart = dynamic(
  () => import("@/components/charts/SessionBreakdownChart").then((m) => m.SessionBreakdownChart),
  { ssr: false, loading: () => <ChartSkeleton /> }
);

function ChartSkeleton() {
  return <div className="h-[180px] bg-surface-2 rounded-xl animate-pulse" />;
}

interface ResultsPanelProps {
  results: ChargingResults;
  inputs: CalculatorInputs;
  vehicleName: string;
  costVsPriceData: CostVsPriceDataPoint[];
  timeVsSpeedData: TimeVsSpeedDataPoint[];
  sessionBreakdownData: SessionBreakdownDataPoint[];
  onSave?: () => void;
}

export function ResultsPanel({
  results,
  inputs,
  vehicleName,
  costVsPriceData,
  timeVsSpeedData,
  sessionBreakdownData,
  onSave,
}: ResultsPanelProps) {
  return (
    <div className="flex flex-col gap-4 animate-slide-up">
      {/* Primary metrics */}
      <Card>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold text-text-muted uppercase tracking-widest">
              Results
            </h2>
            {onSave && (
              <Button variant="ghost" size="sm" onClick={onSave}>
                Save session
              </Button>
            )}
          </div>
          <PrimaryMetrics results={results} />
        </div>
      </Card>

      {/* Variance */}
      <Card>
        <VarianceRow variance={results.variance} />
      </Card>

      {/* Session breakdown chart */}
      <Card>
        <div className="flex flex-col gap-3">
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
            Battery breakdown
          </span>
          <SessionBreakdownChart data={sessionBreakdownData} batteryKwh={inputs.batteryKwh} />
        </div>
      </Card>

      {/* Cost vs Price chart */}
      <Card>
        <div className="flex flex-col gap-3">
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
            Cost vs price per kWh
          </span>
          <CostVsPriceChart
            data={costVsPriceData}
            currentPrice={inputs.pricePerKwh}
            energyKwh={results.energyKwh}
          />
        </div>
      </Card>

      {/* Time vs Speed chart */}
      <Card>
        <div className="flex flex-col gap-3">
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
            Time vs charger speed
          </span>
          <TimeVsSpeedChart
            data={timeVsSpeedData}
            currentChargerKw={inputs.chargerKw}
          />
        </div>
      </Card>

      <Divider />

      {/* Mental shortcuts */}
      <MentalShortcuts batteryKwh={inputs.batteryKwh} vehicleName={vehicleName} />

      {/* Maths explanation */}
      <Card className="bg-surface-2/50">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
            How it&apos;s calculated
          </span>
          <div className="flex flex-col gap-1.5 text-xs text-text-muted leading-relaxed">
            <p>
              <span className="text-text-secondary font-medium">Energy:</span>{" "}
              {inputs.batteryKwh} kWh × ({inputs.targetSoc}% − {inputs.currentSoc}%) ÷ 100 = {results.energyKwh.toFixed(1)} kWh
            </p>
            <p>
              <span className="text-text-secondary font-medium">Cost:</span>{" "}
              {results.energyKwh.toFixed(1)} kWh × £{inputs.pricePerKwh.toFixed(2)} = £{results.costGbp.toFixed(2)}
            </p>
            <p>
              <span className="text-text-secondary font-medium">Time:</span>{" "}
              {results.energyKwh.toFixed(1)} kWh ÷ {Math.round(results.averagePowerKw)} kW avg = {Math.round(results.timeMinutes)} min
            </p>
            <p className="text-text-muted/70 pt-1">
              Taper estimate: {inputs.chargerKw} kW peak → {Math.round(results.averagePowerKw)} kW average.
              Real-world charging slows above 80% SoC and in cold conditions.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
