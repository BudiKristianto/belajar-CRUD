import { useState, useEffect } from "react";
import { getCategories, updateProduct, createProduct } from "../services/api";

const ProductForm = ({product, onSuccess}) => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        stock: '',
        CategoryId: ''
    });

    const [categories, setCategories] = useState([]);

    useEffect(() => {
        if(product) {
            setFormData({

                name: product.name,
                price: product.price,
                stock: product.stock,
                CategoryId: product.CategoryId
            })
        }
    }, [product]);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await getCategories();
            setCategories(response.data);
        }catch (error) {
            console.error('Error fetching data:', error);
        }    
    };

    const handleChange = (e) => {
        setFormData ({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = {
                ...formData,
                price: parseInt(formData.price),
                stock: parseInt(formData.stock),
                CategoryId: parseInt(formData.CategoryId)
            };
            if (product) {
                await updateProduct(product.id, data);
            }else {
                await createProduct( data);
            }
            setFormData({name: '', price: '', CategoryId: '', stock:''});
            onSuccess();
        }catch (error) {
            alert('Gagal menyimpan data');
        }
    };

    return (
        <div className="card mb-4">
            <div className="card-body">
                <h5 className="card-title">
                    {product? 'Edit' : 'Tambah'} Produk
                </h5>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Nama</label>
                        <input type="text" className='form-control' value={formData.name}
                        onChange={handleChange} name='name' required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Stock</label>
                        <input type="text" className='form-control' value={formData.stock}
                        onChange={handleChange} name='stock' required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Harga</label>
                        <input type="text" className='form-control' value={formData.price}
                        onChange={handleChange} name='price' required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Kategori</label>
                        <select name= "CategoryId"className='form-control' value=
                        {formData.CategoryId} onChange={handleChange} required>
                            <option value="">Pilih Kategori</option>
                            {categories.map(c => (
                                <option key={c.id} value={c.id}>
                                    {c.title}
                                </option>
                            ))};
                        </select>
                    </div>
                    
                    <button type= 'submit'className="btn btn-primary ms-2">Simpan</button>
                    {product && (
                        <button type='button' className="btn btn-secondary ms-2"
                        onClick={() => {
                            setFormData({name: '', price: '', CategoryId: '',
                            stock: ''});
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

export default ProductForm;