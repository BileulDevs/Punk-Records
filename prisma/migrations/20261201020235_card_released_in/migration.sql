-- AlterTable
ALTER TABLE "Card" ADD COLUMN     "releasedIn" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- Fill the column for the cards already imported, like shared/released-in.ts: the set codes
-- at the end of each obtainedFrom product ("[OP14-EB04]" gives OP-14 and EB-04), other than
-- the card's own set, sorted, without duplicates. lpad would cut "2026" to "20": padded only when short.
UPDATE "Card" AS c
SET "releasedIn" = COALESCE((
  SELECT array_agg(DISTINCT code ORDER BY code)
  FROM (
    SELECT m[1] || '-' || CASE WHEN length(m[2]) < 2 THEN lpad(m[2], 2, '0') ELSE m[2] END AS code
    FROM unnest(c."obtainedFrom") AS o,
      regexp_matches(o, '\[([A-Z]+)-?(\d+)(?:-([A-Z]+)-?(\d+))?\]\s*$') AS m
    UNION ALL
    SELECT m[3] || '-' || CASE WHEN length(m[4]) < 2 THEN lpad(m[4], 2, '0') ELSE m[4] END
    FROM unnest(c."obtainedFrom") AS o,
      regexp_matches(o, '\[([A-Z]+)-?(\d+)(?:-([A-Z]+)-?(\d+))?\]\s*$') AS m
    WHERE m[3] IS NOT NULL
  ) AS codes
  WHERE code <> (SELECT s.code FROM "CardSet" AS s WHERE s.id = c."setId")
), ARRAY[]::TEXT[]);
