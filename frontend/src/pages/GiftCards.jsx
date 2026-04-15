import { Typography, Row, Col, Card, Button, Input, message } from 'antd';
import { GiftOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import useCartStore from '../store/useCartStore';
import { useState } from 'react';

const { Title, Paragraph } = Typography;

const GiftCards = () => {
    const addToCart = useCartStore((state) => state.addToCart);
    const [redeemCode, setRedeemCode] = useState('');

    const cards = [
        { amount: 500, color: '#FF9900' },
        { amount: 1000, color: '#232F3E' },
        { amount: 2000, color: '#131921' },
        { amount: 5000, color: '#37475A' },
    ];

    const handleAddToCart = (amount) => {
        const product = {
            _id: `gift-card-${amount}`,
            name: `Shop App Gift Card - ₹${amount}`,
            price: amount,
            image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500&h=300&fit=crop', // Generic gift card image
            stock: 1000,
            rating: 5,
            numReviews: 0
        };
        addToCart(product, 1);
        message.success(`₹${amount} Gift Card added to cart!`);
    };

    const handleRedeem = () => {
        if (!redeemCode.trim()) {
            message.error('Please enter a gift card code');
            return;
        }
        // Mock redemption logic
        setTimeout(() => {
            message.success(`Gift card code '${redeemCode}' redeemed successfully! Balance updated.`);
            setRedeemCode('');
        }, 1000);
    };

    return (
        <div style={{ padding: '20px' }}>
            <Title level={2}><GiftOutlined style={{ color: '#FF9900' }} /> Shop App Gift Cards</Title>
            <Paragraph>The perfect gift for everyone. No expiration date.</Paragraph>

            <Row gutter={[24, 24]} style={{ marginTop: '30px' }}>
                {cards.map((card, index) => (
                    <Col key={index} xs={24} sm={12} md={6}>
                        <Card
                            hoverable
                            style={{
                                background: card.color,
                                color: '#fff',
                                height: '150px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderRadius: '10px'
                            }}
                        >
                            <div style={{ textAlign: 'center' }}>
                                <Title level={2} style={{ color: '#fff', margin: 0 }}>₹{card.amount}</Title>
                                <p>Shop App Gift Card</p>
                            </div>
                        </Card>
                        <Button
                            type="primary"
                            block
                            icon={<ShoppingCartOutlined />}
                            style={{ marginTop: '10px', background: '#FF9900', borderColor: '#FF9900' }}
                            onClick={() => handleAddToCart(card.amount)}
                        >
                            Buy Now
                        </Button>
                    </Col>
                ))}
            </Row>

            <div style={{ marginTop: '50px', maxWidth: '600px' }}>
                <Title level={4}>Redeem a Gift Card</Title>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <Input
                        placeholder="Enter Gift Card Code"
                        value={redeemCode}
                        onChange={(e) => setRedeemCode(e.target.value)}
                    />
                    <Button type="primary" onClick={handleRedeem}>Redeem</Button>
                </div>
            </div>
        </div>
    );
};

export default GiftCards;
