import { useForm } from "@inertiajs/react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FiX, FiUpload } from "react-icons/fi";

interface Category {
  id: number;
  name: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  parents?: Category[];
  currentCategoryId?: number;
}

export default function Create({
  isOpen,
  onClose,
  parents = [],
  currentCategoryId,
}: Props) {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    description: "",
    is_parent: false,
    parent_id: "", // ✅ string instead of null
    image: null as File | null,
  });

  if (!isOpen) return null;

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    post("/categories", {
      onSuccess: () => {
        reset();
        onClose();
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-gray-200 p-6 relative">

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 transition"
        >
          <FiX size={20} />
        </button>

        <h2 className="text-2xl font-bold text-center text-[#5a3e2b] mb-6">
          Ajouter une catégorie
        </h2>

        <form onSubmit={submit} className="space-y-5">

          {/* Nom */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Nom
            </label>
            <Input
              value={data.name}
              onChange={(e) => setData("name", e.target.value)}
              placeholder="Nom de la catégorie"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Description
            </label>
            <Textarea
              value={data.description}
              onChange={(e) => setData("description", e.target.value)}
              placeholder="Description..."
            />
          </div>

          {/* Checkbox parent */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="is_parent"
              checked={data.is_parent}
              onChange={(e) => {
                const checked = e.target.checked;
                setData("is_parent", checked);

                // ✅ reset parent if it's a parent category
                if (checked) {
                  setData("parent_id", "");
                }
              }}
              className="h-4 w-4"
            />
            <label
              htmlFor="is_parent"
              className="text-sm font-medium text-gray-700"
            >
              C’est une catégorie parent ?
            </label>
          </div>

          {/* Parent select */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Catégorie parent
            </label>

            <select
              value={data.parent_id}
              onChange={(e) => setData("parent_id", e.target.value)}
              disabled={data.is_parent} // ✅ UX improvement
              className="w-full border border-gray-300 p-2 rounded-md"
            >
              <option value="">Aucune</option>

              {parents.length > 0 ? (
                parents
                  .filter(
                    (parent) => parent.id !== currentCategoryId // ✅ avoid self-parent
                  )
                  .map((parent) => (
                    <option key={parent.id} value={parent.id}>
                      {parent.name}
                    </option>
                  ))
              ) : (
                <option disabled>Aucun parent disponible</option>
              )}
            </select>
          </div>

          {/* Image upload */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Image
            </label>
            <div className="flex items-center gap-3 border border-gray-300 rounded-md px-3 py-2">
              <FiUpload className="text-gray-400" />
              <input
                type="file"
                className="text-sm"
                onChange={(e) =>
                  setData("image", e.target.files?.[0] || null)
                }
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>

            <Button
              type="submit"
              disabled={processing}
              className="bg-[#5a3e2b] hover:bg-[#7a5235] text-white border border-[#d4af37]"
            >
              {processing ? "Création..." : "Créer"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
