
'use client';

import OrderDetails from '../components/OrderDetails';

import { useEffect, useState } from 'react';

import StatusBadge, {
  statusLabels,
} from '../components/StatusBadge';

import {
  getDemoUsers,
  getOrders,
} from '../services/api';

import type {
  DemoUser,
  Order,
  OrderStatus,
  TransportMode,
} from '../types/order';

const modalLabels: Record<TransportMode, string> = {
  MARITIME: 'Marítimo',
  AIR: 'Aéreo',
  ROAD: 'Rodoviário',
};

const regionNames = new Intl.DisplayNames(
  ['pt-BR'],
  { type: 'region' },
);

function formatDate(date: string) {
  return date.slice(0, 10).split('-').reverse().join('/');
}

export default function Home() {
  const [users, setUsers] = useState<DemoUser[]>([]);
  const [userId, setUserId] = useState<number | null>(null);

  const [orders, setOrders] = useState<Order[]>([]);

  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');

  const [selectedOrderId, setSelectedOrderId] =
    useState<number | null>(null);

  const [refreshKey, setRefreshKey] =
    useState(0);

  const [statusFilter, setStatusFilter] =
    useState<OrderStatus | 'ALL'>('ALL');

  // Carregar perfis demonstrativos

  useEffect(() => {
    const controller = new AbortController();

    getDemoUsers(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;

        setUsers(data);

        const initialUser =
          data.find((user) => user.role === 'APPROVER') ??
          data[0];

        if (initialUser) {
          setLoadingOrders(true);
          setUserId(initialUser.id);
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setError(error.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadingUsers(false);
        }
      });

    return () => controller.abort();
  }, []);

  // Carregar os pedidos do perfil selecionado

  useEffect(() => {
    if (userId === null) return;

    const controller = new AbortController();

    getOrders(userId, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setOrders(data);
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setError(error.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadingOrders(false);
        }
      });

    return () => controller.abort();
  }, [userId, refreshKey]);

  function changeUser(value: string) {
    setOrders([]);
    setError(null);
    setSearch('');
    setStatusFilter('ALL');
    setLoadingOrders(true);
    setUserId(Number(value));
    setSelectedOrderId(null);
  }

  const currentUser = users.find(
    (user) => user.id === userId,
  );

  const filteredOrders = orders.filter((order) => {
    const term = search.trim().toLowerCase();

    const matchesSearch =
      order.number.toLowerCase().includes(term) ||
      order.supplier.name.toLowerCase().includes(term);

    const matchesStatus =
      statusFilter === 'ALL' ||
      order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const metrics = [
    {
      label: 'Total de pedidos',
      value: orders.length,
      color: 'total',
    },
    {
      label: 'Pendentes',
      value: orders.filter(
        (o) => o.status === 'PENDING',
      ).length,
      color: 'pending',
    },
    {
      label: 'Em análise',
      value: orders.filter(
        (o) => o.status === 'UNDER_REVIEW',
      ).length,
      color: 'review',
    },
    {
      label: 'Rejeitados',
      value: orders.filter(
        (o) => o.status === 'REJECTED',
      ).length,
      color: 'rejected',
    },
    {
      label: 'Aprovados',
      value: orders.filter(
        (o) => o.status === 'APPROVED',
      ).length,
      color: 'approved',
    },
  ];

  const loading = loadingUsers || loadingOrders;

  return (
    <div className="app-shell">
      <header className="app-navbar">
        <div className="container-fluid px-4 py-3">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">

            <div className="brand">
              <div className="brand-mark">SD</div>

              <div>
                <h1 className="brand-name">
                  SupplierDocs
                </h1>

                <span className="brand-description">
                  Gestão de documentos
                </span>
              </div>
            </div>

            <div className="profile-selector">
              <label
                htmlFor="profile"
                className="small text-secondary"
              >
                Perfil de demonstração
              </label>

              <select
                id="profile"
                className="form-select"
                value={userId ?? ''}
                disabled={loadingUsers || users.length === 0}
                onChange={(event) =>
                  changeUser(event.target.value)
                }
              >
                {userId === null && (
                  <option value="">
                    Selecionar perfil
                  </option>
                )}

                {users.map((user) => (
                  <option
                    value={user.id}
                    key={user.id}
                  >
                    {user.name}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>
      </header>


      {selectedOrderId !== null && currentUser ? (
        <OrderDetails
          key={`${currentUser.id}-${selectedOrderId}`}
          orderId={selectedOrderId}
          user={currentUser}
          onBack={() => {
            setSelectedOrderId(null);
            setOrders([]);
            setError(null);
            setLoadingOrders(true);
            setRefreshKey((current) => current + 1);
          }}
        />
      ) : (
        <main className="container-fluid px-4 py-4 dashboard">


          <section className="mb-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <div>
                <h2 className="page-title">
                  Painel de pedidos
                </h2>

                <p className="text-secondary mb-0">
                  Acompanhe a situação dos documentos
                  de fornecedores.
                </p>
              </div>

              {currentUser && (
                <span className="profile-badge">
                  {currentUser.role === 'APPROVER'
                    ? 'Aprovador Moura'
                    : 'Fornecedor'}
                </span>
              )}
            </div>
          </section>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <section className="row row-cols-2 row-cols-md-3 row-cols-xl-5 g-3 mb-4">
            {metrics.map((metric) => (
              <div className="col" key={metric.label}>
                <div
                  className={`metric-card metric-${metric.color}`}
                >
                  <span className="metric-label">
                    {metric.label}
                  </span>

                  <strong className="metric-value">
                    {loading || error ? '—' : metric.value}
                  </strong>
                </div>
              </div>
            ))}
          </section>

          <section className="content-panel">

            <div className="p-4 border-bottom">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <h3 className="section-title mb-0">
                  Pedidos de compra
                </h3>

                <span className="small text-secondary">
                  {filteredOrders.length} registro(s)
                </span>
              </div>

              <div className="row g-3">
                <div className="col-md-8">
                  <label
                    htmlFor="search"
                    className="form-label small"
                  >
                    Buscar pedidos
                  </label>

                  <input
                    id="search"
                    className="form-control"
                    placeholder="Número ou fornecedor"
                    value={search}
                    onChange={(event) =>
                      setSearch(event.target.value)
                    }
                  />
                </div>

                <div className="col-md-4">
                  <label
                    htmlFor="status"
                    className="form-label small"
                  >
                    Situação
                  </label>

                  <select
                    id="status"
                    className="form-select"
                    value={statusFilter}
                    onChange={(event) =>
                      setStatusFilter(
                        event.target.value as OrderStatus | 'ALL',
                      )
                    }
                  >
                    <option value="ALL">
                      Todas as situações
                    </option>

                    {Object.entries(statusLabels).map(
                      ([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table orders-table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Pedido</th>
                    <th>Fornecedor</th>
                    <th>Origem</th>
                    <th>Modal</th>
                    <th>Data</th>
                    <th>Situação</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="text-center py-5"
                      >
                        <span
                          className="spinner-border spinner-border-sm text-primary me-2"
                          role="status"
                        />
                        Carregando pedidos...
                      </td>
                    </tr>
                  ) : filteredOrders.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="text-center py-5 text-secondary"
                      >
                        {error
                          ? 'Não foi possível carregar os pedidos.'
                          : 'Nenhum pedido encontrado.'}
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td>
                          <button
                            type="button"
                            className="btn btn-link order-number p-0 text-decoration-none"
                            onClick={() => setSelectedOrderId(order.id)}
                          >
                            {order.number}
                          </button>
                        </td>

                        <td>{order.supplier.name}</td>

                        <td>
                          {regionNames.of(order.countryCode) ??
                            order.countryCode}
                        </td>

                        <td>{modalLabels[order.modal]}</td>

                        <td>{formatDate(order.orderedAt)}</td>

                        <td>
                          <StatusBadge status={order.status} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

        </main>
      )}
    </div>
  );
}
