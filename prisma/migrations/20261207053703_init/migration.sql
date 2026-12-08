/*
  Warnings:

  - You are about to drop the column `booking_id` on the `tracking` table. All the data in the column will be lost.
  - You are about to drop the `booking` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[quote_id]` on the table `tracking` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `quote_id` to the `tracking` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "booking" DROP CONSTRAINT "booking_quote_id_fkey";

-- DropForeignKey
ALTER TABLE "tracking" DROP CONSTRAINT "tracking_booking_id_fkey";

-- DropIndex
DROP INDEX "tracking_booking_id_key";

-- AlterTable
ALTER TABLE "quote" ALTER COLUMN "response" DROP NOT NULL;

-- AlterTable
ALTER TABLE "tracking" DROP COLUMN "booking_id",
ADD COLUMN     "quote_id" UUID NOT NULL;

-- DropTable
DROP TABLE "booking";

-- CreateIndex
CREATE UNIQUE INDEX "tracking_quote_id_key" ON "tracking"("quote_id");

-- AddForeignKey
ALTER TABLE "tracking" ADD CONSTRAINT "tracking_quote_id_fkey" FOREIGN KEY ("quote_id") REFERENCES "quote"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
