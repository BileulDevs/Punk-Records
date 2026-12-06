-- A print's special rarities (SP, TR, MANGA) move out of its rarity, which becomes the card's.
ALTER TABLE "Card" ADD COLUMN "specialRarities" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];

-- SP CARD and TR prints take the rarity of their card, on its base print.
UPDATE "Card" AS p
SET "specialRarities" = ARRAY[CASE p."rarity" WHEN 'SP CARD' THEN 'SP' ELSE 'TR' END],
    "rarity" = b."rarity"
FROM "Card" AS b
WHERE b."code" = p."code"
  AND b."artVariant" IS NULL
  AND p."rarity" IN ('SP CARD', 'TR');

-- Manga art was a boolean; a print can be both (OP05-119_p7 is an SP with manga art).
UPDATE "Card" SET "specialRarities" = array_append("specialRarities", 'MANGA') WHERE "manga";

ALTER TABLE "Card" DROP COLUMN "manga";

CREATE INDEX "Card_rarity_idx" ON "Card"("rarity");
CREATE INDEX "Card_specialRarities_idx" ON "Card" USING GIN ("specialRarities");
