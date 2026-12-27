# FAC-158 c-dash: a save with an empty name value answers 500

Work item: https://linear.app/factoree-test/issue/FAC-158/c-dash-a-save-with-an-empty-name-value-answers-500

## Why

A save with a null name must keep the stored name, store the rows, and answer 200.

## Requirements

- `settings`: added "Settings save keeps the stored name"
- `settings`: added "One-word name save keeps its response"
