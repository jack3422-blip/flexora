const { MongoClient } = require('mongodb');

let clientPromise = null;
function getDb() {
  if (!clientPromise) {
    clientPromise = new MongoClient(process.env.MONGODB_URI, { maxPoolSize: 3, serverSelectionTimeoutMS: 5000 }).connect();
  }
  return clientPromise.then(c => c.db('flexora'));
}

const ID_RE = /^[A-Za-z0-9-]{8,64}$/;

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  try {
    let body = req.body;
    if (typeof body === 'string') body = JSON.parse(body || '{}');
    body = body || {};
    const id = String(body.id || '');
    if (!ID_RE.test(id)) return res.status(400).json({ ok: false });
    const lang = String(body.lang || '').slice(0, 8);
    const platform = body.app ? 'app' : 'web';
    const now = new Date();
    const day = now.toISOString().slice(0, 10);
    const db = await getDb();
    await db.collection('installs').updateOne(
      { _id: id },
      { $setOnInsert: { firstSeen: now }, $set: { lastSeen: now, lang, platform }, $inc: { activeDays: 0 } },
      { upsert: true }
    );
    const r = await db.collection('daily').updateOne(
      { _id: day + '|' + id },
      { $setOnInsert: { day, id, platform, lang, at: now } },
      { upsert: true }
    );
    if (r.upsertedCount) await db.collection('installs').updateOne({ _id: id }, { $inc: { activeDays: 1 } });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(200).json({ ok: false });
  }
};
