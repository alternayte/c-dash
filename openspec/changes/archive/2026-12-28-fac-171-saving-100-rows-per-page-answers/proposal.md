# FAC-171 Saving 100 rows per page answers 500

Work item: https://linear.app/factoree-test/issue/FAC-171/saving-100-rows-per-page-answers-500

## Why

The settings API rejects the valid rows per page value of 100 with a server error.

## Requirements

- `settings`: added "Settings API stores rows per page from 1 to 100"
