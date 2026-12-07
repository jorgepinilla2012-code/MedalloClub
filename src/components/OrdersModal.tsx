import React, { useState } from 'react';
import { PackageCheck, X } from 'lucide-react';
import { formatCOP } from '../data/catalog';
import { buildWhatsAppUrl } from '../data/colombia';
import { OrderRecord } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

interface OrdersModalProps {
  isOpen: boolean;
  orders: OrderRecord[];
  onClose: () => void;
  onAttachReference: (orderNumber: string, reference: string) => void;
}

export const OrdersModal: React.FC<OrdersModalProps> = ({
  isOpen,
  orders,
  onClose,
  onAttachReference,
}) => {
  const [refInputs, setRefInputs] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Historial de pedidos"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#121216] border border-white/[0.1] rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 px-6 py-4 bg-[#121216]/95 backdrop-blur-md border-b border-white/[0.08] flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[#F4F3EF]">
            Mis Pedidos y Consignaciones
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar historial de pedidos"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#A3A098] hover:text-[#F4F3EF] hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {orders.length === 0 ? (
            <div className="text-center py-12">
              <PackageCheck className="w-10 h-10 text-[#5C5A55] mx-auto mb-3" />
              <p className="font-display text-xl font-bold text-[#F4F3EF] mb-1">
                Aún no tienes pedidos registrados
              </p>
              <p className="text-sm text-[#9E9C96]">
                Cuando completes un pedido con pago por consignación aparecerá aquí con su código de seguimiento.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.orderNumber}
                  className="p-5 rounded-xl bg-[#17171C] border border-white/[0.08] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
                    <div>
                      <p className="font-mono text-sm font-semibold text-[#D4A843]">
                        {order.orderNumber}
                      </p>
                      <p className="text-xs text-[#9E9C96]">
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
                        {order.paymentStatus === 'comprobante_enviado'
                          ? `Consignación registrada (${order.paymentReference})`
                          : 'Pendiente de consignación'}
                      </p>
                    </div>
                  </div>

                  <ul className="text-sm text-[#D2CFC7] space-y-1">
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

                  {order.paymentStatus === 'pendiente_consignacion' && (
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
        </div>
      </div>
    </div>
  );
};
