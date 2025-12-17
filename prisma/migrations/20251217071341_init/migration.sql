-- CreateTable
CREATE TABLE `users` (
    `id` VARCHAR(191) NOT NULL,
    `username` VARCHAR(30) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `role` ENUM('ADMIN', 'USER') NOT NULL DEFAULT 'USER',
    `status` ENUM('ACTIVE', 'BLOCKED', 'DELETED') NOT NULL DEFAULT 'ACTIVE',
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_username_key`(`username`),
    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cars` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `make_name` VARCHAR(100) NOT NULL,
    `model_name` VARCHAR(100) NOT NULL,
    `trim_name` VARCHAR(200) NULL,
    `trim_description` TEXT NULL,
    `engine_type` VARCHAR(50) NOT NULL,
    `engine_fuel_type` VARCHAR(100) NULL,
    `engine_cylinders` VARCHAR(10) NULL,
    `engine_size` DOUBLE NULL,
    `engine_horsepower_hp` INTEGER NULL,
    `engine_horsepower_rpm` INTEGER NULL,
    `engine_drive_type` VARCHAR(50) NULL,
    `body_type` VARCHAR(50) NOT NULL,
    `body_doors` INTEGER NULL,
    `body_seats` INTEGER NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `cars_make_name_idx`(`make_name`),
    INDEX `cars_model_name_idx`(`model_name`),
    INDEX `cars_engine_type_idx`(`engine_type`),
    INDEX `cars_body_type_idx`(`body_type`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
