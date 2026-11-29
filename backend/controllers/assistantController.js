import { detect } from '../services/intentService.js';
import { findPrice } from '../services/mandiService.js';
import { buildAnswer } from '../services/responseService.js';

export const ask = (req, res) => {
  const { question, language = 'hi-IN' } = req.body || {};
  if (typeof question !== 'string' || !question.trim())
    return res.status(400).json({ success: false, error: 'INVALID_QUESTION', message: 'Please provide a question.' });
  if (question.length > 300)
    return res.status(400).json({ success: false, error: 'QUESTION_TOO_LONG', message: 'Question is too long.' });
  if (typeof language !== 'string' || !/^[a-z]{2}(-[A-Z]{2})?$/.test(language))
    return res.status(400).json({ success: false, error: 'INVALID_LANGUAGE', message: 'Invalid language code.' });

  const parsed = detect(question);
  let lookup = parsed.intent === 'mandi_price' ? findPrice(parsed.crop, parsed.location) : null;
  // User named a city we have no sample data for: report it, never guess another market.
  if (lookup && lookup.status === 'ok' && parsed.unknownPlace) lookup = findPrice(parsed.crop, 'unlisted');
  const { answer, data, languageFallback } = buildAnswer({ ...parsed, lookup, language });

  res.json({ success: true, intent: parsed.intent, crop: parsed.crop, location: parsed.location, answer, data, languageFallback });
};
