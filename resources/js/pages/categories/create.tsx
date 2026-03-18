import { useForm } from "@inertiajs/react";
import React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
                onClose();
            }
        });
    }

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

            {/* MODAL */}
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-gray-200 p-6 relative">

                {/* CLOSE */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 transition"
                >
                    <FiX size={20} />
                </button>

                {/* TITLE */}
                <h2 className="text-xl font-semibold text-[#5a3e2b] mb-6">
                    Ajouter une catégorie
                </h2>

                {/* FORM */}
                <form onSubmit={submit} className="space-y-5">

                    {/* NAME */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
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

                    {/* DESCRIPTION */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                            Description
                        </label>
                        <Textarea
                            value={data.description}
                            onChange={(e) => setData("description", e.target.value)}
                            placeholder="Description..."
                        />
                    </div>

                    {/* PARENT */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                            Catégorie parent
                        </label>

                        <Select
                            onValueChange={(value) => setData("parent_id", value)}
                            value={data.parent_id}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Aucune" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="">Aucune</SelectItem>
                                {parents
                                    .filter(p => p.id !== currentCategoryId)
                                    .map(parent => (
                                        <SelectItem key={parent.id} value={String(parent.id)}>
                                            {parent.name}
                                        </SelectItem>
                                    ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* IMAGE */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                            Image
                        </label>

                        <div className="flex items-center gap-3 border rounded-md px-3 py-2">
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

                    {/* ACTIONS */}
                    <div className="flex justify-end gap-3 pt-4">

                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            Annuler
                        </Button>

                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-[#5a3e2b] hover:bg-[#7a5235] text-white border border-[#d4af37]"
                        >
                            Créer
                        </Button>

                    </div>
                </form>
            </div>
        </div>
    );
}
