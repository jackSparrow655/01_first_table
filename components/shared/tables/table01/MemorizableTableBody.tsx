import { TableBody, TableRow, TableCell } from "@/components/ui/table";
import { flexRender, Table } from "@tanstack/react-table";
import { columns } from "./Columns";
import { memo } from "react";

// type BodyProps = {
//   table: Table<any>;
// };

// function BodyComponent({ table }: BodyProps) {
//   return (
//     <TableBody>
//       {table.getRowModel().rows?.length ? (
//         table.getRowModel().rows.map((row) => (
//           <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
//             {row.getVisibleCells().map((cell) => (
//               <TableCell
//                 {...{
//                   key: cell.id,
//                   className: "td",
//                   style: {
//                     width: `calc(var(--col-${cell.column.id}-size) * 1px)`,
//                   },
//                 }}
//               >
//                 {flexRender(cell.column.columnDef.cell, cell.getContext())}
//               </TableCell>
//             ))}
//           </TableRow>
//         ))
//       ) : (
//         <TableRow>
//           <TableCell colSpan={columns.length} className="h-24 text-center">
//             No results.
//           </TableCell>
//         </TableRow>
//       )}
//     </TableBody>
//   );
// }
type BodyProps = {
  rows: ReturnType<Table<any>["getRowModel"]>["rows"];
};

function BodyComponent({ rows }: BodyProps) {
  return (
    <TableBody>
      {rows.length ? (
        rows.map((row) => (
          <TableRow key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <TableCell
                key={cell.id}
                style={{
                  width: `calc(var(--col-${cell.column.id}-size) * 1px)`,
                }}
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))
      ) : (
        <TableRow>
          <TableCell colSpan={999}>No results.</TableCell>
        </TableRow>
      )}
    </TableBody>
  );
}

export const MemoizedTableBody = memo(BodyComponent);
