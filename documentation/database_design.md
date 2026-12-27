# Database Design

The application uses SQLite local file `campus_complaint.sqlite` and built-in `node:sqlite`.

## users
- `id`: INTEGER primary key
- `full_name`: TEXT, required
- `email`: TEXT, unique, case-insensitive
- `password_hash`: TEXT, required
- `role`: Student or Administrator
- `created_at`: timestamp

## complaints
- `id`: INTEGER primary key
- `student_id`: foreign key to `users.id`
- `title`, `category`, `location`, `description`
- `status`: Pending, In Progress, Resolved, or Rejected
- `created_at`, `updated_at`

## complaint_status_history
- `id`: INTEGER primary key
- `complaint_id`: foreign key to `complaints.id`
- `admin_id`: foreign key to `users.id`
- `old_status`, `new_status`, `remarks`, `changed_at`

Indexes cover student, status, category, and complaint history relationships. Foreign-key enforcement and parameterized SQL are enabled.
