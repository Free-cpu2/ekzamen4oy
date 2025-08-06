import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';

const CardDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Mahsulotni olishda xatolik:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Loader />;

  if (!product) return <div>Mahsulot topilmadi</div>;

  return (
    <div className="card-detail">
      <button onClick={() => navigate(-1)} className="back-button">Ortga</button>
      <div className="detail-content">
        <img src={product.images[0]} alt={product.title} className="detail-image" />
        <div className="detail-info">
          <h1>{product.title}</h1>
          <p className="price">${product.price}</p>
          <p className="category">Kategoriya: {product.category.name}</p>
          <p className="description">{product.description}</p>
        </div>
      </div>
    </div>
  );
};

export default CardDetailPage;