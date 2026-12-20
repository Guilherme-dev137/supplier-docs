
import type { OrderStatus } from '../types/order';

export const statusLabels: Record<OrderStatus, string> = {
  PENDING: 'Pendente',
  UNDER_REVIEW: 'Em análise',
  APPROVED: 'Aprovado',
  REJECTED: 'Rejeitado',
};

const statusClasses: Record<OrderStatus, string> = {
  PENDING: 'status-pending',
  UNDER_REVIEW: 'status-review',
  APPROVED: 'status-approved',
  REJECTED: 'status-rejected',
};

interface StatusBadgeProps {
  status: OrderStatus;
}

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  return (
    <span
      className={`status-badge ${statusClasses[status]}`}
    >
      <span className="status-dot" />
      {statusLabels[status]}
    </span>
  );
}
