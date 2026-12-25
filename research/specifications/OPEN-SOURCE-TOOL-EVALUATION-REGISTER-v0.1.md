# Open-Source Tool Evaluation Register v0.1

**Status:** CANDIDATE LANDSCAPE / NOT AN ADOPTION DECISION  
**Gate:** YELLOW | PREPARATION ONLY  
**Evaluation:** DESK-LEVEL CANDIDATE MAPPING ONLY  
**Implementation / testing:** NOT AUTHORIZED BY THIS REGISTER

## 1. Purpose

Record candidate open-source tools that may reduce bespoke engineering. This is not a vendor endorsement, security assessment, license clearance, architecture selection, or proof that any tool meets BoundaryTitan requirements.

Before adoption, re-check current project status, exact version/commit, license, security policy, dependency health, maintenance activity, threat model, data flows, and integration boundary.

## 2. Candidate register

| Function | Candidate | Potential use | Critical limitation / review question |
|---|---|---|---|
| Policy decision | Open Policy Agent (OPA) | Policy evaluation separated from enforcement | A PDP decision does not prove the protected resource enforces it |
| Policy language | Cedar | Typed policy model and validation | Validate policy semantics, deployment boundary, and operational governance |
| Relationship authorization | OpenFGA | Relationship-based access modeling | Relationship tuples and model changes need provenance, freshness, and source-side enforcement |
| Relationship authorization | SpiceDB | Fine-grained relationship permissions | Check consistency, caveats, revocation and datastore failure behavior |
| Formal specification | TLA+ / TLC | Model state transitions, safety, and liveness | Model assumptions and state-space bounds must be explicit |
| Formal specification | Apalache | Symbolic checking of TLA+ models | Tool maturity and modeling limits require current review |
| Formal specification | Quint | Accessible specification with model-checker backends | Validate generated model semantics and boundedness |
| Formal specification | Alloy | Relational modeling and bounded counterexamples | Bounded scope does not establish unbounded correctness |
| Property testing | Hypothesis | Generate edge cases and shrink failures | Generated examples do not prove completeness |
| General testing | pytest | Deterministic test organization | Passing tests cover only declared tests and fixtures |
| Constraint solving | Z3 | SAT/SMT constraints and counterexamples | Model correctness and assumptions remain external questions |
| Telemetry | OpenTelemetry | Vendor-neutral traces, metrics, and logs | Shared trace IDs/attributes can enable cross-domain correlation; telemetry is not independent truth |
| Metrics | Prometheus | Time-series metrics | Scrape gaps, retention, labels, and shared control plane need review |
| Visualization | Grafana | Operational visualization | Dashboard visibility is not control or independent evidence |
| Tracing | Jaeger / Tempo | Distributed trace inspection | Trace completeness and trust boundary need independent assessment |
| SBOM | Syft | Software inventory generation | Inventory is not vulnerability absence or safety |
| Vulnerability scan | Grype | Match packages to vulnerability databases | Coverage and database freshness constrain conclusions |
| Supply-chain evidence | in-toto | Record and verify supply-chain steps | Attestation does not prove source truth or runtime safety |
| Provenance | SLSA | Provenance framework and levels | Level claims require evidence and threat-model-specific interpretation |
| Signing / transparency | Sigstore / Cosign | Artifact signing and transparency | Signature validity is not legitimacy or permission |
| Repository posture | OpenSSF Scorecard | Automated repository practice signals | Score is not certification or a complete security review |
| Structured storage | SQLite | Portable local evidence/index store | Access control, concurrency, backup, and custody depend on deployment |
| Structured storage | PostgreSQL | Relational records and constraints | Database permissions do not alone establish source-side enforcement |
| Search | SQLite FTS / PostgreSQL FTS | Small-scale full-text search | Start here before operating a separate search cluster |
| Search | Meilisearch | Search over indexed records | Stale index and metadata leakage; enforce source permissions at retrieval |
| Search | OpenSearch | Large-scale search and analytics | Operational complexity, stale authorization, and correlation risk |
| Fault injection | LitmusChaos | Controlled Kubernetes chaos experiments | Only isolated, explicitly authorized environments; no production use implied |
| Fault injection | Chaos Mesh | Kubernetes fault injection | Simulation and production fault injection are different authority classes |
| Versioned data | DVC | Dataset and experiment versioning | Adds storage/metadata complexity; justify against simpler Git and hashes |

## 3. Selection principles

1. Use the weakest sufficient tool.
2. Prefer deterministic scripts, queries, databases, and model checkers over agents when they complete the task.
3. Separate policy decision from resource-side enforcement.
4. Keep evidence and reference ledgers outside the system being evaluated.
5. Avoid global identifiers and trace metadata that enable unnecessary cross-domain linkage.
6. Prefer source-side authorization over trusting cached search/index permissions.
7. Keep tool replacement and exit paths feasible.
8. Pin exact versions and preserve configuration, command, output, and dependency evidence.
9. Do not infer safety, compliance, or authority from a tool's name, reputation, score, or successful installation.

## 4. Provisional smallest-first stack

For early offline research, evaluate this sequence before adding services:

- Markdown plus JSON/YAML for human-readable contracts and portable records.
- Git for version history and review.
- SQLite or existing PostgreSQL for structured records, only where needed.
- Python, pytest, and Hypothesis for deterministic fixtures and property tests.
- TLA+/TLC, Alloy, or Quint for explicit state/authority models.
- OPA or Cedar for policy-decision experiments, paired with a separately specified resource-side enforcement point.
- OpenTelemetry only when multi-component observation is justified.
- Syft/Grype/in-toto/SLSA/Sigstore for supply-chain evidence where relevant.

This is a research ordering, not an adopted stack.

## 5. Candidate due-diligence record

Before selection, record:
- tool and upstream repository;
- exact commit/tag and retrieval date;
- license and relevant notices;
- maintainer and release activity;
- security policy and vulnerability-reporting path;
- dependencies and supply-chain evidence;
- supported platform and deployment assumptions;
- threat model and trust boundary;
- data collected, stored, exported, and correlated;
- authorization and enforcement model;
- failure, outage, revocation, and recovery behavior;
- test evidence and independent reproduction;
- simpler alternatives;
- lock-in and exit plan;
- decision owner and human disposition.

No candidate in this register has completed this review.

## 6. Source entry points

- OPA: https://www.openpolicyagent.org/docs
- Cedar: https://cedarpolicy.com/
- OpenFGA: https://openfga.dev/
- SpiceDB: https://authzed.com/docs/spicedb/
- TLA+: https://lamport.azurewebsites.net/tla/tla.html
- Apalache: https://apalache-mc.org/docs/apalache/index.html
- Quint: https://quint.sh/docs/model-checkers
- Alloy: https://alloytools.org/
- Hypothesis: https://hypothesis.works/
- Z3: https://github.com/Z3Prover/z3
- OpenTelemetry: https://opentelemetry.io/
- Prometheus: https://prometheus.io/
- Jaeger: https://www.jaegertracing.io/
- Tempo: https://grafana.com/oss/tempo/
- Syft: https://github.com/anchore/syft
- Grype: https://github.com/anchore/grype
- in-toto: https://github.com/in-toto/in-toto
- SLSA: https://slsa.dev/spec/v1.2/
- Sigstore: https://www.sigstore.dev/
- OpenSSF Scorecard: https://securityscorecards.dev/
- SQLite: https://www.sqlite.org/docs.html
- PostgreSQL: https://www.postgresql.org/docs/
- Meilisearch: https://www.meilisearch.com/docs
- OpenSearch: https://opensearch.org/docs/latest/
- LitmusChaos: https://litmuschaos.io/
- Chaos Mesh: https://chaos-mesh.org/
- DVC: https://dvc.org/doc

## 7. Disposition

Candidate landscape only. No tool is selected, installed, connected, trusted, or approved for live use by this register. Re-evaluate current versions and terms before any adoption.

**A tool can provide capability. It cannot provide its own permission. CAN ⊬ MAY.**
