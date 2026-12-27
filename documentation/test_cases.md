# Test Cases

| Test Case ID | Test Scenario | Preconditions | Test Steps | Expected Result | Actual Result | Pass/Fail |
|---|---|---|---|---|---|---|
| TC-AUTH-01 | Valid student registration and login | Test database; valid unique email | 1. POST register with valid details. 2. POST logout. 3. POST login. | Registration and login succeed; HTTP-only session cookie is set. | Executed by `tests/app.test.js` | Pass |
| TC-AUTH-02 | Invalid login credentials | Registered student | POST login with wrong password. | Request returns 401 and no session is established. | Executed by `tests/app.test.js` | Pass |
| TC-COMP-01 | Student submits complaint | Logged-in Student | POST `/api/complaints` with valid title, category, location, and description. | Complaint is created with `Pending` status and HTTP 201. | Executed by `tests/app.test.js` | Pass |
| TC-AUTH-03 | Student access restriction | Two student identities and one complaint | Student attempts an administrator status update or views another student's complaint. | HTTP 403/404 as appropriate; no status change occurs. | Status-update restriction executed by `tests/app.test.js` | Pass |
| TC-ADMIN-01 | Administrator updates status | Logged-in Administrator; existing complaint | PATCH status to `Resolved` with remarks. | Status and history record update successfully. | Executed by `tests/app.test.js` | Pass |
| TC-FILT-01 | Administrator complaint filtering | Existing complaints with mixed status/category | GET filtered by `Resolved` and `Electricity`. | Only matching complaints are returned. | Executed by `tests/app.test.js` | Pass |

Automated test execution:
```powershell
npm test
```

Manual UI verification:
1. Start `npm run dev`.
2. Register a student and submit a complaint.
3. Confirm the student dashboard and complaint details.
4. Log in using the environment-provided administrator credentials.
5. Open the complaint, update its status, add remarks, and verify history.
6. Test mobile layouts and confirm no record from another student is accessible.
