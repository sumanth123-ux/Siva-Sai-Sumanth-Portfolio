import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import { useState } from 'react';

const INITIAL_SEATS = {
  '1A': 'reserved',
  '1B': 'open',
  '1C': 'open',
  '1D': 'reserved',
  '2A': 'open',
  '2B': 'reserved',
  '2C': 'open',
  '2D': 'open',
  '3A': 'reserved',
  '3B': 'open',
  '3C': 'reserved',
  '3D': 'open',
};

const SEAT_ROWS = ['1', '2', '3'];
const SEAT_COLS_LEFT = ['A', 'B'];
const SEAT_COLS_RIGHT = ['C', 'D'];

const AIRLINE_ENDPOINTS = [
  {
    method: 'POST',
    path: '/api/auth/login',
    role: 'Authenticate passenger credentials',
    sample: '{ "tokenType": "Bearer", "authenticated": true }',
  },
  {
    method: 'GET',
    path: '/api/flights',
    role: 'Fetch scheduled routes and open counts',
    sample: '{ "route": "HYD-BLR", "seatsOpen": 7 }',
  },
  {
    method: 'POST',
    path: '/api/bookings',
    role: 'Validate seat state and persist booking',
    sample: '{ "seat": "2C", "status": "CONFIRMED" }',
  },
  {
    method: 'DELETE',
    path: '/api/bookings/{id}',
    role: 'Cancel ticket and release cabin seat',
    sample: '{ "seat": "2C", "status": "CANCELLED" }',
  },
];

export function AirlinePreview() {
  const [tab, setTab] = useState('seats');
  const [seats, setSeats] = useState(INITIAL_SEATS);
  const [selectedEndpointIndex, setSelectedEndpointIndex] = useState(2);
  const [feedback, setFeedback] = useState({
    tone: 'neutral',
    message: 'Click an open seat to reserve, or an occupied seat to test conflict blocking.',
  });

  const openCount = Object.values(seats).filter((s) => s === 'open').length;
  const bookedByVisitor = Object.entries(seats)
    .filter(([, state]) => state === 'booked')
    .map(([code]) => code);

  const handleSeatClick = (code) => {
    const current = seats[code];
    if (current === 'reserved') {
      setFeedback({
        tone: 'blocked',
        message: `Seat ${code} blocked (409 Conflict) — already reserved in flight inventory.`,
      });
      return;
    }

    if (current === 'booked') {
      setSeats((prev) => ({ ...prev, [code]: 'open' }));
      setFeedback({
        tone: 'neutral',
        message: `Seat ${code} released — returned to available cabin inventory.`,
      });
      return;
    }

    setSeats((prev) => ({ ...prev, [code]: 'booked' }));
    setFeedback({
      tone: 'success',
      message: `Seat ${code} reserved — locked against double-booking.`,
    });
  };

  const handleReset = () => {
    setSeats(INITIAL_SEATS);
    setFeedback({
      tone: 'neutral',
      message: 'Cabin state reset. Select any seat to test availability validation.',
    });
  };

  const activeEndpoint = AIRLINE_ENDPOINTS[selectedEndpointIndex];

  return (
    <div className="flex h-full flex-col justify-between bg-[#0B0D12] bento-grid-bg p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-[#9CA6B8]">
          Interactive demo <span aria-hidden="true">/</span> HYD → BLR
        </p>

        <div
          role="tablist"
          aria-label="Airline project preview views"
          className="inline-flex items-center rounded-xl border border-white/[0.08] bg-[#12151E] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'seats'}
            onClick={() => setTab('seats')}
            className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
              tab === 'seats'
                ? 'bg-[#2563EB] text-white'
                : 'text-[#9CA6B8] hover:text-white'
            }`}
          >
            Seat Check
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'api'}
            onClick={() => setTab('api')}
            className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
              tab === 'api'
                ? 'bg-[#2563EB] text-white'
                : 'text-[#9CA6B8] hover:text-white'
            }`}
          >
            REST API
          </button>
        </div>
      </div>

      {tab === 'seats' ? (
        <div className="mt-6 flex flex-1 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#11141C] p-5">
          <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5 text-xs text-[#8D98AA]">
            <span className="font-mono tabular-nums text-[#F3F5F8]">
              {openCount} / {Object.keys(seats).length} open
            </span>
            <div className="flex items-center gap-4">
              <span>Cabin A–D</span>
              {bookedByVisitor.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 font-medium text-[#60A5FA] hover:text-[#93C5FD] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="my-5 space-y-2.5">
            {SEAT_ROWS.map((row) => (
              <div key={row} className="grid grid-cols-[1fr_2rem_1fr] items-center gap-2">
                <div className="grid grid-cols-2 gap-2">
                  {SEAT_COLS_LEFT.map((col) => {
                    const code = `${row}${col}`;
                    return (
                      <SeatButton
                        key={code}
                        code={code}
                        state={seats[code]}
                        onClick={handleSeatClick}
                      />
                    );
                  })}
                </div>
                <span className="text-center font-mono text-xs text-[#7C8799] tabular-nums">
                  {row}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {SEAT_COLS_RIGHT.map((col) => {
                    const code = `${row}${col}`;
                    return (
                      <SeatButton
                        key={code}
                        code={code}
                        state={seats[code]}
                        onClick={handleSeatClick}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/[0.07] pt-3.5">
            <p className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#8D98AA]">
              <span>Dark = Open</span>
              <span aria-hidden="true">·</span>
              <span>Blue = Selected ({bookedByVisitor.length})</span>
              <span aria-hidden="true">·</span>
              <span>Struck = Occupied</span>
            </p>
            <p
              aria-live="polite"
              className={`flex items-start gap-2 text-xs leading-relaxed ${
                feedback.tone === 'blocked'
                  ? 'text-[#FCA5A5]'
                  : feedback.tone === 'success'
                    ? 'text-[#93C5FD]'
                    : 'text-[#A9B2C2]'
              }`}
            >
              {feedback.tone === 'blocked' && (
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              {feedback.tone === 'success' && (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{feedback.message}</span>
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-6 flex flex-1 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#11141C] p-5">
          <div>
            <p className="border-b border-white/[0.07] pb-3 text-xs font-medium text-[#8D98AA]">
              Select an endpoint to inspect sample payload
            </p>
            <div className="divide-y divide-white/[0.06]">
              {AIRLINE_ENDPOINTS.map((endpoint, idx) => {
                const isSelected = idx === selectedEndpointIndex;
                return (
                  <button
                    key={endpoint.path}
                    type="button"
                    onClick={() => setSelectedEndpointIndex(idx)}
                    aria-pressed={isSelected}
                    className={`grid w-full grid-cols-1 gap-1 px-2.5 py-3 text-left transition-colors duration-150 sm:grid-cols-[4.25rem_1fr] sm:items-baseline cursor-pointer ${
                      isSelected ? 'bg-white/[0.05]' : 'hover:bg-white/[0.025]'
                    }`}
                  >
                    <span className="font-mono text-[11px] font-medium text-[#60A5FA]">
                      {endpoint.method}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-mono text-xs text-[#F3F5F8]">
                        {endpoint.path}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#8D98AA]">
                        {endpoint.role}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-white/[0.07] bg-[#0B0D12] px-3.5 py-3">
            <p className="text-[11px] text-[#7C8799]">Sample JSON response</p>
            <p className="mt-1 break-all font-mono text-xs text-[#D7DFEC]">
              {activeEndpoint.sample}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function SeatButton({ code, state, onClick }) {
  const label =
    state === 'open'
      ? `Seat ${code}, available`
      : state === 'booked'
        ? `Seat ${code}, reserved by you, click to cancel`
        : `Seat ${code}, already occupied`;

  const styles =
    state === 'booked'
      ? 'bg-[#2563EB] text-white border-[#3B82F6]'
      : state === 'reserved'
        ? 'bg-[#0B0D12] text-[#5B6577] border-white/[0.05] line-through'
        : 'bg-[#171B26] text-[#F3F5F8] border-white/[0.12] hover:border-[#60A5FA] hover:bg-[#1D2332]';

  return (
    <button
      type="button"
      onClick={() => onClick(code)}
      aria-label={label}
      aria-pressed={state === 'booked'}
      className={`flex h-10 items-center justify-center rounded-lg border font-mono text-xs font-medium tabular-nums transition-colors duration-150 cursor-pointer ${styles}`}
    >
      {code}
    </button>
  );
}

const SCENE_VEHICLES = [
  { id: 'v1', label: 'Bus', x: 52, y: 54, w: 126, h: 52, stroke: '#60A5FA' },
  { id: 'v2', label: 'Car', x: 248, y: 62, w: 78, h: 36, stroke: '#F3F5F8' },
  { id: 'v3', label: 'Truck', x: 204, y: 128, w: 138, h: 50, stroke: '#FBBF24' },
  { id: 'v4', label: 'Bike', x: 108, y: 141, w: 46, h: 24, stroke: '#CBD5E1' },
  { id: 'v5', label: 'Car', x: 66, y: 204, w: 80, h: 36, stroke: '#F3F5F8' },
  { id: 'v6', label: 'Car', x: 228, y: 204, w: 82, h: 36, stroke: '#F3F5F8' },
];

const VEHICLE_CLASSES = ['All', 'Car', 'Bus', 'Truck', 'Bike'];

export function VehicleVisionPreview() {
  const [model, setModel] = useState('YOLOv8');
  const [activeClass, setActiveClass] = useState('All');

  const visibleVehicles =
    activeClass === 'All'
      ? SCENE_VEHICLES
      : SCENE_VEHICLES.filter((v) => v.label === activeClass);

  const pipelineNote =
    model === 'YOLOv8'
      ? 'Single-stage convolutional detector trained on Roboflow-annotated traffic lanes.'
      : 'End-to-end transformer encoder-decoder modeling multi-scale spatial context.';

  return (
    <div className="flex h-full flex-col justify-between bg-[#0B0D12] bento-grid-bg p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-[#9CA6B8]">
          Detection schematic <span aria-hidden="true">/</span> {model}
        </p>

        <div
          role="tablist"
          aria-label="Object detection model"
          className="inline-flex items-center rounded-xl border border-white/[0.08] bg-[#12151E] p-1"
        >
          {['YOLOv8', 'RT-DETR'].map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={model === option}
              onClick={() => setModel(option)}
              className={`min-h-[34px] rounded-lg px-3 py-1 font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                model === option
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#9CA6B8] hover:text-white'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1017]">
        <svg
          viewBox="0 0 400 264"
          role="img"
          aria-label={`Three-lane traffic detection schematic using ${model} highlighting ${visibleVehicles.length} vehicles`}
          className="block h-auto w-full"
        >
          <rect x="0" y="28" width="400" height="226" fill="#0F131C" />
          <line x1="0" y1="36" x2="400" y2="36" stroke="#283142" strokeWidth="1.5" />
          <line x1="0" y1="248" x2="400" y2="248" stroke="#283142" strokeWidth="1.5" />
          <line
            x1="0"
            y1="114"
            x2="400"
            y2="114"
            stroke="#283142"
            strokeWidth="1.25"
            strokeDasharray="12 10"
          />
          <line
            x1="0"
            y1="188"
            x2="400"
            y2="188"
            stroke="#283142"
            strokeWidth="1.25"
            strokeDasharray="12 10"
          />

          {model === 'RT-DETR' &&
            visibleVehicles.slice(1).map((v) => {
              const anchor = visibleVehicles[0];
              return (
                <line
                  key={`link-${v.id}`}
                  x1={anchor.x + anchor.w / 2}
                  y1={anchor.y + anchor.h / 2}
                  x2={v.x + v.w / 2}
                  y2={v.y + v.h / 2}
                  stroke="#3B82F6"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
              );
            })}

          <line
            x1="192"
            y1="36"
            x2="192"
            y2="248"
            stroke="#475569"
            strokeOpacity="0.6"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <text
            x="197"
            y="49"
            fill="#8D98AA"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
          >
            counting gate
          </text>

          {SCENE_VEHICLES.map((vehicle) => {
            const highlighted = activeClass === 'All' || activeClass === vehicle.label;
            return (
              <g
                key={vehicle.id}
                opacity={highlighted ? 1 : 0.18}
                className="transition-opacity duration-200"
              >
                <rect
                  x={vehicle.x + 5}
                  y={vehicle.y + 6}
                  width={vehicle.w - 10}
                  height={vehicle.h - 12}
                  rx={vehicle.label === 'Bike' ? 5 : 4}
                  fill="#182030"
                  stroke="#394458"
                  strokeWidth="1"
                />
                <rect
                  x={vehicle.x + vehicle.w - Math.max(18, vehicle.w * 0.24)}
                  y={vehicle.y + 9}
                  width={Math.max(8, vehicle.w * 0.12)}
                  height={vehicle.h - 18}
                  rx="2"
                  fill="#2C374C"
                />
                <rect
                  x={vehicle.x}
                  y={vehicle.y}
                  width={vehicle.w}
                  height={vehicle.h}
                  fill="none"
                  stroke={vehicle.stroke}
                  strokeWidth={model === 'RT-DETR' ? '1.25' : '1.5'}
                  strokeDasharray={model === 'RT-DETR' ? '6 3' : undefined}
                />
                <rect
                  x={vehicle.x}
                  y={vehicle.y - 14}
                  width={vehicle.label.length * 6.5 + 12}
                  height="14"
                  fill={vehicle.stroke}
                />
                <text
                  x={vehicle.x + 6}
                  y={vehicle.y - 4}
                  fill="#07080B"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {vehicle.label}
                </text>
              </g>
            );
          })}

          <text
            x="14"
            y="18"
            fill="#8D98AA"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            3-lane roadway frame · OpenCV + Roboflow classes
          </text>
        </svg>
      </div>

      <div className="mt-5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter vehicle class">
            {VEHICLE_CLASSES.map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setActiveClass(cls)}
                aria-pressed={activeClass === cls}
                className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  activeClass === cls
                    ? 'bg-[#F3F5F8] text-[#07080B]'
                    : 'text-[#A9B2C2] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-[#9CA6B8] tabular-nums whitespace-nowrap">
            {visibleVehicles.length} shown
          </span>
        </div>

        <p className="text-xs leading-relaxed text-[#8D98AA]">{pipelineNote}</p>
      </div>
    </div>
  );
}
