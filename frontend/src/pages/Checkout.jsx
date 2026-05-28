import { useState } from 'react';
import { Steps, Form, Input, Button, Radio, Card, Row, Col, List, Typography, Divider, Modal, Select } from 'antd';
import { CreditCardOutlined, MobileOutlined, BankOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../store/useCartStore';
import useAuthStore from '../store/useAuthStore';
import api from '../services/api';
import toast from 'react-hot-toast';

const { Step } = Steps;
const { Title, Text } = Typography;
const { Option } = Select;

const Checkout = () => {
    const [current, setCurrent] = useState(0);
    const navigate = useNavigate();
    const { cartItems, shippingAddress, saveShippingAddress, paymentMethod, savePaymentMethod, clearCart } = useCartStore();
    const { user } = useAuthStore();
    const [paymentModalVisible, setPaymentModalVisible] = useState(false);
    const [selectedPaymentType, setSelectedPaymentType] = useState('card');

    const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shippingPrice = itemsPrice > 100 ? 0 : 10;
    const taxPrice = Number((0.18 * itemsPrice).toFixed(2)); // 18% GST
    const totalPrice = (itemsPrice + shippingPrice + taxPrice).toFixed(2);

    const onFinishShipping = (values) => {
        saveShippingAddress(values);
        setCurrent(current + 1);
    };

    const onSelectPaymentMethod = (method) => {
        savePaymentMethod(method);
        setSelectedPaymentType(method);
    };

    const handlePayment = () => {
        setPaymentModalVisible(true);
    };

    const processPayment = async (paymentDetails) => {
    try {
        // Create order first
        const { data } = await api.post('/orders', {
            orderItems: cartItems.map(item => ({
                name: item.name,
                quantity: item.qty,
                image: item.image,
                price: item.price,
                product: item._id
            })),
            shippingAddress,
            paymentMethod: selectedPaymentType,
            itemsPrice,
            shippingPrice,
            taxPrice,
            totalPrice,
        });
        // On success: clear cart, close payment modal and navigate to order detail
        clearCart();
        setPaymentModalVisible(false);
        navigate(`/order/${data._id}`);
    } catch (err) {
        // Show error and keep modal open for retry
        toast.error(err.response?.data?.message || 'Failed to process payment');
    }
};

    const PaymentModal = () => (
        <Modal
            style={{ zIndex: 1500 }}
            title={
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {selectedPaymentType === 'card' && <CreditCardOutlined style={{ fontSize: '24px' }} />}
                    {selectedPaymentType === 'upi' && <MobileOutlined style={{ fontSize: '24px' }} />}
                    {selectedPaymentType === 'netbanking' && <BankOutlined style={{ fontSize: '24px' }} />}
                    <span>Complete Payment</span>
                </div>
            }
            open={paymentModalVisible}
            onCancel={() => setPaymentModalVisible(false)}
            footer={null}
            width={500}
        >
            {selectedPaymentType === 'card' && (
                <Form layout="vertical" onFinish={processPayment}>
                    <Form.Item
                        label="Card Number"
                        name="cardNumber"
                        rules={[
                            { required: true, message: 'Please enter card number' },
                            { pattern: /^\d{16}$/, message: 'Card number must be exactly 16 digits' }
                        ]}
                    >
                        <Input placeholder="1234567890123456" maxLength={16} />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Expiry Date"
                                name="expiry"
                                rules={[
                                    { required: true, message: 'Required' },
                                    { pattern: /^(0[1-9]|1[0-2])\/?([0-9]{2})$/, message: 'Use MM/YY format' }
                                ]}
                            >
                                <Input placeholder="MM/YY" maxLength={5} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="CVV"
                                name="cvv"
                                rules={[
                                    { required: true, message: 'Required' },
                                    { pattern: /^\d{3}$/, message: 'Must be 3 digits' }
                                ]}
                            >
                                <Input.Password placeholder="123" maxLength={3} style={{ background: '#15171C', color: '#fff' }} />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item
                        label="Cardholder Name"
                        name="cardName"
                        rules={[{ required: true, message: 'Please enter name' }]}
                    >
                        <Input placeholder="John Doe" />
                    </Form.Item>
                    <Divider />
                    <div style={{ marginBottom: '20px' }}>
                        <Text strong>Amount to Pay: </Text>
                        <Text style={{ fontSize: '24px', color: '#52c41a' }}>₹{totalPrice}</Text>
                    </div>
                    <Button type="primary" htmlType="submit" block size="large">
                        Pay ₹{totalPrice}
                    </Button>
                </Form>
            )}

            {selectedPaymentType === 'upi' && (
                <Form layout="vertical" onFinish={processPayment}>
                    <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                        <img
                             src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg"
                             alt="UPI"
                             style={{ width: '120px', marginBottom: '20px' }}
                        />
                    </div>
                    <Form.Item
                        label="UPI ID"
                        name="upiId"
                        rules={[
                            { required: true, message: 'Please enter UPI ID' },
                            { pattern: /^[\w.-]+@[\w.-]+$/, message: 'Invalid UPI ID format' }
                        ]}
                    >
                        <Input placeholder="yourname@paytm" />
                    </Form.Item>
                    <div style={{ marginBottom: '20px', padding: '15px', background: '#f0f2f5', borderRadius: '8px' }}>
                        <Text type="secondary">Popular UPI Apps:</Text>
                        <div style={{ marginTop: '10px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                            <Button size="small">Google Pay</Button>
                            <Button size="small">PhonePe</Button>
                            <Button size="small">Paytm</Button>
                            <Button size="small">Amazon Pay</Button>
                        </div>
                    </div>
                    <Divider />
                    <div style={{ marginBottom: '20px' }}>
                        <Text strong>Amount to Pay: </Text>
                        <Text style={{ fontSize: '24px', color: '#52c41a' }}>₹{totalPrice}</Text>
                    </div>
                    <Button type="primary" htmlType="submit" block size="large">
                        Pay ₹{totalPrice}
                    </Button>
                </Form>
            )}

            {selectedPaymentType === 'netbanking' && (
                <Form layout="vertical" onFinish={processPayment}>
                    <Form.Item
                        label="Select Your Bank"
                        name="bank"
                        rules={[{ required: true, message: 'Please select a bank' }]}
                    >
                        <Select placeholder="Choose your bank" size="large">
                            <Option value="sbi">State Bank of India</Option>
                            <Option value="hdfc">HDFC Bank</Option>
                            <Option value="icici">ICICI Bank</Option>
                            <Option value="axis">Axis Bank</Option>
                            <Option value="kotak">Kotak Mahindra Bank</Option>
                            <Option value="pnb">Punjab National Bank</Option>
                            <Option value="fail">Simulated Failed Bank (Test)</Option>
                        </Select>
                    </Form.Item>
                    <Divider />
                    <div style={{ marginBottom: '20px' }}>
                        <Text strong>Amount to Pay: </Text>
                        <Text style={{ fontSize: '24px', color: '#52c41a' }}>₹{totalPrice}</Text>
                    </div>
                    <Button type="primary" htmlType="submit" block size="large">
                        Proceed to Bank
                    </Button>
                </Form>
            )}
        </Modal>
    );

    const steps = [
        {
            title: 'Shipping',
            content: (
                <Card style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <Form
                        layout="vertical"
                        onFinish={onFinishShipping}
                        initialValues={shippingAddress}
                    >
                        <Form.Item name="address" label="Address" rules={[{ required: true }]}>
                            <Input placeholder="House No., Building Name" />
                        </Form.Item>
                        <Form.Item name="city" label="City" rules={[{ required: true }]}>
                            <Input placeholder="City" />
                        </Form.Item>
                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item name="postalCode" label="PIN Code" rules={[{ required: true }]}>
                                    <Input placeholder="110001" />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item name="country" label="Country" rules={[{ required: true }]}>
                                    <Input placeholder="India" defaultValue="India" />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Form.Item>
                            <Button type="primary" htmlType="submit" size="large" block>
                                Continue to Payment
                            </Button>
                        </Form.Item>
                    </Form>
                </Card>
            ),
        },
        {
            title: 'Payment',
            content: (
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <Title level={4} style={{ marginBottom: '20px' }}>Select Payment Method</Title>
                    <Row gutter={[16, 16]}>
                        <Col xs={24} md={8}>
                            <Card
                                hoverable
                                onClick={() => onSelectPaymentMethod('card')}
                                style={{ background: 'var(--bg-card)', cursor: 'pointer', border: selectedPaymentType === 'card' ? '2px solid #F5C518' : '1px solid var(--border)', borderRadius: '12px', transition: 'all 0.2s' }}
                            >
                                <div style={{ textAlign: 'center' }}>
                                    <CreditCardOutlined style={{ fontSize: '48px', color: '#F5C518' }} />
                                    <Title level={5} style={{ marginTop: '10px', color: '#fff' }}>Credit/Debit Card</Title>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Visa, Mastercard, RuPay</span>
                                </div>
                            </Card>
                        </Col>
                        <Col xs={24} md={8}>
                            <Card
                                hoverable
                                onClick={() => onSelectPaymentMethod('upi')}
                                style={{ background: 'var(--bg-card)', cursor: 'pointer', border: selectedPaymentType === 'upi' ? '2px solid #F5C518' : '1px solid var(--border)', borderRadius: '12px', transition: 'all 0.2s' }}
                            >
                                <div style={{ textAlign: 'center' }}>
                                    <MobileOutlined style={{ fontSize: '48px', color: '#34d399' }} />
                                    <Title level={5} style={{ marginTop: '10px', color: '#fff' }}>UPI</Title>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Google Pay, PhonePe, Paytm</span>
                                </div>
                            </Card>
                        </Col>
                        <Col xs={24} md={8}>
                            <Card
                                hoverable
                                onClick={() => onSelectPaymentMethod('netbanking')}
                                style={{ background: 'var(--bg-card)', cursor: 'pointer', border: selectedPaymentType === 'netbanking' ? '2px solid #F5C518' : '1px solid var(--border)', borderRadius: '12px', transition: 'all 0.2s' }}
                            >
                                <div style={{ textAlign: 'center' }}>
                                    <BankOutlined style={{ fontSize: '48px', color: '#a78bfa' }} />
                                    <Title level={5} style={{ marginTop: '10px', color: '#fff' }}>Net Banking</Title>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>All Major Banks</span>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                    <div style={{ marginTop: '30px', textAlign: 'center' }}>
                        <Button onClick={() => setCurrent(current - 1)} style={{ marginRight: '10px' }}>
                            Back
                        </Button>
                        <Button type="primary" onClick={() => setCurrent(current + 1)} size="large">
                            Continue
                        </Button>
                    </div>
                </div>
            ),
        },
        {
            title: 'Review & Pay',
            content: (
                <Row gutter={24}>
                    <Col xs={24} lg={16}>
                        <Card
                            title={<span style={{ color: '#fff', fontWeight: '700' }}>📦 Order Summary</span>}
                            style={{ marginBottom: '20px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px' }}
                            headStyle={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}
                        >
                            <List
                                dataSource={cartItems}
                                renderItem={(item) => (
                                    <List.Item style={{ borderBottom: '1px solid var(--border)', padding: '12px 0' }}>
                                        <List.Item.Meta
                                            avatar={<img src={item.image} alt={item.name} width={60} style={{ borderRadius: '8px', objectFit: 'cover' }} />}
                                            title={<span style={{ color: '#fff', fontWeight: '600' }}>{item.name}</span>}
                                            description={<span style={{ color: 'var(--text-secondary)' }}>Qty: {item.qty} × ₹{item.price}</span>}
                                        />
                                        <strong style={{ color: '#F5C518', fontSize: '16px' }}>₹{(item.qty * item.price).toFixed(2)}</strong>
                                    </List.Item>
                                )}
                            />
                        </Card>
                        <Card
                            title={<span style={{ color: '#fff', fontWeight: '700' }}>🚚 Shipping Address</span>}
                            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px' }}
                            headStyle={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}
                        >
                            <p style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>{shippingAddress.address}, {shippingAddress.city}</p>
                            <p style={{ color: 'var(--text-secondary)' }}>{shippingAddress.postalCode}, {shippingAddress.country}</p>
                        </Card>
                    </Col>
                    <Col xs={24} lg={8}>
                        <Card
                            title={<span style={{ color: '#fff', fontWeight: '700' }}>💰 Price Details</span>}
                            style={{ background: 'var(--bg-card)', border: '1px solid #F5C518', borderRadius: '12px' }}
                            headStyle={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Subtotal ({cartItems.length} items)</span>
                                <span style={{ color: '#fff' }}>₹{itemsPrice.toFixed(2)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                                <span style={{ color: shippingPrice === 0 ? '#34d399' : '#fff' }}>{shippingPrice === 0 ? 'FREE ✓' : `₹${shippingPrice}`}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>GST (18%)</span>
                                <span style={{ color: '#fff' }}>₹{taxPrice}</span>
                            </div>
                            <div style={{ height: '1px', background: 'var(--border)', margin: '16px 0' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                                <strong style={{ color: '#fff', fontSize: '18px' }}>Total Amount</strong>
                                <strong style={{ color: '#F5C518', fontSize: '20px' }}>₹{totalPrice}</strong>
                            </div>
                            <div style={{ height: '1px', background: 'var(--border)', margin: '16px 0' }} />
                            <div style={{ marginBottom: '16px', padding: '10px 14px', background: 'rgba(245,197,24,0.08)', borderRadius: '8px', border: '1px solid rgba(245,197,24,0.25)' }}>
                                <span style={{ color: '#F5C518', fontWeight: '600' }}>Payment: </span>
                                <span style={{ color: 'var(--text-secondary)' }}>{selectedPaymentType === 'card' ? 'Credit/Debit Card' : selectedPaymentType === 'upi' ? 'UPI' : 'Net Banking'}</span>
                            </div>
                            <Button type="primary" block size="large" onClick={handlePayment}
                                style={{ background: '#F5C518', borderColor: '#F5C518', color: '#000', fontWeight: '700', height: '50px', fontSize: '16px', borderRadius: '10px' }}>
                                Proceed to Pay ₹{totalPrice}
                            </Button>
                        </Card>
                    </Col>
                </Row>
            ),
        },
    ];

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', marginTop: '120px' }}>
            <Title level={2}>Checkout</Title>
            <Steps current={current} style={{ marginBottom: '40px' }}>
                {steps.map((item) => (
                    <Step key={item.title} title={item.title} />
                ))}
            </Steps>
            <div className="steps-content">{steps[current].content}</div>
            <PaymentModal />
        </div>
    );
};

export default Checkout;
