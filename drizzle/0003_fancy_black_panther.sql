CREATE TABLE `withdrawals` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sellerId` int NOT NULL,
	`amount` decimal(15,2) NOT NULL,
	`status` enum('pending','processing','completed','failed','cancelled') NOT NULL DEFAULT 'pending',
	`bankAccountName` varchar(255) NOT NULL,
	`bankAccountNumber` varchar(255) NOT NULL,
	`bankName` varchar(100) NOT NULL,
	`transferProof` varchar(512),
	`notes` text,
	`rejectionReason` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `withdrawals_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `sellers` ADD `bankAccountName` varchar(255);--> statement-breakpoint
ALTER TABLE `sellers` ADD `bankAccountNumber` varchar(255);--> statement-breakpoint
ALTER TABLE `sellers` ADD `bankName` varchar(100);--> statement-breakpoint
ALTER TABLE `sellers` ADD `totalWithdrawn` decimal(15,2) DEFAULT '0';--> statement-breakpoint
ALTER TABLE `sellers` ADD `status` enum('pending','approved','rejected','suspended') DEFAULT 'pending' NOT NULL;--> statement-breakpoint
ALTER TABLE `sellers` ADD `rejectionReason` text;--> statement-breakpoint
CREATE INDEX `withdrawal_sellerId_idx` ON `withdrawals` (`sellerId`);--> statement-breakpoint
CREATE INDEX `withdrawal_status_idx` ON `withdrawals` (`status`);--> statement-breakpoint
CREATE INDEX `seller_status_idx` ON `sellers` (`status`);