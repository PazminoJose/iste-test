import { getDb } from "@/lib/db/db";
import { NextRequest } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ cedula: string }> }
) {
  //   Implementa /api/pagos/[cedula] que devuelva JSON con:

  // cedula, periodo, pagos: lista con { amount, status, date }.
  // resumen: { totalPagado, totalPendiente, estaAlDia } (estaAlDia = sin PENDING en el periodo).
  // Usa el SQLite provisto. Prueba con UNA de estas cédulas: 5388881743, 4279667731, 2370761214
  const { cedula } = await params;
  const db = getDb();
  const query = db
    .prepare(
      `
      SELECT s.cedula, p.period, p.amount, p.status, p.date FROM payments p
      INNER JOIN students s ON s.id = p.student_id
    WHERE s.cedula = ?
    GROUP BY s.cedula, p.period
  `
    )
    .all(cedula) as {
    cedula: string;
    period: string;
    amount: number;
    status: string;
    date: string;
  }[];
  const totalPagado = db
    .prepare(
      `
    SELECT SUM(p.amount)  FROM payments p
    INNER JOIN students s ON s.id = p.student_id
    WHERE s.cedula = ?
  `
    )
    .all(cedula) as { "SUM(p.amount)": number }[];
  const totalPendiente = db
    .prepare(
      `
    SELECT SUM(p.amount)  FROM payments p
    INNER JOIN students s ON s.id = p.student_id
    WHERE s.cedula = ?
  `
    )
    .all(cedula) as { "SUM(p.amount)": number }[];
  const estaAlDia = db
    .prepare(
      `
    SELECT SUM(p.amount)  FROM payments p
    INNER JOIN students s ON s.id = p.student_id
    WHERE s.cedula = ? AND p.status <> 'PENDING'
  `
    )
    .all(cedula) as { "SUM(p.amount)": number }[];

  const resumen = {
    totalPagado: totalPagado[0]["SUM(p.amount)"] || 0,
    totalPendiente: totalPendiente[0]["SUM(p.amount)"] || 0,
    estaAlDia: estaAlDia[0]["SUM(p.amount)"] || 0,
  };

  return Response.json({ resumen, pagos: query });
}
