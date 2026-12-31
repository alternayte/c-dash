# about-page Specification

## Purpose

The about page shows statements that describe the app and its data.

## Requirements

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

### Requirement: Office opening hours line on the about page
The about page SHALL show the line 'The office is open from 09:00 to 17:00.' as its last line.

#### Scenario: About page shows the opening hours line last
- **GIVEN** the user opens the about page
- **THEN** the last line of the page shows "The office is open from 09:00 to 17:00."

### Requirement: Sample data line before the opening hours line
The about page SHALL show the sample data line before the opening hours line.

#### Scenario: About page shows sample data before opening hours
- **GIVEN** the user opens the about page
- **THEN** the page shows "The users on the users page are sample data."
- **AND** the page shows "The office is open from 09:00 to 17:00." after it

### Requirement: Factoree retro line on the about page
The about page SHALL show the line 'The Factoree retro reads the ended runs.'

#### Scenario: About page shows the Factoree retro line
- **GIVEN** the user opens the about page
- **THEN** the about page shows "The Factoree retro reads the ended runs."

### Requirement: Sales phone line on the about page
The about page SHALL show the sales phone number in one line as 'Sales: +44 20 7946 0000'.

#### Scenario: About page shows the sales phone line
- **GIVEN** the user opens the about page
- **THEN** the page shows the line "Sales: +44 20 7946 0000"
