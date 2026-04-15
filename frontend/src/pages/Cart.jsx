import { Row, Col, List, Image, Typography, Button, Card, InputNumber, Empty } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import useCartStore from '../store/useCartStore';
import useAuthStore from '../store/useAuthStore';

const { Title, Text } = Typography;

const Cart = () => {
    const navigate = useNavigate();
    const { cartItems, removeFromCart, updateQuantity } = useCartStore();
    const { user } = useAuthStore();

    const checkoutHandler = () => {
        if (user) {
            navigate('/checkout');
        } else {
            navigate('/login?redirect=checkout');
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <Title level={2}>Shopping Cart</Title>
            {cartItems.length === 0 ? (
                <Empty description="Your cart is empty">
                    <Link to="/">
                        <Button type="primary">Go Back</Button>
                    </Link>
                </Empty>
            ) : (
                <Row gutter={32}>
                    <Col xs={24} md={16}>
                        <List
                            itemLayout="horizontal"
                            dataSource={cartItems}
                            renderItem={(item) => (
                                <List.Item
                                    actions={[
                                        <Button
                                            type="text"
                                            danger
                                            icon={<DeleteOutlined />}
                                            onClick={() => removeFromCart(item._id)}
                                        />,
                                    ]}
                                >
                                    <List.Item.Meta
                                        avatar={<Image src={item.image} width={80} />}
                                        title={<Link to={`/product/${item._id}`}>{item.name}</Link>}
                                        description={`₹${item.price}`}
                                    />
                                    <InputNumber
                                        min={1}
                                        max={item.stock}
                                        value={item.qty}
                                        onChange={(value) => updateQuantity(item._id, value)}
                                    />
                                </List.Item>
                            )}
                        />
                    </Col>
                    <Col xs={24} md={8}>
                        <Card>
                            <List>
                                <List.Item>
                                    <Title level={4}>
                                        Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items
                                    </Title>
                                </List.Item>
                                <List.Item>
                                    <Text strong style={{ fontSize: '18px' }}>
                                        ₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}
                                    </Text>
                                </List.Item>
                                <List.Item>
                                    <Button
                                        type="primary"
                                        block
                                        disabled={cartItems.length === 0}
                                        onClick={checkoutHandler}
                                        size="large"
                                    >
                                        Proceed to Checkout
                                    </Button>
                                </List.Item>
                            </List>
                        </Card>
                    </Col>
                </Row>
            )}
        </div>
    );
};

export default Cart;
