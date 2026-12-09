import React, { useState } from 'react';
import { ArrowRight, PackageCheck } from 'lucide-react';
import { formatCOP } from '../data/catalog';
import { buildWhatsAppUrl } from '../data/colombia';
import { OrderRecord } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

interface OrdersPageProps {
  orders: OrderRecord[];
  syncError?: string;
  onAttachReference: (orderNumber: string, reference: string) => void;
  onGoCatalog: () => void;
}

export const OrdersPage: React.FC<OrdersPageProps> = ({
  orders,
  syncError,
  onAttachReference,
  onGoCatalog,
}) => {
  const [refInputs, setRefInputs] = useState<Record<string, string>>({});

  return (
    <section className="max-w-[1000px] mx-auto px-4 sm:px-6 py-10 lg:py-14">
      <div className="mb-8 pb-6 border-b border-white/[0.08]">
        <p className="text-xs font-medium uppercase tracking-wider text-[#D4A843] mb-2">
          Seguimiento de compras
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F3EF]">
          Mis Pedidos y Consignaciones
        </h1>
        <p className="text-sm text-[#9E9C96] mt-2">
          Consulta el estado de tus pedidos, registra el número de comprobante si consignaste después o comunícate por WhatsApp con el vendedor.
        </p>
      </div>

      {syncError && <p role="alert" className="text-amber-400 mb-4">{syncError}</p>}
      {orders.length === 0 ? (
        <div className="p-12 rounded-xl bg-[#141418] border border-white/[0.08] text-center">
          <PackageCheck className="w-10 h-10 text-[#5C5A55] mx-auto mb-3" />
          <p className="font-display text-2xl font-bold text-[#F4F3EF] mb-2">
            Aún no tienes pedidos registrados
          </p>
          <p className="text-sm text-[#9E9C96] max-w-md mx-auto mb-6">
            Cuando completes un pedido con pago por consignación aparecerá en esta página con su código de seguimiento y resumen de despacho.
          </p>
          <button
            type="button"
            onClick={onGoCatalog}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg transition-colors cursor-pointer"
          >
            <span>Explorar catálogo</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.orderNumber}
              className="p-5 sm:p-6 rounded-xl bg-[#141418] border border-white/[0.08] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
                <div>
                  <p className="font-mono text-sm font-semibold text-[#D4A843]">
                    {order.orderNumber}
                  </p>
                  <p className="text-xs text-[#9E9C96] mt-0.5">
                    {new Date(order.createdAt).toLocaleDateString('es-CO', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}{' '}
                    · Envío a {order.city} ({order.estimatedDelivery})
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-base font-semibold text-[#F4F3EF] tabular-nums">
                    {formatCOP(order.total)}
                  </p>
                  <p
                    className={`text-xs font-medium ${
                      order.paymentStatus === 'comprobante_enviado'
                        ? 'text-emerald-400'
                        : 'text-[#D4A843]'
                    }`}
                  >
                    {order.live ? (order.live.pendingReport ? 'Comprobante pendiente de revisión' : 'Pago: '+order.live.paymentStatus) : 'Consultando estado…'}
                  </p>
                </div>
              </div>

              {order.live && <div className="text-sm space-y-2 border-b border-white/10 pb-3">
                <p>Estado del pedido: {order.live.orderStatus}</p>
                <p>Recaudo confirmado: {formatCOP(order.live.paid)} · Saldo: {formatCOP(order.live.balance)}</p>
                {order.live.shipments.map((s,i)=><p key={i}>Despacho: {s.status} · {s.carrier||'Por asignar'} · Guía: {s.tracking||'Pendiente'}</p>)}
              </div>}
              <ul className="text-sm text-[#D2CFC7] space-y-1.5">
                {order.items.map((item) => (
                  <li key={item.key} className="flex justify-between gap-2">
                    <span>
                      {item.quantity}x {item.name} ({item.color.name}, {item.size})
                    </span>
                    <span className="font-mono text-xs tabular-nums">
                      {formatCOP(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              {!syncError && order.live && !order.live.pendingReport && order.live.balance > 0 && order.live.orderStatus !== 'cancelado' && (
                <div className="pt-3 border-t border-white/[0.07] flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={refInputs[order.orderNumber] || ''}
                    onChange={(e) =>
                      setRefInputs((prev) => ({
                        ...prev,
                        [order.orderNumber]: e.target.value,
                      }))
                    }
                    placeholder="Ingresa el número de comprobante ya consignado"
                    className="flex-1 h-10 px-3 rounded-lg bg-[#0B0B0D] border border-white/[0.12] font-mono text-xs text-[#F4F3EF] placeholder:text-[#66645E] focus:outline-none focus:border-[#D4A843]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const val = (refInputs[order.orderNumber] || '').trim();
                      if (val) {
                        onAttachReference(order.orderNumber, val);
                      }
                    }}
                    className="px-4 h-10 text-xs font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg whitespace-nowrap cursor-pointer"
                  >
                    Registrar comprobante
                  </button>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <a
                  href={buildWhatsAppUrl(
                    `Hola Medallo Club, te escribo sobre mi pedido ${order.orderNumber} por ${formatCOP(order.total)} para envío a ${order.city}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F4F3EF] bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 rounded-lg transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>Escribir al vendedor por WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
