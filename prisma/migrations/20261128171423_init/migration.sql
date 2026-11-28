-- CreateEnum
CREATE TYPE "CardType" AS ENUM ('Leader', 'Character', 'Event', 'Stage');

-- CreateEnum
CREATE TYPE "Color" AS ENUM ('Red', 'Green', 'Blue', 'Purple', 'Black', 'Yellow');

-- CreateEnum
CREATE TYPE "CardSource" AS ENUM ('SCRAPED', 'MANUAL');

-- CreateTable
CREATE TABLE "CardSet" (
    "id" SERIAL NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CardSet_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Card" (
    "id" SERIAL NOT NULL,
    "printId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "artVariant" TEXT,
    "name" TEXT NOT NULL,
    "type" "CardType" NOT NULL,
    "rarity" TEXT NOT NULL,
    "colors" "Color"[],
    "cost" INTEGER,
    "life" INTEGER,
    "power" INTEGER,
    "counter" INTEGER,
    "attribute" TEXT[],
    "traits" TEXT[],
    "keywords" TEXT[],
    "effects" JSONB NOT NULL,
    "trigger" TEXT,
    "effectText" TEXT,
    "block" TEXT,
    "imageUrl" TEXT,
    "obtainedFrom" TEXT[],
    "sourceUrl" TEXT,
    "source" "CardSource" NOT NULL DEFAULT 'SCRAPED',
    "setId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Card_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CardSet_code_key" ON "CardSet"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Card_printId_key" ON "Card"("printId");

-- CreateIndex
CREATE INDEX "Card_code_idx" ON "Card"("code");

-- CreateIndex
CREATE INDEX "Card_setId_idx" ON "Card"("setId");

-- CreateIndex
CREATE INDEX "Card_type_idx" ON "Card"("type");

-- CreateIndex
CREATE INDEX "Card_name_idx" ON "Card"("name");

-- AddForeignKey
ALTER TABLE "Card" ADD CONSTRAINT "Card_setId_fkey" FOREIGN KEY ("setId") REFERENCES "CardSet"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
