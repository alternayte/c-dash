## ADDED Requirements

### Requirement: Users page names the access team
The /users page SHALL show the line "Ask The platform team for access." under the user count.

#### Scenario: The page names the platform team
- **GIVEN** the /users page loads the sample users
- **THEN** the page shows "Ask The platform team for access." after the user count

#### Scenario: The access line sits below the count
- **GIVEN** the /users page loads the sample users
- **THEN** the access line appears below the count of users
