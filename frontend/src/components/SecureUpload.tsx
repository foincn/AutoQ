import { ChangeEvent, useCallback, useState } from 'react';
import { apiClient, ApiEnvelope } from '../lib/apiClient';
import { useAuthStore } from '../hooks/useAuthStore';

const DEFAULT_ALLOWED_MIME = ['image/png', 'image/jpeg', 'application/pdf'];
const MAX_SIZE = 10 * 1024 * 1024;

export type SecureUploadProps = {
  allowedMimeTypes?: string[];
  maxSize?: number;
  onUploaded?: (ticket: { fileId: string }) => void;
};

type UploadTicket = {
  fileId: string;
  filename: string;
  mime: string;
  size: number;
  sha256: string;
};

async function sha256(file: File) {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export const SecureUpload = ({
  allowedMimeTypes = DEFAULT_ALLOWED_MIME,
  maxSize = MAX_SIZE,
  onUploaded,
}: SecureUploadProps) => {
  const { accessToken } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'done'>('idle');

  const handleChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
      if (!allowedMimeTypes.includes(file.type)) {
        setError('UPLOAD_MIME_DENIED');
        return;
      }
      if (file.size > maxSize) {
        setError('UPLOAD_SIZE_EXCEEDED');
        return;
      }
      const hash = await sha256(file);
      const form = new FormData();
      form.append('file', file);
      form.append('mime', file.type);
      form.append('size', file.size.toString());
      form.append('sha256', hash);

      setStatus('uploading');
      try {
        const { data } = await apiClient.post<ApiEnvelope<UploadTicket>>('/upload', form, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'multipart/form-data',
          },
        });
        setStatus('done');
        onUploaded?.({ fileId: data.data.fileId });
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('UPLOAD_UNKNOWN_ERROR');
        }
        setStatus('idle');
      }
    },
    [accessToken, allowedMimeTypes, maxSize, onUploaded]
  );

  return (
    <div>
      <input type="file" onChange={handleChange} aria-label="Secure upload" />
      {status === 'uploading' && <p>Uploading…</p>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
};
