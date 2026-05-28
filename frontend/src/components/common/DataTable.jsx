export default function DataTable({ columns = [], rows = [] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-white/10">
      <table className="w-full text-left text-sm">
        <thead className="bg-zinc-50 text-zinc-500 dark:bg-white/5">
          <tr>{columns.map((column) => <th className="px-4 py-3 font-medium" key={column.key}>{column.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr className="border-t border-zinc-100 dark:border-white/10" key={row.id || index}>
              {columns.map((column) => <td className="px-4 py-3" key={column.key}>{row[column.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
