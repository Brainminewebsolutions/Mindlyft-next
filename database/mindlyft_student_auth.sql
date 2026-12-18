-- Student authentication tables for the MindLyft AI website.
-- Run this against the database configured by DB_NAME / DATABASE_URL.
-- Hostinger: open that database in phpMyAdmin, choose the SQL tab, and run
-- this file's contents. Keep external connections disabled for site-only use.
-- Safe to run more than once.

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS `student_users` (
  `id`             CHAR(36)      NOT NULL,
  `full_name`      VARCHAR(150)  NOT NULL,
  `email`          VARCHAR(190)  NOT NULL,
  `phone`          VARCHAR(40)   NULL,
  `course_interest` VARCHAR(100) NULL,
  `password_hash`  VARCHAR(255)  NOT NULL,
  `registered_ip`  VARCHAR(64)  NOT NULL DEFAULT '',
  `last_login_at`  DATETIME      NULL,
  `created_at`     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_student_users_email` (`email`),
  KEY `idx_student_users_registered_ip` (`registered_ip`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `student_sessions` (
  `id`         CHAR(64)     NOT NULL,
  `student_id` CHAR(36)     NOT NULL,
  `expires_at` DATETIME     NOT NULL,
  `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ip`         VARCHAR(64)  NOT NULL DEFAULT '',
  `user_agent` VARCHAR(255) NOT NULL DEFAULT '',
  PRIMARY KEY (`id`),
  KEY `idx_student_sessions_student` (`student_id`),
  KEY `idx_student_sessions_expires` (`expires_at`),
  CONSTRAINT `fk_student_sessions_user`
    FOREIGN KEY (`student_id`) REFERENCES `student_users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `student_login_attempts` (
  `id`         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email`      VARCHAR(190)    NOT NULL,
  `ip`         VARCHAR(64)     NOT NULL,
  `succeeded`  TINYINT(1)      NOT NULL DEFAULT 0,
  `created_at` DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_student_attempts_email` (`email`, `created_at`),
  KEY `idx_student_attempts_ip` (`ip`, `created_at`),
  KEY `idx_student_attempts_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
