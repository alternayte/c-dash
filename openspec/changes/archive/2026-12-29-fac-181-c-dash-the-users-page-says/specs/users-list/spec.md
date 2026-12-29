## ADDED Requirements

### Requirement: Users page shows the sort instruction
The /users page SHALL show the line "Use Sort by name to order the list." above the list of users.

#### Scenario: The users page shows the sort instruction
- **GIVEN** the /users page loads the sample users
- **THEN** the /users page shows "Use Sort by name to order the list."

#### Scenario: The sort instruction sits above the user list
- **GIVEN** the /users page loads the sample users
- **THEN** the sort instruction appears above the list of users
