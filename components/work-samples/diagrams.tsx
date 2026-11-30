import type { ReactNode } from "react";

import {
  Activity,
  Actor,
  Assoc,
  Boundary,
  UseCase,
  Decision,
  Diagram,
  Edge,
  End,
  Label,
  Lanes,
  Start,
} from "@/components/work-samples/diagram-kit";

// Visual versions of the System Analyst work samples (content/work-samples).
// Each diagram redraws the artifact from the same source facts as its table;
// it adds no new numbers. Keyed by the work sample slug.

function ProcessAsIs() {
  const id = "process-as-is";
  return (
    <Diagram
      id={id}
      title="As-is activity diagram (manual)"
      desc="Warehouses record goods in a book. Administration waits for every branch, recaps manually in Excel and prints the stock report. Only then can Purchasing and Sales check stock against the reorder level and decide."
      width={1000}
      height={291}
      top={19}
    >
      <Lanes
        y={20}
        width={1000}
        lanes={[
          { name: ["Warehouse", "(each branch)"], height: 80 },
          { name: ["Administration"], height: 110 },
          { name: ["Purchasing /", "Sales"], height: 80 },
        ]}
      />
      <Start x={165} y={60} />
      <Edge
        id={id}
        points={[
          [174, 60],
          [215, 60],
        ]}
      />
      <Activity x={300} y={60} w={170} lines={["Record goods in / out", "in a book"]} />
      <Edge
        id={id}
        points={[
          [300, 82],
          [300, 128],
        ]}
      />
      <Activity x={300} y={150} w={170} lines={["Wait for every", "branch's records"]} />
      <Edge
        id={id}
        points={[
          [385, 150],
          [415, 150],
        ]}
      />
      <Activity x={490} y={150} w={150} lines={["Recap manually", "in Excel"]} />
      <Edge
        id={id}
        points={[
          [565, 150],
          [595, 150],
        ]}
      />
      <Activity x={670} y={150} w={150} lines={["Print stock", "report"]} />
      <rect
        x={205}
        y={118}
        width={545}
        height={64}
        rx={6}
        className="stroke-amber fill-none"
        strokeWidth={1.5}
        strokeDasharray="6 4"
      />
      <Label
        x={478}
        y={194}
        lines={["bottleneck: everyone waits for the manual recap"]}
        tone="amber"
        size={10.5}
      />
      <Edge
        id={id}
        points={[
          [670, 172],
          [670, 228],
        ]}
      />
      <Activity
        x={670}
        y={250}
        w={230}
        lines={["Check stock vs reorder level,", "then decide purchases / orders"]}
      />
      <Edge
        id={id}
        points={[
          [785, 250],
          [858, 250],
        ]}
      />
      <End x={870} y={250} />
    </Diagram>
  );
}

function ProcessToBe() {
  const id = "process-to-be";
  return (
    <Diagram
      id={id}
      title="To-be activity diagram (swimlane, system)"
      desc="Warehouse records goods received and issued. The system updates stock, recaps it to the database and compares it with the reorder level. If stock is at or below the reorder level, Purchasing gets a replenishment signal and creates a purchase order. For each customer order, Sales and Marketing checks available stock against the ordered quantity: enough stock confirms the order, otherwise the order is held or partially fulfilled, the customer is informed and the shortage feeds replenishment. Administration opens and prints reports directly from the system."
      width={1000}
      height={531}
      top={19}
    >
      <Lanes
        y={20}
        width={1000}
        lanes={[
          { name: ["Warehouse"], height: 90 },
          { name: ["System"], height: 110 },
          { name: ["Purchasing"], height: 90 },
          { name: ["Sales &", "Marketing"], height: 130 },
          { name: ["Administration"], height: 90 },
        ]}
      />
      {/* Warehouse -> System */}
      <Start x={165} y={65} />
      <Edge
        id={id}
        points={[
          [174, 65],
          [205, 65],
        ]}
      />
      <Activity x={290} y={65} w={170} lines={["Record goods received", "and issued per branch"]} />
      <Edge
        id={id}
        points={[
          [290, 87],
          [290, 143],
        ]}
      />
      <Activity x={290} y={165} w={150} lines={["Update stock", "automatically"]} />
      <Edge
        id={id}
        points={[
          [365, 165],
          [395, 165],
        ]}
      />
      <Activity x={470} y={165} w={150} lines={["Recap & save", "to database"]} />
      <Edge
        id={id}
        points={[
          [545, 165],
          [575, 165],
        ]}
      />
      <Decision x={640} y={165} w={130} h={76} lines={["stock ≤", "reorder level?"]} />
      <Edge
        id={id}
        points={[
          [705, 165],
          [808, 165],
        ]}
        label="no"
        labelAt={[740, 155]}
      />
      <End x={820} y={165} />
      <Label x={820} y={192} lines={["keep monitoring"]} size={10} />

      {/* Purchasing */}
      <Edge
        id={id}
        points={[
          [640, 203],
          [640, 243],
        ]}
        label="yes"
        labelAt={[658, 225]}
      />
      <Activity
        x={640}
        y={265}
        w={180}
        lines={["Replenishment signal →", "create PO to supplier"]}
      />
      <Edge
        id={id}
        points={[
          [730, 265],
          [808, 265],
        ]}
      />
      <End x={820} y={265} />

      {/* Sales & Marketing */}
      <Start x={165} y={375} />
      <Label x={165} y={350} lines={["customer order"]} size={10} />
      <Edge
        id={id}
        points={[
          [174, 375],
          [215, 375],
        ]}
      />
      <Activity x={300} y={375} w={170} lines={["Check available stock", "vs ordered quantity"]} />
      <Edge
        id={id}
        points={[
          [385, 375],
          [455, 375],
        ]}
      />
      <Decision x={520} y={375} w={130} h={70} lines={["enough", "stock?"]} />
      <Edge
        id={id}
        points={[
          [585, 375],
          [600, 375],
          [600, 355],
          [615, 355],
        ]}
        label="yes"
        labelAt={[604, 340]}
      />
      <Activity x={705} y={355} w={180} h={34} lines={["Confirm order"]} />
      <Edge
        id={id}
        points={[
          [795, 355],
          [838, 355],
        ]}
      />
      <End x={850} y={355} />
      <Edge
        id={id}
        points={[
          [520, 410],
          [520, 415],
          [615, 415],
        ]}
        label="no"
        labelAt={[560, 405]}
      />
      <Activity
        x={705}
        y={415}
        w={180}
        h={34}
        lines={["Hold / partial fulfil,", "inform customer"]}
        tone="amber"
      />
      <Edge
        id={id}
        amber
        dashed
        points={[
          [795, 415],
          [910, 415],
          [910, 302],
          [660, 302],
          [660, 287],
        ]}
        label="shortage feeds replenishment"
        labelAt={[790, 322]}
      />

      {/* Administration */}
      <Edge
        id={id}
        dashed
        points={[
          [420, 187],
          [420, 463],
        ]}
        label="real-time data"
        labelAt={[470, 285]}
      />
      <Activity
        x={420}
        y={485}
        w={220}
        lines={["Open & print daily / monthly", "reports from the system"]}
      />
      <Edge
        id={id}
        points={[
          [530, 485],
          [588, 485],
        ]}
      />
      <End x={600} y={485} />
    </Diagram>
  );
}

function GapAnalysis() {
  const id = "gap-analysis";
  const rows = [
    {
      asIs: ["Manual stock recording", "and calculation in a notebook"],
      fix: ["Web-based inventory system", "with automatic stock calculation"],
    },
    {
      asIs: ["Late reports: transactions pile", "up waiting for branch recaps"],
      fix: ["Central system connected", "to the 3 branch warehouses"],
    },
    {
      asIs: ["Orders don't match available", "stock (stock info arrives late)"],
      fix: ["Real-time stock updates", "on receive and issue"],
    },
    {
      asIs: ["Raw-material orders don't match", "each warehouse's actual need"],
      fix: ["Need monitoring with a", "reorder-level threshold"],
    },
  ];
  const ys = [70, 150, 230, 310];
  return (
    <Diagram
      id={id}
      title="Gap analysis map: as-is → gap → solution"
      desc="Four as-is problems at PT Tarindo, each marked not met, mapped to the solution decided, all delivered by one integrated web-based inventory system for 3 branch warehouses built with RAD."
      width={1000}
      height={360}
    >
      <Label x={180} y={22} lines={["AS-IS (problem)"]} tone="green" size={11} />
      <Label x={410} y={22} lines={["GAP"]} tone="amber" size={11} />
      <Label x={615} y={22} lines={["SOLUTION DECIDED"]} tone="green" size={11} />
      <Label x={880} y={22} lines={["TO-BE"]} tone="green" size={11} />
      {rows.map((row, i) => {
        const y = ys[i]!;
        return (
          <g key={i}>
            <Activity x={180} y={y} w={320} h={54} lines={row.asIs} tone="muted" />
            <Edge
              id={id}
              points={[
                [340, y],
                [368, y],
              ]}
            />
            <rect
              x={370}
              y={y - 12}
              width={80}
              height={24}
              className="fill-panel stroke-amber"
              strokeWidth={1.2}
            />
            <Label x={410} y={y} lines={["NOT MET"]} tone="amber" size={10.5} />
            <Edge
              id={id}
              points={[
                [450, y],
                [488, y],
              ]}
            />
            <Activity x={615} y={y} w={250} h={54} lines={row.fix} />
            <Edge
              id={id}
              points={[
                [740, y],
                [778, y],
              ]}
            />
          </g>
        );
      })}
      <rect
        x={780}
        y={42}
        width={200}
        height={296}
        rx={10}
        className="fill-panel stroke-green"
        strokeWidth={2}
      />
      <Label
        x={880}
        y={190}
        lines={[
          "Integrated",
          "web-based",
          "inventory system",
          "",
          "3 branch warehouses",
          "built with RAD",
        ]}
        tone="white"
        size={12}
      />
    </Diagram>
  );
}

type Attr = { key?: "PK" | "FK"; name: string };

function Entity({
  x,
  y,
  w,
  name,
  attrs,
}: {
  x: number;
  y: number;
  w: number;
  name: string;
  attrs: readonly Attr[];
}) {
  const h = 28 + attrs.length * 18 + 8;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        className="fill-panel stroke-green"
        strokeWidth={1.5}
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={28}
        className="fill-green-dim/30 stroke-green"
        strokeWidth={1.5}
      />
      <Label x={x + w / 2} y={y + 14} lines={[name]} tone="green" size={12.5} weight={700} />
      {attrs.map((a, i) => (
        <g key={i}>
          {a.key ? (
            <Label
              x={x + 10}
              y={y + 28 + 13 + i * 18}
              lines={[a.key]}
              tone="amber"
              size={10}
              anchor="start"
            />
          ) : null}
          <Label
            x={x + 38}
            y={y + 28 + 13 + i * 18}
            lines={[a.name]}
            tone="white"
            size={11}
            anchor="start"
          />
        </g>
      ))}
    </g>
  );
}

/** Crow's-foot ends. dir = +1 when the line leaves the entity to the right, -1 to the left. */
function OneEnd({ x, y, dir }: { x: number; y: number; dir: 1 | -1 }) {
  return (
    <g className="stroke-green" strokeWidth={1.4}>
      <line x1={x + dir * 8} y1={y - 7} x2={x + dir * 8} y2={y + 7} />
      <line x1={x + dir * 13} y1={y - 7} x2={x + dir * 13} y2={y + 7} />
    </g>
  );
}
function ManyEnd({ x, y, dir }: { x: number; y: number; dir: 1 | -1 }) {
  return (
    <g className="stroke-green" strokeWidth={1.4} fill="none">
      <path
        d={`M${x},${y - 8} L${x + dir * 14},${y} L${x},${y + 8} M${x},${y} L${x + dir * 14},${y}`}
      />
      <line x1={x + dir * 18} y1={y - 7} x2={x + dir * 18} y2={y + 7} />
    </g>
  );
}
function Rel({ d }: { d: string }) {
  return <path d={d} fill="none" className="stroke-green" strokeWidth={1.4} />;
}

function DataModel() {
  const id = "data-model";
  return (
    <Diagram
      id={id}
      title="Entity relationship diagram (MySQL)"
      desc="Four entities. user has one settings row (1 to 1) and receives many alert_logs (1 to N). sensor_readings triggers many alert_logs (1 to N). sensor_readings has no foreign key to user because the sensor data is shared."
      width={1000}
      height={430}
    >
      <Entity
        x={20}
        y={30}
        w={270}
        name="user"
        attrs={[
          { key: "PK", name: "id INT" },
          { name: "username" },
          { name: "email (unique)" },
          { name: "phone (unique)" },
          { name: "password (hashed)" },
          { name: "otp (6 digits)" },
          { name: "is_verified" },
          { name: "verification_token" },
          { name: "token_expiry" },
          { name: "apikey (masked)" },
          { name: "created_at" },
        ]}
      />
      <Entity
        x={370}
        y={30}
        w={280}
        name="settings"
        attrs={[
          { key: "PK", name: "id INT" },
          { key: "FK", name: "user_id → user" },
          { name: "temperature min / max" },
          { name: "humidity min / max" },
          { name: "wind_speed min / max" },
          { name: "air_quality_max" },
          { name: "interval_update" },
          { name: "updated_at" },
        ]}
      />
      <Entity
        x={370}
        y={280}
        w={280}
        name="alert_logs"
        attrs={[
          { key: "PK", name: "id INT" },
          { key: "FK", name: "user_id → user" },
          { key: "FK", name: "sensor_id → sensor_readings" },
          { name: "message" },
          { name: "created_at" },
        ]}
      />
      <Entity
        x={720}
        y={250}
        w={260}
        name="sensor_readings"
        attrs={[
          { key: "PK", name: "id BIGINT" },
          { name: "temperature FLOAT" },
          { name: "humidity FLOAT" },
          { name: "wind_speed FLOAT" },
          { name: "air_quality FLOAT" },
          { name: "reading_time" },
        ]}
      />

      {/* user 1:1 settings */}
      <Rel d="M290,80 L370,80" />
      <OneEnd x={290} y={80} dir={1} />
      <OneEnd x={370} y={80} dir={-1} />
      <Label x={330} y={66} lines={["has"]} tone="green" size={10.5} />

      {/* user 1:N alert_logs */}
      <Rel d="M290,230 L330,230 L330,340 L370,340" />
      <OneEnd x={290} y={230} dir={1} />
      <ManyEnd x={370} y={340} dir={-1} />
      <Label x={322} y={290} lines={["receives"]} tone="green" size={10.5} anchor="end" />

      {/* sensor_readings 1:N alert_logs */}
      <Rel d="M720,340 L650,340" />
      <OneEnd x={720} y={340} dir={-1} />
      <ManyEnd x={650} y={340} dir={1} />
      <Label x={685} y={326} lines={["triggers"]} tone="green" size={10.5} />

      <Label
        x={850}
        y={412}
        lines={["no FK to user: sensor data is shared"]}
        tone="amber"
        size={10.5}
      />
    </Diagram>
  );
}

function UseCaseFlow() {
  const id = "use-case-scenario";
  return (
    <Diagram
      id={id}
      title="Activity diagram: Receive notification (iteration 2)"
      desc="The system reads sensor data at a set interval. If the read fails, the user sees 'Sensor data unavailable, try again later'. Otherwise the system compares readings with the user's limits. If no limit is exceeded it waits for the next interval. If a limit is exceeded the user sees a pop-up or sticky alert on the dashboard and the system sends an email and WhatsApp alert. If sending fails, the system logs the error and schedules a resend; if it succeeds the user receives a real-time warning."
      width={1000}
      height={361}
    >
      <Label
        x={0}
        y={10}
        lines={["pre-conditions: user logged in · sensors active · preferences stored"]}
        tone="muted"
        size={10.5}
        anchor="start"
      />
      <Lanes
        y={25}
        width={1000}
        labelWidth={90}
        lanes={[
          { name: ["User"], height: 100 },
          { name: ["System"], height: 235 },
        ]}
      />
      <Start x={110} y={195} />
      <Edge
        id={id}
        points={[
          [119, 195],
          [140, 195],
        ]}
      />
      <Activity x={205} y={195} w={130} lines={["Read sensor data", "at set interval"]} />
      <Edge
        id={id}
        points={[
          [270, 195],
          [290, 195],
        ]}
      />
      <Decision x={340} y={195} w={100} h={64} lines={["read", "OK?"]} />
      <Edge
        id={id}
        points={[
          [340, 163],
          [340, 97],
        ]}
        label="no"
        labelAt={[354, 135]}
      />
      <Activity
        x={340}
        y={75}
        w={240}
        lines={["Sees “Sensor data unavailable,", "try again later”"]}
        tone="amber"
      />
      <Edge
        id={id}
        points={[
          [390, 195],
          [410, 195],
        ]}
        label="yes"
        labelAt={[402, 183]}
      />
      <Activity x={495} y={195} w={170} lines={["Compare readings", "with user limits"]} />
      <Edge
        id={id}
        points={[
          [580, 195],
          [585, 195],
        ]}
      />
      <Decision x={640} y={195} w={110} h={70} lines={["limit", "exceeded?"]} />
      <Edge
        id={id}
        points={[
          [640, 160],
          [640, 97],
        ]}
        label="yes"
        labelAt={[654, 135]}
      />
      <Activity x={640} y={75} w={190} lines={["Sees pop-up / sticky", "alert on the dashboard"]} />
      <Edge
        id={id}
        points={[
          [695, 195],
          [720, 195],
        ]}
        label="yes"
        labelAt={[707, 183]}
      />
      <Activity x={790} y={195} w={140} lines={["Send email +", "WhatsApp alert"]} />
      <Edge
        id={id}
        points={[
          [860, 195],
          [875, 195],
        ]}
      />
      <Decision x={920} y={195} w={90} h={64} lines={["sent?"]} />
      <Edge
        id={id}
        points={[
          [920, 163],
          [920, 97],
        ]}
        label="yes"
        labelAt={[934, 135]}
      />
      <Activity x={880} y={75} w={170} lines={["Receives real-time", "warning + action"]} />
      <Edge
        id={id}
        points={[
          [920, 227],
          [920, 283],
        ]}
        label="no"
        labelAt={[934, 255]}
      />
      <Activity x={920} y={305} w={150} lines={["Log error,", "schedule resend"]} tone="amber" />
      <Edge
        id={id}
        dashed
        amber
        points={[
          [845, 305],
          [790, 305],
          [790, 217],
        ]}
        label="retry"
        labelAt={[765, 265]}
      />
      <Edge
        id={id}
        dashed
        points={[
          [640, 230],
          [640, 335],
          [205, 335],
          [205, 217],
        ]}
        label="no: wait for the next interval"
        labelAt={[420, 323]}
      />
    </Diagram>
  );
}

function StoryEvolution() {
  const id = "user-stories";
  return (
    <Diagram
      id={id}
      title="User stories across 2 iterations"
      desc="Iteration 1 had US-01 secure login, US-04 real-time dashboard, US-05 email and WhatsApp alerts and US-08 CSV or XLSX export. The design review with users changed US-05 so alerts also show on the dashboard, and added US-09 to set the sensor update interval. US-01, US-04 and US-08 were carried over unchanged."
      width={1000}
      height={260}
    >
      <Label x={180} y={18} lines={["ITERATION 1"]} tone="green" size={11} />
      <Label x={500} y={18} lines={["REVIEW"]} tone="amber" size={11} />
      <Label x={820} y={18} lines={["ITERATION 2"]} tone="green" size={11} />
      <Activity x={180} y={55} w={300} h={40} lines={["US-01 · Log in securely"]} />
      <Activity x={180} y={110} w={300} h={40} lines={["US-04 · Real-time dashboard"]} />
      <Activity
        x={180}
        y={165}
        w={300}
        h={40}
        lines={["US-05 · Email + WhatsApp alerts"]}
        tone="amber"
      />
      <Activity x={180} y={220} w={300} h={40} lines={["US-08 · Export CSV / XLSX"]} />
      <Edge
        id={id}
        dashed
        points={[
          [330, 55],
          [668, 55],
        ]}
        label="US-01, US-04, US-08 unchanged"
        labelAt={[500, 43]}
      />
      <Activity x={820} y={55} w={300} h={40} lines={["US-01 · US-04 · US-08"]} tone="dim" dashed />
      <Edge
        id={id}
        points={[
          [330, 165],
          [423, 165],
        ]}
      />
      <Activity
        x={500}
        y={165}
        w={150}
        h={56}
        lines={["Design review", "with users"]}
        tone="amber"
        dashed
      />
      <Edge
        id={id}
        points={[
          [575, 165],
          [620, 165],
          [620, 135],
          [668, 135],
        ]}
        label="change"
        labelAt={[645, 120]}
      />
      <Activity
        x={820}
        y={135}
        w={300}
        h={44}
        lines={["US-05 (revised) · alert also", "shown on the dashboard"]}
      />
      <Edge
        id={id}
        points={[
          [620, 165],
          [620, 205],
          [668, 205],
        ]}
        label="new"
        labelAt={[645, 220]}
      />
      <Activity
        x={820}
        y={205}
        w={300}
        h={44}
        lines={["US-09 (new) · set the sensor", "update interval"]}
      />
    </Diagram>
  );
}

function TestResults() {
  const id = "test-script-uat";
  const usability: readonly [string, readonly number[]][] = [
    ["Efficiency", [5, 5, 4, 4]],
    ["Effectiveness", [5, 5]],
    ["Learnability", [5, 4, 4]],
    ["Usefulness", [5, 5]],
    ["Satisfaction", [5]],
  ];
  return (
    <Diagram
      id={id}
      title="Test results: black-box and usability"
      desc="35 of 35 black-box scenarios passed. Usability, 12 Likert items from one key user: efficiency 5, 5, 4, 4; effectiveness 5, 5; learnability 5, 4, 4; usefulness 5, 5; satisfaction 5. Total 56 of 60, 93.33 percent, very good."
      width={1000}
      height={250}
      minWidth={640}
    >
      <Label x={40} y={20} lines={["BLACK-BOX TESTING"]} tone="green" size={11} anchor="start" />
      {Array.from({ length: 35 }, (_, i) => (
        <rect
          key={i}
          x={40 + (i % 7) * 28}
          y={40 + Math.floor(i / 7) * 28}
          width={22}
          height={22}
          className="fill-green"
        />
      ))}
      <Label
        x={270}
        y={95}
        lines={["35 / 35"]}
        tone="green"
        size={30}
        anchor="start"
        weight={700}
      />
      <Label x={270} y={130} lines={["scenarios passed"]} tone="white" size={12} anchor="start" />
      <Label
        x={270}
        y={150}
        lines={["positive, negative & edge cases"]}
        tone="muted"
        size={10.5}
        anchor="start"
      />

      <Label
        x={560}
        y={20}
        lines={["USABILITY · Likert 1–5 · 1 key user"]}
        tone="green"
        size={11}
        anchor="start"
      />
      {usability.map(([name, scores], r) => {
        const y = 45 + r * 30;
        return (
          <g key={name}>
            <Label x={560} y={y + 10} lines={[name]} tone="white" size={11} anchor="start" />
            {scores.map((s, i) => (
              <g key={i}>
                <rect
                  x={690 + i * 56}
                  y={y}
                  width={52}
                  height={20}
                  className={s === 5 ? "fill-green" : "fill-green-dim"}
                />
                <text
                  x={690 + i * 56 + 26}
                  y={y + 14}
                  textAnchor="middle"
                  fontSize={11}
                  className="fill-bg"
                >
                  {s}
                </text>
              </g>
            ))}
          </g>
        );
      })}
      <Label
        x={560}
        y={210}
        lines={["56 / 60 = 93.33% · Very good"]}
        tone="amber"
        size={13}
        anchor="start"
        weight={700}
      />
      <rect x={560} y={228} width={12} height={12} className="fill-green" />
      <Label x={578} y={234} lines={["score 5"]} tone="muted" size={10} anchor="start" />
      <rect x={640} y={228} width={12} height={12} className="fill-green-dim" />
      <Label x={658} y={234} lines={["score 4"]} tone="muted" size={10} anchor="start" />
    </Diagram>
  );
}

function ThermalUseCaseDiagram() {
  const id = "thermal-use-case";
  const actor = { x: 85, y: 300 };
  const base = [
    { y: 90, l: ["UC-01 Login"] },
    { y: 148, l: ["UC-02 Register"] },
    { y: 206, l: ["UC-03 Logout"] },
    { y: 264, l: ["UC-07 View real-time", "monitoring"] },
    { y: 322, l: ["UC-08 Set comfort limits"] },
    { y: 380, l: ["UC-09 Receive notification"], hi: true },
    { y: 438, l: ["UC-10 Access historical data"] },
    { y: 496, l: ["UC-12 Set sensor", "update interval"] },
  ];
  return (
    <Diagram
      id={id}
      title="Use case diagram (final, iteration 2)"
      desc="One actor, User, inside the Thermal Comfort Monitoring Information System. User is associated with Login, Register, Logout, View real-time monitoring, Set comfort limits, Receive notification, Access historical data and Set sensor update interval. Register includes Verify account. Forgot password extends Login. Edit data extends Register. Export data extends Access historical data."
      width={1000}
      height={550}
    >
      <Boundary
        x={200}
        y={20}
        w={790}
        h={520}
        name="Thermal Comfort Monitoring Information System"
      />
      <Actor x={actor.x} y={actor.y} name={["User"]} />
      {base.map((u) => (
        <g key={u.y}>
          <Assoc x1={actor.x + 20} y1={actor.y - 18} x2={300} y2={u.y} />
          <UseCase x={420} y={u.y} rx={125} ry={24} lines={u.l} highlight={u.hi} />
        </g>
      ))}
      <UseCase x={810} y={80} rx={110} lines={["UC-04 Forgot password"]} />
      <Edge
        id={id}
        dashed
        points={[
          [700, 82],
          [545, 90],
        ]}
        label="«extend»"
        labelAt={[622, 72]}
      />
      <UseCase x={810} y={148} rx={110} lines={["UC-05 Verify account"]} />
      <Edge
        id={id}
        dashed
        points={[
          [545, 148],
          [698, 148],
        ]}
        label="«include»"
        labelAt={[622, 138]}
      />
      <UseCase x={810} y={216} rx={110} lines={["UC-06 Edit data"]} />
      <Edge
        id={id}
        dashed
        points={[
          [700, 214],
          [543, 156],
        ]}
        label="«extend»"
        labelAt={[668, 176]}
      />
      <UseCase x={810} y={438} rx={110} lines={["UC-11 Export data"]} />
      <Edge
        id={id}
        dashed
        points={[
          [700, 438],
          [547, 438],
        ]}
        label="«extend»"
        labelAt={[622, 428]}
      />
      <Label x={810} y={380} lines={["← the scenario below"]} tone="amber" size={10.5} />
    </Diagram>
  );
}

function TarindoUseCaseDiagram() {
  const id = "tarindo-use-case";
  const actors = {
    purchasing: { x: 175, y: 300, name: ["Purchasing"] },
    warehouse: { x: 175, y: 425, name: ["Warehouse"] },
    admin: { x: 175, y: 550, name: ["Administration"] },
    sales: { x: 175, y: 675, name: ["Sales &", "Marketing"] },
  } as const;
  const uc = {
    incoming: { y: 300, l: ["UC-04 Manage incoming goods"] },
    stock: { y: 380, l: ["UC-06 Manage stock"] },
    outgoing: { y: 460, l: ["UC-05 Manage outgoing goods"] },
    items: { y: 540, l: ["UC-03 Manage items"] },
    users: { y: 620, l: ["UC-07 Manage users"] },
    reports: { y: 700, l: ["UC-08 View & print reports"] },
  } as const;
  const links: readonly [keyof typeof actors, keyof typeof uc][] = [
    ["purchasing", "incoming"],
    ["warehouse", "incoming"],
    ["warehouse", "stock"],
    ["warehouse", "outgoing"],
    ["admin", "incoming"],
    ["admin", "stock"],
    ["admin", "outgoing"],
    ["admin", "items"],
    ["admin", "users"],
    ["admin", "reports"],
    ["sales", "outgoing"],
  ];
  const ucX = 700;
  const ucRx = 160;
  return (
    <Diagram
      id={id}
      title="Use case diagram: 4 actors, 9 use cases"
      desc="Purchasing, Warehouse, Administration and Sales & Marketing are all kinds of Staff. Staff can Login, Reset password and Logout. Purchasing manages incoming goods. Warehouse manages incoming goods, stock and outgoing goods. Administration manages incoming goods, stock, outgoing goods, items, users, and views and prints reports. Sales & Marketing manages outgoing goods."
      width={1000}
      height={760}
    >
      <Boundary x={290} y={20} w={700} h={730} name="PT Tarindo Inventory Management System" />
      {/* Staff generalization */}
      <Actor x={80} y={115} name={["Staff"]} />
      <path d="M80,182 L71,197 L89,197 Z" className="fill-panel stroke-green" strokeWidth={1.5} />
      <path
        d={`M80,197 V${actors.sales.y - 15} ${Object.values(actors)
          .map((a) => `M80,${a.y - 15} H${a.x - 22}`)
          .join(" ")}`}
        fill="none"
        className="stroke-green"
        strokeWidth={1.4}
      />
      {(
        [
          [70, ["UC-01 Login"]],
          [125, ["UC-02 Reset password"]],
          [180, ["UC-09 Logout"]],
        ] as const
      ).map(([y, l]) => (
        <g key={y}>
          <Assoc x1={100} y1={97} x2={330} y2={y} />
          <UseCase x={450} y={y} rx={120} lines={l} />
        </g>
      ))}
      {links.map(([a, u]) => (
        <Assoc
          key={`${a}-${u}`}
          x1={actors[a].x + 20}
          y1={actors[a].y - 18}
          x2={ucX - ucRx}
          y2={uc[u].y}
        />
      ))}
      {Object.values(actors).map((a) => (
        <Actor key={a.name.join()} x={a.x} y={a.y} name={a.name} />
      ))}
      {Object.values(uc).map((u) => (
        <UseCase key={u.y} x={ucX} y={u.y} rx={ucRx} lines={u.l} />
      ))}
    </Diagram>
  );
}

export const WORK_SAMPLE_DIAGRAMS: Record<string, () => ReactNode> = {
  "user-stories": () => <StoryEvolution />,
  "use-case-scenario": () => (
    <>
      <ThermalUseCaseDiagram />
      <UseCaseFlow />
    </>
  ),
  "use-case-model": () => <TarindoUseCaseDiagram />,
  "data-model": () => <DataModel />,
  "process-to-be": () => (
    <>
      <ProcessAsIs />
      <ProcessToBe />
    </>
  ),
  "gap-analysis": () => <GapAnalysis />,
  "test-script-uat": () => <TestResults />,
};
