/*
  Warnings:

  - Added the required column `location` to the `Space` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updateAt` to the `Space` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `space` ADD COLUMN `isActive` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `location` VARCHAR(191) NOT NULL DEFAULT 'Unknown',
    ADD COLUMN `updateAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `user` ADD COLUMN `isActive` BOOLEAN NOT NULL DEFAULT true,
    MODIFY `role` ENUM('USER', 'OWNER', 'ADMIN', 'ROOT') NOT NULL DEFAULT 'USER';
