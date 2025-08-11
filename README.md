# react-hook-form v55 useWatch issue re-produce demo

## Issue
Since React Hook Form `v7.55.0 (~ v7.62.0)`, `useWatch` behavior has changed:   
when watching an **Object**, calling `handleSubmit` now triggers `useWatch` —something that didn’t happen in `v7.54.2`.

Demo code:
- [src/App.jsx](<./src/App.jsx>)

## how to re-produce issue
1. clone repo
2. run `npm i` install dep
3. run `npm run build && npm run preview`
4. visit: `http://localhost:4173/`
    1. open devtool
    2. click `Submit` button and check console.log
5. In `src/App.jsx`, toggle the comment on the version-specific import to switch react-hook-form versions for testing.

## Screenshot v7.55.0
![alt text](v7.55.0.png)

## v7.62.0
![alt text](v7.62.0.png)

### v7.54.2
![alt text](v7.54.2.png)