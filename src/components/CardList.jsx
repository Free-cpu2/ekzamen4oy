import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CardList = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://api.escuelajs.co/api/v1/products');
        const data = await response.json();
        setCards(data);
      } catch (error) {
        console.error("Mahsulotlarni olishda xatolik:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div className="loader">Yuklanmoqda...</div>;

  return (
    <div className="card-list">
      {cards.map(card => (
        <div
          key={card.id}
          className="card"
          onClick={() => navigate(`/card/${card.id}`)}
        >
          <img src={card.images[0]} alt={card.title} className="card-image" />
          <div className="card-content">
            <h3>{card.title}</h3>
            <p className="card-price">${card.price}</p>
            <p className="card-description">{card.description.substring(0, 100)}...</p>
            <span className="card-category">{card.category.name}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardList;