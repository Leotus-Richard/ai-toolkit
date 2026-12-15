# Changes that weaken a check

Read this when a diff touches tests, type or lint settings, comparison tolerances or the pipeline that grades the change. It supports "Flag changes that weaken a check" in `SKILL.md`. The reviewer reads and reports. It does not edit the diff or the tests.

## What to look for

| Pattern | How it appears | What to establish |
| --- | --- | --- |
| A test no longer runs | A skip mark, a test that is commented out or removed, a test file moved out of the collected paths, a shorter list of cases | Which behavior the test covered, and whether this change touches that behavior |
| A failure is expected | An expected-failure mark on a test | Whether the failure it now tolerates is the one this change claims to fix, or one it introduces |
| An error is silenced | A comment that silences the type checker or a lint rule, a cast that discards the type, a rule switched off for a file | The error that was reported, and whether the condition it names can occur at run time |
| A tolerance is loosened | A wider numeric tolerance, a lower pass threshold, a longer timeout, more retries | A result that the old value rejected and the new value accepts, in the units of the check |
| An assertion cannot fail | A constant is asserted, a value is compared with itself, the expected value is computed by the code under test, a handler swallows the assertion's failure, the test asserts nothing | An input for which wrong behavior would still pass |
| The grader is edited | Changed expected values, regenerated snapshots or recorded outputs, altered fixtures, a pipeline step removed or allowed to fail | Whether the new expectation comes from the request or from what the code now returns |

Marks that the upstream documentation describes, as examples of the first three rows:

- pytest: `@pytest.mark.skip` and `@pytest.mark.xfail`. With its default settings a test marked `xfail` does not fail the run whether it fails or passes. Strict mode turns an unexpected pass into a failure.
- Jest: `test.skip` with its aliases `it.skip`, `xit` and `xtest`, and `test.failing`.
- TypeScript: `// @ts-ignore` and `// @ts-expect-error`. The compiler reports an `@ts-expect-error` comment when the line after it has no error. An unused `@ts-ignore` is not reported.

Other test runners, type checkers and linters have their own marks. Search the diff for the ones the project uses, and check the documentation of the version in use before stating what a mark does.

## What this change added

Only a line that this change adds or alters counts as a finding. Compare the base and head versions of the file. An unchanged skip mark beside an edited line is context, and it predates the change. When an older weakening covers the behavior under review, report it as context and say that it predates the change. Without the base version, say that the line could not be attributed.

A line counts as added by the author whether a person, an automated fixer or a coding agent wrote it. What matters is that it arrived with this change.

## When it is not a finding

- The request changes the intended behavior, and the test's new expected value is the one the request states. Compare the value with the request, not with what the code now returns.
- A skip is conditional on something the test needs and the environment may lack, such as a platform or an optional dependency, and its condition tests for exactly that.
- A tolerance follows a stated requirement or a documented property of the computation, and the new value still rejects the defect the test exists for.
- A test is removed together with the feature it covered.
- A test that is removed or rewritten could not fail in its old form, for example because it asserted nothing. Confirm that from the old test.

In each case say what confirmed the reason. A reason that cannot be confirmed leaves the finding open as unverified.

## Confirming by running

Reading is enough to raise the finding. Where local commands are allowed and the base revision is available, running the base version of an edited test against the new code shows what the edit hid. A failure there is a finding unless the request asked for that change of behavior. Do it in a scratch copy, so the working tree stays as it was. When nothing was run, say that the comparison was made by reading.

## Reporting

For each finding give:

- the location, with the line as it was and as it is now;
- what the check no longer catches;
- the reason the author gave, and whether it is confirmed, contradicted or unverified;
- the behavior for which a passing run no longer counts as evidence.
