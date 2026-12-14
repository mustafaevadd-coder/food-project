SELECT
    COUNT(*) OVER () AS total_fk,
    child.relname AS child_table,
    parent.relname AS parent_table,
    con.conname AS constraint_name,
    pg_get_constraintdef(con.oid) AS definition
FROM pg_constraint AS con
JOIN pg_class AS child ON child.oid = con.conrelid
JOIN pg_class AS parent ON parent.oid = con.confrelid
JOIN pg_namespace AS ns ON ns.oid = child.relnamespace
WHERE con.contype = 'f'
  AND ns.nspname = 'public'
ORDER BY child_table, constraint_name;
