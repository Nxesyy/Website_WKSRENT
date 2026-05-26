/*
  Warnings:

  - You are about to drop the column `updateAt` on the `space` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `Space` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Space` DROP COLUMN `updateAt`,
    ADD COLUMN `closeTime` VARCHAR(191) NOT NULL DEFAULT '22:00',
    ADD COLUMN `description` VARCHAR(191) NULL,
    ADD COLUMN `imageUrl` VARCHAR(191) NULL,
    ADD COLUMN `openTime` VARCHAR(191) NOT NULL DEFAULT '08:00',
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);
