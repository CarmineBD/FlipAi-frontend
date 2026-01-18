import React, { useEffect, useState } from 'react';
import { useFilters } from '../../../../context/FiltersContext';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const DATE_RANGE_OPTIONS = [
  { value: 'week', label: '1 semana', durationMs: 7 * 24 * 60 * 60 * 1000 },
  { value: 'month', label: '1 mes', durationMs: 30 * 24 * 60 * 60 * 1000 },
  {
    value: 'sixMonths',
    label: '6 meses',
    durationMs: 6 * 30 * 24 * 60 * 60 * 1000,
  },
  { value: 'year', label: '1 año', durationMs: 365 * 24 * 60 * 60 * 1000 },
  {
    value: '2 years',
    label: '2 años',
    durationMs: 2 * 365 * 24 * 60 * 60 * 1000,
  },
  { value: 'all', label: 'todo el tiempo', durationMs: null },
];

const dateTimeFormatter = new Intl.DateTimeFormat('es-ES', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

const formatDateTime = (value) => {
  const timestamp = Number(value);
  if (!Number.isFinite(timestamp)) {
    return '';
  }
  return dateTimeFormatter.format(new Date(timestamp)).replace(',', '');
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const point = payload[0].payload || {};
  const dateLabel = formatDateTime(point.x ?? label);
  const price = Number(point.y);

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #ccc',
        padding: 8,
      }}
    >
      <div>fecha: {dateLabel}</div>
      <div>precio: {Number.isFinite(price) ? price : ''}</div>
    </div>
  );
};

const ChartView = ({ defaultIndex }) => {
  const { filters } = useFilters();
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dateRangeOption, setDateRangeOption] = useState('all');

  useEffect(() => {
    const controller = new AbortController();

    const fetchChartData = async () => {
      setLoading(true);
      setError(null);
      try {
        const selectedRange = DATE_RANGE_OPTIONS.find(
          (option) => option.value === dateRangeOption
        );
        const now = Date.now();
        const reservedDateRange =
          selectedRange && selectedRange.durationMs
            ? [now - selectedRange.durationMs, now]
            : null;
        const baseFilters = filters ? { ...filters } : {};
        if (baseFilters.reserved_date_range) {
          delete baseFilters.reserved_date_range;
        }
        const response = await fetch(
          'http://localhost:3001/api/getProductsChart',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(
              reservedDateRange
                ? { ...baseFilters, reserved_date_range: reservedDateRange }
                : baseFilters
            ),
            signal: controller.signal,
          }
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || 'Error al cargar el grafico');
        }

        setChartData(data);
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Error al cargar el grafico');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchChartData();

    return () => controller.abort();
  }, [filters, dateRangeOption]);

  const data = (chartData?.products || [])
    .map((product) => ({
      x: Number(product.reserved_date),
      y: Number(product.price),
      z: product.id,
    }))
    .filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y));

  const hasData = data.length > 0;

  const xDomain = hasData
    ? (() => {
        const xValues = data.map((point) => point.x);
        const xMin = Math.min(...xValues);
        const xMax = Math.max(...xValues);
        return xMin === xMax ? [xMin - 1, xMax + 1] : [xMin, xMax];
      })()
    : null;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: 8,
          marginBottom: 12,
        }}
      >
        <label htmlFor="chart-date-range">Rango:</label>
        <select
          id="chart-date-range"
          value={dateRangeOption}
          onChange={(event) => setDateRangeOption(event.target.value)}
        >
          {DATE_RANGE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {loading ? (
        <div>Cargando...</div>
      ) : error ? (
        <div>{error}</div>
      ) : !chartData ? null : !hasData ? (
        <div>No hay datos para el grafico</div>
      ) : (
        <ScatterChart
          style={{
            width: '100%',
            maxWidth: '700px',
            maxHeight: '70vh',
            aspectRatio: 1.618,
          }}
          responsive
          margin={{
            top: 20,
            right: 0,
            bottom: 0,
            left: 0,
          }}
        >
          <CartesianGrid />
          <XAxis
            type="number"
            dataKey="x"
            name="reserved date"
            domain={xDomain}
            tickFormatter={formatDateTime}
          />
          <YAxis type="number" dataKey="y" name="price" width="auto" />
          <Tooltip
            cursor={{ strokeDasharray: '3 3' }}
            defaultIndex={defaultIndex}
            content={<CustomTooltip />}
          />
          <Scatter
            activeShape={{ fill: 'red' }}
            name="products"
            data={data}
            fill="#8884d8"
          />
          <RechartsDevtools />
        </ScatterChart>
      )}
    </div>
  );
};

export default ChartView;
