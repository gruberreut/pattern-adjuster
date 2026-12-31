# 0020. Approve components in Storybook

Status: Accepted

Date: 2026-12-31

Enforced by: nothing yet; the setup in § 23 adds a test that every presentational component has a story

**Summary:** The user approves each component in Storybook before the next one is built, starting with the first component.

## Context

The user reviews components one at a time. The running app shows a component only inside a page, and some states, such as a failed export, are hard to bring about there.

## Decision

- Storybook is set up before the first component.
- Each presentational component has stories that cover its states. The user looks at them and approves the component before the next one is started.
- Pages and containers may go without stories.
- It starts with Storybook 10. Version 11 came out in December 2026, and decision 0013 prefers versions that have proven themselves.

## Consequences

- Every state of a component can be seen and tested without the rest of the app.
- Storybook is another tool to set up and update, and each component needs a story file.
- The app itself still has to be tried, because stories don't show how the components work together.

## Alternatives rejected

- **Adding Storybook only once there are more components:** the first components would be built without it, and need their stories later.
- **Approving components in the running app:** a component could only be reviewed once its page exists, and only in the states that the page can reach.
