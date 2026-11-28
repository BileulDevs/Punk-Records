-- Name for search (q): filled here for existing rows, then kept up to date by the import,
-- which also strips accents (searchKey in shared/search.ts).
ALTER TABLE "Card" ADD COLUMN "searchName" TEXT NOT NULL DEFAULT '';

UPDATE "Card"
SET "searchName" = trim(regexp_replace(regexp_replace(lower("name"), '[''’]', '', 'g'), '[^[:alnum:]]+', ' ', 'g'));

ALTER TABLE "Card" ALTER COLUMN "searchName" DROP DEFAULT;
