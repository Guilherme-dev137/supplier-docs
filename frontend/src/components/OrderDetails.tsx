
'use client';

import {
  useEffect,
  useRef,
  useState,
} from 'react';

import StatusBadge from './StatusBadge';

import {
  getOrder,
  uploadDocument,
  reviewVersion,
  getVersionPdf,
} from '../services/api';

import type {
  DemoUser,
  OrderDetail,
} from '../types/order';

interface OrderDetailsProps {
  orderId: number;
  user: DemoUser;
  onBack: () => void;
}

const modalLabels = {
  MARITIME: 'Marítimo',
  AIR: 'Aéreo',
  ROAD: 'Rodoviário',
};

const regionNames = new Intl.DisplayNames(
  ['pt-BR'],
  { type: 'region' },
);

export default function OrderDetails({
  orderId,
  user,
  onBack,
}: OrderDetailsProps) {
  const [order, setOrder] =
    useState<OrderDetail | null>(null);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [message, setMessage] =
    useState<string | null>(null);

  const [rejectVersionId, setRejectVersionId] =
    useState<number | null>(null);

  const [reason, setReason] = useState('');

  const [preview, setPreview] = useState<{
    url: string;
    name: string;
  } | null>(null);

  const previewUrl = useRef<string | null>(null);

  const actionController =
    useRef<AbortController | null>(null);

  // Carregar os detalhes do pedido

  useEffect(() => {
    const controller = new AbortController();

    getOrder(orderId, user.id, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setOrder(data);
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setError(error.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
      actionController.current?.abort();

      if (previewUrl.current) {
        URL.revokeObjectURL(previewUrl.current);
        previewUrl.current = null;
      }
    };
  }, [orderId, user.id]);

  // Executar ação com tratamento de erros

  async function execute(
    action: (signal: AbortSignal) => Promise<void>,
  ) {
    if (busy) return;

    const controller = new AbortController();

    actionController.current = controller;

    setBusy(true);
    setError(null);
    setMessage(null);

    try {
      await action(controller.signal);
    } catch (error) {
      if (!controller.signal.aborted) {
        setError(
          error instanceof Error
            ? error.message
            : 'Ocorreu um erro inesperado.',
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setBusy(false);
      }
    }
  }

  // Recarregar o pedido após uma alteração

  async function refreshOrder(
    signal: AbortSignal,
  ) {
    const updated = await getOrder(
      orderId,
      user.id,
      signal,
    );

    if (!signal.aborted) {
      setOrder(updated);
    }
  }

  // Enviar PDF

  function handleUpload(
    documentId: number,
    file: File,
  ) {
    void execute(async (signal) => {
      await uploadDocument(
        documentId,
        file,
        user.id,
        signal,
      );

      await refreshOrder(signal);

      if (!signal.aborted) {
        setMessage('Documento enviado com sucesso!');
      }
    });
  }

  // Aprovar ou rejeitar

  function handleReview(
    versionId: number,
    status: 'APPROVED' | 'REJECTED',
    rejectionReason?: string,
  ) {
    void execute(async (signal) => {
      await reviewVersion(
        versionId,
        user.id,
        status,
        rejectionReason,
        signal,
      );

      await refreshOrder(signal);

      if (!signal.aborted) {
        setRejectVersionId(null);
        setReason('');

        setMessage(
          status === 'APPROVED'
            ? 'Documento aprovado com sucesso!'
            : 'Documento rejeitado com sucesso!',
        );
      }
    });
  }

  // Visualizar PDF

  function openPdf(
    versionId: number,
    name: string,
  ) {
    void execute(async (signal) => {
      const blob = await getVersionPdf(
        versionId,
        user.id,
        signal,
      );

      if (signal.aborted) return;

      if (previewUrl.current) {
        URL.revokeObjectURL(previewUrl.current);
      }

      const url = URL.createObjectURL(blob);

      previewUrl.current = url;

      setPreview({ url, name });
    });
  }

  function closePdf() {
    if (previewUrl.current) {
      URL.revokeObjectURL(previewUrl.current);
      previewUrl.current = null;
    }

    setPreview(null);
  }

  return (
    <main className="container-fluid px-4 py-4 dashboard">

      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mb-4"
        onClick={onBack}
        disabled={busy}
      >
        Voltar aos pedidos
      </button>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {message && (
        <div className="alert alert-success" role="status">
          {message}
        </div>
      )}

      {loading && (
        <div className="text-center py-5">
          Carregando pedido...
        </div>
      )}

      {order && (
        <>
          <section className="content-panel p-4 mb-4">

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
              <div>
                <span className="small text-secondary">
                  Pedido de compra
                </span>

                <h2 className="page-title mb-0">
                  {order.number}
                </h2>
              </div>

              <StatusBadge status={order.status} />
            </div>

            <div className="row g-4">
              <div className="col-sm-6 col-lg-3">
                <small className="text-secondary">
                  Fornecedor
                </small>

                <p className="fw-semibold mb-0">
                  {order.supplier.name}
                </p>
              </div>

              <div className="col-sm-6 col-lg-3">
                <small className="text-secondary">
                  País de origem
                </small>

                <p className="fw-semibold mb-0">
                  {regionNames.of(order.countryCode)}
                </p>
              </div>

              <div className="col-sm-6 col-lg-3">
                <small className="text-secondary">
                  Modal
                </small>

                <p className="fw-semibold mb-0">
                  {modalLabels[order.modal]}
                </p>
              </div>

              <div className="col-sm-6 col-lg-3">
                <small className="text-secondary">
                  Data do pedido
                </small>

                <p className="fw-semibold mb-0">
                  {order.orderedAt
                    .slice(0, 10)
                    .split('-')
                    .reverse()
                    .join('/')}
                </p>
              </div>
            </div>

          </section>

          <h3 className="section-title mb-3">
            Documentos do pedido
          </h3>

          <div className="row g-3">
            {order.documents.map((document) => {
              const latest = document.versions[0];

              const canUpload =
                user.role === 'SUPPLIER' &&
                (
                  document.status === 'PENDING' ||
                  document.status === 'REJECTED'
                );

              const canReview =
                user.role === 'APPROVER' &&
                latest?.status === 'UNDER_REVIEW';

              return (
                <div
                  className="col-12"
                  key={document.id}
                >
                  <section className="content-panel p-4">

                    <div className="d-flex justify-content-between align-items-center gap-3 flex-wrap">
                      <div>
                        <h4 className="fs-6 fw-bold mb-1">
                          {document.name}
                        </h4>

                        <span
                          className={
                            document.required
                              ? 'badge text-bg-primary'
                              : 'badge text-bg-secondary'
                          }
                        >
                          {document.required
                            ? 'Obrigatório'
                            : 'Opcional'}
                        </span>

                        {latest && (
                          <span className="small text-secondary ms-2">
                            Versão {latest.version}
                          </span>
                        )}
                      </div>

                      <StatusBadge
                        status={document.status}
                      />
                    </div>

                    {document.status === 'REJECTED' &&
                      latest?.rejectionReason && (
                        <div className="alert alert-danger mt-3 mb-0">
                          <strong>
                            Motivo da rejeição:
                          </strong>{' '}
                          {latest.rejectionReason}
                        </div>
                      )}

                    {latest && (
                      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-3">
                        <span className="small">
                          {latest.originalName}
                        </span>

                        <button
                          type="button"
                          className="btn btn-outline-primary btn-sm"
                          disabled={busy}
                          onClick={() =>
                            openPdf(
                              latest.id,
                              latest.originalName,
                            )
                          }
                        >
                          Visualizar PDF
                        </button>
                      </div>
                    )}

                    {canUpload && (
                      <div className="mt-3">
                        <label
                          htmlFor={`file-${document.id}`}
                          className="form-label small"
                        >
                          {document.status === 'REJECTED'
                            ? 'Selecionar PDF corrigido para reenvio'
                            : 'Selecionar PDF para envio'}
                        </label>

                        <input
                          id={`file-${document.id}`}
                          type="file"
                          className="form-control"
                          accept=".pdf,application/pdf"
                          disabled={busy}
                          onChange={(event) => {
                            const file =
                              event.target.files?.[0];

                            event.target.value = '';

                            if (file) {
                              handleUpload(
                                document.id,
                                file,
                              );
                            }
                          }}
                        />

                        <small className="text-secondary">
                          PDF de até 10 MB.
                          O envio inicia após a seleção.
                        </small>
                      </div>
                    )}

                    {canReview && latest && (
                      <div className="d-flex gap-2 mt-3">
                        <button
                          className="btn btn-success btn-sm"
                          disabled={busy}
                          onClick={() =>
                            handleReview(
                              latest.id,
                              'APPROVED',
                            )
                          }
                        >
                          Aprovar
                        </button>

                        <button
                          className="btn btn-outline-danger btn-sm"
                          disabled={busy}
                          onClick={() => {
                            setRejectVersionId(latest.id);
                            setReason('');
                          }}
                        >
                          Rejeitar
                        </button>
                      </div>
                    )}

                    {latest &&
                      canReview &&
                      rejectVersionId === latest.id && (
                        <div className="mt-3">
                          <label className="form-label">
                            Motivo da rejeição
                          </label>

                          <textarea
                            className="form-control"
                            rows={3}
                            maxLength={500}
                            value={reason}
                            disabled={busy}
                            onChange={(event) =>
                              setReason(event.target.value)
                            }
                          />

                          <div className="d-flex gap-2 mt-2">
                            <button
                              className="btn btn-danger btn-sm"
                              disabled={
                                busy || !reason.trim()
                              }
                              onClick={() =>
                                handleReview(
                                  latest.id,
                                  'REJECTED',
                                  reason,
                                )
                              }
                            >
                              Confirmar rejeição
                            </button>

                            <button
                              className="btn btn-light btn-sm"
                              disabled={busy}
                              onClick={() =>
                                setRejectVersionId(null)
                              }
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      )}

                    {document.versions.length > 0 && (
                      <details className="document-history mt-3">
                        <summary>
                          Histórico de versões
                          ({document.versions.length})
                        </summary>

                        {document.versions.map((version) => (
                          <div
                            key={version.id}
                            className="history-item"
                          >
                            <div className="d-flex justify-content-between align-items-center gap-2 flex-wrap">
                              <strong className="small">
                                Versão {version.version}
                              </strong>

                              <StatusBadge
                                status={version.status}
                              />
                            </div>

                            <div className="small mt-2">
                              {version.originalName}
                            </div>

                            <div className="small text-secondary mt-1">
                              Enviado em:{' '}
                              {new Date(
                                version.uploadedAt,
                              ).toLocaleString('pt-BR')}
                            </div>

                            {version.reviewedAt && (
                              <div className="small text-secondary">
                                Analisado em:{' '}
                                {new Date(
                                  version.reviewedAt,
                                ).toLocaleString('pt-BR')}
                              </div>
                            )}

                            {version.rejectionReason && (
                              <p className="small text-danger mt-2 mb-2">
                                {version.rejectionReason}
                              </p>
                            )}

                            <button
                              className="btn btn-link btn-sm px-0"
                              disabled={busy}
                              onClick={() =>
                                openPdf(
                                  version.id,
                                  version.originalName,
                                )
                              }
                            >
                              Visualizar versão
                            </button>
                          </div>
                        ))}
                      </details>
                    )}

                  </section>
                </div>
              );
            })}
          </div>
        </>
      )}

      {busy && (
        <p className="text-secondary mt-3" role="status">
          Processando solicitação...
        </p>
      )}

      {preview && (
        <section className="pdf-overlay">
          <div
            className="pdf-container"
            role="dialog"
            aria-modal="true"
            aria-label="Visualização do PDF"
          >
            <div className="d-flex justify-content-between align-items-center gap-3 p-3 border-bottom">
              <strong>{preview.name}</strong>

              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={closePdf}
              >
                Fechar
              </button>
            </div>

            <iframe
              src={preview.url}
              title={preview.name}
              className="pdf-frame"
            />
          </div>
        </section>
      )}

    </main>
  );
}
