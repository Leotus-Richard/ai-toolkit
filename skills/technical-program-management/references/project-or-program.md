# One project or a program

Use this before drafting a charter for work that someone has called a program, when projects already in flight seem to serve one result, or when a risk register mixes levels. The name the work was given settles nothing. These are this skill's working definitions. Where the organization has its own, use those and cite them.

## Decide from the facts

A project delivers one bounded result: one plan, one accountable owner, one acceptance. A program holds two or more projects whose deliverables are owned and accepted separately and that reach a shared outcome only together.

| Ask | Points to one project | Points to a program |
| --- | --- | --- |
| How many results could be accepted on their own? | One. Its parts are features, phases or workstreams. | Several, each of which its owner could accept without the others. |
| Who is accountable for each deliverable? | One owner, even when several teams do the work. | Different owners, each with a plan and priorities of their own. |
| What ends the work? | A fixed date with concrete deliverables. | Reaching the outcome, with no single date that binds every part. |
| Who and what does each part change? | Largely the same people and systems. | Groups that barely overlap. |

No single answer decides it. Two tests do:

- If the requirements are split across two or more projects that are managed separately, no one project answers for the whole. A program does, whether or not anyone has named one.
- If there is one plan, one accountable owner and one acceptance, there is one project, whatever it is called. Several teams or a long duration do not change that.

Give the answers, the fact behind each and what would change the decision. The decision is a proposal until the sponsor accepts it.

## Draw the boundaries

Write one row for each project or candidate project.

| Project | Deliverable | Accountable owner | Requirements it holds | Who and what it changes | What crosses the boundary |
| --- | --- | --- | --- | --- | --- |
| `billing-archive` | Invoices older than 90 days are stored in-region | team-billing lead | R4, R5 | Finance users, the invoice API and its callers | Needs the routing library from `storage-move` by 3 March |

Check the table before relying on it:

- Every requirement of the shared outcome sits in exactly one row. One that sits in no row is an uncovered piece: name it and ask who will own it. One that sits in two rows needs a decision on which project delivers it.
- Each row has an owner who can accept its deliverable. A row without one is a missing decision.
- The fifth column includes the callers of any interface the project alters. Rows that change the same people and systems may belong together. Rows that share almost none are a natural split.
- Each entry in the last column is a dependency between two projects. Record the supplying project, the consuming project, what is handed over, the acceptance evidence and the needed-by date.
- Shared work that is split out into a row of its own is built once. Every project that uses it then depends on that row: write one dependency for each of them.

When the projects are already running, compare their requirements in one list. Write down the end state they have in common, and look for anything that end state needs and no project delivers. Word the shared outcome as a result, so each project keeps its choice of solution. Present the table to the sponsor as a proposal. Ownership, funding and reporting lines stay as they are until someone with that authority changes them.

## Which level owns a risk

Ask where the cause lies and who can carry out the response.

| The risk | Owner | Where it is recorded |
| --- | --- | --- |
| The cause and the response both lie inside one project, and the effect stays there | That project | The project's register only |
| The cause and the response lie inside one project, and the effect would reach another project or the shared outcome | Still that project, which carries out the response | The project's register, and the program report, which names each affected project and the date it needs |
| No single project can carry out the response: two projects' plans collide, an interface between two deliverables may not fit, several projects contend for one environment, supplier or test window, or an assumption behind the shared outcome may fail | The program, through one named person who can act across the projects involved | The program register. Each affected project refers to that entry and keeps no second copy with an owner of its own |

- Reporting a project's risk at program level makes it visible. It does not move the ownership.
- A project that may supply something late owns that risk. The program holds the dependency: who consumes it, each needed-by date and what the consumers do if it arrives late.
- A risk handed to a supplier or to another team leaves a dependency on them. Record that dependency at the level where its lateness would land.
- A project handles its own risks. The program gets involved in one only when it is about to happen or has happened and other projects would feel it.
- An entry at the wrong level shows as an owner who cannot act: a project lead holding a risk whose response needs another project to change, or a program manager holding a risk that one team resolves inside its own plan. Propose the move with the reason. The registers stay unchanged until the owners accept.
