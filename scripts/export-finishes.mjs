import { once } from 'node:events';
import { DatabaseSync } from 'node:sqlite';

// A snapshot may predate the leaderboard or the private ledger. Read it as-is,
// without applying preview migrations or exporting visit IDs and run hashes.
async function exportFinishes(filename) {
  const db = new DatabaseSync(filename, { readOnly: true });
  try {
    const columns = new Set(db.prepare('PRAGMA table_info(finishes)').all().map(row => row.name));
    const optional = column => columns.has(column) ? column : 'NULL';
    const rows = db.prepare(`SELECT country, edition, outcome, year, wealth,
      investment_return AS investmentReturn, recorded_at AS recordedAt,
      ${optional('finished_at')} AS finishedAt, ${optional('nickname')} AS nickname,
      ${optional('analytics_json')} AS analytics
      FROM finishes WHERE outcome = 'completed' ORDER BY rowid`);
    for (const row of rows.iterate()) {
      if (row.analytics !== null) row.analytics = JSON.parse(row.analytics);
      if (!process.stdout.write(JSON.stringify(row) + '\n')) await once(process.stdout, 'drain');
    }
  } finally {
    db.close();
  }
}

const [filename, ...extra] = process.argv.slice(2);
if (!filename || extra.length || filename === '--help') {
  console.error('用法：node scripts/export-finishes.mjs <SQLite 文件路径> > finishes.jsonl');
  process.exitCode = filename === '--help' ? 0 : 1;
} else {
  try {
    await exportFinishes(filename);
  } catch {
    console.error('导出失败，请检查 SQLite 文件路径、读取权限、成绩表及逐年数据。请丢弃未完成的输出。');
    process.exitCode = 1;
  }
}
