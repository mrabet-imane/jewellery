import { useForm, Link } from "@inertiajs/react";
import { FormEvent } from "react";

interface Category {
    id: number;
    name: string;
    description?: string;
    parent_id?: number;
    image_url?: string;
}

interface Props {
    category: Category;
    parents: Category[];
}

export default function Edit({ category, parents }: Props) {

    const { data, setData, put, processing, errors } = useForm({
        name: category.name || "",
        description: category.description || "",
        parent_id: category.parent_id || "",
        image: null as File | null
    });

    function submit(e: FormEvent) {
        e.preventDefault();
        put(`/categories/${category.id}`);
    }

    return (
        <div className="p-6 max-w-xl mx-auto">

            {/* HEADER */}
            <div className="flex justify-between mb-6">
                <h1 className="text-2xl font-bold">
                    Modifier la catégorie
                </h1>
                <Link href="/categories" className="text-blue-600">
                    ← Retour
                </Link>
            </div>

            <form onSubmit={submit} className="space-y-4">

                {/* NOM */}
                <div>
                    <label className="block mb-1">Nom</label>
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        className="w-full border p-2 rounded"
                    />
                    {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
                </div>

                {/* DESCRIPTION */}
                <div>
                    <label className="block mb-1">Description</label>
                    <textarea
                        value={data.description}
                        onChange={(e) => setData("description", e.target.value)}
                        className="w-full border p-2 rounded"
                    />
                </div>

                {/* CATÉGORIE PARENT */}
                <div>
                    <label className="block mb-1">Catégorie parent</label>
                    <select
                        value={data.parent_id || ""}
                        onChange={(e) => setData("parent_id", e.target.value)}
                        className="w-full border p-2 rounded"
                    >
                        <option value="">Aucune</option>
                        {parents.map(parent => (
                            <option key={parent.id} value={parent.id}>
                                {parent.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* IMAGE ACTUELLE */}
                {category.image_url && (
                    <div>
                        <label className="block mb-2">Image actuelle</label>
                        <img
                            src={category.image_url}
                            className="w-24 h-24 object-cover rounded"
                        />
                    </div>
                )}

                {/* NOUVELLE IMAGE */}
                <div>
                    <label className="block mb-1">Nouvelle image</label>
                    <input
                        type="file"
                        onChange={(e) => setData("image", e.target.files?.[0] || null)}
                    />
                </div>

                {/* BUTTON */}
                <button
                    type="submit"
                    disabled={processing}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Mettre à jour
                </button>
            </form>
        </div>
    );
}
