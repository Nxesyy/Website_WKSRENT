/*
  Warnings:

  - You are about to drop the column `slotId` on the `booking` table. All the data in the column will be lost.
  - You are about to drop the `timeslot` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `bookingDate` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `endTime` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startTime` to the `Booking` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `Booking` DROP FOREIGN KEY `Booking_slotId_fkey`;

-- DropForeignKey
ALTER TABLE `TimeSlot` DROP FOREIGN KEY `TimeSlot_spaceId_fkey`;

-- DropIndex
DROP INDEX `Booking_slotId_key` ON `Booking`;

-- AlterTable
ALTER TABLE `Booking` DROP COLUMN `slotId`,
    ADD COLUMN `bookingDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `endTime` VARCHAR(191) NOT NULL DEFAULT '00:00',
    ADD COLUMN `startTime` VARCHAR(191) NOT NULL DEFAULT '00:00';

-- DropTable
DROP TABLE `TimeSlot`;
