
import type {
    DemoUser,
    Order,
    OrderDetail,
    DocumentVersion,
} from '../types/order';

const API_URL =
    process.env.NEXT_PUBLIC_API_URL ??
    'http://localhost:3001/api';

async function request<T>(
    endpoint: string,
    options: RequestInit = {},
): Promise<T> {
    const response = await fetch(
        `${API_URL}${endpoint}`,
        {
            ...options,
            cache: 'no-store',
        },
    );

    if (!response.ok) {
        const error = await response.json().catch(
            () => null,
        );

        throw new Error(
            error?.message ??
            'Não foi possível concluir a solicitação.',
        );
    }

    return response.json() as Promise<T>;
}

export function getDemoUsers(
    signal?: AbortSignal,
) {
    return request<DemoUser[]>('/demo/users', {
        signal,
    });
}

export function getOrders(
    userId: number,
    signal?: AbortSignal,
) {
    return request<Order[]>('/orders', {
        signal,
        headers: {
            'x-demo-user-id': String(userId),
        },
    });
}


export function getOrder(
  orderId: number,
  userId: number,
  signal?: AbortSignal,
) {
  return request<OrderDetail>(`/orders/${orderId}`, {
    signal,
    headers: {
      'x-demo-user-id': String(userId),
    },
  });
}

export function uploadDocument(
  documentId: number,
  file: File,
  userId: number,
  signal?: AbortSignal,
) {
  const formData = new FormData();

  formData.append('file', file);

  return request<DocumentVersion>(
    `/documents/${documentId}/versions`,
    {
      method: 'POST',
      body: formData,
      signal,
      headers: {
        'x-demo-user-id': String(userId),
      },
    },
  );
}

export function reviewVersion(
  versionId: number,
  userId: number,
  status: 'APPROVED' | 'REJECTED',
  rejectionReason?: string,
  signal?: AbortSignal,
) {
  return request<DocumentVersion>(
    `/versions/${versionId}/review`,
    {
      method: 'PATCH',
      signal,
      headers: {
        'Content-Type': 'application/json',
        'x-demo-user-id': String(userId),
      },
      body: JSON.stringify({
        status,
        rejectionReason,
      }),
    },
  );
}

export async function getVersionPdf(
  versionId: number,
  userId: number,
  signal?: AbortSignal,
): Promise<Blob> {
  const response = await fetch(
    `${API_URL}/versions/${versionId}/file`,
    {
      signal,
      cache: 'no-store',
      headers: {
        'x-demo-user-id': String(userId),
      },
    },
  );

  if (!response.ok) {
    throw new Error(
      'Não foi possível visualizar o PDF.',
    );
  }

  return response.blob();
}
