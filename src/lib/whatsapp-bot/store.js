// Small in-process state for the bot. Vercel may spin up several instances, so
// nothing here is treated as durable: losing it only means the bot asks again.
const states = new Map(); // phone -> { step, ts }
const human = new Map(); // phone -> ts  (Ibrahim answered this chat himself)
const seen = new Set(); // message ids already handled
const seenOrder = [];

const STATE_TTL_MS = 30 * 60 * 1000;
const HUMAN_TTL_MS = 12 * 60 * 60 * 1000;

function getState(phone) {
  const s = states.get(phone);
  if (!s) return {};
  if (Date.now() - s.ts > STATE_TTL_MS) {
    states.delete(phone);
    return {};
  }
  return s;
}

function setState(phone, step) {
  if (!step) states.delete(phone);
  else states.set(phone, { step, ts: Date.now() });
}

function isHumanTaken(phone) {
  const ts = human.get(phone);
  if (!ts) return false;
  if (Date.now() - ts > HUMAN_TTL_MS) {
    human.delete(phone);
    return false;
  }
  return true;
}

function markHuman(phone) {
  human.set(phone, Date.now());
}

function alreadySeen(id) {
  if (!id) return false;
  if (seen.has(id)) return true;
  seen.add(id);
  seenOrder.push(id);
  if (seenOrder.length > 500) seen.delete(seenOrder.shift());
  return false;
}

export { getState, setState, isHumanTaken, markHuman, alreadySeen };
