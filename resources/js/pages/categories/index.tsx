import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import AppLayout from "@/layouts/app-layout";
import type { BreadcrumbItem } from "@/types";
import { dashboard } from "@/routes";
import Create from "./create"; // modal component

interface Category {
    id: number;
    name: string;
    slug: string;
    description?: string;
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
    parents?: Category[]; // made optional to avoid crashes
}

export default function Index({ categories, parents = [] }: Props) {
    const [selected, setSelected] = useState<number[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const breadcrumbs: BreadcrumbItem[] = [
        { title: "Catégories", href: dashboard().url },
        { title: "List catégories" },
    ];

    // Toggle checkbox
    function toggleSelect(id: number) {
        if (selected.includes(id)) {
            setSelected(selected.filter(i => i !== id));
        } else {
            setSelected([...selected, id]);
        }
    }

    // Delete multiple
    function deleteSelected() {
        if (confirm("Supprimer les catégories sélectionnées ?")) {
            router.delete("/categories-delete-multiple", { data: { ids: selected } });
        }
    }

    // Delete single
    function deleteCategory(id: number) {
        if (confirm("Supprimer cette catégorie ?")) {
            router.delete(`/categories/${id}`);
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Gestion des catégories" />

            <div className="p-6">

                {/* HEADER */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Gestion des catégories</h1>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                    >
                        + Ajouter
                    </button>
                </div>

                {/* MODAL CREATE */}
                <Create
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    parents={parents}
                />

                {/* DELETE MULTIPLE */}
                {selected.length > 0 && (
                    <button
                        onClick={deleteSelected}
                        className="bg-red-600 text-white px-3 py-2 rounded mb-4 hover:bg-red-700 transition"
                    >
                        Supprimer la sélection
                    </button>
                )}

                {/* TABLE */}
                <div className="overflow-x-auto border rounded">
                    <table className="w-full border-collapse">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-2"></th>
                                <th className="p-2">Image</th>
                                <th className="p-2">Nom</th>
                                <th className="p-2">Slug</th>
                                <th className="p-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.data.map((category) => (
                                <tr key={category.id} className="border-t hover:bg-gray-50 transition">
                                    <td className="p-2">
                                        <input
                                            type="checkbox"
                                            checked={selected.includes(category.id)}
                                            onChange={() => toggleSelect(category.id)}
                                        />
                                    </td>
                                    <td className="p-2">
                                        {category.image_url && (
                                            <img
                                                src={category.image_url}
                                                className="w-10 h-10 rounded object-cover"
                                                alt={category.name}
                                            />
                                        )}
                                    </td>
                                    <td className="p-2">{category.name}</td>
                                    <td className="p-2">{category.slug}</td>
                                    <td className="p-2 flex gap-3">
                                        <Link href={`/categories/${category.id}`} className="hover:text-blue-600">👁</Link>
                                        <Link href={`/categories/${category.id}/edit`} className="hover:text-yellow-600">✏️</Link>
                                        <button onClick={() => deleteCategory(category.id)} className="hover:text-red-600">🗑</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* PAGINATION */}
                <div className="flex gap-2 mt-6">
                    {categories.links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.url || "#"}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`px-3 py-1 border rounded transition ${
                                link.active ? "bg-blue-600 text-white" : "hover:bg-gray-100"
                            }`}
                        />
                    ))}
                </div>

            </div>
        </AppLayout>
    );
}
