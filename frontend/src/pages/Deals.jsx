import { useEffect, useState } from 'react';
import { Typography, Row, Col, Spin, Empty, Tag } from 'antd';
import { ThunderboltOutlined } from '@ant-design/icons';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const { Title, Paragraph } = Typography;

const Deals = () => {
    const [deals, setDeals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDeals = async () => {
            try {
                const { data } = await api.get('/products');
                // Filter products that have isDeal flag on the frontend for now 
                // OR we can assume the backend would have a deal filter.
                // Since I added isDeal to the model, I'll filter here.
                const dealProducts = data.products.filter(p => p.isDeal);
                setDeals(dealProducts);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchDeals();
    }, []);

    return (
        <div style={{ padding: '40px 20px', maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{ marginBottom: '40px', textAlign: 'center' }}>
                <Tag color="#ff4d4f" style={{ padding: '4px 12px', fontSize: '14px', borderRadius: '20px', marginBottom: '16px' }}>
                    LIMITIED TIME OFFERS
                </Tag>
                <Title level={1} style={{ margin: '0 0 16px 0', fontSize: '48px', fontWeight: '800' }}>
                    <ThunderboltOutlined style={{ color: '#f59e0b' }} /> Today's Flash Deals
                </Title>
                <Paragraph style={{ fontSize: '18px', color: 'var(--text-light)', maxWidth: '600px', margin: '0 auto' }}>
                    Grab them before they're gone! Discover incredible savings on our most popular products across all categories.
                </Paragraph>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '100px 0' }}><Spin size="large" /></div>
            ) : deals.length > 0 ? (
                <Row gutter={[24, 24]}>
                    {deals.map(product => (
                        <Col key={product._id} xs={24} sm={12} md={8} lg={6}>
                            <ProductCard product={product} />
                        </Col>
                    ))}
                </Row>
            ) : (
                <Empty description="No deals available at the moment. Check back soon!" />
            )}
        </div>
    );
};

export default Deals;
