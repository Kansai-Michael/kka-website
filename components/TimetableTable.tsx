import type { TimetableColumn, TimetableRow } from "@/lib/timetables";

interface TimetableTableProps {
  columns: TimetableColumn[];
  rows: TimetableRow[];
}

export default function TimetableTable({ columns, rows }: TimetableTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-[#003087] text-white">
            {columns.map((col) => (
              <th
                key={col.key}
                className="p-3 text-left"
                style={col.minWidth ? { minWidth: col.minWidth } : undefined}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={col.emphasis ? "p-3 font-medium text-[#003087]" : "p-3 text-gray-600"}
                >
                  {row[col.key] ?? "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
