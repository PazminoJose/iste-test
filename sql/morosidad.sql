
SELECT p.name AS program, s.name, SUM(pay.amount) AS monto_total_pendiente
FROM students s
INNER JOIN programs p ON p.id = s.program_id
LEFT JOIN payments pay ON pay.student_id = s.id AND pay.status = 'PENDING'
WHERE pay.period = '2025-1'
GROUP BY p.name, s.name
ORDER BY monto_total_pendiente DESC
    