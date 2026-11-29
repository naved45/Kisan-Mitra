export const notFound = (_req, res) =>
  res.status(404).json({ success: false, error: 'NOT_FOUND', message: 'Route not found.' });

export const errorHandler = (err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed')
    return res.status(400).json({ success: false, error: 'BAD_JSON', message: 'Invalid JSON body.' });
  console.error(err);
  res.status(err.status || 500).json({ success: false, error: 'SERVER_ERROR', message: 'Something went wrong. Please try again.' });
};
