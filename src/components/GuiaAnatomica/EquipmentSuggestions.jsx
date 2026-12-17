import { ExternalLink, Eye, Plus, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/promo';

/**
 * Productos reales recomendados para el ejercicio.
 * Por defecto vacío hasta que el admin los asigne desde la guía.
 */
export default function EquipmentSuggestions({
  exercise,
  products = null,
  loadingProducts = false,
  isAdmin = false,
  canManage = true,
  onAssignProducts,
  onInspect,
}) {
  const items = Array.isArray(products) ? products : [];

  return (
    <div className="p-4 rounded-xl bg-gradient-to-r from-[#0b0714] via-[#160d24] to-[#0b0714] border border-purple-400/30">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-purple-500/15 text-purple-300">
            <ShoppingBag className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              Implementos Fitnorios Recomendados
            </h4>
            <p className="text-[11px] text-slate-400">
              Productos reales del catálogo vinculados a este ejercicio
            </p>
          </div>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => canManage && onAssignProducts?.(exercise)}
            disabled={!canManage}
            title={!canManage ? 'Recarga la guía desde el servidor para asignar productos (este ejercicio no tiene ID de BD)' : undefined}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${canManage ? 'bg-purple-900/40 hover:bg-purple-800/50 border-purple-500/25 text-purple-100 cursor-pointer' : 'bg-purple-900/20 border-purple-500/10 text-purple-300/40 cursor-not-allowed'}`}
          >
            <Plus className="w-3.5 h-3.5" />
            {items.length > 0 ? 'Editar recomendados' : 'Asignar productos'}
          </button>
        )}
      </div>

      {loadingProducts && (
        <p className="text-xs text-purple-200 py-2">Cargando productos recomendados...</p>
      )}

      {!loadingProducts && items.length === 0 && (
        <div className="rounded-xl border border-dashed border-purple-500/25 bg-black/20 px-4 py-5 text-center">
          <p className="text-sm font-medium text-purple-100">Sin productos recomendados</p>
          <p className="text-xs text-slate-400 mt-1">
            {isAdmin
              ? (canManage
                ? 'Asigna productos reales del catálogo para este ejercicio.'
                : 'Este ejercicio viene de contenido local (sin ID en BD). Recarga la guía desde el servidor para poder asignarlo.')
              : 'El administrador aún no ha asignado productos para este ejercicio.'}
          </p>
        </div>
      )}

      {!loadingProducts && items.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.map((product) => {
            const agotado = Boolean(product.agotado);
            return (
              <div
                key={product.id}
                className="flex flex-col justify-between p-3 rounded-xl bg-[#160d24]/90 border border-purple-500/15 hover:border-purple-400/40 transition-all gap-3"
              >
                <div className="flex gap-3">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-14 h-14 rounded-lg object-cover border border-purple-500/20 bg-black/30 shrink-0"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-lg border border-purple-500/20 bg-purple-950/40 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 truncate">
                        {product.categoryName || 'Producto'}
                      </span>
                      <span className="text-xs font-extrabold text-white shrink-0">
                        {formatCurrency(product.price)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-purple-50 line-clamp-2">
                      {product.name}
                    </p>
                    {agotado && (
                      <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider text-rose-300">
                        Agotado
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onInspect?.({ ...product, __real: true })}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-purple-900/40 hover:bg-purple-800/50 text-purple-100 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-purple-300" />
                    Ver ficha
                  </button>
                  <Link
                    to={`/producto/${product.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white"
                    title="Abrir detalle del producto (nueva pestaña)"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Ver detalle
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}