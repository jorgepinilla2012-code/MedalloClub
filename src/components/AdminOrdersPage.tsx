import React, { useEffect, useState } from 'react';
import { supabaseRequest, signInAdmin, signOutAdmin, restoreSession } from '../lib/medalloSupabase';

type Order = {
 id: string; order_number: number; customer_name: string; customer_phone: string | null;
 customer_email: string | null; delivery_address: string | null; delivery_city: string | null;
 order_status: string; payment_status: string; total_amount: number; created_at: string;
 admin_notes: string | null; mc_order_payments?: {status:string;amount:number}[];
};
type Item = { id: string; product_name: string; variant_name: string | null; quantity: number; unit_price: number; line_total: number };
type Payment = { id: string; method: string; status: string; amount: number; transaction_reference: string | null };
type Shipment = { id: string; carrier: string | null; tracking_number: string | null; shipping_status: string };
const fmt = (v: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(v || 0);
const orderStates = ['nuevo','confirmado','preparando','despachado','entregado','cancelado'];
const collected = (o:Order) => (o.mc_order_payments||[]).filter(p=>p.status==='confirmado').reduce((n,p)=>n+Number(p.amount),0);
const balance = (o:Order) => Math.max(0,Number(o.total_amount)-collected(o));
const financialState = (o:Order) => balance(o)===0?'pagado':collected(o)>0?'parcial':'pendiente';
const shippingStates = ['pendiente','preparando','despachado','en_transito','entregado','devuelto'];

export function AdminOrdersPage() {
 const [token, setToken] = useState<string | null>(null);
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [orders,setOrders] = useState<Order[]>([]);
 const [active,setActive] = useState<Order | null>(null);
 const [items,setItems] = useState<Item[]>([]);
 const [payments,setPayments] = useState<Payment[]>([]);
 const [shipments,setShipments] = useState<Shipment[]>([]);
 const [loading,setLoading] = useState(false);
 const [error,setError] = useState('');
 const [filter,setFilter] = useState('');
 const [view,setView] = useState('todos');
 const [saving,setSaving] = useState(false);
 const [notes,setNotes] = useState('');
 const [paymentMethod,setPaymentMethod] = useState('transferencia');
 const [paymentAmount,setPaymentAmount] = useState('');
 const [paymentReference,setPaymentReference] = useState('');
 const [carrier,setCarrier] = useState('');
 const [tracking,setTracking] = useState('');
 const [shippingState,setShippingState] = useState('pendiente');
 async function authorized(t: string) {
  const profile = await supabaseRequest<{user_id:string}[]>('mc_admin_users?select=user_id&active=eq.true&role=eq.admin&limit=1',t);
  return profile.length > 0;
 }
 useEffect(() => { void restoreSession().then(async (t) => { if (t && await authorized(t)) setToken(t); else signOutAdmin(); }).catch(() => { signOutAdmin(); setError('No se pudo validar la sesión administrativa.'); }); }, []);
 async function load(t = token) {
  if (!t) return;
  setLoading(true); setError('');
  try { const data:Order[]=[]; for(let offset=0;;offset+=500){const page=await supabaseRequest<Order[]>('mc_orders?select=*,mc_order_payments(status,amount)&order=created_at.desc,id.desc&limit=500&offset='+offset,t);data.push(...page);if(page.length<500)break;} setOrders(data); setActive(prev=>prev?data.find(o=>o.id===prev.id)||null:null); }
  catch(e) { setError((e as Error).message); }
  finally { setLoading(false); }
 }
 useEffect(() => { if (token) void load(token); }, [token]);
 async function login(e: React.FormEvent) {
  e.preventDefault(); setLoading(true); setError('');
  try {
   const t = await signInAdmin(email,password);
   if (!(await authorized(t))) { signOutAdmin(); throw new Error('Esta cuenta no tiene autorización administrativa.'); }
   setToken(t); setPassword('');
  } catch(e) { signOutAdmin(); setError((e as Error).message); }
  finally { setLoading(false); }
 }
 async function select(o: Order) {
  setActive(o); setNotes(o.admin_notes || ''); setPayments([]); setShipments([]); setItems([]);
  try {
   const [p,s,i] = await Promise.all([
    supabaseRequest<Payment[]>('mc_order_payments?select=*&order_id=eq.'+o.id,token!),
    supabaseRequest<Shipment[]>('mc_order_shipments?select=*&order_id=eq.'+o.id,token!),
    supabaseRequest<Item[]>('mc_order_items?select=*&order_id=eq.'+o.id,token!)
   ]);
   setPayments(p); setShipments(s); setItems(i);
  } catch(e) { setError((e as Error).message); }
 }
 async function update(patch: Record<string, unknown>) {
  if (!active || !token) return;
  setError('');
  try {
   const result = await supabaseRequest<Order[]>('mc_orders?id=eq.'+active.id,token,{method:'PATCH',body:JSON.stringify(patch),headers:{Prefer:'return=representation'}});
   if (!result.length) throw new Error('No se pudo actualizar el pedido.');
   await load();
  } catch(e){setError((e as Error).message);}
 }
 async function addPayment(e: React.FormEvent) {
  e.preventDefault(); if (!active || !token || saving) return;
  if(active.order_status==='cancelado'||!Number.isFinite(Number(paymentAmount))||Number(paymentAmount)<=0||Number(paymentAmount)>balance(active)){setError('El abono debe ser positivo y no superar el saldo de un pedido activo.');return;}
  setSaving(true);setError('');
  try {
   await supabaseRequest('mc_order_payments',token,{method:'POST',body:JSON.stringify({order_id:active.id,method:paymentMethod,amount:Number(paymentAmount),transaction_reference:paymentReference||null,status:'confirmado',payment_date:new Date().toISOString()})});
   await select(active); await load(); setPaymentAmount('');setPaymentReference('');
  } catch(e){setError((e as Error).message);} finally {setSaving(false);}
 }
 async function addShipment(e: React.FormEvent) {
  e.preventDefault(); if (!active || !token) return;
  try {
   await supabaseRequest('mc_order_shipments',token,{method:'POST',body:JSON.stringify({order_id:active.id,carrier,tracking_number:tracking,shipping_status:shippingState,shipped_at:shippingState==='despachado'?new Date().toISOString():null})});
   await select(active);setTracking('');
  } catch(e){setError((e as Error).message);}
 }
 const confirmed = payments.filter(p=>p.status==='confirmado').reduce((n,p)=>n+Number(p.amount),0);
 const valid=orders.filter(o=>o.order_status!=='cancelado');
 const shown=orders.filter(o=>(view==='todos'||(view==='cartera'?o.order_status!=='cancelado'&&balance(o)>0:view==='pagado'?o.order_status!=='cancelado'&&balance(o)===0:o.order_status===view))&&['MC-'+o.order_number,o.customer_name,o.customer_phone,o.order_status,financialState(o)].some(v=>String(v||'').toLowerCase().includes(filter.toLowerCase())));
 const input='w-full rounded-lg border border-white/20 bg-[#121216] px-3 py-2 text-sm text-white';
 const btn='rounded-lg bg-[#D4A843] px-4 py-2 text-sm font-bold text-[#101014] disabled:opacity-50';
 const label='block text-xs text-[#aaa] mb-1';
 return <div className="min-h-screen bg-[#0B0B0D] text-[#F4F3EF] p-5 md:p-10">
 <div className="max-w-7xl mx-auto">
 <header className="flex justify-between items-center border-b border-white/10 pb-5 mb-8">
 <div><div className="text-xs uppercase tracking-widest text-[#D4A843]">MedalloClub</div><h1 className="text-2xl font-bold">Administración de pedidos</h1></div>
 <div className="flex gap-3"><a className="text-sm text-[#D4A843]" href="#inicio">Volver a la tienda</a>{token&&<button className="text-sm underline" onClick={()=>{signOutAdmin();setToken(null);setActive(null);setOrders([]);}}>Salir</button>}</div>
 </header>
 {!token ? <form onSubmit={login} className="mx-auto max-w-sm space-y-4 border border-white/10 rounded-xl p-6">
 <h2 className="font-bold">Acceso exclusivo administradores</h2>
 <div><label className={label}>Correo electrónico</label><input className={input} type="email" required autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)}/></div>
 <div><label className={label}>Contraseña</label><input className={input} type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></div>
 <button disabled={loading} className={btn}>Entrar</button>
 </form>:<>
 <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
 {[['Pedidos activos',valid.length],['Valor pedidos',fmt(valid.reduce((n,o)=>n+Number(o.total_amount),0))],['Recaudo confirmado',fmt(orders.reduce((n,o)=>n+collected(o),0))],['Cartera pendiente',fmt(valid.reduce((n,o)=>n+balance(o),0))],['Pedidos pagados',valid.filter(o=>balance(o)===0).length],['Por despachar',valid.filter(o=>['nuevo','confirmado','preparando'].includes(o.order_status)).length],['Despachados',valid.filter(o=>o.order_status==='despachado').length],['Entregados',valid.filter(o=>o.order_status==='entregado').length]].map(([key,value])=><div key={key} className="rounded-xl border border-white/10 bg-white/[0.03] p-4"><div className="text-xs text-[#aaa]">{key}</div><div className="font-bold text-xl mt-2">{value}</div></div>)}
 </div>
 <div className="flex gap-3 mb-5"><input className={input} placeholder="Buscar pedido, cliente o estado" value={filter} onChange={e=>setFilter(e.target.value)}/><select className={input} value={view} onChange={e=>setView(e.target.value)}>{[["todos","Todos"],["cartera","Cartera pendiente"],["pagado","Pagados"],["nuevo","Nuevos"],["despachado","Despachados"],["entregado","Entregados"],["cancelado","Cancelados"]].map(([v,l])=><option key={v} value={v}>{l}</option>)}</select><button className={btn} onClick={()=>void load()} disabled={loading}>Actualizar</button></div>
 <div className="overflow-auto rounded-xl border border-white/10"><table className="w-full text-sm text-left"><thead className="bg-white/5 text-[#aaa]"><tr>{['Pedido','Cliente','Fecha','Total','Recaudado','Saldo','Pedido','Pago','Acción'].map(x=><th key={x} className="p-3">{x}</th>)}</tr></thead><tbody>{shown.map(o=><tr key={o.id} className="border-t border-white/10"><td className="p-3">MC-{o.order_number}</td><td className="p-3">{o.customer_name}</td><td className="p-3">{new Date(o.created_at).toLocaleDateString('es-CO')}</td><td className="p-3">{fmt(o.total_amount)}</td><td className="p-3">{fmt(collected(o))}</td><td className="p-3">{o.order_status==="cancelado"?"—":fmt(balance(o))}</td><td className="p-3">{o.order_status}</td><td className="p-3">{financialState(o)}</td><td className="p-3"><button className="text-[#D4A843] underline" onClick={()=>void select(o)}>Gestionar</button></td></tr>)}</tbody></table>{shown.length===0&&<p className="text-center p-8 text-[#aaa]">No hay pedidos para mostrar.</p>}</div>
 {active&&<section className="mt-7 rounded-xl border border-[#D4A843]/40 bg-white/[0.03] p-5 space-y-5">
 <div className="flex justify-between"><h2 className="text-xl font-bold">Pedido MC-{active.order_number} — {active.customer_name}</h2><button onClick={()=>setActive(null)}>✕</button></div>
 <p className="text-sm text-[#bbb]">{active.customer_phone} · {active.customer_email} · {active.delivery_address}, {active.delivery_city}</p>
 <div className="rounded-lg border border-white/10 p-4"><h3 className="font-semibold mb-3">Productos del pedido</h3>{items.map(i=><div key={i.id} className="flex justify-between gap-3 py-2 border-b border-white/10"><span>{i.product_name} · {i.variant_name} × {i.quantity}</span><span>{fmt(i.line_total)}</span></div>)}<div className="mt-3 grid grid-cols-3 gap-2 text-sm"><div>Total: {fmt(active.total_amount)}</div><div>Confirmado: {fmt(confirmed)}</div><div>Saldo: {fmt(Math.max(0,Number(active.total_amount)-confirmed))}</div></div></div>
 <div className="grid md:grid-cols-3 gap-4">
 <div><label className={label}>Estado del pedido</label><select className={input} value={active.order_status} onChange={e=>void update({order_status:e.target.value})}>{orderStates.map(s=><option key={s}>{s}</option>)}</select></div>
 <div><label className={label}>Estado del pago</label><div className={input}>{financialState(active)} (calculado)</div></div>
 <div><label className={label}>Notas internas</label><textarea className={input} value={notes} onChange={e=>setNotes(e.target.value)}/><button className="text-sm text-[#D4A843] mt-2" onClick={()=>void update({admin_notes:notes})}>Guardar notas</button></div>
 </div>
 <div className="grid md:grid-cols-2 gap-7">
 <div><h3 className="font-semibold mb-2">Pagos</h3>{payments.map(p=><p className="text-sm mb-2" key={p.id}>{fmt(p.amount)} · {p.method} · {p.status} · {p.transaction_reference}</p>)}
 <form onSubmit={addPayment} className="space-y-2"><input className={input} required placeholder="Método" value={paymentMethod} onChange={e=>setPaymentMethod(e.target.value)}/><input className={input} required type="number" min="1" placeholder="Valor recibido" value={paymentAmount} onChange={e=>setPaymentAmount(e.target.value)}/><input className={input} placeholder="Referencia del pago" value={paymentReference} onChange={e=>setPaymentReference(e.target.value)}/><button className={btn} disabled={saving||active.order_status==="cancelado"||balance(active)===0}>Registrar pago confirmado</button></form></div>
 <div><h3 className="font-semibold mb-2">Despachos</h3>{shipments.map(s=><p key={s.id} className="text-sm mb-2">{s.carrier} · {s.tracking_number} · {s.shipping_status}</p>)}
 <form onSubmit={addShipment} className="space-y-2"><input className={input} required placeholder="Transportadora" value={carrier} onChange={e=>setCarrier(e.target.value)}/><input className={input} placeholder="Número de guía" value={tracking} onChange={e=>setTracking(e.target.value)}/><select className={input} value={shippingState} onChange={e=>setShippingState(e.target.value)}>{shippingStates.map(s=><option key={s}>{s}</option>)}</select><button className={btn}>Registrar despacho</button></form></div>
 </div>
 </section>}
 </>}
 {error&&<p className="mt-5 rounded border border-red-500/40 p-3 text-sm text-red-300" role="alert">{error}</p>}
 </div></div>;
}
