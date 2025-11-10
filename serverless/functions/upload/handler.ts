import { HandlerEvent, HandlerResponse, envelope, ValidationError } from '../common/http';

const ALLOWED_MIME = ['image/png', 'image/jpeg', 'application/pdf'];
const MAX_SIZE = 10 * 1024 * 1024;

const parseMultipart = (event: HandlerEvent) => {
  const size = Number(event.headers['x-file-size'] ?? '0');
  const mime = event.headers['x-file-mime'];
  const hash = event.headers['x-file-sha256'];
  if (!mime || !ALLOWED_MIME.includes(mime)) {
    throw new ValidationError('UPLOAD_MIME_DENIED', 'MIME type denied');
  }
  if (size > MAX_SIZE) {
    throw new ValidationError('UPLOAD_SIZE_EXCEEDED', 'File too large');
  }
  if (!hash || !/^([a-fA-F0-9]{64})$/.test(hash)) {
    throw new ValidationError('UPLOAD_HASH_INVALID', 'Invalid SHA-256 hash');
  }
  return { size, mime, hash };
};

export const handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  try {
    const metadata = parseMultipart(event);
    return {
      statusCode: 201,
      headers: { 'Content-Type': 'application/json' },
      body: envelope('OK', 'Upload accepted', {
        fileId: crypto.randomUUID(),
        filename: event.headers['x-file-name'] ?? 'upload.bin',
        mime: metadata.mime,
        size: metadata.size,
        sha256: metadata.hash,
      }),
    };
  } catch (error) {
    if (error instanceof ValidationError) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: envelope(error.code, error.message),
      };
    }
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: envelope('UPLOAD_ERROR', 'Upload failed'),
    };
  }
};
