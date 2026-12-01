-- CreateEnum
CREATE TYPE "ProductKind" AS ENUM ('DOUBLE_PACK', 'ILLUSTRATION_BOX', 'TIN', 'BOOSTER_SET');

-- CreateTable
CREATE TABLE "Product" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "kind" "ProductKind" NOT NULL,
    "releasedAt" DATE,
    "price" TEXT,
    "contents" TEXT NOT NULL,
    "sourceUrl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_CardSetToProduct" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_CardSetToProduct_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");

-- CreateIndex
CREATE INDEX "_CardSetToProduct_B_index" ON "_CardSetToProduct"("B");

-- AddForeignKey
ALTER TABLE "_CardSetToProduct" ADD CONSTRAINT "_CardSetToProduct_A_fkey" FOREIGN KEY ("A") REFERENCES "CardSet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CardSetToProduct" ADD CONSTRAINT "_CardSetToProduct_B_fkey" FOREIGN KEY ("B") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;
