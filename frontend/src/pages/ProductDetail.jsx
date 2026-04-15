import { useEffect, useState } from 'react';
import { Row, Col, Image, List, Typography, Card, Button, InputNumber, Divider, Spin, Alert, Rate, Form, Input } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import useCartStore from '../store/useCartStore';
import useAuthStore from '../store/useAuthStore';
import toast from 'react-hot-toast';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [qty, setQty] = useState(1);
    const [reviewLoading, setReviewLoading] = useState(false);
    const addToCart = useCartStore((state) => state.addToCart);
    const { user } = useAuthStore();
    const [form] = Form.useForm();

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(`/products/${id}`);
            setProduct(data);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product, qty);
        toast.success('Added to cart');
        navigate('/cart');
    };

    const handleSubmitReview = async (values) => {
        setReviewLoading(true);
        try {
            await api.post(`/products/${id}/reviews`, values);
            toast.success('Review submitted successfully');
            form.resetFields();
            fetchProduct(); // Refresh product to show new review
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to submit review');
        } finally {
            setReviewLoading(false);
        }
    };

    return (
        <div style={{ padding: '40px 20px' }}>
            <Button onClick={() => navigate(-1)} style={{ marginBottom: '20px' }}>
                Go Back
            </Button>
            {loading ? (
                <div style={{ textAlign: 'center', marginTop: '50px' }}>
                    <Spin size="large" />
                </div>
            ) : error ? (
                <Alert message="Error" description={error} type="error" showIcon />
            ) : (
                <>
                    <Row gutter={[32, 32]}>
                        <Col xs={24} md={12} lg={10}>
                            <Image src={product.image} alt={product.name} width="100%" />
                        </Col>
                        <Col xs={24} md={12} lg={8}>
                            <List>
                                <List.Item>
                                    <Title level={3}>{product.name}</Title>
                                </List.Item>
                                <List.Item>
                                    <Rate disabled defaultValue={product.rating} />
                                    <Text type="secondary" style={{ marginLeft: '10px' }}>
                                        {product.numReviews} reviews
                                    </Text>
                                </List.Item>
                                <List.Item>
                                    <Title level={4} type="danger">
                                        Price: ₹{product.price}
                                    </Title>
                                </List.Item>
                                <List.Item>
                                    <Paragraph>{product.description}</Paragraph>
                                </List.Item>
                            </List>
                        </Col>
                        <Col xs={24} md={12} lg={6}>
                            <Card style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px' }}>
                                {/* Price Row */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>Price:</span>
                                    <strong style={{ color: '#F5C518', fontSize: '22px', fontWeight: '800' }}>₹{product.price}</strong>
                                </div>
                                {/* Status Row */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>Status:</span>
                                    <span style={{ color: product.stock > 0 ? '#34d399' : '#f87171', fontWeight: '600', fontSize: '15px' }}>
                                        {product.stock > 0 ? '✓ In Stock' : '✗ Out of Stock'}
                                    </span>
                                </div>
                                {/* Qty Row */}
                                {product.stock > 0 && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                                        <span style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>Qty:</span>
                                        <InputNumber
                                            min={1} max={product.stock} defaultValue={1}
                                            onChange={(value) => setQty(value)}
                                            style={{ width: '100px', background: 'var(--bg-input)', borderColor: 'var(--border)', color: '#fff', borderRadius: '8px' }}
                                        />
                                    </div>
                                )}
                                {/* Add to Cart */}
                                <div style={{ paddingTop: '16px' }}>
                                    <Button
                                        type="primary" block icon={<ShoppingCartOutlined />}
                                        disabled={product.stock === 0}
                                        onClick={handleAddToCart} size="large"
                                        style={{ height: '50px', fontSize: '16px', fontWeight: '700', background: '#F5C518', borderColor: '#F5C518', color: '#000', borderRadius: '10px' }}
                                    >
                                        Add to Cart
                                    </Button>
                                </div>
                            </Card>
                        </Col>
                    </Row>

                    <Divider />

                    {/* Reviews Section */}
                    <Row gutter={[32, 32]} style={{ marginTop: '40px' }}>
                        <Col xs={24}>
                            <Title level={3} style={{ color: '#fff' }}>Customer Reviews</Title>
                        </Col>
                        <Col xs={24} md={16}>
                            {product.reviews && product.reviews.length === 0 && (
                                <div style={{ padding: '16px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '10px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                                    ℹ️ No reviews yet — be the first to leave one!
                                </div>
                            )}
                            <List
                                dataSource={product.reviews || []}
                                renderItem={(review) => (
                                    <List.Item style={{ borderBottom: '1px solid var(--border)', padding: '16px 0' }}>
                                        <List.Item.Meta
                                            title={
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                    <strong style={{ color: '#fff' }}>{review.name}</strong>
                                                    <Rate disabled defaultValue={review.rating} style={{ fontSize: '13px' }} />
                                                </div>
                                            }
                                            description={
                                                <>
                                                    <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
                                                        {new Date(review.createdAt).toLocaleDateString()}
                                                    </span>
                                                    <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>{review.comment}</p>
                                                </>
                                            }
                                        />
                                    </List.Item>
                                )}
                            />
                        </Col>
                        <Col xs={24} md={8}>
                            <Card
                                title={<span style={{ color: '#fff', fontWeight: '700' }}>✍️ Write a Review</span>}
                                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px' }}
                                headStyle={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}
                            >
                                {user ? (
                                    <Form form={form} layout="vertical" onFinish={handleSubmitReview}>
                                        <Form.Item name="rating" label={<span style={{ color: 'var(--text-secondary)' }}>Rating</span>} rules={[{ required: true, message: 'Please select a rating' }]}>
                                            <Rate />
                                        </Form.Item>
                                        <Form.Item name="comment" label={<span style={{ color: 'var(--text-secondary)' }}>Comment</span>} rules={[{ required: true, message: 'Please enter your review' }]}>
                                            <TextArea rows={4} placeholder="Write your review here..." style={{ background: 'var(--bg-input)', borderColor: 'var(--border)', color: '#fff', resize: 'none' }} />
                                        </Form.Item>
                                        <Form.Item>
                                            <Button type="primary" htmlType="submit" block loading={reviewLoading}
                                                style={{ background: '#F5C518', borderColor: '#F5C518', color: '#000', fontWeight: '700', height: '44px' }}>
                                                Submit Review
                                            </Button>
                                        </Form.Item>
                                    </Form>
                                ) : (
                                    <div style={{ padding: '16px', background: 'rgba(245,197,24,0.08)', border: '1px solid rgba(245,197,24,0.3)', borderRadius: '8px', textAlign: 'center' }}>
                                        <p style={{ color: 'var(--text-secondary)', marginBottom: '12px' }}>Please login to write a review</p>
                                        <Button size="small" onClick={() => navigate('/login')}
                                            style={{ background: '#F5C518', borderColor: '#F5C518', color: '#000', fontWeight: '600' }}>
                                            Login
                                        </Button>
                                    </div>
                                )}
                            </Card>
                        </Col>
                    </Row>
                </>
            )}
        </div>
    );
};

export default ProductDetail;
