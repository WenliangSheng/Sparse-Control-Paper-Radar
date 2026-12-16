CREATE TABLE `papers` (
  `id` text PRIMARY KEY NOT NULL,
  `added` text NOT NULL,
  `body` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `papers_added_idx` ON `papers` (`added`);
--> statement-breakpoint
CREATE TABLE `refresh_runs` (
  `id` text PRIMARY KEY NOT NULL,
  `started_at` text NOT NULL,
  `completed_at` text,
  `status` text NOT NULL,
  `added` integer NOT NULL DEFAULT 0,
  `journal_ok` integer NOT NULL DEFAULT 0,
  `arxiv_ok` integer NOT NULL DEFAULT 0,
  `detail` text NOT NULL DEFAULT ''
);
