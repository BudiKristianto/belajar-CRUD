import { useState, useEffect } from "react";
import { getCategories, deleteCategory, updateCategory, createCategory } from "../services/api";

const CategoryForm = ({category, onSuccess}) => {
    const [title, setTitle] = useState('');

    useEffect(() => {
        if(category) {
            setTitle(category.title)
        }
    }, [category]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (category) {
                await updateCategory(category.id, { title});
            }else {
                await createCategory({ title });
            }
        }catch (error) {
            alert('Gagal menyimpan data');
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await getCategories();
            setCategories(response.data);
            setLoading(false);
        }catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }    
    };

    return (
        <div className="card mb-4">
            <div className="card-body">
                <h5 className="card-title">
                    {category? 'Edit' : 'Tambah'} Kategori
                </h5>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Title</label>
                        <input type="text" className='form-control' value={title}
                        onChange={(e) => setTitle(e.target.value)} required />
                    </div>
                    <button className="btn btn-primary">Simpan</button>
                    {category && (
                        <button type='button' className="btn btn-secondary ms-2"
                        onClick={() => {
                            setTitle('');
                            onSuccess();
                        }}>
                            Batal
                        </button>
                    )};
                </form>
            </div>
        </div>
    )
};

export default CategoryForm;