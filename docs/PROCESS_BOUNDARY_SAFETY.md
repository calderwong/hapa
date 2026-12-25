# Process Boundary Safety

Status: active Hapa protocol gate

Applies to: applications, proofs, tests, launchers, capture tools, workers, agents, and scripts that create operating-system processes or threads

Canonical summary: `$HAPA_DESKTOP_ROOT/Hapa_Worldbuilding_Wiki/Operations/Hapa Protocol Standards.md`

## Why this gate exists

On 2026-07-19, a Card-origin proof was invoked through an inline Node evaluation. The proof forked two workers while inheriting most of the parent Node execution arguments. Filtering removed `--input-type` but left the paired `-e <program>` arguments, so each intended worker reran the parent proof and created two more children. Five retries amplified the result into thousands of processes and made unrelated trivial Node commands appear to hang.

The application launcher, Tarot Draw scene, generated assets, and ordinary cold start were not the cause. The failure crossed a process boundary whose executable arguments, role, fan-out, and cleanup contract had not been made explicit.

The resolved incident record is `$HAPA_AVATAR_BUILDER_ROOT/docs/POSTMORTEM_2026-07-19_CARD_ORIGIN_FORK_BOMB.md`. Preserve it as attributed history; do not rewrite the implementation as if the failure and learning never happened.

## Core rule

Treat every process, worker, shell, or thread creation as an execution boundary. Parent execution flags are executable behavior, not harmless configuration.

A Hapa change that creates a process is not verified until its spawn graph is statically reviewed, its fan-out and depth are bounded, every child is owned by a cleanup path, retries are controlled, and the process baseline returns to its pre-run state.

## Mandatory process-boundary gate

Before running a new or changed process-spawning path:

1. **Map the spawn graph.** Record the owner, child executable or module, arguments, inherited environment, role marker, maximum child count, maximum depth, IPC/transport, timeout, and cleanup owner.
2. **Use explicit child configuration.** Prefer an empty or documented allowlist for execution arguments and environment. Never use a blacklist to remove only one member of a flag/value pair.
3. **Separate orchestrator and worker roles.** Give workers an explicit role marker and make the orchestrator fail closed if entered from a worker role.
4. **Bound amplification.** Declare finite concurrency, child count, retry count, and nesting depth. A worker must not be able to become an orchestrator accidentally.
5. **Own the lifecycle.** Create child handles inside a `try/finally` or equivalent cleanup boundary. Disconnected is not the same as exited. Cleanup must escalate through cooperative shutdown, bounded termination, and bounded force-kill where the platform supports it.
6. **Use a file-based harness.** Do not validate a module that forks or spawns by running its parent program through `node -e`, `node --eval`, `python -c`, a shell command substitution, or an equivalent inline evaluator.
7. **Stop before retrying.** If a process-spawning command stalls, times out, or behaves unexpectedly, do not rerun it until the process tree and temporary-output footprint have been inspected.
8. **Prove return to baseline.** Compare matching process and incident-specific temporary-path counts before and after the run. Zero unowned descendants is part of the pass condition.
9. **Write the result back.** Record the triggering objective, command shape, intended and actual topology, impact, root cause, containment, verification, and remaining hotspots in the task/Card, postmortem, or Second Brain note.

## Node.js requirements

- `child_process.fork()` inherits `process.execArgv` by default. Set `execArgv: []` unless a documented worker-specific allowlist is required.
- Treat `-e <program>`, `--eval <program>`, `-r <module>`, `--require <module>`, `--loader <module>`, inspector flags, test-runner flags, and coverage hooks as paired executable inputs. Never remove only the flag and leave its value.
- Sanitize or explicitly justify `NODE_OPTIONS` and loader/instrumentation environment variables at worker boundaries.
- Pass the worker module as the program to execute, not as an argument after an inherited inline program.
- Add a worker-role environment or argument sentinel and assert that the top-level orchestrator cannot run under that sentinel.
- Test the constructed fork options directly. At minimum, assert the exact worker path, exact arguments, `execArgv`, role marker, and bounded cleanup behavior.
- Prefer `execFile` or `spawn` with an explicit executable and argument array. Keep `shell: false`; any exception needs a documented reason and adversarial argument review.

## Static-analysis pass

Run this pass before executing an unfamiliar proof, launcher, test harness, capture script, or automation that may create processes. Narrow the paths to the repository's source areas so generated files and dependencies do not bury the signal.

### 1. Find process boundaries

```bash
rg -n 'node:child_process|child_process|fork\(|spawn\(|execFile\(|exec\(|Worker\(|cluster\.fork|Bun\.spawn|Deno\.Command|subprocess|Popen|multiprocessing' \
  . --glob '*.{js,cjs,mjs,ts,tsx,py}' --glob 'package.json' \
  --glob '!node_modules/**' --glob '!dist/**' --glob '!build/**'
```

### 2. Find executable parent state and inline evaluators

```bash
rg -n 'process\.execArgv|execArgv|NODE_OPTIONS|--input-type|--eval|(^|[[:space:]])-e([[:space:]]|$)|python[0-9.]*[[:space:]]+-c' \
  . --glob '*.{js,cjs,mjs,ts,tsx,py,json,sh}' \
  --glob '!node_modules/**' --glob '!dist/**' --glob '!build/**'
```

### 3. Find lifecycle and amplification hazards

```bash
rg -n 'shell:[[:space:]]*true|detached:[[:space:]]*true|unref\(|retry|concurr|SIGTERM|SIGKILL|finally|timeout|setTimeout' \
  . --glob '*.{js,cjs,mjs,ts,tsx,py,json,sh}' \
  --glob '!node_modules/**' --glob '!dist/**' --glob '!build/**'
```

These searches identify review points, not automatic defects. Narrow them further when generated or vendored sources still bury the signal.

For every match, answer:

- Which program does the child actually execute after all inherited flags are applied?
- Can the child re-enter the parent or orchestration path?
- What is the maximum number of descendants after every retry and nesting level?
- Who owns the child handle if startup fails halfway through?
- Does cleanup wait for process exit, or merely IPC disconnection?
- What happens after timeout, signal failure, or partial child creation?
- Are command arguments passed as an array, or reinterpreted by a shell?
- What environment hooks, preloaders, test flags, or coverage tools cross the boundary?
- What pre/post evidence proves no child, port, lock, or incident-specific temporary root remains?

## Safe execution and diagnosis

- Start with the smallest file-based test and one worker. Increase fan-out only after the boundary test passes.
- Put an outer timeout around the harness as a backstop; internal child timeouts are still required.
- Capture a pre-run baseline for the executable, worker path, port, and temporary-root prefix.
- When a command stalls, inspect parent PID, process group, elapsed time, state, command line, and matching descendant count before forming an environmental explanation.
- Low CPU time plus long wall time can be scheduler or process-table pressure. A high load average decays slowly and is not proof that the incident is still active.
- During containment, identify the producer and its descendants precisely. Preserve unrelated intentional services. Remove only incident-specific temporary paths after a read-only target check.
- After containment, verify responsiveness with a trivial command, return to the process baseline, zero matching descendants, zero incident-specific temporary roots, and the survival of intentional services.

## Static-review pass condition

The process boundary is ready for bounded execution only when the review record contains:

- spawn graph and maximum fan-out/depth;
- explicit executable, argument, environment, and role policy;
- empty or allowlisted child execution arguments;
- lifecycle owner and bounded shutdown escalation;
- file-based regression harness;
- stop-before-retry rule;
- pre/post process and temporary-path accounting;
- truth-labeled gaps and exceptions.

Static analysis reduces risk; it does not prove runtime cleanup. The final status remains `static-reviewed` until a bounded execution returns to baseline with machine-readable evidence.

## Resolved 2026-07-19 follow-up

The incident review found another Avatar Builder proof, `server/stargate-gate-pass-proof.mjs`, using the same blacklist-shaped `process.execArgv.filter(...)` pattern. No recurrence was observed; static analysis found the issue before bounded re-execution. Avatar Builder commit `7ac2974` replaced inherited execution arguments with `execArgv: []`, stripped parent `NODE_OPTIONS`, added a worker-role recursion sentinel, moved both forks inside cleanup ownership, added bounded force-kill escalation, removed the automatic timeout retry, and persisted cleanup claims only after exit/teardown were observed.

The follow-up adds three reusable refinements: executable parent state can arrive through both `process.execArgv` and `NODE_OPTIONS`; cleanup truth must be measured before it is persisted; and retry count is part of the spawn-amplification budget.

## Work survives the process — 2026-10-23 amendment

Lifecycle containment and work preservation are separate pass conditions.
Before a new/changed execution path, complete [DURABLE_WORK](DURABLE_WORK.md)
and the canonical Wiki requirements linked there. Record the whole workload
forecast, all timeout types, bounded admitted units and commit/cleanup reserve;
prove durable output/journal/cursor order, repeated idempotent resume and actual
recovery coverage. A finite worker may yield a durable job across many leases.

Stop-before-retry includes feasibility and retained work, not only zero orphan
processes. Do not repeat a known corpus-sized timeout without a changed feasible
plan or genuine resumable advancement. Capture and preserve accepted outputs;
process/temp cleanup must not delete durable results, resume journals or the
last good recovery copy. Escalate scope/access conflicts immediately and keep
unrelated useful work running. This sharpens the existing gate; it does not
permit blind timeout increases, pause override, retry resets or live edits from
a monitoring-only session.

## Repetition and human-screen safety — 2026-11-06

Terminal is allowed; uncontrolled repetition is not. Before repeated actions,
inspect timers, retries, restarts, child fan-out and GUI/focus side effects. Reuse
existing processes/windows; do not launch a new window per check or retry. Bound
attempts and concurrency, preserve stops, and stop the producer immediately when
the human reports disruption. Diagnose and fix before repeating. Manual retries
can be as disruptive as an automated loop. Follow the Hapa Protocol Standards
section **Repetition and human-screen safety — 2026-11-06**.

## Durable task authorization — 2026-11-08

Reuse the existing authorization for the same task. When permission is
actually needed, request a durable session/project grant or narrow reusable
command prefix, bundle related access, and keep executable/helper paths stable.
Do not ask again for each poll, batch, restart or context continuation. Preserve
the grant's confirmed scope/duration and original authorization in the existing
handoff without secrets. New scope, revocation, actual expiry and mandatory
action-time controls remain distinct reasons to ask; explain the exact reason.
Do not claim persistence that the platform has not confirmed or weaken controls
to suppress prompts. See Hapa Protocol Standards, **Durable task authorization —
2026-11-08**. This adds no new approval gate or recurring audit.
