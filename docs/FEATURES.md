# Features

## Public Website

- Home page with institute positioning.
- Modern Poppins typography with professional fallback fonts.
- Reusable back navigation on every page (built into the shared page layout).
- About page with the institute introduction and founder introduction.
- Teachers page listing qualified Salafi teachers and their qualifications.
- Course listing page (shows "Free" for zero-price courses).
- Individual course detail page with lecture material links (video playlists and exams).
- Blog/articles and Islamic Q&A placeholder.
- Donation page with "not for zakat" disclaimer.
- Public certificate verification page.
- Site footer with institute email, phone, location, and social media links.

## Authentication

- Student register.
- Student login.
- Admin login.
- Teacher login.
- Forgot password form with field-level email validation placeholder.
- Logout from header after session is active.
- Login, registration, logout, and API requests show loading feedback.
- Auth forms show field-level validation before API calls.
- Submit buttons disable during server actions and client API calls to prevent duplicate requests.
- Repeated form submissions keep validation, success, and loading states consistent.
- Dynamic-island alerts and API loading indicators animate from compact to expanded state.
- Protected dashboards by role.

## Student LMS

- Database-backed student dashboard with enrolled courses, progress, upcoming classes, and certificates.
- Student profile page with account details and enrolled courses.
- Student live classes page with upcoming group and individual Zoom sessions.
- Student Zoom join links are hidden until 15 minutes before class start.
- My courses page.
- Free course self-enrollment that skips the payment page and issues a zero-amount invoice.
- Lecture player page placeholder.
- Grades page.
- Certificates page.

Planned next:

- Database-backed course enrollment.
- YouTube video embed and progress tracking.
- Quiz unlock after lecture completion.
- Quiz attempts and scoring.
- Certificate PDF generation.

## Admin Portal

- Database-backed admin dashboard with platform counts.
- Manage articles and Q&A posts.
- Create articles.
- Edit articles.
- Publish and unpublish articles.
- Manage courses with database-backed list view.
- Create course with title, slug, summary, description, duration, price, image, teacher, and status.
- Course forms show field validation with a floating dynamic-island style error popup.
- Server-action admin forms use a shared pending submit button with loading states.
- Article, user management, payment validation, and course-material forms show field-level validation.
- Update course details.
- Add course modules.
- Add lecture materials, links, descriptions, and YouTube video references.
- Add course live sessions with Zoom links.
- Module, lecture, and live session forms show validation errors without crashing the page.
- Add group live sessions for a full course.
- Add individual live sessions for a specific enrolled student.
- Manage live classes from a dedicated admin page.
- Filter live classes by course, status, and type.
- Create and edit live classes connected to a course or assigned to an individual student.
- Cancel live classes without deleting audit history.
- Validate individual live classes against course enrollment.
- Track live class status as scheduled, live, completed, or cancelled.
- Manage lectures.
- Manage quizzes.
- Manage students.
- Create student.
- List students with enrollment counts.
- Update student profile details.
- Reset student password.
- Enroll student into courses.
- View student enrollments and progress.
- Manage teachers.
- Create teacher.
- List teachers with assigned course counts.
- Update teacher profile details.
- Reset teacher password.
- Assign teacher to courses.
- Manage payments.
- List all payment records.
- View Razorpay order/payment IDs.
- Validate payment status manually.
- Store validation notes.
- Track paid, pending, failed, and refunded counts.

Planned next:

- Admin forms connected to course/lecture/quiz database tables.
- Remove/suspend student enrollment.
- Unassign teachers from courses.
- Add filtering/search for large user lists.

## Teacher Portal

- Database-backed teacher dashboard.
- Teacher sees assigned courses.
- Teacher sees enrolled student counts.
- Teacher sees upcoming course and individual live sessions.
- Teacher live classes page with privileged Zoom access for assigned classes.

Planned next:

- Student progress review.
- Manual answer checking.
- Internal student communication.

## Certificates

Current:

- Certificate model exists.
- Public verification API exists.
- Admin certificate template editor with background image URL and dynamic text sections.
- Completed students can generate an issued certificate.
- Certificate view includes student name, course name, issue date, certificate ID, verification link, and admin-managed template text.
- Certificate can be printed or saved as PDF from the browser.

Planned next:

- Add QR code.
- Unique certificate ID format.

## Payments

Current:

- Razorpay client helper.
- Order creation API.
- Order creation stores pending payment records.
- Webhook signature verification.
- Webhook status updates for captured/failed payments.
- Admin payment list and validation controls.

Planned next:

- Enroll student after successful payment.
- Donation records.
- Product/order records for books and planners.
