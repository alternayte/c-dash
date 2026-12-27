# about-page Specification

## Purpose

The about page shows statements that describe the app and its data.

## Requirements

### Requirement: Sample data line on the about page
The about page SHALL show the line 'The users on the users page are sample data.' as its last line.

#### Scenario: About page shows the sample data line last
- **GIVEN** the user opens the about page
- **THEN** the last line of the page shows "The users on the users page are sample data."

### Requirement: Prices are examples line on the about page
The about page SHALL show the line 'The prices are examples.'

#### Scenario: About page shows the prices are examples line
- **GIVEN** the user opens the about page
- **THEN** the about page shows "The prices are examples."

### Requirement: Privacy lines on the about page
The about page SHALL show 'This app stores no personal data.' and the line 'This app sets no cookies.' below it.

#### Scenario: About page shows the personal data line
- **GIVEN** the user opens the about page
- **THEN** the about page shows "This app stores no personal data."

#### Scenario: Cookies line below the personal data line
- **GIVEN** the user opens the about page
- **THEN** the about page shows "This app sets no cookies." below "This app stores no personal data."

### Requirement: Support phone line on the about page
The about page SHALL show the support phone number in one line as 'Support: +44 20 7946 0000'.

#### Scenario: About page shows the support phone line
- **GIVEN** the user opens the about page
- **THEN** the page shows the line "Support: +44 20 7946 0000"
