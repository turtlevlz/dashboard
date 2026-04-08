import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { XMarkIcon, PencilIcon, PhotoIcon } from "@heroicons/react/24/outline";
import type { Product } from "my-types";

interface Props {
  product: Product | null;
  onClose: () => void;
  onEdit: () => void;
}

const Field = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => (
  <div className="flex flex-col">
    <span className="text-xs font-medium text-gray-500">{label}</span>
    <span className="text-sm text-gray-900">{value}</span>
  </div>
);

const ProductDetailModal: React.FC<Props> = ({ product, onClose, onEdit }) => {
  return (
    <Dialog open={product !== null} onClose={onClose} className="relative z-50">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />

      {/* Panel centrado */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="w-full max-w-2xl rounded-lg bg-white shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <DialogTitle className="text-lg font-semibold text-gray-900">
              Product details
            </DialogTitle>

            <button
              onClick={onClose}
              className="rounded-md p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Body */}
          <div className="space-y-6 px-6 py-5">
            {/* Imagen + categoría */}
            <div className="flex items-start gap-4">
              <div className="flex h-24 w-24 items-center justify-center rounded-lg bg-gray-100">
                <PhotoIcon className="h-10 w-10 text-gray-400" />
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900">
                  {product?.title || "Untitled product"}
                </h3>

                <span className="mt-2 inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                  {product?.category?.name || "No category"}
                </span>
              </div>
            </div>

            {/* Descripción */}
            <div>
              <p className="text-sm font-medium text-gray-500">Description</p>
              <p className="mt-1 text-sm text-gray-700">
                {product?.description || "No description"}
              </p>
            </div>

            {/* Grid de campos */}
            <div className="grid grid-cols-2 gap-4">
              <Field
                label="Price"
                value={product ? Number(product.price).toFixed(2) : "0.00"}
              />
              <Field label="Stock" value={product?.stock ?? 0} />
              <Field
                label="Discount %"
                value={
                  product
                    ? `${Number(product.discountPercentage).toFixed(1)}%`
                    : "0.0%"
                }
              />
              <Field label="Rating" value={product?.rating ?? 0} />
              <Field label="Product ID" value={product?.id ?? "N/A"} />
              <Field label="Category ID" value={product?.categoryId ?? "N/A"} />
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2 border-t border-gray-200 px-6 py-4">
            <button
              onClick={onClose}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
            >
              Close
            </button>

            <button
              onClick={onEdit}
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
            >
              <PencilIcon className="h-4 w-4" />
              Edit
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default ProductDetailModal;