import type { Category, Flashcard } from '../types';

// Dev-only fixtures for the "Worst case" data toggle. Every value is a shape real cards can have:
// long scenario questions, unbreakable identifiers, URLs, paths, non-Latin text, markup-like text and long code lines.

const LONG_URL =
  'https://react.dev/reference/react/useSyncExternalStore#subscribing-to-an-external-store-with-a-very-long-anchor-name-that-never-breaks';
const LONG_PATH = 'src/modules/payments/infrastructure/persistence/typeorm/repositories/payment-intent.repository.impl.ts';
const LONG_CODE_LINE = `const result = await this.paymentIntentRepository.findOneOrFail({ where: { tenantId: ctx.tenant.id, externalReference: dto.externalReference, status: In([PaymentStatus.Pending, PaymentStatus.RequiresAction]) }, relations: { customer: true, lineItems: { product: true } } });`;

function stub(
  id: string,
  category: Category,
  type: Flashcard['type'],
  difficulty: Flashcard['difficulty'],
  question: string,
  answer: string,
  code?: Flashcard['code'],
): Flashcard {
  const card: Flashcard = { id, category, question, answer, difficulty, type };
  if (code) {
    card.code = code;
  }
  return card;
}

const bullets = Array.from(
  { length: 40 },
  (_, i) => `- Step ${i + 1}: check \`connection.keepAliveTimeout\` against the load balancer idle timeout before changing anything else`,
).join('\n');

const pythonLines = Array.from({ length: 60 }, (_, i) => `    value_${i} = compute_something(item, option_${i}=True)  # ${'note '.repeat(i % 7)}`);

export function buildWorstCase(): Array<Flashcard> {
  return [
    stub(
      'interview-scenarios-147',
      'Interview Scenarios',
      'experience',
      'hard',
      'Your NestJS monolith, deployed on Kubernetes behind an Nginx ingress with sticky sessions disabled, intermittently returns 502s for about 0.3% of requests during rolling deployments, but only for endpoints that stream responses for more than 30 seconds. Walk through how you would find the root cause, which signals you would check first (readiness probes, preStop hooks, keep-alive timeouts, connection draining), and what you would change to get to zero-downtime deploys without simply raising every timeout.',
      `**Start with the timeline, not the config.**\n\n${bullets}\n\nRead the full write-up at ${LONG_URL} and compare it with \`${LONG_PATH}\`.\n\n1. Reproduce with a 45 second stream during a rollout.\n2. Compare \`terminationGracePeriodSeconds\` with the longest stream.\n3. Add a \`preStop\` sleep so the endpoint leaves the load balancer first.`,
      { language: 'ts', snippet: `${LONG_CODE_LINE}\n\nawait app.listen(process.env.PORT ?? 3000);` },
    ),
    stub('rest-1', 'REST & HTTP', 'basics', 'easy', 'Idempotency?', 'Repeatable.'),
    stub(
      'data-structures-algorithms-12',
      'Data Structures & Algorithms',
      'basics',
      'medium',
      'What does `useSyncExternalStoreWithSelectorAndEqualityFnFromTheShimPackage` do differently from `useSyncExternalStore`, and when is the difference visible?',
      `It accepts a selector plus an equality function, so a component re-renders only when the selected slice changes.\n\nSee \`${LONG_PATH}\` and ${LONG_URL}.`,
    ),
    stub(
      'javascript-88',
      'JavaScript',
      'basics',
      'medium',
      'JavaScriptの非同期処理で、Promise.allとPromise.allSettledの違いは何ですか？🤔',
      `**Promise.all** は1つでも失敗すると全体が拒否されます。\n**Promise.allSettled** はすべての結果を返します 🎉\n\nمرحبا — right-to-left text inside an English sentence should not reorder the punctuation.`,
    ),
    stub(
      'python-31',
      'Python',
      'basics',
      'easy',
      'What do `*args` and `**kwargs` do, and why does `<b>bold</b> &amp; <script>alert(1)</script>` render as plain text here?',
      'They collect extra positional and keyword arguments: `def f(*args, **kwargs)`.\n\nMarkup-like text must stay literal: <b>not bold</b>, &amp; stays &amp;, <script>alert(1)</script> never runs.',
      { language: 'python', snippet: `def process(item, **kwargs):\n${pythonLines.join('\n')}\n    return item` },
    ),
    stub(
      'auth-security-9',
      'Auth & Security',
      'experience',
      'hard',
      'Part 1: how do you rotate refresh tokens?\nPart 2: how do you detect reuse?\nPart 3: what do you tell the user whose session was revoked?',
      'Rotate on every use and keep the previous token for a short grace window.',
    ),
    stub(
      'compare-choose-4',
      'Compare & Choose',
      'basics',
      'medium',
      'Kafka vs RabbitMQ vs SQS vs Redis Streams vs NATS JetStream: which would you choose for an order pipeline that needs replay, ordering per customer and at least once delivery?',
      `- **Kafka**: replay and per-key ordering, highest operational cost\n- **RabbitMQ**: routing, no native replay\n- **SQS FIFO**: simple, 300 messages per second per group by default\n- **Redis Streams**: fast, memory bound\n- **NATS JetStream**: lightweight replay\n\n${LONG_URL}`,
    ),
    stub('testing-2', 'Testing', 'basics', 'easy', 'Mock vs stub?', 'A mock verifies calls; a stub returns canned answers.'),
    stub(
      'devops-20',
      'DevOps',
      'experience',
      'medium',
      'A deploy that changes one environment variable restarts every pod at once. What is wrong with the rollout strategy?',
      `Set \`maxUnavailable: 0\` and \`maxSurge: 25%\`.\n\n\`\`\`yaml\nstrategy:\n  rollingUpdate:\n    maxUnavailable: 0\n    maxSurge: 25%\n\`\`\``,
    ),
    stub(
      'microservices-7',
      'Microservices',
      'basics',
      'hard',
      'Saga or two-phase commit?',
      'Use a saga with compensating actions when services own their data. Two-phase commit locks resources across services and does not survive a coordinator crash well.',
    ),
    stub(
      'databases-300',
      'Databases',
      'basics',
      'easy',
      'Why does `SELECT COUNT(*)` on a 400 million row table take minutes in PostgreSQL, and what are the practical alternatives?',
      'PostgreSQL must check row visibility, so it scans. Use an estimate from `pg_class.reltuples`, a counter table, or an index-only scan on a narrow, recently vacuumed index.',
    ),
    stub('mongodb-1', 'MongoDB', 'basics', 'medium', 'A?', 'B.'),
  ];
}
