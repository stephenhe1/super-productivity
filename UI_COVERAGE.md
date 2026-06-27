# UI Coverage (Progress: 26/26)

Legend: [ ] not yet tested - [x] test written and passing - [~] intentionally skipped (reason)

## Onboarding

- [x] Onboarding preset selection dialog - shows on fresh load, blocks interactions; can select preset or dismiss
- [x] Onboarding dismissed via localStorage - skip onboarding preset with SUP_ONBOARDING_PRESET_DONE

## Navigation / Sidebar

- [x] Sidebar navigation visible - sidebar shows Today, Inbox, Planner, Schedule, Boards, Habits, Search, Upcoming, Settings
- [x] Sidebar collapse/expand - toggle compact mode button
- [x] Projects section expand/collapse - toggle projects list in sidebar
- [x] Tags section expand/collapse - toggle tags list in sidebar
- [x] Navigate to Today (#/tag/TODAY/tasks) via sidebar
- [x] Navigate to Inbox (#/project/INBOX_PROJECT/tasks) via sidebar

## Task Pages

- [x] Today page (#/tag/TODAY/tasks) - shows tasks scheduled for today, page title "Today"
- [x] Inbox page (#/project/INBOX_PROJECT/tasks) - shows inbox tasks, page title "Inbox", has example tasks
- [x] Add task via add button - click tour-addBtn, type title, press Enter
- [x] Task shown in list after creation
- [x] Toggle task done - click done-toggle checkbox
- [x] Existing example tasks displayed

## Context Sub-pages (tag/project)

- [x] History page (#/tag/TODAY/history) - shows history/worklog
- [x] Daily Summary (#/tag/TODAY/daily-summary) - shows daily summary
- [x] Metrics page (#/tag/TODAY/metrics) - shows metrics with Activity Heatmap
- [x] Project task page (#/project/INBOX_PROJECT/tasks) - project-specific task view

## Standalone Pages

- [x] Planner page (#/planner) - shows planner with day columns (planner-plan-view, planner-day)
- [x] Schedule page (#/schedule) - shows schedule-week component, week navigation
- [x] Boards page (#/boards) - shows Eisenhower Matrix, Kanban board options
- [x] Habits page (#/habits) - shows habit-tracker with week navigation
- [x] Search page (#/search) - shows search input, filters, keyboard shortcut
- [x] Scheduled/Upcoming page (#/scheduled-list) - shows recurring, scheduled tasks sections
- [x] Donate page (#/donate) - shows support page content
- [x] Archived Projects page (#/archived-projects) - shows archived projects with search
- [x] Contrast Test page (#/contrast-test) - shows UI component contrast test

## Config / Settings

- [x] Config page (#/config) - loads with General tab active
- [x] Config tabs navigation - switch between General, Tasks, Time & Tracking, Productivity, Plugins, Sync & Backup
- [x] Config General section - Localization, App Features, Misc Settings, Keyboard Shortcuts sections visible

---

## Spec Files

- `e2e/rq6-agent/onboarding.spec.ts` — 9 tests (onboarding dialog, presets, dismiss)
- `e2e/rq6-agent/navigation.spec.ts` — 18 tests (sidebar links, page redirects, wildcard)
- `e2e/rq6-agent/tasks.spec.ts` — 11 tests (CRUD, done-toggle, add-task-bar)
- `e2e/rq6-agent/pages.spec.ts` — 22 tests (all standalone pages + context sub-pages)
- `e2e/rq6-agent/config.spec.ts` — 12 tests (config tabs, sections)
- `e2e/rq6-agent/search.spec.ts` — 7 tests (search input, search results)
- `e2e/rq6-agent/header-interactions.spec.ts` — 13 tests (header buttons, add-task-bar interactions)
- `e2e/rq6-agent/task-interactions.spec.ts` — 12 tests (task attributes, task-bar advanced)
- `e2e/rq6-agent/schedule-boards.spec.ts` — 16 tests (schedule, boards, habits, upcoming)
- `e2e/rq6-agent/accessibility.spec.ts` — 10 tests (ARIA roles, contrast test)
- `e2e/rq6-agent/daily-summary.spec.ts` — 11 tests (daily summary, metrics, donate, archived)

Total: 142 tests — all passing
