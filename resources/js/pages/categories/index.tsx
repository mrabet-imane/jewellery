import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import AppLayout from "@/layouts/app-layout";
import type { BreadcrumbItem } from "@/types";
import { dashboard } from "@/routes";
import Create from "./create";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

import { FiEye, FiEdit, FiTrash2, FiPlus } from "react-icons/fi";

interface Category {
    id: number;
    name: string;
    slug: string;
    image_url?: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface Props {
    categories: {
        data: Category[];
        links: PaginationLink[];
    };
    parents?: Category[];
}

export default function Index({ categories, parents = [] }: Props) {
    const [selected, setSelected] = useState<number[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const breadcrumbs: BreadcrumbItem[] = [
        { title: "Catégories", href: dashboard().url },
        { title: "Liste", href: "#" },
    ];

    // ✅ Toggle one
    function toggleSelect(id: number) {
        setSelected((prev) =>
            prev.includes(id)
                ? prev.filter((i) => i !== id)
                : [...prev, id]
        );
    }

    // ✅ Select all
    function toggleSelectAll() {
        if (selected.length === categories.data.length) {
            setSelected([]);
        } else {
            setSelected(categories.data.map((c) => c.id));
        }
    }

    function deleteSelected() {
        if (confirm("Supprimer les catégories sélectionnées ?")) {
            router.delete("/categories-delete-multiple", {
                data: { ids: selected },
            });
        }
    }

    function deleteCategory(id: number) {
        if (confirm("Supprimer cette catégorie ?")) {
            router.delete(`/categories/${id}`);
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Gestion des catégories" />

            {/* CENTERED CONTAINER */}
            <div className="p-6 min-h-screen bg-white text-gray-800">
                <div className="max-w-6xl mx-auto">

                    {/* HEADER */}
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-2xl font-semibold tracking-wide text-[#5a3e2b]">
                            Gestion des catégories
                        </h1>

                        <Button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-[#5a3e2b] hover:bg-[#7a5235] text-white border border-[#d4af37] flex items-center gap-2"
                        >
                            <FiPlus size={16} />
                            Ajouter
                        </Button>
                    </div>

                    {/* MODAL */}
                    <Create
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        parents={parents}
                    />

                    {/* DELETE MULTIPLE */}
                    {selected.length > 0 && (
                        <Button
                            onClick={deleteSelected}
                            className="mb-4 bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
                        >
                            <FiTrash2 size={16} />
                            Supprimer ({selected.length})
                        </Button>
                    )}

                    {/* TABLE */}
                    <Card className="bg-white border border-gray-200 shadow-sm rounded-xl">
                        <CardContent className="p-0">

                            <table className="w-full text-sm text-center">
                                <thead className="bg-[#f8f5f2] text-[#5a3e2b]">
                                    <tr>
                                        {/* ✅ SELECT ALL */}
                                        <th className="p-3">
                                            <Checkbox
                                                checked={
                                                    selected.length === categories.data.length &&
                                                    categories.data.length > 0
                                                }
                                                onCheckedChange={toggleSelectAll}
                                            />
                                        </th>

                                        <th className="p-3">Image</th>
                                        <th className="p-3">Nom</th>
                                        <th className="p-3">Slug</th>
                                        <th className="p-3">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {categories.data.map((category) => (
                                        <tr
                                            key={category.id}
                                            className="border-t hover:bg-[#faf7f3] transition"
                                        >
                                            <td className="p-3">
                                                <Checkbox
                                                    checked={selected.includes(category.id)}
                                                    onCheckedChange={() =>
                                                        toggleSelect(category.id)
                                                    }
                                                />
                                            </td>

                                            <td className="p-3 flex justify-center">
                                                {category.image_url && (
                                                    <img
                                                        src={category.image_url}
                                                        className="w-10 h-10 rounded-md object-cover border"
                                                        alt={category.name}
                                                    />
                                                )}
                                            </td>

                                            <td className="p-3 font-medium">
                                                {category.name}
                                            </td>

                                            <td className="p-3 text-gray-500">
                                                {category.slug}
                                            </td>

                                            <td className="p-3 flex justify-center gap-4">

                                                <Link
                                                    href={`/categories/${category.id}`}
                                                    className="text-gray-600 hover:text-[#d4af37] transition"
                                                >
                                                    <FiEye size={18} />
                                                </Link>

                                                <Link
                                                    href={`/categories/${category.id}/edit`}
                                                    className="text-gray-600 hover:text-yellow-600 transition"
                                                >
                                                    <FiEdit size={18} />
                                                </Link>

                                                <button
                                                    onClick={() => deleteCategory(category.id)}
                                                    className="text-gray-600 hover:text-red-500 transition"
                                                >
                                                    <FiTrash2 size={18} />
                                                </button>

                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                        </CardContent>
                    </Card>

                    {/* PAGINATION */}
                    <div className="flex justify-center gap-2 mt-6">
                        {categories.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || "#"}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`px-3 py-1 rounded border text-sm transition ${
                                    link.active
                                        ? "bg-[#d4af37] text-white"
                                        : "bg-white border-gray-300 hover:bg-gray-100"
                                }`}
                            />
                        ))}
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}
