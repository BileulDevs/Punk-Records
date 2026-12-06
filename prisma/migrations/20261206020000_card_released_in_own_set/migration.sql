-- releasedIn now holds every set a print came out in, its own set included when one of its
-- obtainedFrom products names it (ST21-015 is in ST-21, the prize ST21-015_p2 is in no set).
-- Same rule as shared/released-in.ts; the 20261201020235 backfill without the own-set filter.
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
), ARRAY[]::TEXT[]);
