-- CreateEnum
CREATE TYPE "RestrictionKind" AS ENUM ('BANNED', 'RESTRICTED', 'PAIR');

-- CreateTable
CREATE TABLE "Restriction" (
    "id" SERIAL NOT NULL,
    "kind" "RestrictionKind" NOT NULL,
    "cardCodes" TEXT[],
    "maxCopies" INTEGER,
    "effectiveFrom" DATE NOT NULL,
    "liftedAt" DATE,
    "sourceUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Restriction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Restriction_kind_idx" ON "Restriction"("kind");
