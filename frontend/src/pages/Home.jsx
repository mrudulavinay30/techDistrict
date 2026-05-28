import { useEffect, useState } from 'react';
import { Row, Col, Spin, Alert, Typography } from 'antd';
import ProductCard from '../components/ProductCard';
import api from '../services/api';
import { useSearchParams } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import { categoryBanners } from '../data';

const { Title } = Typography;

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchParams] = useSearchParams();
    const keyword = searchParams.get('keyword') || '';
    const category = searchParams.get('category') || '';
    const pageNumber = searchParams.get('page') || 1;
    
    const bannerData = category && categoryBanners[category];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const params = new URLSearchParams();
                if (keyword) params.append('keyword', keyword);
                if (category) params.append('category', category);
                params.append('pageNumber', pageNumber);

                const { data } = await api.get(`/products?${params.toString()}`);
                setProducts(data.products);
                setLoading(false);
            } catch (err) {
                let errorMessage = err.message;
                if (err.message === "Network Error") {
                    errorMessage = "Network Error: Unable to reach the server. Please ensure the backend is running on port 5001 and MongoDB is connected.";
                }
                setError(errorMessage);
                setLoading(false);
            }
        };

        fetchProducts();
    }, [keyword, category, pageNumber]);

    const getCategoryTitle = () => {
        if (category) {
            return category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ');
        }
        return 'Latest Products';
    };

    return (
        <div className="container" style={{ padding: '20px 0' }}>
            {/* Show main HeroSlider ONLY if no search/category is applied */}
            {!keyword && !category && <HeroSlider />}
            
            {/* Show Category Offer Banner if a supported category is selected */}
            {bannerData && (
                <div style={{
                    position: 'relative',
                    height: '240px',
                    width: '100%',
                    marginBottom: '32px',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    backgroundImage: `linear-gradient(90deg, rgba(11,12,15,0.95) 0%, rgba(11,12,15,0.6) 50%, rgba(11,12,15,0) 100%), url(${bannerData.img})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                }}>
                    <div style={{ padding: '0 40px', maxWidth: '600px', animation: 'fadeInLeft 0.8s ease-out' }}>
                        <Typography.Text style={{ color: 'var(--accent)', fontSize: '13px', fontWeight: '800', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>
                            {bannerData.subtitle}
                        </Typography.Text>
                        <Title level={1} style={{ color: '#fff', margin: 0, fontSize: '36px', fontWeight: '900', lineHeight: '1.2' }}>
                            {bannerData.title}
                        </Title>
                    </div>
                </div>
            )}

            <div style={{ padding: '0 16px' }}>
                <Title level={2} style={{ marginBottom: '24px' }}>{getCategoryTitle()}</Title>
                {loading ? (
                    <div style={{ textAlign: 'center', marginTop: '50px' }}>
                        <Spin size="large" />
                    </div>
            ) : error ? (
                <Alert message="Error" description={error} type="error" showIcon />
            ) : (
                <Row gutter={[16, 16]}>
                    {products.map((product) => (
                        <Col key={product._id} xs={24} sm={12} md={8} lg={6} xl={4}>
                            <ProductCard product={product} />
                        </Col>
                    ))}
                </Row>
            )}
            </div>
        </div>
    );
};

export default Home;
