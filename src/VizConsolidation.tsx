import React, { useState } from "react";
interface ClusterData {
  mar: number;
  add: number;
  drop: number;
  on04: number;
}

interface GroupData {
  mar: number;
  add: number;
  drop: number;
  on04: number;
}

interface DefunctGroupsData {
  add: number;
  members: number;
}

interface RegularMemberData {
  mar: number;
  add: number;
  drop: number;
  on04: number;
}

interface RowData {
  fedName: string;
  age: number;
  panchayat: number;
  village: number;
  cluster: ClusterData;
  regularGroups: GroupData;
  defunctGroups: DefunctGroupsData;
  totalGroupMembers: number;
  regularMember: RegularMemberData;
  lockedMember: number;
  totalMembers: number;
}

interface FormData {
  reportType: string;
  groupType: string;
  monthFrom: string;
  monthTo: string;
  federation: string;
  backupDate: string;
  generateDate: string;
  frequency: string;
  institutionType: string;
  branchType: string;
}



const SAMPLE_ROWS: RowData[] = [
  {
    fedName: "2526KFSolapurUrban",
    age: 9,
    panchayat: 8,
    village: 26,
    cluster: { mar: 4, add: 0, drop: 0, on04: 4 },
    regularGroups: { mar: 60, add: 0, drop: 0, on04: 60 },
    defunctGroups: { add: 14, members: 0 },
    totalGroupMembers: 74,
    regularMember: { mar: 1522, add: 60, drop: 0, on04: 1522 },
    lockedMember: 0,
    totalMembers: 1522,
  },
  {
    fedName: "2526KFUrbanArapalayam",
    age: 10,
    panchayat: 11,
    village: 21,
    cluster: { mar: 5, add: 0, drop: 0, on04: 5 },
    regularGroups: { mar: 30, add: 0, drop: 0, on04: 30 },
    defunctGroups: { add: 21, members: 0 },
    totalGroupMembers: 59,
    regularMember: { mar: 904, add: 21, drop: 0, on04: 904 },
    lockedMember: 0,
    totalMembers: 904,
  },
];

const REPORT_TYPES: string[] = ["01 - Consolidation Baseline"];
const GROUP_TYPES: string[] = ["AllGroup", "Regular", "Defunct"];
const MONTHS: string[] = [
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
  "January",
  "February",
  "March",
];
const FEDERATIONS: string[] = ["Federation 12AA", "Federation 14BB", "Federation 09CC"];
const FREQUENCIES: string[] = ["Monthly", "Quarterly", "Yearly"];



function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

interface FieldProps {
  label: string;
  children: React.ReactNode;
}

function Field({ label, children }: FieldProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.06em",
          color: "#8a8f98",
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  height: 38,
  padding: "0 12px",
  fontSize: 14,
  color: "#1c2333",
  background: "#fff",
  border: "1px solid #d7dae0",
  borderRadius: 6,
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
};

interface SectionHeadingProps {
  icon: React.ReactNode;
  index: string;
  title: string;
}

function SectionHeading({ icon, index, title }: SectionHeadingProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
      <span
        style={{
          width: 26,
          height: 26,
          borderRadius: 6,
          background: "#fdf1e0",
          color: "#c17f2f",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 13,
        }}
      >
        {icon}
      </span>
      <span style={{ fontSize: 13, fontWeight: 700, color: "#1c2333", letterSpacing: "0.02em" }}>
        {index} {title}
      </span>
      <div style={{ flex: 1, height: 1, background: "#e7e9ee" }} />
    </div>
  );
}


const NAVY = "#0f1c35";

const th: React.CSSProperties = {
  padding: "8px 10px",
  fontSize: 12,
  fontWeight: 600,
  color: "#fff",
  background: NAVY,
  border: "1px solid #24314f",
  textAlign: "center",
  whiteSpace: "nowrap",
};

const td: React.CSSProperties = {
  padding: "7px 10px",
  fontSize: 13,
  color: "#1c2333",
  border: "1px solid #e3e6ec",
  textAlign: "right",
  whiteSpace: "nowrap",
};

const tdLeft: React.CSSProperties = { ...td, textAlign: "left" };
const tdTotal: React.CSSProperties = { ...td, fontWeight: 700, background: "#f6f7f9" };

interface ReportTableProps {
  rows: RowData[];
}

function ReportTable({ rows }: ReportTableProps) {
  return (
    <div style={{ overflowX: "auto", border: "1px solid #e3e6ec", borderRadius: 8 }}>
      <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 1180 }}>
        <thead>
          <tr>
            <th style={th} rowSpan={2}>Fed name</th>
            <th style={th} rowSpan={2}>Age (yrs)</th>
            <th style={th} rowSpan={2}>Panchayat</th>
            <th style={th} rowSpan={2}>Village</th>
            <th style={th} colSpan={4}>Cluster</th>
            <th style={th} colSpan={4}>Regular groups</th>
            <th style={th} colSpan={2}>Defunct groups</th>
            <th style={th} rowSpan={2}>Total members</th>
            <th style={th} colSpan={4}>Regular member</th>
            <th style={th} rowSpan={2}>Locked member</th>
            <th style={th} rowSpan={2}>Total members</th>
          </tr>
          <tr>
            <th style={th}>As on Mar</th>
            <th style={th}>Add</th>
            <th style={th}>Drop</th>
            <th style={th}>As on 04</th>
            <th style={th}>As on Mar</th>
            <th style={th}>Add</th>
            <th style={th}>Drop</th>
            <th style={th}>As on 04</th>
            <th style={th}>Add</th>
            <th style={th}>Members</th>
            <th style={th}>As on Mar</th>
            <th style={th}>Add</th>
            <th style={th}>Drop</th>
            <th style={th}>As on 04</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.fedName} style={{ background: i % 2 ? "#fafbfc" : "#fff" }}>
              <td style={tdLeft}>{r.fedName}</td>
              <td style={td}>{r.age}</td>
              <td style={tdLeft}>{r.panchayat}</td>
              <td style={tdLeft}>{r.village}</td>
              <td style={td}>{r.cluster.mar}</td>
              <td style={td}>{r.cluster.add}</td>
              <td style={td}>{r.cluster.drop}</td>
              <td style={td}>{r.cluster.on04}</td>
              <td style={td}>{r.regularGroups.mar}</td>
              <td style={td}>{r.regularGroups.add}</td>
              <td style={td}>{r.regularGroups.drop}</td>
              <td style={td}>{r.regularGroups.on04}</td>
              <td style={td}>{r.defunctGroups.add}</td>
              <td style={td}>{r.defunctGroups.members}</td>
              <td style={tdTotal}>{r.totalGroupMembers}</td>
              <td style={td}>{r.regularMember.mar.toLocaleString()}</td>
              <td style={td}>{r.regularMember.add}</td>
              <td style={td}>{r.regularMember.drop}</td>
              <td style={td}>{r.regularMember.on04.toLocaleString()}</td>
              <td style={td}>{r.lockedMember}</td>
              <td style={tdTotal}>{r.totalMembers.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



export default function VizConsolidation() {
  const defaultForm: FormData = {
    reportType: REPORT_TYPES[0],
    groupType: GROUP_TYPES[0],
    monthFrom: "April",
    monthTo: "March",
    federation: FEDERATIONS[0],
    backupDate: todayISO(),
    generateDate: todayISO(),
    frequency: "Monthly",
    institutionType: "DataViz",
    branchType: "Dhanam",
  };

  const [form, setForm] = useState<FormData>(defaultForm);
  const [rows, setRows] = useState<RowData[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const set = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleReset = () => {
    setForm(defaultForm);
    setRows(null);
  };

  const handleGenerate = () => {
    setLoading(true);
    setRows(null);
    // Simulated fetch — replace with a real API call and setRows(data) on success.
    setTimeout(() => {
      setRows(SAMPLE_ROWS);
      setLoading(false);
    }, 500);
  };

  const scope = `${form.reportType.split(" - ")[0]} - ${form.reportType.split(" - ")[1]} / ${form.groupType} / ${form.monthFrom} \u2013 ${form.monthTo} / ${form.federation} / ${form.branchType}`;

  return (
    <div style={{ background: "#f2f3f5", padding: 24, fontFamily: "Inter, system-ui, sans-serif" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          background: "#fff",
          borderRadius: 12,
          border: "1px solid #e3e6ec",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 24px",
            borderBottom: "1px solid #e3e6ec",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                background: NAVY,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
              }}
              aria-hidden="true"
            >
              🏛
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: NAVY }}>Viz Consolidation</div>
              <div style={{ fontSize: 12.5, color: "#8a8f98" }}>Federation Reporting &amp; Consolidation System</div>
            </div>
          </div>
          <div
            style={{
              fontSize: 12,
              color: "#5b6270",
              border: "1px solid #d7dae0",
              borderRadius: 6,
              padding: "5px 10px",
            }}
          >
            KF · DataViz
          </div>
        </div>

        <div style={{ padding: 24 }}>
          {/* Report scope */}
          <div
            style={{
              display: "flex",
              gap: 12,
              background: "#f7f8f9",
              borderLeft: "3px solid #c17f2f",
              padding: "12px 16px",
              marginBottom: 24,
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", color: "#8a8f98", marginBottom: 4 }}>
                REPORT SCOPE
              </div>
              <div style={{ fontSize: 13.5, fontFamily: "ui-monospace, monospace", color: "#1c2333" }}>{scope}</div>
            </div>
          </div>

          {/* 01 Report configuration */}
          <SectionHeading icon="📄" index="01" title="REPORT CONFIGURATION" />
          <div style={{ marginBottom: 28 }}>
            <Field label="Select report type">
              <select style={inputStyle} value={form.reportType} onChange={set("reportType")}>
                {REPORT_TYPES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>
          </div>

          {/* 02 Filter configuration */}
          <SectionHeading icon="🔍" index="02" title="FILTER CONFIGURATION" />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 16,
              marginBottom: 28,
            }}
          >
            <Field label="Group type">
              <select style={inputStyle} value={form.groupType} onChange={set("groupType")}>
                {GROUP_TYPES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>
            <Field label="Month from">
              <select style={inputStyle} value={form.monthFrom} onChange={set("monthFrom")}>
                {MONTHS.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>
            <Field label="Month to">
              <select style={inputStyle} value={form.monthTo} onChange={set("monthTo")}>
                {MONTHS.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>
            <Field label="Federation">
              <select style={inputStyle} value={form.federation} onChange={set("federation")}>
                {FEDERATIONS.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>
          </div>

          {/* 03 Dates & report info */}
          <SectionHeading icon="📅" index="03" title="DATES & REPORT INFO" />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 16,
              marginBottom: 24,
            }}
          >
            <Field label="Backup date">
              <input type="date" style={inputStyle} value={form.backupDate} onChange={set("backupDate")} />
            </Field>
            <Field label="Report generate date">
              <input type="date" style={inputStyle} value={form.generateDate} onChange={set("generateDate")} />
            </Field>
            <Field label="Frequency">
              <select style={inputStyle} value={form.frequency} onChange={set("frequency")}>
                {FREQUENCIES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </Field>
            <Field label="Institution type">
              <input style={inputStyle} value={form.institutionType} onChange={set("institutionType")} />
            </Field>
            <Field label="Branch type">
              <input style={inputStyle} value={form.branchType} onChange={set("branchType")} />
            </Field>
          </div>
        </div>

        {/* Footer actions */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 12,
            padding: "16px 24px",
            background: "#f7f8f9",
            borderTop: "1px solid #e3e6ec",
          }}
        >
          <button
            onClick={handleReset}
            style={{
              height: 40,
              padding: "0 18px",
              borderRadius: 6,
              border: "1px solid #d7dae0",
              background: "#fff",
              color: "#1c2333",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            ↺ Reset
          </button>
          <button
            onClick={handleGenerate}
            disabled={loading}
            style={{
              height: 40,
              padding: "0 20px",
              borderRadius: 6,
              border: "none",
              background: NAVY,
              color: "#fff",
              fontSize: 14,
              fontWeight: 600,
              cursor: loading ? "default" : "pointer",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Generating…" : "Generate report "}
          </button>
        </div>
      </div>

      {/* Output */}
      {(rows || loading) && (
        <div style={{ maxWidth: 1200, margin: "24px auto 0" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: NAVY, marginBottom: 10 }}>
            Report output
          </div>
          {loading ? (
            <div
              style={{
                padding: 32,
                textAlign: "center",
                color: "#8a8f98",
                fontSize: 13,
                background: "#fff",
                border: "1px solid #e3e6ec",
                borderRadius: 8,
              }}
            >
              Building report…
            </div>
          ) : (
            <ReportTable rows={rows!} />
          )}
        </div>
      )}
    </div>
  );
}