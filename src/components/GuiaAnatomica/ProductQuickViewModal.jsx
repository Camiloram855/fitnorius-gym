import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import ModalShell from '../ModalShell';
import { formatCurrency } from '../../utils/promo';

/** Ficha rápida de producto real del catálogo (BD). */
export default function ProductQuickViewModal({ product, onClose }) {
  const category = product?.categoryName || 'Producto';
  const price = product?.price;
  const oldPrice = product?.oldPrice;
  const specs = product?.description || 'Producto del catálogo Fitnorios.';
  const agotado = Boolean(product?.agotado);

  return (
    <ModalShell
      open={Boolean(product)}
      onClose={onClose}
      title="Producto del catálogo"
      subtitle={agotado ? 'Agotado' : 'Disponible'}
      eyebrow={category}
      size="md"
      tone="dark"
      labelledBy="guia-producto-title"
    >
      {product && (
        <div className="p-5 sm:p-6 space-y-5">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full max-h-56 object-contain rounded-xl bg-black/30 border border-purple-500/20"
              loading="lazy"
            />
          ) : (
            <div className="h-2 w-full rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500" />
          )}

          <h4 id="guia-producto-title" className="text-xl font-extrabold text-white leading-snug">
            {product.name}
          </h4>

          <div className="p-4 rounded-xl bg-black/30 border border-purple-500/20">
            <p className="text-xs font-bold uppercase tracking-wider text-purple-300 mb-1.5">
              Descripción
            </p>
            <p className="text-sm text-purple-50/90 leading-relaxed">{specs}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-purple-500/15">
            <div>
              <span className="block text-xs text-slate-400">Precio en catálogo</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white">{formatCurrency(price)}</span>
                {oldPrice ? <span className="text-sm text-slate-400 line-through">{formatCurrency(oldPrice)}</span> : null}
              </div>
              <span className="block text-[11px] text-purple-300 font-medium">
                {agotado ? 'Este producto está agotado actualmente.' : 'Disponible en el catálogo Fitnorios.'}
              </span>
            </div>

            <Link
              to={`/producto/${product.id}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer shadow-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-purple-900/40"
            >
              <ExternalLink className="w-4 h-4" />
              Ver detalle del producto
            </Link>
          </div>
        </div>
      )}
    </ModalShell>
  );
}
