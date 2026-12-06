/*
  Warnings:

  - You are about to drop the column `artist` on the `Card` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Card" RENAME COLUMN "artist" TO "artists";
ALTER TABLE "Card" ALTER COLUMN "artists" TYPE TEXT[]
  USING CASE WHEN "artists" IS NULL THEN ARRAY[]::TEXT[] ELSE ARRAY["artists"] END;
ALTER TABLE "Card" ALTER COLUMN "artists" SET DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "Card" ALTER COLUMN "artists" SET NOT NULL;