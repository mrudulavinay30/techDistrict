import { Card, Button, Rate, Typography, Tag } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import useCartStore from '../store/useCartStore';
import toast from 'react-hot-toast';

const { Meta } = Card;
const { Text } = Typography;

const ProductCard = ({ product }) => {
    const addToCart = useCartStore((state) => state.addToCart);

    const handleAddToCart = () => {
        addToCart(product, 1);
        toast.success('Added to cart');
    };

    return (
        <Card
            hoverable
            cover={
                <Link to={`/product/${product._id}`}>
                    <div style={{ position: 'relative' }}>
                        <img
                            alt={product.name}
                            src={product.image}
                            style={{ height: '200px', objectFit: 'cover', width: '100%' }}
                        />
                        {product.discountPercentage && (
                            <Tag color="#ff4d4f" style={{ position: 'absolute', top: '10px', left: '10px', fontWeight: 'bold' }}>
                                -{product.discountPercentage}%
                            </Tag>
                        )}
                    </div>
                </Link>
            }
            actions={[
                <Button type="primary" icon={<ShoppingCartOutlined />} onClick={handleAddToCart} block style={{ borderRadius: '0 0 8px 8px' }}>
                    Add to Cart
                </Button>,
            ]}
            style={{ borderRadius: '12px', overflow: 'hidden', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
        >
            <Link to={`/product/${product._id}`}>
                <Meta
                    title={<div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</div>}
                    description={
                        <>
                            <div style={{ marginBottom: '8px' }}>
                                <Rate disabled defaultValue={product.rating} style={{ fontSize: '12px' }} />
                                <Text type="secondary" style={{ marginLeft: '8px', fontSize: '12px' }}>
                                    ({product.numReviews})
                                </Text>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                                <Text strong style={{ fontSize: '20px', color: 'var(--primary-color)' }}>
                                    ₹{product.price}
                                </Text>
                                {product.originalPrice && (
                                    <Text delete type="secondary" style={{ fontSize: '14px' }}>
                                        ₹{product.originalPrice}
                                    </Text>
                                )}
                            </div>
                        </>
                    }
                />
            </Link>
        </Card>
    );
};

export default ProductCard;
