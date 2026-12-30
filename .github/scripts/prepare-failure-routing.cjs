const fs = require('node:fs');
const { execFileSync } = require('node:child_process');

const event = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
const run = event.workflow_run || {};
const runId = String(run.id || '');
const repo = process.env.GITHUB_REPOSITORY;
const output = process.env.GITHUB_WORKSPACE + '/failure-routing-packets.json';

function packetFor(job, step) {
  const knownIntegrityStep = step && step.name === 'Verify repository state';
  const classId = knownIntegrityStep ? 'FT-01' : 'FT-00';
  const lanes = classId === 'FT-01' ? ['evidence', 'control'] : ['evidence'];
  const jobId = String(job.id || 'unknown-job');
  const stepNo = step ? String(step.number) : 'job';
  const dedupe = 'github-actions:' + runId + ':' + jobId + ':' + stepNo;
  const refs = ['run:' + runId, 'job:' + jobId];
  if (step) refs.push('step:' + stepNo);
  return {
    schema_version: '0.1',
    packet_id: 'failure-route:' + dedupe,
    event: {
      schema_version: '0.1',
      event_id: 'run-' + runId + '-job-' + jobId + '-step-' + stepNo,
      occurred_at: run.updated_at || run.created_at || 'UNKNOWN',
      source: { provider: 'github-actions', workflow_run_id: runId, job_id: jobId, step_number: step ? step.number : undefined, commit_sha: run.head_sha || 'UNKNOWN' },
      signal: {
        kind: step ? 'STEP_FAILED' : 'JOB_FAILED',
        name: step ? step.name : job.name,
        summary: step ? 'Workflow step concluded with failure; detailed cause is not inferred.' : 'Workflow job failed; no individual failed step was available.'
      },
      evidence: {
        completeness: 'COMPLETE',
        refs,
        note: 'Run/job/step metadata only. Logs and root cause were not retrieved by this workflow.'
      },
      taxonomy_hint: classId,
      deduplication_key: dedupe
    },
    classification: {
      class_id: classId,
      status: classId === 'FT-00' ? 'UNCLASSIFIED' : 'CANDIDATE',
      rationale: classId === 'FT-01'
        ? 'Exact verifier step name supports a provisional integrity-class candidate; failure mechanism remains unknown.'
        : 'No deterministic step-to-class mapping exists; preserve as unclassified.',
      root_cause: 'UNKNOWN'
    },
    candidate_lane_ids: lanes,
    route_status: 'HUMAN_LANE_SELECTION_REQUIRED',
    route_reasons: ['Owner is not supplied.', 'External stop path is not supplied.', 'Human lane selection and disposition are required.'],
    test_disposition: 'TEST_NOT_RUN',
    authority_transferred: false,
    owner_assigned: false,
    remediation_authorized: false,
    closure_authorized: false,
    human_review_required: true
  };
}

let packets = [];
try {
  const raw = execFileSync('gh', ['api', 'repos/' + repo + '/actions/runs/' + runId + '/jobs?per_page=100'], {
    encoding: 'utf8',
    env: process.env,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  const jobs = JSON.parse(raw).jobs || [];
  for (const job of jobs) {
    const failedSteps = (job.steps || []).filter((step) => step.conclusion === 'failure');
    if (failedSteps.length) {
      for (const step of failedSteps) packets.push(packetFor(job, step));
    } else if (job.conclusion === 'failure') {
      packets.push(packetFor(job, null));
    }
  }
} catch (error) {
  packets = [{
    schema_version: '0.1',
    packet_id: 'failure-route:github-actions:' + runId + ':metadata-unavailable',
    event: {
      schema_version: '0.1',
      event_id: 'run-' + runId + '-metadata-unavailable',
      occurred_at: run.updated_at || run.created_at || 'UNKNOWN',
      source: { provider: 'github-actions', workflow_run_id: runId, commit_sha: run.head_sha || 'UNKNOWN' },
      signal: { kind: 'EVIDENCE_MISSING', name: 'Workflow job metadata unavailable', summary: 'Could not retrieve job metadata; no failure class is inferred.' },
      evidence: { completeness: 'UNAVAILABLE', refs: ['run:' + runId], note: 'GitHub Actions jobs endpoint unavailable to the routing workflow.' },
      deduplication_key: 'github-actions:' + runId + ':metadata-unavailable'
    },
    classification: { class_id: 'FT-00', status: 'UNCLASSIFIED', rationale: 'Job metadata unavailable.', root_cause: 'UNKNOWN' },
    candidate_lane_ids: ['evidence'],
    route_status: 'HUMAN_LANE_SELECTION_REQUIRED',
    route_reasons: ['Evidence is unavailable.', 'Human review required.'],
    test_disposition: 'TEST_INDETERMINATE',
    authority_transferred: false,
    owner_assigned: false,
    remediation_authorized: false,
    closure_authorized: false,
    human_review_required: true,
    retrieval_error: String(error)
  }];
}

fs.writeFileSync(output, JSON.stringify({
  schema_version: '0.1',
  source_workflow_run_id: runId,
  source_workflow_name: run.name || 'UNKNOWN',
  source_conclusion: run.conclusion || 'UNKNOWN',
  source_updated_at: run.updated_at || run.created_at || 'UNKNOWN',
  packets
}, null, 2) + '\n');
console.log('Prepared ' + packets.length + ' failure routing packet(s). No issue mutation or remediation performed.');
