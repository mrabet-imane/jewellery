import { useForm } from "@inertiajs/react";
import React from "react";

interface Category {
    id: number;
    name: string;
}

interface Props {
    isOpen: boolean;
    onClose: () => void;
    parents?: Category[]; // optional
    currentCategoryId?: number; // for edit: prevent self as parent
}

export default function Create({ isOpen, onClose, parents = [], currentCategoryId }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        description: "",
        parent_id: "",
        image: null as File | null
    });

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post("/categories", {
            onSuccess: () => {
                reset();
                onClose(); // close modal after success
            }
        });
    }

    if (!isOpen) return <></>; // safe render

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-lg relative shadow-lg">

                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
                >
                    ✖
                </button>

                <h2 className="text-xl font-bold mb-4">Ajouter une catégorie</h2>

                <form onSubmit={submit} className="space-y-4">

                    {/* Name */}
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

                    {/* Description */}
                    <div>
                        <label className="block mb-1">Description</label>
                        <textarea
                            value={data.description}
                            onChange={(e) => setData("description", e.target.value)}
                            className="w-full border p-2 rounded"
                        />
                    </div>

                    {/* Parent Category */}
                    <div>
                        <label className="block mb-1">Catégorie parent</label>
                        <select
                            value={data.parent_id}
                            onChange={(e) => setData("parent_id", e.target.value)}
                            className="w-full border p-2 rounded"
                        >
                            <option value="">Aucune</option>
                            {parents
                                .filter(p => p.id !== currentCategoryId) // prevent self selection
                                .map(parent => (
                                    <option key={parent.id} value={parent.id}>
                                        {parent.name}
                                    </option>
                                ))}
                        </select>
                    </div>

                    {/* Image */}
                    <div>
                        <label className="block mb-1">Image</label>
                        <input
                            type="file"
                            onChange={(e) => setData("image", e.target.files?.[0] || null)}
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                        Créer
                    </button>
                </form>
            </div>
        </div>
    );
}
