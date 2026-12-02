/**
 * @file Tabla administrativa accesible para listados de gestión. En escritorio es una tabla con encabezados en
 * tinta; por debajo de 768 px cada fila se convierte en una tarjeta con el nombre de la columna sobre cada dato
 * (`data-label`), para que las acciones no queden fuera de la pantalla ni las palabras se partan letra a letra.
 * Los roles de tabla se declaran de forma explícita porque el modo tarjeta cambia el `display` de los elementos.
 */

import { Children, cloneElement, isValidElement } from "react";

/**
 * Añade a cada celda de una fila el nombre de su columna y el rol de celda.
 * @param row Elemento `<tr>` del cuerpo.
 * @param headers Títulos de las columnas.
 * @returns La fila con `role="row"` y celdas etiquetadas.
 */
function labelRow(row, headers) {
  if (!isValidElement(row) || row.type !== "tr") return row;
  let index = 0;
  const cells = Children.map(row.props.children, (cell) => {
    if (!isValidElement(cell) || cell.type !== "td") return cell;
    const label = headers[index++];
    return cloneElement(cell, { role: "cell", "data-label": label });
  });
  return cloneElement(row, { role: "row" }, cells);
}

/**
 * Envuelve filas `<tr>` en una tabla que pasa a tarjetas en móvil.
 * @param props.label Nombre accesible de la tabla.
 * @param props.headers Títulos de las columnas en `<th scope="col">`.
 * @param props.children Elementos `<tr>` del cuerpo de la tabla.
 * @returns Región accesible con la tabla administrativa.
 */
export function AdminTable({ label, headers, children }) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="admin-table min-w-0 focus-visible:outline-2 focus-visible:outline-brand-primary md:overflow-x-auto md:rounded-lg md:border md:border-brand-line md:bg-brand-surface"
    >
      <table role="table" aria-label={label} className="w-full border-collapse text-left text-base">
        <thead className="bg-brand-ink text-brand-surface">
          <tr role="row">
            {headers.map((header) => (
              <th scope="col" role="columnheader" className="px-4 py-3 font-serif font-bold whitespace-nowrap" key={header}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{Children.map(children, (row) => labelRow(row, headers))}</tbody>
      </table>
    </div>
  );
}
