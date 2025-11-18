import { useState } from "react";
import CategoryForm from "../components/CategoryForm";
import CategoryList from "../components/CategoryList";
// Tambah Import
import { getCategory } from "../services/api";

const CategoryPage = () => {
    const [selected, setSelected] = useState(null);
    const [refresh, setRefresh] = useState(0);

    const handleSuccess = () => {
        setSelected(null);
        setRefresh(prev => prev + 1);
    };

    // Tambah function
    const handleSelected = async (id) => {
        try {
            const { data } = await getCategory(id);
            setSelected(data);
        } catch (error) {
            alert('Gagal mengambil data kategori');
        }
    };

    return (
        <div className="container py-4">
            <h2 className="mb-4">Manajemen Kategori</h2>

            <CategoryForm
                category={selected}
                onSuccess={handleSuccess}
            />

            <CategoryList
                key={refresh}
                onEdit={handleSelected}
            />
        </div>
    );
};

export default CategoryPage;
