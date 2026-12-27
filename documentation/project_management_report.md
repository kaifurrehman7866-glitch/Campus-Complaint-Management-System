# Campus Complaint and Maintenance Management System
## Software Project Management Report

# 1. Project Introduction and Initiation
**Project title:** Campus Complaint and Maintenance Management System  
**Background:** University facilities are commonly managed through scattered calls, messages, or paper records, making it difficult to track ownership and resolution.  
**Problem statement:** Students lack a transparent local system for reporting campus facilities and tracking status; administrators lack centralized search, statistics, and audit history.  
**Objectives:** Provide secure role-based complaint submission and management using a local SQLite database, with professional responsive interfaces.  
**Proposed solution:** A React/Express full-stack application with student and administrator dashboards, REST APIs, and status history.  
**Justification:** The system reduces lost requests, improves accountability, and keeps all data local.  
**Deliverables:** Working frontend, working API, SQLite database, schema, documentation, automated tests, and running instructions.  
**Assumptions:** A supported Node.js runtime is available; one local administrator is authorized to seed credentials; the system is used on an approved campus network.  
**Constraints:** Three-day duration, exactly three main modules, two roles, maximum five tables, one database technology, no external APIs or cloud dependencies.

# 2. Project Scope Management
**Scope statement:** Deliver a local web application for student complaint submission/tracking and administrator complaint management only.

**In scope:** authentication and profile, student complaint submission/list/details/search, administrator dashboard/list/details/status/history/statistics.  
**Out of scope:** chat, payments, AI, mobile-native apps, notifications by SMS/email, multi-campus tenancy, inventory, and maintenance technician assignment.

**Three modules:** 1. Authentication and User Management; 2. Student Complaint Management; 3. Administrator Dashboard and Complaint Management.  
**Functional requirements:** registration/login/logout, protected routes, CRUD-submission limited to complaints, status updates, filtering, and statistics.  
**Non-functional requirements:** usability, responsive design, security, local availability, maintainability, validation, and adequate performance.

**Work Breakdown Structure**
1. Initiation and requirements
2. Architecture and database
3. Authentication
4. Student module
5. Administrator module
6. Integration
7. Testing and documentation
8. Closure

**Scope control:** Any requested addition requires written change approval and impact analysis on the 3-day schedule. Any feature not required by the approved three modules is rejected or deferred.

# 3. Project Time Management
The project lasts exactly **3 days**.

| Activity | Day | Dependencies | Milestone |
|---|---|---|---|
| Requirement analysis and planning | 1 | None | Approved scope |
| Database and architecture design | 1 | Requirements | Schema/API design approved |
| Frontend structure and authentication | 1 | Architecture | Login/register operational |
| Student complaint module | 2 | Authentication/database | Student workflow operational |
| Administrator dashboard and APIs | 2 | Authentication/database | Admin workflow operational |
| Full frontend/backend integration | 2 | Both modules | End-to-end application |
| Testing and bug fixing | 3 | Integration | Automated tests pass |
| Documentation and demonstration | 3 | Testing | Final deliverables complete |
| Closure | 3 | Verification | Project closed |

**Gantt representation**

| Work area | Day 1 | Day 2 | Day 3 |
|---|---|---|---|
| Analysis/planning/database | ████ |  |  |
| Authentication/UI structure | ████ |  |  |
| Student/admin modules |  | ████ |  |
| Integration |  | ████ |  |
| Testing/bug fixes |  |  | ████ |
| Documentation/demo/closure |  |  | ████ |

**Critical path:** requirements -> database/API design -> authentication -> complaint modules -> integration -> testing -> closure. The planned schedule excludes extension beyond Day 3.

# 4. Project Cost Management
Costs are estimates in PKR and exclude unverified actual expenses.

| Cost category | Estimated cost (PKR) |
|---|---:|
| Development | 60,000 |
| Software/tools | 0 (open-source/local) |
| Testing | 12,000 |
| Documentation | 8,000 |
| Contingency reserve | 8,000 |
| **Estimated total** | **88,000** |

**Illustrative EVM calculation only:** If PV = PKR 80,000, EV = PKR 70,000, and AC = PKR 75,000:
- CPI = EV / AC = 70,000 / 75,000 = 0.93
- SPI = EV / PV = 70,000 / 80,000 = 0.875
These are hypothetical figures, not real project costs or progress.

| Actual cost item | Estimated PKR | Actual PKR | Actual date | Evidence |
|---|---:|---:|---|---|
| Development | 60,000 | `[TBD]` | `[TBD]` | `[TBD]` |
| Testing | 12,000 | `[TBD]` | `[TBD]` | `[TBD]` |
| Documentation | 8,000 | `[TBD]` | `[TBD]` | `[TBD]` |

# 5. Project Quality Management
**Quality planning:** enforce role separation, validation, parameterized SQL, responsive UX, and status audit history.  
**QA:** code review, dependency checks, API route review, and build verification.  
**QC:** automated node:test coverage plus manual browser and responsive checks.  
**Testing:** valid/invalid authentication, complaint submission, student restrictions, admin status updates, retrieval, and filtering.  
**Usability:** clear navigation, mobile layout, loading/error/empty states, and confirmation feedback.  
**Security:** password hashing, secure JWT cookie, authorization middleware, helmet, CORS, rate limiting, and input constraints.  
**Performance:** single local SQLite file and indexes for frequent complaint fields.

**Acceptance criteria**
- Node.js runtime supports `node:sqlite`.
- Frontend builds successfully.
- Automated test suite passes.
- Student cannot update status or see another student's complaint.
- Administrator can search/filter/update/status/statistics.
- No external API or prohibited database is used.

**PDPC/Prioritization:** security and role checks are Critical priority; core workflows are High; polish is Medium.

# 6. Project Risk Management
The detailed risk register is in `documentation/risk_register.md`. Risks are qualitatively classified as Low/Medium/High/Critical and receive mitigation and contingency strategies. No high-impact risk should be accepted without project-manager approval.

# 7. Project Human Resource Management
Names are placeholders.

| Placeholder role | Responsibilities |
|---|---|
| Project Manager [Name] | Scope, schedule, risk, status |
| Full-Stack Developer [Name] | Backend, frontend, database integration |
| UI/UX Developer [Name] | Responsive visual design and usability |
| QA Tester [Name] | Test execution and evidence |
| Technical Writer [Name] | README and reports |

**RACI matrix**

| Activity | Project Manager | Developer | UI/UX | QA | Stakeholder |
|---|---|---|---|---|---|
| Scope | A | R | C | C | I |
| Database/API | I | R/A | C | C | I |
| UI | C | R | R/A | C | I |
| Testing | C | R | C | R/A | I |
| Closure | A/R | C | C | C | I |

R = Responsible, A = Accountable, C = Consulted, I = Informed.

# 8. Project Communications Management
Objectives: identify blockers, confirm scope, record decisions, and communicate three-day progress.

| Communication | Method | Frequency | Responsible |
|---|---|---|---|
| Daily review | Team stand-up | Each day | Project Manager |
| Progress update | Written status | End of day | Full-Stack Developer |
| Scope decision | Change request | As needed | Project Manager/Stakeholders |
| Test evidence | Test output/report | Day 3 | QA Tester |

**Sample progress report:** see `documentation/progress_report.md`.

# 9. Project Stakeholder Management
| Stakeholder role | Interest | Influence | Expectation | Communication |
|---|---|---|---|---|
| University administrator | High | High | Efficient complaint resolution | Daily demonstration |
| Students | High | Medium | Simple submission/tracking | Interface/testing feedback |
| Maintenance supervisor | High | Medium | Accurate location/status | Approval and workflow review |
| Project supervisor/evaluator | High | High | Scope, documentation, functionality | Formal reports/demo |
| IT support | Medium | Medium | Local reliability/security | Setup/troubleshooting |
| Developer team | High | High | Maintainable implementation | Daily internal review |

**Power/Interest Grid:** university administrator and project evaluator: Manage Closely; students and maintenance: Keep Informed/Satisfied; IT support: Keep Informed; development team: Manage Closely.

# 10. Project Procurement Management
**Requirements:** laptop, Node.js/npm, VS Code, browser, and local storage.  
**Software:** open-source React, Vite, Express, SQLite, and Lucide packages. No paid external API or cloud service is required.  
**Decision:** build the application locally rather than buy a hosted system because the scope requires local operation and the tools are available.  
**Make-or-buy:** custom build is appropriate for exact roles/workflows; maintained open-source libraries are used for infrastructure instead of custom implementations.

# 11. Agile Project Management
The project uses a lightweight hybrid Scrum/kanban approach within the fixed three-day duration.

**Backlog priorities**
1. Authentication and database
2. Student complaint workflow
3. Administrator workflow
4. Responsive UI
5. Tests/documentation

**Task board**
| To Do | In Progress | Done |
|---|---|---|
| Final screenshots/evidence placeholders |  | Project structure |
| `[TBD]` | `[TBD]` | Authentication |
| `[TBD]` | `[TBD]` | Student/admin core workflows |
| `[TBD]` | `[TBD]` | Test suite/build |

Daily reviews assess scope, blockers, and completed work. Changes use an impact and approval process. The project manager acts as a servant leader, removing blockers and preserving team focus.

# 12. Project Execution, Monitoring, and Closing
Execution covered environment verification, database schema, backend APIs, frontend pages, role controls, and documentation.

**Monitoring:** planned schedule, scope checklist, test/build status, and risk review.  
**Change process:** submit request -> assess scope/schedule/cost/quality -> project-manager approval -> update backlog and report.  
**Quality verification:** automated tests and frontend production build.  
**Testing evidence:** automated results are in `documentation/test_cases.md`; do not mark manual items passed until executed.

**Placeholders**
| Item | Actual value |
|---|---|
| Actual completion date | `[TBD]` |
| Actual expense | `[TBD]` |
| Team contributions | `[TBD]` |
| Test results | `[TBD]` |
| Application screenshots | `[TBD]` |
| Demonstration evidence | `[TBD]` |

**Closure checklist**
- [ ] Final build verified
- [ ] Tests executed and recorded
- [ ] README verified
- [ ] Screenshots added
- [ ] Stakeholder demonstration completed
- [ ] Lessons learned recorded
- [ ] Database backup/cleanup decision documented

**Lessons learned:** `[TO BE COMPLETED FROM ACTUAL EXECUTION]`
