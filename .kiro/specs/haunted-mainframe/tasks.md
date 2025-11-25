# Haunted Mainframe Monitor – Tasks

## 1. Sample Data Creation

- [ ] 1.1 Create mainframe jobs CSV with sample data
  - Generate 20-30 job records with varied statuses
  - Include job_id, timestamp, status, duration_ms, user fields
  - Mix of SUCCESS, FAILED, RUNNING, ABORTED statuses
  - _Requirements: 1.1, 1.2, 1.3_

- [ ] 1.2 Create mainframe errors CSV with sample data
  - Generate 15-25 error records
  - Include timestamp, error_code, severity, message, job_id fields
  - Mix of CRITICAL, ERROR, WARNING severities
  - Create some error spikes (clusters of errors at similar times)
  - _Requirements: 2.1, 2.2, 2.3_

## 2. Configuration Setup

- [ ] 2.1 Create mainframe-jobs.json config
  - Define schema matching jobs CSV structure
  - Set correct field types (string, date, number)
  - Add field descriptions
  - _Requirements: 7.1, 7.2, 7.3_

- [ ] 2.2 Create mainframe-errors.json config
  - Define schema matching errors CSV structure
  - Set correct field types
  - Add field descriptions
  - _Requirements: 7.1, 7.2, 7.3_

## 3. App Structure and Styling

- [ ] 3.1 Create globals.css with haunted theme
  - Dark background (#0a0a0a)
  - Terminal green text (#00ff00)
  - Glow effects and shadows
  - Monospace font family
  - _Requirements: 3.1, 3.2, 3.3, 8.1, 8.2, 8.3_

- [ ] 3.2 Update layout.tsx with spooky theme
  - Apply dark background and green text
  - Add ghost emoji to title
  - Import globals.css
  - Set monospace font
  - _Requirements: 3.3, 3.4, 8.4_

## 4. Dashboard Implementation

- [ ] 4.1 Create dashboard page (app/page.tsx)
  - Fetch jobs data from API
  - Fetch errors data from API
  - Calculate job statistics (total, failed)
  - Display metric cards for statistics
  - Show recent jobs in table
  - Show error spike indicators
  - Handle loading and error states
  - _Requirements: 1.2, 2.2, 3.4, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2, 5.3, 5.4_

## 5. Custom Components

- [ ] 5.1 Create JobsTable component
  - Accept jobs array as prop
  - Display job_id, timestamp, status, duration, user
  - Apply status color coding (green/red/yellow)
  - Use monospace font
  - Add hover glow effects
  - Reuse template Table component as base
  - _Requirements: 1.2, 3.2, 6.1, 8.2, 8.3_

- [ ] 5.2 Create ErrorSpikes component
  - Accept errors array as prop
  - Group errors by time period
  - Calculate error frequency
  - Highlight spikes (>threshold)
  - Emphasize critical errors
  - Display in terminal style
  - _Requirements: 2.2, 5.1, 5.2, 5.3, 5.4, 8.2_

## 6. Integration and Polish

- [ ] 6.1 Verify template component imports
  - Import and use MetricCard from template
  - Import and use Table from template
  - Import types from template
  - Import registry from template
  - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 6.2 Test data loading and display
  - Verify configs are discovered
  - Confirm CSV parsing works
  - Check all fields display correctly
  - Validate statistics calculations
  - _Requirements: 7.3, 7.4_

- [ ] 6.3 Final theme polish
  - Ensure consistent spooky styling
  - Verify glow effects work
  - Check responsive layout
  - Test on different screen sizes
  - _Requirements: 3.4, 8.1, 8.3, 8.4_
