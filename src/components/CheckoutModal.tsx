import React, { useState, useRef } from 'react';
import { Check, CheckCircle2, Copy, Truck, Upload, X } from 'lucide-react';
import { formatCOP } from '../data/catalog';
import {
  BANK_CHANNELS,
  buildWhatsAppUrl,
  COLOMBIA_DEPARTMENTS,
  FREE_SHIPPING_THRESHOLD,
} from '../data/colombia';
import { CartItem, OrderRecord } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderCreated: (order: OrderRecord) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  onClose,
  onOrderCreated,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [documentId, setDocumentId] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [departmentId, setDepartmentId] = useState(COLOMBIA_DEPARTMENTS[0].id);
  const [city, setCity] = useState(COLOMBIA_DEPARTMENTS[0].cities[0]);
  const [address, setAddress] = useState('');
  const [addressNotes, setAddressNotes] = useState('');

  const [selectedBankId, setSelectedBankId] = useState(BANK_CHANNELS[0].id);
  const [paymentMode, setPaymentMode] = useState<'ahora' | 'despues'>('ahora');
  const [paymentReference, setPaymentReference] = useState('');
  const [receiptFileName, setReceiptFileName] = useState('');
  const [receiptPreviewUrl, setReceiptPreviewUrl] = useState('');
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const busy = useRef(false);
  const attempt = useRef<{payload:string;reference:string}|null>(null);
  if (!isOpen) return null;

  const selectedDept =
    COLOMBIA_DEPARTMENTS.find((d) => d.id === departmentId) || COLOMBIA_DEPARTMENTS[0];
  const selectedBank =
    BANK_CHANNELS.find((b) => b.id === selectedBankId) || BANK_CHANNELS[0];

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = qualifiesFreeShipping ? 0 : selectedDept.cost;
  const total = subtotal + shippingCost;

  const handleDepartmentChange = (newDeptId: string) => {
    setDepartmentId(newDeptId);
    const found = COLOMBIA_DEPARTMENTS.find((d) => d.id === newDeptId);
    if (found && found.cities.length > 0) {
      setCity(found.cities[0]);
    }
  };

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(selectedBank.accountNumber.replace(/\s+/g, ''));
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReceiptFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReceiptPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName.trim() || !documentId.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg('Por favor completa nombre, cédula, celular y dirección de envío.');
      return;
    }

    if (paymentMode === 'ahora' && !paymentReference.trim() && !receiptFileName) {
      setErrorMsg(
        'Ingresa el número de comprobante de consignación o adjunta la imagen del recibo. Si aún no has consignado, selecciona "Consignar después".'
      );
      return;
    }

    if (busy.current) return;
    if (paymentMode === 'ahora' && !paymentReference.trim()) { setErrorMsg('Ingresa la referencia bancaria. El almacenamiento de imágenes aún no está habilitado.'); return; }
    const payload = {name:customerName.trim(),document:documentId.trim(),phone:phone.trim(),email:email.trim(),address:address.trim(),notes:addressNotes.trim(),department_id:departmentId,city,bank:selectedBank.id,payment_reference:paymentMode==='ahora'?paymentReference.trim():'',total,items:items.map(i=>({productId:i.productId,colorId:i.color.id,size:i.size,quantity:i.quantity}))};
    const serialized=JSON.stringify(payload);
    if(attempt.current?.payload!==serialized)attempt.current={payload:serialized,reference:'checkout:'+crypto.randomUUID()};
    busy.current=true;setSubmitting(true);
    let orderNum:string; const trackingToken=attempt.current.reference;
    try {
      const response=await fetch('https://zfjjddbnvjnzoanakrdn.supabase.co/functions/v1/mc-checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,reference:attempt.current.reference})});
      const result=await response.json();
      if(!response.ok||!result.order_number)throw new Error(result.error||'No se pudo registrar el pedido');
      orderNum='MC-'+result.order_number;
    } catch(e) {setErrorMsg(e instanceof Error?e.message:'No se pudo registrar el pedido');return;}
    finally {busy.current=false;setSubmitting(false);}

    const newOrder: OrderRecord = {
      orderNumber: orderNum,
      trackingToken,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      documentId: documentId.trim(),
      phone: phone.trim(),
      email: email.trim(),
      department: selectedDept.name,
      city,
      address: address.trim(),
      addressNotes: addressNotes.trim(),
      bankId: selectedBank.id,
      bankName: selectedBank.name,
      paymentReference:
        paymentMode === 'ahora'
          ? paymentReference.trim() || 'Adjunto en imagen'
          : 'Pendiente por consignar (24h)',
      receiptFileName: receiptFileName || undefined,
      receiptPreviewUrl: receiptPreviewUrl || undefined,
      paymentStatus:
        paymentMode === 'ahora' ? 'comprobante_enviado' : 'pendiente_consignacion',
      items: [...items],
      subtotal,
      shippingCost,
      total,
      estimatedDelivery: selectedDept.estimatedDays,
    };

    attempt.current=null;
    setConfirmedOrder(newOrder);
    onOrderCreated(newOrder);
  };

  const handleCopyOrderSummary = async () => {
    if (!confirmedOrder) return;
    const lines = [
      `PEDIDO ${confirmedOrder.orderNumber} — MEDALLO CLUB`,
      `Cliente: ${confirmedOrder.customerName} (C.C. ${confirmedOrder.documentId})`,
      `Celular: ${confirmedOrder.phone}`,
      `Envío: ${confirmedOrder.address}, ${confirmedOrder.city} (${confirmedOrder.department})`,
      `Productos:`,
      ...confirmedOrder.items.map(
        (i) => `- ${i.quantity}x ${i.name} (${i.color.name}, ${i.size}) = ${formatCOP(i.unitPrice * i.quantity)}`
      ),
      `Envío nacional: ${confirmedOrder.shippingCost === 0 ? 'GRATIS' : formatCOP(confirmedOrder.shippingCost)}`,
      `TOTAL A CONSIGNAR: ${formatCOP(confirmedOrder.total)}`,
      `Medio: ${confirmedOrder.bankName}`,
      `Referencia: ${confirmedOrder.paymentReference}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleCloseAfterConfirm = () => {
    setConfirmedOrder(null);
    setPaymentReference('');
    setReceiptFileName('');
    setReceiptPreviewUrl('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Finalizar pedido y pago por consignación"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#121216] border border-white/[0.1] rounded-2xl shadow-2xl">
        <div className="sticky top-0 z-10 px-6 py-4 bg-[#121216]/95 backdrop-blur-md border-b border-white/[0.08] flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[#F4F3EF]">
            {confirmedOrder ? 'Pedido Registrado' : 'Envío Nacional y Consignación'}
          </h2>
          <button
            type="button"
            disabled={submitting} onClick={confirmedOrder ? handleCloseAfterConfirm : onClose}
            aria-label="Cerrar checkout"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#A3A098] hover:text-[#F4F3EF] hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[#19191F] border border-[#D4A843]/40">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#D4A843] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#D4A843] font-medium">
                    Orden #{confirmedOrder.orderNumber} confirmada
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#F4F3EF] mt-0.5">
                    {confirmedOrder.paymentStatus === 'comprobante_enviado'
                      ? 'Comprobante registrado — Validando despacho'
                      : 'Reserva creada — Pendiente de consignación'}
                  </h3>
                  <p className="text-sm text-[#B4B0A8] mt-1">
                    Tiempo estimado de entrega en {confirmedOrder.city}:{' '}
                    <strong className="text-[#F4F3EF]">{confirmedOrder.estimatedDelivery}</strong> después de verificar el pago.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    [
                      `Hola Medallo Club, acabo de realizar el pedido *${confirmedOrder.orderNumber}*`,
                      `Cliente: ${confirmedOrder.customerName} (C.C. ${confirmedOrder.documentId})`,
                      `Destino: ${confirmedOrder.address}, ${confirmedOrder.city}`,
                      `Productos: ${confirmedOrder.items
                        .map((i) => `${i.quantity}x ${i.name} (${i.color.name}, ${i.size})`)
                        .join(', ')}`,
                      `Total: ${formatCOP(confirmedOrder.total)} (${confirmedOrder.bankName})`,
                      `Referencia: ${confirmedOrder.paymentReference}`,
                    ].join('\n')
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B0B0D] bg-[#25D366] hover:bg-[#2EE372] rounded-lg whitespace-nowrap shrink-0 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enviar pedido por WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyOrderSummary}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedSummary ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedSummary ? 'Resumen copiado' : 'Copiar resumen'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-[#16161B] border border-white/[0.08] space-y-2 text-sm">
                <p className="text-xs font-medium uppercase tracking-wider text-[#9E9C96] mb-2">
                  Datos de despacho
                </p>
                <p className="text-[#F4F3EF] font-semibold">{confirmedOrder.customerName}</p>
                <p className="text-[#B4B0A8]">C.C. / NIT: {confirmedOrder.documentId}</p>
                <p className="text-[#B4B0A8]">Celular: {confirmedOrder.phone}</p>
                <p className="text-[#B4B0A8]">
                  {confirmedOrder.address}
                  {confirmedOrder.addressNotes ? ` (${confirmedOrder.addressNotes})` : ''}
                </p>
                <p className="text-[#F4F3EF]">
                  {confirmedOrder.city} · {confirmedOrder.department}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#16161B] border border-white/[0.08] space-y-2 text-sm">
                <p className="text-xs font-medium uppercase tracking-wider text-[#9E9C96] mb-2">
                  Detalle de consignación
                </p>
                <p className="text-[#F4F3EF] font-semibold">{confirmedOrder.bankName}</p>
                <p className="text-[#B4B0A8]">
                  Referencia: <span className="font-mono text-[#F4F3EF]">{confirmedOrder.paymentReference}</span>
                </p>
                <p className="text-[#B4B0A8]">
                  Subtotal: <span className="font-mono tabular-nums">{formatCOP(confirmedOrder.subtotal)}</span>
                </p>
                <p className="text-[#B4B0A8]">
                  Envío nacional:{' '}
                  <span className="font-mono tabular-nums">
                    {confirmedOrder.shippingCost === 0 ? 'Gratis' : formatCOP(confirmedOrder.shippingCost)}
                  </span>
                </p>
                <p className="text-base font-semibold text-[#D4A843] pt-1 border-t border-white/[0.08]">
                  Total a consignar:{' '}
                  <span className="font-mono tabular-nums">{formatCOP(confirmedOrder.total)}</span>
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleCloseAfterConfirm}
                className="px-6 py-3 text-sm font-semibold text-[#F4F3EF] bg-white/[0.08] hover:bg-white/[0.14] rounded-lg transition-colors cursor-pointer"
              >
                Volver a la tienda
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Form Column */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Shipping */}
              <div>
                <h3 className="font-display text-xl font-bold text-[#F4F3EF] mb-3">
                  1. Datos de envío a todo el país
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-[#B4B0A8] mb-1.5" htmlFor="chk-name">
                      Nombre completo *
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ej. Camilo Andrés Restrepo"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0D] border border-white/[0.12] text-sm text-[#F4F3EF] placeholder:text-[#66645E] focus:outline-none focus:border-[#D4A843]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#B4B0A8] mb-1.5" htmlFor="chk-doc">
                      Cédula o NIT (para guía de envío) *
                    </label>
                    <input
                      id="chk-doc"
                      type="text"
                      required
                      value={documentId}
                      onChange={(e) => setDocumentId(e.target.value)}
                      placeholder="Ej. 1037624819"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0D] border border-white/[0.12] text-sm text-[#F4F3EF] placeholder:text-[#66645E] focus:outline-none focus:border-[#D4A843]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#B4B0A8] mb-1.5" htmlFor="chk-phone">
                      Celular / WhatsApp *
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ej. 314 555 0192"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0D] border border-white/[0.12] text-sm text-[#F4F3EF] placeholder:text-[#66645E] focus:outline-none focus:border-[#D4A843]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#B4B0A8] mb-1.5" htmlFor="chk-dept">
                      Departamento / Zona de cobertura *
                    </label>
                    <select
                      id="chk-dept"
                      value={departmentId}
                      onChange={(e) => handleDepartmentChange(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg bg-[#0B0B0D] border border-white/[0.12] text-sm text-[#F4F3EF] focus:outline-none focus:border-[#D4A843]"
                    >
                      {COLOMBIA_DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {dept.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-[#B4B0A8] mb-1.5" htmlFor="chk-city">
                      Ciudad o Municipio *
                    </label>
                    <select
                      id="chk-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg bg-[#0B0B0D] border border-white/[0.12] text-sm text-[#F4F3EF] focus:outline-none focus:border-[#D4A843]"
                    >
                      {selectedDept.cities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs text-[#B4B0A8] mb-1.5" htmlFor="chk-addr">
                      Dirección completa y barrio *
                    </label>
                    <input
                      id="chk-addr"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Ej. Cra 43A # 14-28 Apto 502, El Poblado"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0D] border border-white/[0.12] text-sm text-[#F4F3EF] placeholder:text-[#66645E] focus:outline-none focus:border-[#D4A843]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#B4B0A8] mb-1.5" htmlFor="chk-email">
                      Correo electrónico (opcional)
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="correo@ejemplo.com"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0D] border border-white/[0.12] text-sm text-[#F4F3EF] placeholder:text-[#66645E] focus:outline-none focus:border-[#D4A843]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-[#B4B0A8] mb-1.5" htmlFor="chk-notes">
                      Indicaciones para transportadora
                    </label>
                    <input
                      id="chk-notes"
                      type="text"
                      value={addressNotes}
                      onChange={(e) => setAddressNotes(e.target.value)}
                      placeholder="Portería, unidad, horario..."
                      className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0D] border border-white/[0.12] text-sm text-[#F4F3EF] placeholder:text-[#66645E] focus:outline-none focus:border-[#D4A843]"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Consignment Payment */}
              <div className="pt-5 border-t border-white/[0.08]">
                <h3 className="font-display text-xl font-bold text-[#F4F3EF] mb-3">
                  2. Pago por consignación o transferencia
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
                  {BANK_CHANNELS.map((bank) => {
                    const active = selectedBankId === bank.id;
                    return (
                      <button
                        key={bank.id}
                        type="button"
                        onClick={() => setSelectedBankId(bank.id)}
                        className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#D4A843]/12 border-[#D4A843] text-[#F4F3EF]'
                            : 'bg-[#0B0B0D] border-white/[0.1] text-[#A3A098] hover:border-white/25'
                        }`}
                      >
                        <p className="text-xs font-semibold truncate">{bank.name.split(' — ')[0]}</p>
                        <p className="text-[11px] text-[#9E9C96] mt-0.5 truncate">{bank.type}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Bank Account Details */}
                <div className="p-4 rounded-xl bg-[#17171C] border border-white/[0.08] mb-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-[#9E9C96]">{selectedBank.type}</p>
                      <p className="font-mono text-lg font-medium text-[#F4F3EF] tabular-nums">
                        {selectedBank.accountNumber}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F4F3EF] bg-white/[0.08] hover:bg-white/[0.14] rounded-lg cursor-pointer"
                    >
                      {copiedAccount ? <Check className="w-3.5 h-3.5 text-[#D4A843]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedAccount ? 'Copiado' : 'Copiar número'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-[#D2CFC7]">
                    Titular: <strong className="text-[#F4F3EF]">{selectedBank.holder}</strong> · {selectedBank.documentId}
                  </p>
                  <p className="text-xs text-[#9E9C96] leading-relaxed">
                    {selectedBank.instructions}
                  </p>
                </div>

                {/* Consignment Verification Mode */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMode('ahora')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                      paymentMode === 'ahora'
                        ? 'bg-[#F4F3EF] text-[#0B0B0D] border-[#F4F3EF]'
                        : 'bg-[#0B0B0D] text-[#B4B0A8] border-white/[0.1]'
                    }`}
                  >
                    Ya realicé la consignación
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMode('despues')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                      paymentMode === 'despues'
                        ? 'bg-[#F4F3EF] text-[#0B0B0D] border-[#F4F3EF]'
                        : 'bg-[#0B0B0D] text-[#B4B0A8] border-white/[0.1]'
                    }`}
                  >
                    Consignar después (reservar 24h)
                  </button>
                </div>

                {paymentMode === 'ahora' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs text-[#B4B0A8] mb-1.5" htmlFor="chk-ref">
                        Número de comprobante / aprobación
                      </label>
                      <input
                        id="chk-ref"
                        type="text"
                        value={paymentReference}
                        onChange={(e) => setPaymentReference(e.target.value)}
                        placeholder="Ej. 00948271"
                        className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0D] border border-white/[0.12] font-mono text-sm text-[#F4F3EF] placeholder:text-[#66645E] focus:outline-none focus:border-[#D4A843]"
                      />
                    </div>
                    <div>
                      <span className="block text-xs text-[#B4B0A8] mb-1.5">
                        Adjuntar foto del recibo (opcional)
                      </span>
                      <label className="flex items-center justify-center gap-2 h-11 px-3 rounded-lg bg-[#0B0B0D] border border-dashed border-white/[0.22] hover:border-[#D4A843] text-xs text-[#D2CFC7] cursor-pointer truncate">
                        <Upload className="w-4 h-4 text-[#D4A843] shrink-0" />
                        <span className="truncate">
                          {receiptFileName ? receiptFileName : 'Subir comprobante'}
                        </span>
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={handleReceiptUpload}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-[#B4B0A8] p-3.5 rounded-lg bg-[#0B0B0D] border border-white/[0.08]">
                    Tu pedido quedará reservado durante 24 horas. Podrás registrar el número de consignación desde la sección <strong className="text-[#F4F3EF]">Mis Pedidos</strong> para activar el despacho nacional.
                  </p>
                )}
              </div>
            </div>

            {/* Right Summary Column */}
            <div className="lg:col-span-5">
              <div className="p-5 rounded-xl bg-[#17171C] border border-white/[0.08] sticky top-20">
                <h3 className="font-display text-xl font-bold text-[#F4F3EF] mb-4">
                  Resumen del pedido
                </h3>

                <ul className="divide-y divide-white/[0.07] max-h-60 overflow-y-auto mb-4">
                  {items.map((item) => (
                    <li key={item.key} className="py-2.5 flex items-start justify-between gap-3 text-sm">
                      <div className="min-w-0">
                        <p className="text-[#F4F3EF] font-medium truncate">
                          {item.quantity}x {item.name}
                        </p>
                        <p className="text-xs text-[#9E9C96]">
                          {item.color.name} · {item.size}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#F4F3EF] tabular-nums shrink-0 mt-0.5">
                        {formatCOP(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2 pt-3 border-t border-white/[0.08] text-sm">
                  <div className="flex items-center justify-between text-[#B4B0A8]">
                    <span>Subtotal productos</span>
                    <span className="font-mono tabular-nums">{formatCOP(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#B4B0A8]">
                    <span>Envío a {city}</span>
                    <span className="font-mono tabular-nums text-[#F4F3EF]">
                      {qualifiesFreeShipping ? 'Gratis' : formatCOP(shippingCost)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#9E9C96] pt-1">
                    <Truck className="w-3.5 h-3.5 text-[#D4A843] shrink-0" />
                    <span>Entrega estimada: {selectedDept.estimatedDays}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
                    <span className="font-semibold text-[#F4F3EF]">Total a consignar</span>
                    <span className="font-mono text-xl font-semibold text-[#D4A843] tabular-nums">
                      {formatCOP(total)}
                    </span>
                  </div>
                </div>

                {errorMsg && (
                  <p className="mt-4 text-xs text-red-300 bg-red-950/50 border border-red-500/30 rounded-lg p-3">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit" disabled={submitting}
                  className="mt-5 w-full py-3.5 px-5 min-h-[44px] text-sm font-semibold text-[#0B0B0D] bg-[#D4A843] hover:bg-[#E0B755] rounded-lg transition-colors cursor-pointer"
                >
                  Confirmar pedido
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
